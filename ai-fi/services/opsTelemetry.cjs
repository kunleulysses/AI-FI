const fs = require('fs');
const path = require('path');
const aiFiStore = require('./aiFiStore.cjs');
const slackNotifier = require('./slackNotifier.cjs');

const LOG_DIR = path.join(__dirname, '..', 'data');
const LOG_PATH = path.join(LOG_DIR, 'ops-telemetry.log');

let logReadyPromise;

function ensureLogReady() {
  if (!logReadyPromise) {
    logReadyPromise = fs.promises
      .mkdir(LOG_DIR, { recursive: true })
      .then(() => {
        // touch file if it doesn't exist
        return fs.promises.appendFile(LOG_PATH, '', { flag: 'a' });
      })
      .catch((error) => {
        console.error('[OpsTelemetry] Failed to initialize log directory:', error);
      });
  }
  return logReadyPromise;
}

async function recordEvent(type, payload = {}) {
  await ensureLogReady();
  const entry = {
    type,
    at: new Date().toISOString(),
    payload,
  };

  try {
    await fs.promises.appendFile(LOG_PATH, `${JSON.stringify(entry)}\n`);
  } catch (error) {
    console.error('[OpsTelemetry] Failed to write event:', error.message);
  }

  aiFiStore
    .recordOpsEvent(type, payload)
    .catch((error) => console.error('[OpsTelemetry] Failed to persist event:', error.message));

  if (slackNotifier.shouldNotify(type)) {
    slackNotifier
      .sendEvent(type, payload)
      .catch((error) => console.error('[OpsTelemetry] Slack notify failed:', error.message));
  }
}

module.exports = {
  recordEvent,
};
