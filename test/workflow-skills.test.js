import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const skills = fileURLToPath(new URL('../skills/', import.meta.url));

function python(args, status = 0, input = '') {
  const result = spawnSync('python3', ['-B', ...args], { input, encoding: 'utf8' });
  assert.equal(result.status, status, result.stderr);
  return result;
}

test('humaniza distinguishes clean input, lexical hits and input errors', () => {
  const scan = join(skills, 'humaniza/scripts/check_ai_patterns.py');
  assert.match(python([scan, '--help']).stdout, /Usage/);
  python([scan], 0, 'Guardé el archivo.');
  const { stdout } = python([scan], 1, 'Hola\nEn base a esto');
  assert.match(stdout, /line 2:1.*En base a.*con base en/);
  assert.doesNotMatch(python([scan, scan + '.missing'], 2).stderr, /Traceback/);
  python([scan, 'first', 'second'], 2);
});

test('Stitch builds a flat ZIP, updates an ungrouped design once and respects target selection', t => {
  const root = mkdtempSync(join(tmpdir(), 'stitch-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const build = join(skills, 'stitch-showcase/scripts/build_showcase.py');
  const canonical = join(skills, 'stitch-showcase/scripts/apply_canonical.py');
  const source = join(root, 'inicio');
  const out = join(root, 'showcase');
  const assets = join(out, 'assets');
  const html = slug => join(assets, slug + '.html');
  const pack = (path, title) => python(['-c', `
import sys, zipfile
with zipfile.ZipFile(sys.argv[1], 'w') as out:
    out.writestr('code.html', '<html><body><h1>' + sys.argv[2] + '</h1><nav><a href="/">' + sys.argv[2] + '</a></nav></body></html>')
    out.writestr('screen.png', 'thumbnail')
`, path, title]);
  assert.match(python([build, '--help']).stdout, /--update/);
  python([build, source, '--type', 'unknown'], 2);
  pack(source + '.zip', 'Inicio');
  python([build, source + '.zip']);
  for (const page of ['index', 'viewer', 'catalog']) {
    assert.match(readFileSync(join(out, page + '.html'), 'utf8'), /<html/i);
  }
  assert.match(readFileSync(html('inicio'), 'utf8'), /Inicio/);
  python([build, source, '--init']);
  const design = join(source, 'DESIGN.md');
  writeFileSync(design, '# Sitio\n## Pantallas\n- inicio\n## Colores\nAzul\n');
  pack(join(source, 'perfil.zip'), 'Perfil');
  python([build, source, '--update']);
  const updated = readFileSync(design, 'utf8');
  assert.equal(updated.match(/- inicio/g).length, 1);
  assert.match(updated, /Por Clasificar\s+- perfil\s+## Colores/);
  python([build, source, '--update']);
  assert.equal(readFileSync(design, 'utf8'), updated);
  python([build, source, '--extract-text']);
  assert.match(readFileSync(join(out, 'screen_summaries.txt'), 'utf8'), /Perfil/);
  python([build, source]);
  const apply = [canonical, assets, 'navbar', 'inicio', '--targets'];
  python(apply, 2);
  assert.match(readFileSync(html('perfil'), 'utf8'), /Perfil/);
  python([...apply, 'perfil']);
  assert.match(readFileSync(html('perfil'), 'utf8'), /<h1>Perfil<\/h1>.*>Inicio<\/a>/);
});
