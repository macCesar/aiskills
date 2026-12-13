import assert from 'node:assert/strict';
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
