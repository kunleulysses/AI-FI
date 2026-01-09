#!/usr/bin/env node

/**
 * Quick harness to validate dev bridge disable/enable and diagnostics.
 * - Pings the diagnostic endpoint (should be up).
 * - Disables the dev bridge for a short interval.
 * - Pings again (should report DOWN).
 * - Waits and pings after recovery (should be ACK).
 */

const http = require('http');

const HOST = process.env.AIFI_HOST || 'localhost';
const PORT = process.env.AIFI_PORT || 3000;

async function request(method, path, body) {
  const payload = body ? JSON.stringify(body) : null;
  const opts = {
    hostname: HOST,
    port: PORT,
    path,
    method,
    headers: {
      'Content-Type': 'application/json',
      'Content-Length': payload ? Buffer.byteLength(payload) : 0
    }
  };
  return new Promise((resolve, reject) => {
    const req = http.request(opts, res => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        let parsed = data;
        try {
          parsed = JSON.parse(data);
        } catch (_) {
          // leave as string
        }
        resolve({ statusCode: res.statusCode, body: parsed });
      });
    });
    req.on('error', reject);
    if (payload) req.write(payload);
    req.end();
  });
}

async function run() {
  console.log(`Host: ${HOST}:${PORT}`);

  console.log('1) Baseline ping...');
  console.log(await request('GET', '/api/diag/ping_internal_logging'));

  console.log('2) Disable dev bridge for 2000ms...');
  console.log(await request('POST', '/api/bridge/dev/disable', { durationMs: 2000 }));

  console.log('3) Ping during disable (expect DOWN)...');
  console.log(await request('GET', '/api/diag/ping_internal_logging'));

  await new Promise(r => setTimeout(r, 2500));

  console.log('4) Ping after re-enable (expect ACK)...');
  console.log(await request('GET', '/api/diag/ping_internal_logging'));

  console.log('5) Re-enable explicitly...');
  console.log(await request('POST', '/api/bridge/dev/enable'));

  console.log('Done.');
}

run().catch(err => {
  console.error('Harness error:', err.message);
  process.exit(1);
});
