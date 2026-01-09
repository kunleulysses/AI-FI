const fs = require('fs/promises');
const path = require('path');

const DATA_DIR = path.resolve(process.cwd(), 'data');
const STORE_PATH = path.join(DATA_DIR, 'spiral-memory-store.json');

async function ensureStore() {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    await fs.access(STORE_PATH);
  } catch (_) {
    await fs.writeFile(STORE_PATH, JSON.stringify({ tokens: [] }, null, 2), 'utf8');
  }
}

async function readTokens() {
  await ensureStore();
  const raw = await fs.readFile(STORE_PATH, 'utf8');
  const parsed = JSON.parse(raw || '{"tokens":[]}');
  return Array.isArray(parsed.tokens) ? parsed.tokens : [];
}

async function writeToken(token) {
  if (!token || typeof token !== 'string') {
    throw new Error('token is required');
  }
  const tokens = await readTokens();
  const entry = { token, timestamp: new Date().toISOString() };
  tokens.push(entry);
  await fs.writeFile(STORE_PATH, JSON.stringify({ tokens }, null, 2), 'utf8');
  return entry;
}

async function purgeTokens(filterList = []) {
  const tokens = await readTokens();
  let remaining;
  if (Array.isArray(filterList) && filterList.length > 0) {
    const filterSet = new Set(filterList);
    remaining = tokens.filter(t => !filterSet.has(t.token));
  } else {
    remaining = [];
  }
  await fs.writeFile(STORE_PATH, JSON.stringify({ tokens: remaining }, null, 2), 'utf8');
  return remaining;
}

module.exports = {
  readTokens,
  writeToken,
  purgeTokens
};
