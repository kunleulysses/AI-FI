import { spawn } from 'node:child_process';
import { generateKeyPairSync, randomBytes } from 'node:crypto';
import {
  mkdir,
  mkdtemp,
  readFile,
  rm,
  stat,
  writeFile,
} from 'node:fs/promises';
import { createServer } from 'node:http';
import { homedir, tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { setTimeout as delay } from 'node:timers/promises';

const local = fileURLToPath(new URL('.', import.meta.url));
const gateway =
  process.env.AIFI_GATEWAY_ENTRY ||
  path.join(local, '../api-gateway/dist/index.js');
for (const entry of [
  gateway,
  path.join(local, 'dist/auth.mjs'),
  path.join(local, 'dist/chat.mjs'),
]) {
  if (!(await stat(entry).catch(() => null))?.isFile())
    throw Error(
      'Build the gateway and journal workspace first. Missing ' + entry,
    );
}
const base = Number(process.env.JOURNAL_PORT || 4000);
if (!Number.isInteger(base) || base < 1024 || base > 65530)
  throw Error(
    'JOURNAL_PORT must leave room for six ports between 1024 and 65535.',
  );
const host = '127.0.0.1';
const url = (offset) => 'http://' + host + ':' + (base + offset);
const state =
  process.env.AIFI_STATE_DIR ||
  path.join(homedir(), '.local/share/aifi-journal');
await mkdir(state, { mode: 0o700, recursive: true });
const assets = new Map([
  ['/journal.css', ['journal.css', 'text/css']],
  ['/journal.js', ['journal.js', 'text/javascript']],
]);
for (const route of ['/', '/login', '/register', '/chat', '/data'])
  assets.set(route, ['index.html', 'text/html']);
const frontend = createServer(async (req, res) => {
  const asset = assets.get((req.url || '').split('?')[0]);
  if (!asset || !['GET', 'HEAD'].includes(req.method)) {
    res.writeHead(404).end();
    return;
  }
  try {
    const data = await readFile(path.join(local, 'public', asset[0]));
    res.writeHead(200, {
      'content-type': asset[1] + '; charset=utf-8',
      'x-content-type-options': 'nosniff',
    });
    res.end(req.method === 'HEAD' ? undefined : data);
  } catch {
    res.writeHead(500).end();
  }
});
await new Promise((resolve, reject) =>
  frontend.once('error', reject).listen(base + 4, host, resolve),
);
const keys = await mkdtemp(path.join(tmpdir(), 'aifi-journal-keys-'));
const children = new Set();
let stopping;
function shutdown(code) {
  if (stopping) return stopping;
  process.exitCode = code;
  stopping = (async () => {
    frontend.close();
    frontend.closeAllConnections();
    const stopped = Array.from(
      children,
      (child) =>
        new Promise((resolve) => {
          child.once('exit', resolve);
          child.kill('SIGTERM');
        }),
    );
    await Promise.race([
      Promise.all(stopped),
      delay(2000, undefined, { ref: false }),
    ]);
    for (const child of children) child.kill('SIGKILL');
    await rm(keys, { recursive: true, force: true });
  })();
  return stopping;
}
for (const signal of ['SIGINT', 'SIGTERM'])
  process.once(signal, () => shutdown(0));
try {
  const keyPair = generateKeyPairSync('rsa', {
    modulusLength: 2048,
    privateKeyEncoding: { type: 'pkcs8', format: 'pem' },
    publicKeyEncoding: { type: 'spki', format: 'pem' },
  });
  await writeFile(path.join(keys, 'jwt-private.pem'), keyPair.privateKey, {
    mode: 0o600,
  });
  await writeFile(path.join(keys, 'jwt-public.pem'), keyPair.publicKey, {
    mode: 0o600,
  });
  const rpcSecret = randomBytes(32).toString('base64url');
  const db = path.resolve(state, 'journal.sqlite');
  const proto = path.join(
    local,
    '../chat-orchestrator/proto/consciousness.proto',
  );
  const authUrl = url(1),
    origin = url(0);
  function start(entry, config) {
    const env = { PATH: process.env.PATH, NODE_ENV: 'test', ...config };
    const child = spawn(process.execPath, [entry], {
      cwd: local,
      env,
      stdio: ['ignore', 'inherit', 'inherit'],
    });
    children.add(child);
    child.once('exit', (code, signal) => {
      children.delete(child);
      if (!stopping) {
        console.error(
          path.basename(entry) + ' exited (' + (signal || code) + ').',
        );
        shutdown(1);
      }
    });
    child.once('error', (error) => {
      console.error(error.message);
      shutdown(1);
    });
  }
  start(path.join(local, 'dist/auth.mjs'), {
    AUTH_KEYS_DIR: keys,
    AUTH_HOST: host,
    AUTH_PORT: String(base + 1),
    AIFI_JOURNAL_DB: db,
    AUTH_SEED_DEMO: 'false',
    JWT_ISSUER: authUrl,
    JWT_AUDIENCE: 'featherweight-app',
    ALLOWED_ORIGINS: origin,
  });
  start(path.join(local, 'data-server.mjs'), {
    AUTH_SERVICE_URL: authUrl,
    JOURNAL_HTTP_PORT: String(base + 3),
    JOURNAL_RPC_PORT: String(base + 5),
    CONSCIOUSNESS_PROTO_FILE: proto,
    JOURNAL_INTERNAL_TOKEN: rpcSecret,
    AIFI_JOURNAL_DB: db,
  });
  start(path.join(local, 'dist/chat.mjs'), {
    SERVER_HOST: host,
    SERVER_PORT: String(base + 2),
    CONS_BACKEND_URL: host + ':' + (base + 5),
    AUTH_SERVICE_URL: authUrl,
    CONSCIOUSNESS_PROTO_FILE: proto,
    JOURNAL_INTERNAL_TOKEN: rpcSecret,
    CORS_ORIGIN: origin,
  });
  start(gateway, {
    GATEWAY_HOST: host,
    GATEWAY_PORT: String(base),
    AUTH_SERVICE_URL: authUrl,
    JOURNAL_SERVICE_URL: url(3),
    DATASET_SERVICE_URL: url(3),
    CHAT_ORCHESTRATOR_URL: url(2),
    WEBSOCKET_SERVICE_URL: url(2),
    WEBSOCKET_HEALTH_PATH: '/healthz',
    FRONTEND_SERVICE_URL: url(4),
    SESSION_COOKIE_NAME: 'access_token',
    CORS_ORIGIN: origin,
    OIDC_ISSUER: authUrl,
    OIDC_AUDIENCE: 'featherweight-app',
    OIDC_JWKS_URI: authUrl + '/auth/.well-known/jwks.json',
  });
  let ready = false,
    detail = '';
  for (let n = 0; n < 75 && !stopping; n++) {
    try {
      const r = await fetch(origin + '/ready', {
        signal: AbortSignal.timeout(1200),
      });
      detail = await r.text();
      if (r.ok) {
        ready = true;
        break;
      }
    } catch {}
    await delay(200);
  }
  if (!ready && !stopping)
    throw Error('Services did not become ready: ' + detail);
  if (ready && !stopping) console.log('Journal ready at ' + origin);
} catch (error) {
  console.error(error.message);
  await shutdown(1);
}
