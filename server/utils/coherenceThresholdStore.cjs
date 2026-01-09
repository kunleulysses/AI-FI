const fs = require('fs');
const path = require('path');

const DATA_DIR = path.resolve(process.cwd(), 'data');
const STORE_PATH = path.join(DATA_DIR, 'coherence-threshold.json');
const DEFAULT_THRESHOLD = 0.6;

function ensureStore() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(STORE_PATH)) {
    fs.writeFileSync(STORE_PATH, JSON.stringify({ threshold: DEFAULT_THRESHOLD }, null, 2), 'utf8');
  }
}

function getThreshold() {
  ensureStore();
  try {
    const raw = fs.readFileSync(STORE_PATH, 'utf8');
    const parsed = JSON.parse(raw);
    const { threshold } = parsed || {};
    if (typeof threshold === 'number' && !Number.isNaN(threshold)) {
      return threshold;
    }
  } catch (_err) {
    // fall through to default
  }
  return DEFAULT_THRESHOLD;
}

function setThreshold(value) {
  ensureStore();
  const safe = typeof value === 'number' && !Number.isNaN(value) ? value : DEFAULT_THRESHOLD;
  fs.writeFileSync(STORE_PATH, JSON.stringify({ threshold: safe, timestamp: new Date().toISOString() }, null, 2), 'utf8');
  return safe;
}

function resetThreshold() {
  return setThreshold(DEFAULT_THRESHOLD);
}

module.exports = {
  getThreshold,
  setThreshold,
  resetThreshold,
  DEFAULT_THRESHOLD
};
