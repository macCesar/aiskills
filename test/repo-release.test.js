import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

const run = promisify(execFile);
const script = fileURLToPath(new URL('../skills/repo-release/scripts/verify_npm.py', import.meta.url));

test('npm verifier documents its inputs and rejects invalid arguments before network access', async () => {
  const { stdout } = await run('python3', ['-B', script, '--help']);
  assert.match(stdout, /--timeout/);
  await assert.rejects(run('python3', ['-B', script, 'pkg', 'latest', 'HEAD', 'missing']), { code: 2 });
});

test('npm delivery and recovery work offline with a simulated clock', async () => {
  await run('python3', ['-B', fileURLToPath(new URL('./verify_npm_test.py', import.meta.url))]);
});

test('native Titanium modules are routed before generic release planning or recovery', () => {
  const root = new URL('../skills/repo-release/', import.meta.url);
  const skill = readFileSync(new URL('SKILL.md', root), 'utf8');
  const workflow = readFileSync(new URL('references/workflow.md', root), 'utf8');
  const guard = skill.split('## Required workflow')[0];
  for (const manifest of ['android/manifest', 'ios/manifest', 'iphone/manifest']) {
    assert.ok(guard.includes(manifest));
  }
  assert.match(guard, /One platform is enough/);
  assert.match(guard, /package.json/);
  assert.match(guard, /tiapp.xml/);
  assert.match(guard, /modules\//);
  assert.ok(guard.includes('$titools:ti-module-release'));
  assert.match(guard, /and stop/);
  assert.match(guard, /Never invoke another skill implicitly/);
  assert.ok(workflow.includes('../SKILL.md#check-the-release-target-first'));
  assert.ok(workflow.indexOf('$titools:ti-module-release') < workflow.indexOf('[recovery]'));
});
