import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import {
  chmod,
  copyFile,
  mkdir,
  mkdtemp,
  readFile,
  readdir,
  rm,
  writeFile,
} from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

const app = fileURLToPath(new URL('..', import.meta.url));
const reporter = path.join(app, 'test-diagnostics.mjs');

async function temporary(t) {
  const dir = await mkdtemp(path.join(tmpdir(), 'journal-report-'));
  t.after(() => rm(dir, { recursive: true, force: true }));
  return dir;
}

test('a command failure retains its exit code and writes a report before removing temporary state', async (t) => {
  const dir = await temporary(t);
  const bin = path.join(dir, 'bin');
  const state = path.join(dir, 'temp');
  const workspace = path.join(dir, 'journal-workspace');
  for (const folder of [bin, state, workspace]) await mkdir(folder);
  const script = path.join(dir, 'run-cypress-e2e.sh');
  await copyFile(path.join(app, '../run-cypress-e2e.sh'), script);
  await copyFile(reporter, path.join(workspace, 'test-diagnostics.mjs'));
  await writeFile(path.join(bin, 'npm'), '#!/bin/sh\nexit 19\n');
  await chmod(path.join(bin, 'npm'), 0o700);
  const run = spawnSync('bash', [script], {
    encoding: 'utf8',
    env: { PATH: bin + path.delimiter + process.env.PATH, TMPDIR: state },
  });
  assert.equal(run.status, 19);
  const reports = path.join(dir, 'artifacts/cypress/diagnostics');
  const files = await readdir(reports);
  assert.equal(files.length, 1);
  const data = JSON.parse(await readFile(path.join(reports, files[0]), 'utf8'));
  assert.equal(data.runner.operation, 'gateway_install');
  assert.equal(data.runner.exitStatus, 19);
  assert.equal(data.runner.category, 'command_failed');
  assert.deepEqual(data.services, []);
  assert.deepEqual(await readdir(state), []);
});

test('only fixed registration metadata survives mixed service output', async (t) => {
  const dir = await temporary(t);
  const log = path.join(dir, 'services.log');
  const reports = path.join(dir, 'diagnostics');
  const event = {
    operation: 'auth.register',
    status: 500,
    timestamp: '2026-01-12T00:00:00.000Z',
    category: 'storage_constraint',
  };
  const note = 'example private journal content';
  const line = (record) => 'AIFI_DIAGNOSTIC ' + JSON.stringify(record);
  await writeFile(
    log,
    [
      note,
      line({ ...event, email: note, message: note }),
      line({ ...event, category: note }),
      line({ ...event, timestamp: note }),
      'AIFI_DIAGNOSTIC {',
      line({ ...event, status: 200 }),
    ].join('\n'),
  );
  const run = spawnSync(process.execPath, [reporter, log, reports, 'cypress', '1'], {
    encoding: 'utf8',
  });
  assert.equal(run.status, 0, run.stderr);
  const [file] = await readdir(reports);
  const saved = await readFile(path.join(reports, file), 'utf8');
  assert(!saved.includes(note));
  assert.deepEqual(JSON.parse(saved).services, [event]);
});
