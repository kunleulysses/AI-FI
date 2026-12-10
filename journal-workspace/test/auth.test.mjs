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

test('production keeps only registered users even when demo seeding is requested', async (t) => {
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
  service.stderr.resume();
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
  const db = new DatabaseSync(dbFile, { readOnly: true });
  try {
    assert.deepEqual(
      db
        .prepare('SELECT email FROM journal_users ORDER BY email')
        .all()
        .map((u) => u.email),
      ['production-test@example.test'],
    );
  } finally {
    db.close();
  }
});
