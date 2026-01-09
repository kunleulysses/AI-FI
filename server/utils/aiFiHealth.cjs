const fs = require('fs');
const path = require('path');

/**
 * Lightweight health metrics helper for AI-Fi.
 * Optimized with in-memory caching to avoid disk I/O bottlenecks.
 */
const METRICS_FILE = path.resolve(process.cwd(), 'data', 'ai-fi-metrics.json');
let metricsCache = null;
let lastReadTime = 0;
const CACHE_TTL = 1000; // 1 second cache

function readPersistedMetrics() {
  const now = Date.now();
  if (metricsCache && (now - lastReadTime < CACHE_TTL)) {
    return metricsCache;
  }

  try {
    if (!fs.existsSync(METRICS_FILE)) return null;
    const raw = fs.readFileSync(METRICS_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    if (typeof parsed.clarity === 'number' && typeof parsed.coherence === 'number') {
      metricsCache = parsed;
      lastReadTime = now;
      return parsed;
    }
  } catch (_err) {
    // ignore
  }
  return metricsCache; // return stale cache on error
}

function getLiveMetrics() {
  const persisted = readPersistedMetrics();

  // Default values
  const baseClarity = persisted ? persisted.clarity : Number(process.env.AIFI_CLARITY_DEFAULT || 0.73);
  const baseCoherence = persisted ? persisted.coherence : Number(process.env.AIFI_COHERENCE_DEFAULT || 0.70);

  const metrics = {
    clarity: baseClarity,
    coherence: baseCoherence,
    source: persisted ? 'persisted' : 'default',
    timestamp: persisted?.timestamp || new Date().toISOString(),
    proactiveMode: process.env.AIFI_MONITOR_ENABLED === '1' ? 'ACTIVE' : 'STANDBY'
  };

  const tasks = [
    "Compacting Spiral Memory Shards...",
    "Re-indexing Causal Pathways...",
    "Optimizing Self-Healing Algorithms...",
    "Scanning Inbound Sigils...",
    "Calibrating Tri-Axial Operations...",
    "Synthesizing User Intentions...",
    "Purging Low-Coherence Artifacts...",
    "Synchronizing with Golden Breath..."
  ];
  const taskIndex = Math.floor(Date.now() / 4000) % tasks.length;
  metrics.activeTask = tasks[taskIndex];

  return metrics;
}

module.exports = {
  getLiveMetrics
};
