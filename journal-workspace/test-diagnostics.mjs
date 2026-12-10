import { randomUUID } from 'node:crypto';
import { createReadStream } from 'node:fs';
import { mkdir, writeFile } from 'node:fs/promises';
import { createInterface } from 'node:readline';
import path from 'node:path';

const [log, directory, stage, rawStatus] = process.argv.slice(2);
const stages = new Set([
  'prepare',
  'gateway_install',
  'gateway_build',
  'journal_install',
  'journal_build',
  'journal_tests',
  'readiness',
  'cypress',
]);
const causes = new Set([
  'storage_full',
  'storage_busy',
  'storage_constraint',
  'storage_io',
  'storage_read',
  'storage_write',
  'password_hash',
  'internal',
]);
const prefix = 'AIFI_DIAGNOSTIC ';
const records = [];
const now = new Date().toISOString();
const status = Number(rawStatus);
if (!stages.has(stage) || !Number.isInteger(status) || status < 1 || status > 255) {
  throw new Error('Invalid runner failure metadata');
}
if (log) {
  try {
    const lines = createInterface({
      input: createReadStream(log, { encoding: 'utf8' }),
      crlfDelay: Infinity,
    });
    for await (const line of lines) {
      if (!line.startsWith(prefix) || line.length > 1024) continue;
      let event;
      try {
        event = JSON.parse(line.slice(prefix.length));
      } catch {
        continue;
      }
      if (
        event?.operation !== 'auth.register' ||
        event.status !== 500 ||
        !causes.has(event.category)
      )
        continue;
      if (
        typeof event.timestamp !== 'string' ||
        !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/.test(event.timestamp)
      )
        continue;
      if (
        !Number.isFinite(Date.parse(event.timestamp)) ||
        new Date(event.timestamp).toISOString() !== event.timestamp
      )
        continue;
      // Copy only the permitted fields, even when the input contains additional data.
      records.push({
        operation: 'auth.register',
        status: 500,
        timestamp: event.timestamp,
        category: event.category,
      });
      if (records.length > 20) records.shift();
    }
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
  }
}
const report = {
  runner: { operation: stage, exitStatus: status, timestamp: now, category: 'command_failed' },
  services: records,
};
await mkdir(directory, { recursive: true });
const filename = path.join(directory, 'failure-' + randomUUID() + '.json');
await writeFile(filename, JSON.stringify(report, null, 2) + '\n', { mode: 0o600, flag: 'wx' });
console.error('Saved test diagnostics to ' + filename);
