import assert from 'node:assert/strict';
import test from 'node:test';
import { spawn } from 'node:child_process';
import { generateKeyPairSync } from 'node:crypto';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { setTimeout as delay } from 'node:timers/promises';
import { DatabaseSync } from 'node:sqlite';
import { registrationDiagnostic } from '../../server/registration-diagnostic.mjs';

test('production disables demo seeding and reports a registration storage failure without account details', async (t) => {
  const tmp = await mkdtemp(path.join(tmpdir(), 'journal-auth-proof-'));
  const dbFile = path.join(tmp, 'users.sqlite');
  t.after(() => rm(tmp, { recursive: true, force: true }));
  const pair = generateKeyPairSync('rsa', {
    modulusLength: 2048,
    privateKeyEncoding: { type: 'pkcs8', format: 'pem' },
    publicKeyEncoding: { type: 'spki', format: 'pem' },
  });
  await writeFile(path.join(tmp, 'jwt-private.pem'), pair.privateKey, {
    mode: 0o600,
  });
  await writeFile(path.join(tmp, 'jwt-public.pem'), pair.publicKey, {
    mode: 0o600,
  });
  const port = Number(process.env.JOURNAL_TEST_PORT || 16431) + 6;
  const service = spawn(
    process.execPath,
    [fileURLToPath(new URL('../dist/auth.mjs', import.meta.url))],
    {
      env: {
        NODE_ENV: 'production',
        AUTH_KEYS_DIR: tmp,
        AUTH_SEED_DEMO: 'true',
        AIFI_JOURNAL_DB: dbFile,
        AUTH_HOST: '127.0.0.1',
        AUTH_PORT: String(port),
      },
      stdio: ['ignore', 'pipe', 'pipe'],
    },
  );
  const exited = new Promise((resolve) => service.once('exit', resolve));
  t.after(async () => {
    service.kill('SIGTERM');
    await exited;
  });
  let ready = false;
  service.stdout.on('data', (data) => {
    if (data.toString().includes('Auth Service running on port')) ready = true;
  });
  let diagnostics = '';
  service.stderr.on('data', (chunk) => {
    diagnostics += chunk.toString();
  });
  for (let i = 0; i < 100 && !ready && service.exitCode === null; i++)
    await delay(50);
  assert(ready, 'isolated production auth service should start');
  const url = 'http://127.0.0.1:' + port + '/auth/register';
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      username: 'productiontest',
      email: 'production-test@example.test',
      password: 'JournalExample9!',
    }),
  });
  assert.equal(res.status, 201);
  const db = new DatabaseSync(dbFile);
  try {
    assert.deepEqual(
      db
        .prepare('SELECT email FROM journal_users ORDER BY email')
        .all()
        .map((u) => u.email),
      ['production-test@example.test'],
    );
    // Force an ordinary SQLite constraint failure in this disposable database.
    db.exec(
      "CREATE TRIGGER block_insert BEFORE INSERT ON journal_users BEGIN SELECT RAISE(ABORT, 'private-database-detail'); END;",
    );
    const failed = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Test-Label': 'private-header-detail',
      },
      body: JSON.stringify({
        username: 'anotheruser',
        email: 'private-test@example.test',
        password: 'PrivateTest9!',
      }),
    });
    assert.equal(failed.status, 500);
    for (let i = 0; i < 20 && !diagnostics.includes('AIFI_DIAGNOSTIC '); i++)
      await delay(25);
    const records = diagnostics
      .split('\n')
      .filter((line) => line.startsWith('AIFI_DIAGNOSTIC '));
    assert.equal(records.length, 1);
    const record = JSON.parse(records[0].slice('AIFI_DIAGNOSTIC '.length));
    assert.deepEqual(record, {
      operation: 'auth.register',
      status: 500,
      timestamp: new Date(record.timestamp).toISOString(),
      category: 'storage_constraint',
    });
    assert.doesNotMatch(
      diagnostics,
      /private-database-detail|private-header-detail|anotheruser|private-test@example|PrivateTest9!/,
    );
  } finally {
    db.close();
  }
});

test('registration diagnostics classify known failures and discard arbitrary error fields', () => {
  for (const [stage, error, expected] of [
    [
      'storage_write',
      { code: 'ERR_SQLITE_ERROR', errcode: 13 },
      'storage_full',
    ],
    [
      'storage_read',
      { code: 'ERR_SQLITE_ERROR', errcode: 517 },
      'storage_busy',
    ],
    ['storage_write', { code: 'EROFS' }, 'storage_io'],
    ['storage_write', { code: 'private-bearing-error' }, 'storage_write'],
    ['storage_read', undefined, 'storage_read'],
    ['password_hash', new Error('private-password-detail'), 'password_hash'],
    ['private-unexpected-stage', { code: 'ENOSPC' }, 'internal'],
  ]) {
    const line = registrationDiagnostic(stage, error);
    assert.doesNotMatch(line, /private|\n/);
    const data = JSON.parse(line.slice('AIFI_DIAGNOSTIC '.length));
    assert.equal(data.category, expected);
    assert.deepEqual(Object.keys(data).sort(), [
      'category',
      'operation',
      'status',
      'timestamp',
    ]);
  }
});
