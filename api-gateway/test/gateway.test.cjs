const { test } = require('node:test');
const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');
const { once } = require('node:events');
const { createHash, generateKeyPairSync, randomBytes } = require('node:crypto');
const http = require('node:http');
const { createInterface } = require('node:readline');
const path = require('node:path');
const jwt = require('jsonwebtoken');

async function listen(server, t) {
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  t.after(
    () =>
      new Promise((resolve) => {
        server.close(resolve);
        server.closeAllConnections();
      }),
  );
  return 'http://127.0.0.1:' + server.address().port;
}

test('gateway routes and validates a complete local HTTP exchange', { timeout: 15000 }, async (t) => {
  const { privateKey, publicKey } = generateKeyPairSync('rsa', { modulusLength: 2048 });
  const calls = [];
  const upstream = http.createServer(async (req, res) => {
    if (req.url === '/keys') {
      res.setHeader('Content-Type', 'application/json');
      return res.end(
        JSON.stringify({
          keys: [{ ...publicKey.export({ format: 'jwk' }), kid: 'local-key', use: 'sig', alg: 'RS256' }],
        }),
      );
    }
    let bytes = [];
    for await (const chunk of req) bytes.push(chunk);
    calls.push({
      path: req.url,
      method: req.method,
      user: req.headers['x-user-id'],
      body: Buffer.concat(bytes).toString(),
      hasCookie: !!req.headers.cookie,
      hasBearer: !!req.headers.authorization,
    });
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ upstream: req.url }));
  });
  let upgraded;
  upstream.on('upgrade', (req, socket) => {
    upgraded = { path: req.url, user: req.headers['x-user-id'], cookie: req.headers.cookie };
    const accept = createHash('sha1')
      .update(req.headers['sec-websocket-key'] + '258EAFA5-E914-47DA-95CA-C5AB0DC85B11')
      .digest('base64');
    socket.end(
      'HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: ' +
        accept +
        '\r\n\r\n',
    );
  });
  const url = await listen(upstream, t);
  // Reserve a loopback port for the gateway subprocess without a fixed test port.
  const portHolder = http.createServer();
  portHolder.listen(0, '127.0.0.1');
  await once(portHolder, 'listening');
  const port = portHolder.address().port;
  await new Promise((resolve) => portHolder.close(resolve));
  const origin = 'http://127.0.0.1:' + port;
  const child = spawn(process.execPath, [path.resolve(__dirname, '../dist/index.js')], {
    // The subprocess gets only the local test configuration.
    env: {
      PATH: process.env.PATH,
      NODE_ENV: 'production',
      GATEWAY_HOST: '127.0.0.1',
      GATEWAY_PORT: String(port),
      AUTH_SERVICE_URL: url,
      JOURNAL_SERVICE_URL: url,
      WEBSOCKET_SERVICE_URL: url,
      DATASET_SERVICE_URL: url,
      CHAT_ORCHESTRATOR_URL: url,
      FRONTEND_SERVICE_URL: url,
      OIDC_ISSUER: url,
      OIDC_AUDIENCE: 'test-client',
      OIDC_JWKS_URI: url + '/keys',
      CORS_ORIGIN: origin,
      SESSION_COOKIE_NAME: 'access_token',
    },
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  t.after(async () => {
    if (child.exitCode !== null || child.signalCode !== null) return;
    child.kill();
    await once(child, 'exit');
  });
  const lines = createInterface({ input: child.stdout });
  t.after(() => lines.close());
  await Promise.race([
    once(lines, 'line'),
    once(child, 'exit').then(() => {
      throw Error('Gateway exited at startup');
    }),
  ]);
  const token = jwt.sign({ sub: 'reader', roles: ['member'], projects: ['forest'] }, privateKey, {
    algorithm: 'RS256',
    keyid: 'local-key',
    expiresIn: '5m',
    issuer: url,
    audience: 'test-client',
  });
  const bearer = { Authorization: 'Bearer ' + token };
  const request = (p, options) => fetch(origin + p, options);

  assert.equal((await (await request('/health')).json()).status, 'healthy');
  assert.equal((await (await request('/ready')).json()).status, 'ready');
  assert.equal((await (await request('/api/docs/openapi.json')).json()).openapi, '3.0.3');
  assert.equal((await request('/api/journal/entries')).status, 401);
  assert.equal(
    (
      await request('/api/auth/login', {
        method: 'POST',
        body: '{"message":"hello"}',
        headers: { 'content-type': 'application/json' },
      })
    ).status,
    200,
  );
  assert.deepEqual(calls.at(-1), {
    path: '/auth/login',
    method: 'POST',
    body: '{"message":"hello"}',
    hasCookie: false,
    hasBearer: false,
    user: undefined,
  });
  for (let visit = 0; visit < 12; visit++) {
    assert.equal((await request('/api/auth/me', { headers: bearer })).status, 200);
  }
  assert.equal((await request('/api/journal/public/entries')).status, 200);
  assert.equal(calls.at(-1).path, '/journal/public/entries');
  assert.equal((await request('/api/journal/projects/forest/entries', { headers: bearer })).status, 200);
  assert.equal(calls.at(-1).user, 'reader');
  assert.equal((await request('/api/journal/admin/entries', { headers: bearer })).status, 403);
  const body = 'name,energy\nAstra,4\n';
  const upload = await request('/api/datasets?kind=csv', {
    method: 'POST',
    body,
    headers: { Origin: origin, Cookie: 'access_token=' + token, 'content-type': 'text/csv' },
  });
  assert.equal(upload.status, 200);
  assert.deepEqual(calls.at(-1), {
    path: '/api/datasets?kind=csv',
    method: 'POST',
    body,
    user: 'reader',
    hasCookie: false,
    hasBearer: true,
  });
  assert.equal((await request('/landing', { headers: bearer })).status, 200);
  assert.deepEqual(calls.at(-1), {
    path: '/landing',
    method: 'GET',
    body: '',
    user: undefined,
    hasCookie: false,
    hasBearer: false,
  });
  const cors = await request('/api/datasets', {
    method: 'OPTIONS',
    headers: { origin, 'access-control-request-method': 'POST' },
  });
  assert.equal(cors.headers.get('access-control-allow-origin'), origin);
  assert.equal((await request('/api/unregistered')).status, 404);
  const status = await new Promise((resolve, reject) => {
    const req = http.get(origin + '/ws/chat', {
      headers: {
        origin,
        cookie: 'access_token=' + token,
        connection: 'Upgrade',
        upgrade: 'websocket',
        'sec-websocket-version': '13',
        'sec-websocket-key': randomBytes(16).toString('base64'),
      },
    });
    req.on('upgrade', (res, socket) => {
      socket.destroy();
      resolve(res.statusCode);
    });
    req.on('response', (res) => {
      res.resume();
      resolve(res.statusCode);
    });
    req.on('error', reject);
  });
  assert.equal(status, 101);
  assert.deepEqual(upgraded, { path: '/chat', user: 'reader', cookie: undefined });
});
