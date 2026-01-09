const fs = require('fs/promises');
const path = require('path');
const util = require('util');
const { exec } = require('child_process');

const execAsync = util.promisify(exec);

const DATA_DIR = path.resolve(process.cwd(), 'data');
const LOG_PATH = path.join(DATA_DIR, 'self-code-log.txt');
const PATCH_DIR = path.join(DATA_DIR, 'self-code-patches');

async function ensureLog() {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    await fs.access(LOG_PATH);
  } catch (_) {
    await fs.writeFile(LOG_PATH, '', 'utf8');
  }
}

async function ensurePatchDir() {
  await fs.mkdir(PATCH_DIR, { recursive: true });
}

async function appendSelfCode(message) {
  await ensureLog();
  const entry = `[${new Date().toISOString()}] ${message}\n`;
  await fs.appendFile(LOG_PATH, entry, 'utf8');
  return { message, timestamp: new Date().toISOString(), path: LOG_PATH };
}

async function applyPatch(payload) {
  if (!payload || typeof payload.path !== 'string' || typeof payload.patch !== 'string') {
    throw new Error('path and patch required');
  }
  await ensurePatchDir();
  const safePath = payload.path.startsWith('/') ? payload.path.slice(1) : payload.path;
  const target = path.resolve(process.cwd(), safePath);
  const allowedRoot = path.resolve(process.cwd());
  if (!target.startsWith(allowedRoot)) {
    throw new Error('Invalid path');
  }
  const patchFile = path.join(PATCH_DIR, `${Date.now()}-${path.basename(safePath).replace(/[^A-Za-z0-9._-]/g, '_')}.patch`);
  await fs.writeFile(patchFile, payload.patch, 'utf8');
  let applied = false;
  let output = '';
  const looksLikeDiff = payload.patch.includes('@@') || payload.patch.startsWith('diff ') || payload.patch.startsWith('---');
  const strict = Boolean(payload.strict);

  if (looksLikeDiff) {
    const cmds = [
      `cd ${allowedRoot} && patch -p0 < ${patchFile}`,
      `cd ${allowedRoot} && patch -p1 < ${patchFile}`
    ];
    for (const cmd of cmds) {
      try {
        const { stdout, stderr } = await execAsync(cmd);
        output = `${stdout || ''}${stderr || ''}`;
        applied = true;
        break;
      } catch (err) {
        output = err.stderr || err.stdout || err.message || '';
      }
    }
  }

  if (!applied) {
    if (looksLikeDiff && strict) {
      throw new Error(output || 'Patch apply failed');
    }
    await fs.mkdir(path.dirname(target), { recursive: true });
    await fs.writeFile(target, payload.patch, 'utf8');
    output = output || 'Patch did not look like diff; wrote content directly';
    applied = true;
  }

  return { patchFile, target, applied, output };
}

module.exports = { appendSelfCode, applyPatch };
