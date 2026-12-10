import { spawn } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { setTimeout as delay } from 'node:timers/promises';
import test from 'node:test';
import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const local = fileURLToPath(new URL('..', import.meta.url));
const port = Number(process.env.JOURNAL_TEST_PORT || 16431);
const origin = 'http://127.0.0.1:' + port;
async function launch(state) {
  const child = spawn(process.execPath, ['run.mjs'], {
    cwd: local,
    env: { ...process.env, AIFI_STATE_DIR: state, JOURNAL_PORT: String(port) },
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  let logs = '';
  for (const stream of [child.stdout, child.stderr])
    stream.on('data', (buf) => {
      logs = (logs + buf.toString()).slice(-8000);
    });
  const exited = new Promise((resolve) => child.once('exit', resolve));
  const stop = async () => {
    child.kill('SIGTERM');
    await exited;
  };
  for (let i = 0; i < 150; i++) {
    if (logs.includes('Journal ready at ' + origin)) return { stop };
    if (child.exitCode !== null) break;
    await delay(200);
  }
  await stop();
  throw Error('Journal startup failed: ' + logs);
}
test(
  'a real browser registers, uploads, receives gRPC results over WebSocket, signs out, and recovers saved work',
  { timeout: 90000 },
  async (t) => {
    const state = await mkdtemp(path.join(tmpdir(), 'aifi-journal-proof-'));
    t.after(() => rm(state, { force: true, recursive: true }));
    let session = await launch(state);
    t.after(() => session.stop());
    const browser = await chromium.launch(
      process.env.PLAYWRIGHT_CHROMIUM_CHANNEL
        ? { channel: process.env.PLAYWRIGHT_CHROMIUM_CHANNEL }
        : {},
    );
    t.after(() => browser.close());
    const page = await browser.newPage();
    page.setDefaultTimeout(12000);
    const by = (id) => page.locator('[data-cy="' + id + '"]');
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    const messages = [],
      sent = [];
    page.on('websocket', (ws) => {
      assert.equal(ws.url(), origin.replace('http:', 'ws:') + '/ws/chat');
      ws.on('framereceived', (e) => messages.push(JSON.parse(e.payload)));
      ws.on('framesent', (e) => sent.push(JSON.parse(e.payload)));
    });
    const email = 'journal' + randomUUID() + '@example.test',
      password = 'JournalExample9!';
    await page.goto(origin);
    await by('register-link').click();
    await by('username-input').fill('journal' + randomUUID().slice(0, 8));
    await by('email-input').fill(email);
    await by('password-input').fill(password);
    await by('register-button').click();
    await by('file-upload').waitFor();
    assert(
      (await page.context().cookies()).some(
        (c) => c.name === 'access_token' && c.httpOnly,
      ),
    );
    const payload = {
      type: 'journal_entries',
      name: 'Browser journal',
      data: {
        entries: [
          { content: 'Morning walk', mood: 'calm', tags: ['walking'] },
          { content: 'Lunch outside', mood: 'calm', tags: ['food'] },
          { content: 'Work ended', mood: 'focused', tags: ['work'] },
        ],
      },
    };
    await by('file-upload').setInputFiles({
      name: 'journal.json',
      mimeType: 'application/json',
      buffer: Buffer.from(JSON.stringify(payload)),
    });
    await by('upload-confirm').click();
    await page.getByText('Browser journal · completed').waitFor();
    const id = await by('dataset-id').innerText();
    const status = await page.request.get(
      origin + '/api/datasets/' + id + '/status',
    );
    assert.equal(status.status(), 200);
    assert.deepEqual((await status.json()).summary, {
      entries: 3,
      words: 6,
      moods: [
        ['calm', 2],
        ['focused', 1],
      ],
      tags: [
        ['food', 1],
        ['walking', 1],
        ['work', 1],
      ],
    });
    await by('nav-chat').click();
    await by('chat-input').fill('Summarize this journal');
    await by('send-button').click();
    await page
      .locator('[data-cy="chat-response"][data-state="complete"]')
      .waitFor();
    const answer = await by('chat-response').innerText();
    assert.match(answer, /3 entries, 6 words/);
    assert.match(answer, /Moods: calm \(2\), focused \(1\)/);
    const request = sent.find((m) => m.datasetId === id);
    assert(request);
    const events = messages
      .map((m) => m.event)
      .filter((e) => e?.messageId === request.messageId);
    assert.equal(events.at(-1).type, 'complete');
    assert.equal(
      events
        .filter((e) => e.type === 'token')
        .map((e) => e.data)
        .join('')
        .trim(),
      answer.trim(),
    );
    assert(events.filter((e) => e.type === 'token').length >= 2);
    const invalid = await page.evaluate(
      () =>
        new Promise((resolve, reject) => {
          const ws = new WebSocket('ws://' + location.host + '/ws/chat');
          const timeout = setTimeout(() => {
            ws.close();
            reject(Error('Missing dataset response timed out'));
          }, 5000);
          ws.onopen = () =>
            ws.send(
              JSON.stringify({
                type: 'message',
                messageId: 'missing-data',
                datasetId: 'unknown',
                content: 'Summarize',
              }),
            );
          ws.onmessage = (event) => {
            clearTimeout(timeout);
            ws.close();
            resolve(JSON.parse(event.data));
          };
          ws.onerror = () => {
            clearTimeout(timeout);
            reject(Error('socket could not connect'));
          };
        }),
    );
    assert.equal(invalid.type, 'error');
    assert.equal(invalid.messageId, 'missing-data');
    await by('logout-button').click();
    await by('login-button').waitFor();
    assert.equal(
      (await page.request.get(origin + '/api/datasets')).status(),
      401,
    );
    await session.stop();
    session = await launch(state);
    await page.goto(origin + '/login');
    await by('email-input').fill(email);
    await by('password-input').fill(password);
    await by('login-button').click();
    await page.getByText('Browser journal · completed').waitFor();
    assert.deepEqual(errors, []);
  },
);
