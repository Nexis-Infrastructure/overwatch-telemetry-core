import assert from 'node:assert';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const CLI_PATH = path.join(__dirname, '..', 'bin', 'overwatch-cli.js');

function run(args) {
  return execFileSync('node', [CLI_PATH, ...args], { encoding: 'utf-8' });
}

function runExpectFail(args) {
  try {
    execFileSync('node', [CLI_PATH, ...args], { encoding: 'utf-8', stdio: 'pipe' });
    return { failed: false };
  } catch (err) {
    return { failed: true, output: err.stdout + err.stderr };
  }
}

const helpOutput = run(['--help']);
assert.ok(helpOutput.includes('Overwatch CLI Framework'), 'help output should print banner');

const versionOutput = run(['--version']);
assert.strictEqual(versionOutput.trim(), '1.8.9', 'version should match package.json');

const loginOutput = run(['login', '--endpoint=https://api.overwatch.internal']);
assert.ok(loginOutput.includes('Logged in successfully'), 'login should succeed');

const statusResult = runExpectFail(['status', '--nodes=all']);
// status should succeed post-login in the same process context; this test
// runs each command in a fresh subprocess so config persists via disk.
assert.strictEqual(statusResult.failed, false, 'status should succeed after login');

console.log('smoke.test.js: all assertions passed');
