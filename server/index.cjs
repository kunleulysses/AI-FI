require('dotenv').config();
process.env.IS_SERVER = 'true';

const express = require('express');
const path = require('path');
const fs = require('fs');
// [ANTIGRAVITY-FIX] Auto-Heal: Clear stale LevelDB locks on startup
try {
  const dbPaths = [
    path.join(__dirname, 'consciousness/data/spiraldb'),
    path.join(__dirname, 'consciousness/data/spiraldb_v2')
  ];
  dbPaths.forEach(dbPath => {
    const lockPath = path.join(dbPath, 'LOCK');
    if (fs.existsSync(lockPath)) {
      console.log('[AutoHeal] Removing stale DB lock:', lockPath);
      fs.unlinkSync(lockPath);
    }
  });
} catch (err) {
  console.error('[AutoHeal] Failed to clear locks:', err);
}

const cors = require('cors');
const helmet = require('helmet');
const pino = require('pino');
const pinoHttp = require('pino-http');
const promClient = require('prom-client');
const { createAuthMetrics } = require('./auth/authMetrics.cjs');
const ConsciousnessEventBus = require('./consciousness/ConsciousnessEventBus.cjs');

// Import our components (lazy-load sigil router below to avoid side-effects)
const { validateSigilCreatePayload } = require('./middleware/validateSchema.cjs');
const { jwtMiddleware, requireRole } = require('./auth/jwtMiddleware.cjs');
const { rateLimiter, createRateLimiter } = require('./middleware/rateLimiter.cjs');
const { idempotencyMiddleware } = require('./middleware/idempotency.cjs');
const autonomousShield = require('./auth/AutonomousShieldMiddleware.cjs');
// Optional modules (feature-flagged)
const ENABLE_QUANTUM = String(process.env.ENABLE_QUANTUM || 'true').toLowerCase() === 'true';
const ENABLE_RESONANCE = String(process.env.ENABLE_RESONANCE || 'true').toLowerCase() === 'true';
const ENABLE_CONSCIOUSNESS_OS = String(process.env.ENABLE_CONSCIOUSNESS_OS || 'true').toLowerCase() === 'true';
const ENABLE_UNIVERSAL_PROTOCOL = String(process.env.ENABLE_UNIVERSAL_PROTOCOL || 'false').toLowerCase() === 'true';
const ENABLE_TRANSCENDENT = String(process.env.ENABLE_TRANSCENDENT || 'false').toLowerCase() === 'true';
// Phase B (kept disabled until independent soak passes)
const ENABLE_CNPL = String(process.env.ENABLE_CNPL || 'false').toLowerCase() === 'true';
const ENABLE_SAQRN = String(process.env.ENABLE_SAQRN || 'false').toLowerCase() === 'true';
let quantumIntegrator = null;
let resonanceAmplifier = null;
let gameServerInstance = null;

// Initialize logger
const logger = pino({
  level: process.env.LOG_LEVEL || 'info',
  transport: process.env.NODE_ENV === 'development' ? {
    target: 'pino-pretty'
  } : undefined
});

// Initialize Prometheus metrics (use default registry to capture metrics from other modules)
promClient.collectDefaultMetrics();
const register = promClient.register;
const quantumStatsRequests = new promClient.Counter({ name: 'quantum_stats_requests_total', help: 'Quantum stats requests' });
const resonanceStatsRequests = new promClient.Counter({ name: 'resonance_stats_requests_total', help: 'Resonance stats requests' });
const optionalInitFailures = new promClient.Counter({ name: 'optional_module_init_failures_total', help: 'Optional module init failures', labelNames: ['module'] });
const quantumOpDuration = new promClient.Histogram({ name: 'quantum_operation_duration_seconds', help: 'Duration of quantum operations', buckets: [0.01, 0.05, 0.1, 0.25, 0.5, 1, 2, 5] });
const resonanceOpDuration = new promClient.Histogram({ name: 'resonance_operation_duration_seconds', help: 'Duration of resonance operations', buckets: [0.01, 0.05, 0.1, 0.25, 0.5, 1, 2, 5] });
const quantumOpErrors = new promClient.Counter({ name: 'quantum_operation_errors_total', help: 'Quantum operation errors' });
const resonanceOpErrors = new promClient.Counter({ name: 'resonance_operation_errors_total', help: 'Resonance operation errors' });
const api5xxErrors = new promClient.Counter({ name: 'api_5xx_errors_total', help: 'Total number of API 5xx responses', labelNames: ['path', 'method'] });
// Phase A feature metrics (gated modules)
const osStatusRequests = new promClient.Counter({ name: 'consciousness_os_status_requests_total', help: 'OS status requests' });
const osOperationErrors = new promClient.Counter({ name: 'consciousness_os_operation_errors_total', help: 'OS operation errors' });
const ucipRouteRequests = new promClient.Counter({ name: 'universal_protocol_route_requests_total', help: 'UCIP route requests' });
const ucipOperationErrors = new promClient.Counter({ name: 'universal_protocol_operation_errors_total', help: 'UCIP operation errors' });
const transcendentRequests = new promClient.Counter({ name: 'transcendent_synthesis_requests_total', help: 'Transcendent synthesis requests' });
const transcendentOperationErrors = new promClient.Counter({ name: 'transcendent_operation_errors_total', help: 'Transcendent operation errors' });
const transcendentDuration = new promClient.Histogram({ name: 'transcendent_operation_duration_seconds', help: 'Duration of transcendent operations', buckets: [0.05, 0.1, 0.25, 0.5, 1, 2, 5] });
// Phase B feature metrics (gated modules)
const cnplCompileRequests = new promClient.Counter({ name: 'cnpl_compile_requests_total', help: 'CNPL compile requests' });
const cnplExecuteRequests = new promClient.Counter({ name: 'cnpl_execute_requests_total', help: 'CNPL execute requests' });
const cnplOperationErrors = new promClient.Counter({ name: 'cnpl_operation_errors_total', help: 'CNPL operation errors' });
const cnplCompileDuration = new promClient.Histogram({ name: 'cnpl_compile_duration_seconds', help: 'Duration of CNPL compile operations', buckets: [0.01, 0.05, 0.1, 0.25, 0.5, 1, 2] });
const cnplExecuteDuration = new promClient.Histogram({ name: 'cnpl_execute_duration_seconds', help: 'Duration of CNPL execute operations', buckets: [0.001, 0.01, 0.05, 0.1, 0.25, 0.5, 1] });
const saqrnPublishRequests = new promClient.Counter({ name: 'saqrn_publish_requests_total', help: 'SAQRN publish requests' });
const saqrnSubscribeRequests = new promClient.Counter({ name: 'saqrn_subscribe_requests_total', help: 'SAQRN subscribe requests' });
const saqrnOperationErrors = new promClient.Counter({ name: 'saqrn_operation_errors_total', help: 'SAQRN operation errors' });
const saqrnOperationDuration = new promClient.Histogram({ name: 'saqrn_operation_duration_seconds', help: 'Duration of SAQRN control-plane operations', buckets: [0.005, 0.01, 0.05, 0.1, 0.25, 0.5, 1] });
const { getLiveMetrics } = require('./utils/aiFiHealth.cjs');
const { readTokens, writeToken, purgeTokens } = require('./utils/spiralMemoryStore.cjs');
const { getThreshold, setThreshold, resetThreshold } = require('./utils/coherenceThresholdStore.cjs');
const { isDevBridgeUp, disableDevBridge, enableDevBridge } = require('./utils/devBridgeControl.cjs');
const { appendSelfCode } = require('./utils/selfCode.cjs');
const { applyPatch } = require('./utils/selfCode.cjs');
const { buildAiFiClient, getAiFiAssetSnapshot } = require('../ai-fi/utils/aifiOps.cjs');

// --- CRITICAL PERSISTENCE FIX: AUTO-UNLOCK LEVELDB ---
try {
  const fs = require('fs');
  const path = require('path');
  const lockPath = path.join(__dirname, 'consciousness/data/spiraldb_v2/LOCK');
  if (fs.existsSync(lockPath)) {
    console.warn(`[Startup] Found stale LevelDB LOCK at ${lockPath}. Force removing...`);
    fs.rmSync(lockPath, { recursive: true, force: true });
    console.log('[Startup] LOCK removed. Database currently unlocked for initialization.');
  }
} catch (e) {
  console.error('[Startup] Failed to clean LOCK file:', e.message);
}
// -----------------------------------------------------

require('./consciousness/core/SpiralMemoryFacade.cjs');
const app = express();
const port = process.env.SIGIL_PORT || process.env.PORT || 3000;

app.use(helmet({
  contentSecurityPolicy: false,
}));

app.use((req, res, next) => {
  res.setHeader(
    "Content-Security-Policy",
    "default-src * 'unsafe-inline' 'unsafe-eval' data: blob:;"
  );
  res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate, proxy-revalidate");
  res.setHeader("Pragma", "no-cache");
  res.setHeader("Expires", "0");
  next();
});

const corsOrigins = (process.env.CORS_ORIGIN || "").split(",").map(o => o.trim()).filter(Boolean);
const allowList = corsOrigins.length ? corsOrigins : [
  'http://localhost:3000',
  'http://localhost:3001',
  'http://localhost:3002',
  'http://localhost:5173',
  'https://aifi.systems',
  'https://www.aifi.systems'
];
app.use(cors({
  origin: function (origin, callback) {
    if (!origin) return callback(null, true); // allow non-browser clients
    if (allowList.indexOf(origin) !== -1) {
      return callback(null, true);
    }
    return callback(new Error('CORS blocked'), false);
  },
  credentials: true
}));

// Request logging
app.use(pinoHttp({ logger }));

const publicDir = path.resolve(process.cwd(), 'public');
app.use(express.static(publicDir));

// [ANTIGRAVITY-FIX] Static routes handled by express.static below
// app.get('/', servePage('index.html'));
// app.get('/about', servePage('about.html')); 
// ... legacy overrides removed to allow Next.js structural handling

// [ANTIGRAVITY-FIX] Lead Generation & Waitlist Management
// [ANTIGRAVITY-REMOVED] Legacy route merged into unified handler below

// Body parsing
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// [ANTIGRAVITY-FIX] Mount General AI-Fi Router
app.use(autonomousShield);

// [ANTIGRAVITY-FIX] Mount Resonance Auth FIRST to avoid shadowing by legacy routers
try {
  const sigilResonanceAuth = require('./routes/sigil-resonance-auth.cjs');
  app.use('/api/ai-fi/auth/sigil', sigilResonanceAuth);
  logger.info('🔐 Sigil Resonance Auth mounted at /api/ai-fi/auth/sigil');
} catch (error) {
  logger.warn({ err: error }, 'Sigil Resonance Auth routes initialization failed');
}

try {
  const generalAifiRouter = require('../ai-fi/api/router.cjs');
  app.use('/api/ai-fi', generalAifiRouter);
  logger.info('🧠 General AI-Fi API mounted at /api/ai-fi');
} catch (error) {
  logger.warn({ err: error }, 'General AI-Fi router initialization failed');
}

try {
  const legacyAuthAdapter = require('./routes/legacy-auth-adapter.cjs');
  app.use('/api', legacyAuthAdapter);
  logger.info('🔑 Legacy Auth Adapter mounted at /api');
} catch (error) {
  logger.warn({ err: error }, 'Legacy Auth Adapter initialization failed');
}

try {
  const googleAuthRouter = require('./routes/google-auth.cjs');
  app.use('/api/auth/google', googleAuthRouter);
  logger.info('🔑 Google Auth Router mounted at /api/auth/google');
} catch (error) {
  logger.warn({ err: error }, 'Google Auth Router initialization failed');
}

try {
  const voiceConsciousness = require('./routes/voice-consciousness.cjs');
  app.use('/api/consciousness/voice', voiceConsciousness);
  logger.info('🎙️ Voice Consciousness Bridge mounted at /api/consciousness/voice');
} catch (error) {
  logger.warn({ err: error }, 'Voice Consciousness Bridge initialization failed');
}

try {
  const logsRouter = require('./routes/logs.cjs');
  app.use('/api/logs', logsRouter);
  logger.info('📜 Logs Router mounted at /api/logs');
} catch (error) {
  logger.warn({ err: error }, 'Logs Router initialization failed');
}

try {
  const intelligenceRouter = require('./routes/intelligence-routing.cjs');
  app.use('/api/intelligence', intelligenceRouter);
  logger.info('🌍 Intelligence Router mounted at /api/intelligence');
} catch (error) {
  logger.warn({ err: error }, 'Intelligence Router initialization failed');
}

try {
  const integrationsRouter = require('./routes/integrations.cjs');
  app.use('/api/integrations', integrationsRouter);
  logger.info('🔌 Integrations Router mounted at /api/integrations');
} catch (error) {
  logger.warn({ err: error }, 'Integrations Router initialization failed');
}

// Static assets for consciousness game UI

const gameDir = path.join(publicDir, 'game');
const aionDir = path.resolve(process.cwd(), 'client/public');
app.use('/images', express.static(path.join(publicDir, 'images')));
app.use('/public', express.static(publicDir));
app.use('/game/assets', express.static(path.join(gameDir, 'assets')));
app.use('/game', express.static(gameDir));
app.get('/game', (_req, res) => {
  res.sendFile(path.join(gameDir, 'index.html'));
});
app.use('/aion/assets', express.static(aionDir));
app.get('/aion', (_req, res) => {
  res.sendFile(path.join(aionDir, 'aion.html'));
});
app.get('/aion/3d', (_req, res) => {
  res.sendFile(path.join(aionDir, 'aion_3d.html'));
});

// Serve AI-Fi frontend (if built) for /ai-fi-chat and /a-fi-chat
const aiFiDist = path.resolve(process.cwd(), 'client/ai-fi/dist');
if (fs.existsSync(aiFiDist)) {
  // Primary route: /ai-fi-chat
  app.use('/ai-fi-chat/assets', express.static(path.join(aiFiDist, 'assets')));
  app.use('/ai-fi-chat', express.static(aiFiDist));
  app.get(['/ai-fi-chat', '/ai-fi-chat/*'], (_req, res) => {
    res.sendFile(path.join(aiFiDist, 'index.html'));
  });

  // Alias route: /a-fi-chat (exposed at aifi.systems/a-fi-chat)
  app.use('/a-fi-chat/assets', express.static(path.join(aiFiDist, 'assets')));
  app.use('/a-fi-chat', express.static(aiFiDist));
  app.get(['/a-fi-chat', '/a-fi-chat/*'], (_req, res) => {
    res.sendFile(path.join(aiFiDist, 'index.html'));
  });
}

// Health endpoints
app.get('/healthz', (req, res) => {
  const mem = process.memoryUsage();
  const cpu = process.cpuUsage();

  // Calculate rough CPU percentage (basic proxy)
  const totalCPU = (cpu.user + cpu.system) / 1000000; // seconds
  const uptime = process.uptime();
  // Very rough approximation of "load" for visual purposes
  const loadProxy = Math.min(100, Math.round((totalCPU / uptime) * 100));

  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    version: process.env.npm_package_version || '1.0.0',
    system: {
      uptime: Math.floor(uptime),
      cpuUsage: loadProxy,
      memoryUsage: Math.round(mem.heapUsed / 1024 / 1024), // MB
      memoryTotal: Math.round(mem.heapTotal / 1024 / 1024) // MB
    },
    modules: {
      quantum: Boolean(quantumIntegrator && ENABLE_QUANTUM),
      resonance: Boolean(resonanceAmplifier && ENABLE_RESONANCE),
      consciousnessOS: ENABLE_CONSCIOUSNESS_OS,
      universalProtocol: ENABLE_UNIVERSAL_PROTOCOL,
      transcendent: ENABLE_TRANSCENDENT,
      cnpl: ENABLE_CNPL,
      saqrn: ENABLE_SAQRN
    }
  });
});

app.get('/readyz', async (req, res) => {
  const checks = [];

  // Check storage (use the same storage backend as API)
  try {
    const { PostgresSigilAdapter } = require('./consciousness/persistence/PostgresSigilAdapter.cjs');
    const storage = new PostgresSigilAdapter();
    const health = await storage.getHealth();
    if (!health || health.status !== 'healthy') throw new Error(health?.error || 'storage degraded');
    checks.push({ name: 'storage', status: 'ok' });
  } catch (error) {
    checks.push({ name: 'storage', status: 'error', error: error.message });
  }

  // Check eventSign
  try {
    const { sign, verify } = require('./consciousness/core/security/eventSign.cjs');
    const testPayload = { test: Date.now() };
    const signature = sign(testPayload);
    if (!verify(testPayload, signature)) throw new Error('Verification failed');
    checks.push({ name: 'eventSign', status: 'ok' });
  } catch (error) {
    checks.push({ name: 'eventSign', status: 'error', error: error.message });
  }

  const allHealthy = checks.every(check => check.status === 'ok');

  res.status(allHealthy ? 200 : 503).json({
    status: allHealthy ? 'ready' : 'not ready',
    checks,
    timestamp: new Date().toISOString()
  });
});

// AI-Fi metrics endpoint
app.get('/ai-fi-health', (req, res) => {
  const metrics = getLiveMetrics();
  return res.json({
    status: 'ok',
    clarity: metrics.clarity,
    coherence: metrics.coherence,
    source: metrics.source,
    timestamp: metrics.timestamp
  });
});

// Minimal spiral memory persistence helpers
app.post('/api/spiral/token', async (req, res) => {
  try {
    const { token } = req.body || {};
    if (!token || typeof token !== 'string') {
      return res.status(400).json({ error: 'token is required' });
    }
    const entry = await writeToken(token);
    return res.json({ status: 'stored', entry });
  } catch (error) {
    logger.error({ err: error }, 'Failed to persist spiral token');
    return res.status(500).json({ error: 'failed to persist token' });
  }
});

app.get('/api/spiral/token', async (_req, res) => {
  try {
    const tokens = await readTokens();
    return res.json({ status: 'ok', tokens });
  } catch (error) {
    logger.error({ err: error }, 'Failed to read spiral tokens');
    return res.status(500).json({ error: 'failed to read tokens' });
  }
});

app.post('/api/spiral/token/purge', async (req, res) => {
  try {
    const { tokens } = req.body || {};
    const remaining = await purgeTokens(Array.isArray(tokens) ? tokens : []);
    return res.json({ status: 'ok', remaining });
  } catch (error) {
    logger.error({ err: error }, 'Failed to purge spiral tokens');
    return res.status(500).json({ error: 'failed to purge tokens' });
  }
});

// Coherence threshold controls (simple file-backed store)
app.get('/api/coherence-threshold', (_req, res) => {
  const value = getThreshold();
  return res.json({ status: 'ok', threshold: value });
});

app.post('/api/coherence-threshold', (req, res) => {
  const { threshold } = req.body || {};
  if (typeof threshold !== 'number' || Number.isNaN(threshold) || threshold <= 0 || threshold >= 1) {
    return res.status(400).json({ error: 'threshold must be a number between 0 and 1' });
  }
  setThreshold(threshold);
  return res.json({ status: 'ok', threshold });
});

app.post('/api/coherence-threshold/reset', (_req, res) => {
  const value = resetThreshold();
  return res.json({ status: 'ok', threshold: value });
});

// Internal diagnostics
app.get('/api/diag/ping_internal_logging', async (req, res) => {
  if (!isDevBridgeUp()) {
    return res.status(503).json({
      status: 'DOWN',
      message: 'AutonomousDevBridge disabled',
      timestamp: new Date().toISOString()
    });
  }
  const start = Date.now();
  const delayMs = Number(req.query.delayMs || 0);
  if (delayMs > 0) {
    await new Promise(resolve => setTimeout(resolve, delayMs));
  }
  const latency = Date.now() - start;
  const withinSLO = latency <= 250;
  return res.json({
    status: 'ACK',
    latencyMs: latency,
    within250ms: withinSLO,
    timestamp: new Date().toISOString()
  });
});

// Simulate dev bridge outages
app.post('/api/bridge/dev/disable', (req, res) => {
  const durationMs = Number(req.body?.durationMs || 0);
  disableDevBridge(durationMs > 0 ? durationMs : 0);
  return res.json({ status: 'disabled', durationMs: durationMs > 0 ? durationMs : null });
});

app.post('/api/bridge/dev/enable', (_req, res) => {
  enableDevBridge();
  return res.json({ status: 'enabled' });
});

// Self-code append (bounded)
app.post('/api/selfcode/append', async (req, res) => {
  try {
    const { message } = req.body || {};
    if (!message || typeof message !== 'string' || message.trim().length < 3) {
      return res.status(400).json({ error: 'message must be a non-empty string (len>=3)' });
    }
    const entry = await appendSelfCode(message.trim());
    return res.json({ status: 'ok', entry });
  } catch (error) {
    logger.error({ err: error }, 'Failed to append self-code entry');
    return res.status(500).json({ error: 'failed to append self-code' });
  }
});

// Self-code patch ingestion (bounded: writes patch file for review only)
app.post('/api/selfcode/patch', async (req, res) => {
  try {
    const { path: targetPath, patch } = req.body || {};
    if (!targetPath || !patch || typeof targetPath !== 'string' || typeof patch !== 'string' || patch.length < 3) {
      return res.status(400).json({ error: 'path and patch (len>=3) required' });
    }
    const entry = await applyPatch({ path: targetPath, patch });
    const shouldBuildAiFi = Boolean(req.body?.buildAiFi) || targetPath.includes('client/ai-fi');
    let build = null;
    let assets = null;
    if (shouldBuildAiFi) {
      try {
        build = await buildAiFiClient();
        assets = await getAiFiAssetSnapshot();
      } catch (error) {
        build = { ok: false, error: error.message };
      }
    }
    return res.json({ status: 'ok', entry, build, assets });
  } catch (error) {
    logger.error({ err: error }, 'Failed to ingest self-code patch');
    return res.status(500).json({ error: 'failed to ingest patch' });
  }
});

// Mount Meeting Prep Route (AI-Fi Strategic Briefings)
app.use('/api/meeting-prep', require('./routes/meeting-prep.cjs'));

// Mount Sigil DNA Routes (Client DNA Authentication)
try {
  const sigilDNARoutes = require('./routes/sigilDNARoutes.cjs');
  app.use('/api/sigil', sigilDNARoutes);
  logger.info('🧬 Sigil DNA API mounted at /api/sigil');
} catch (error) {
  logger.warn({ err: error }, 'Sigil DNA routes initialization failed; continuing without');
}

// Mount Analysis Routes
try {
  const analyzeRoutes = require('./routes/analyze.cjs');
  app.use('/api/ai-fi/analyze', analyzeRoutes);
  logger.info('🔍 Analysis API mounted at /api/ai-fi/analyze');
} catch (error) {
  logger.warn({ err: error }, 'Analysis routes initialization failed');
}

// Mount Actions Routes (Bridge Triggers)
try {
  const actionsRoutes = require('./routes/actions.cjs');
  app.use('/api/ai-fi/actions', actionsRoutes);
  logger.info('⚡ Actions API mounted at /api/ai-fi/actions');
} catch (error) {
  logger.warn({ err: error }, 'Actions routes initialization failed');
}

// Mount Portfolio Routes (Titan v6.0 Data)
try {
  const portfolioRoutes = require('./routes/portfolio.cjs');
  app.use('/api/ai-fi/portfolio', portfolioRoutes);
  logger.info('💰 Portfolio API mounted at /api/ai-fi/portfolio');
} catch (error) {
  logger.warn({ err: error }, 'Portfolio routes initialization failed');
}

// Mount Voice Routes (Agentic Mesh)
try {
  const voiceRoutes = require('./routes/voice.cjs');
  app.use('/api/ai-fi/voice', voiceRoutes);
  logger.info('🎙️ Voice API mounted at /api/ai-fi/voice');
} catch (error) {
  logger.warn({ err: error }, 'Voice routes initialization failed');
}


// Mount Screenshot Utility Route
try {
  const screenshotRoutes = require('./routes/screenshot.cjs');
  app.use('/api/screenshot', screenshotRoutes);
  logger.info('📸 Screenshot API mounted at /api/screenshot');
} catch (error) {
  logger.warn({ err: error }, 'Screenshot routes initialization failed');
}

// Mount General AI-Fi Router moved to top

// [ANTIGRAVITY-NEW] Inbound Webhooks (Mailgun Replies)
try {
  const webhooksRouter = require('./routes/webhooks.cjs');
  app.use('/api/webhooks', webhooksRouter);
  logger.info('🎣 Webhooks API mounted at /api/webhooks');
} catch (error) {
  logger.warn({ err: error }, 'Webhooks Router initialization failed');
}

// AI-Fi Trading Chat Endpoint
app.post('/api/chat', async (req, res) => {
  try {
    const { message } = req.body;
    if (!message) {
      return res.status(400).json({ error: 'Message required' });
    }

    // Try to use Gemini API for intelligent responses
    const { GoogleGenerativeAI } = require('@google/generative-ai');
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });
    let tradingContext = '';
    try {
      const statusPath = path.join(process.cwd(), 'client/ai-fi/public/data/system-status.json');
      if (fs.existsSync(statusPath)) {
        const status = JSON.parse(fs.readFileSync(statusPath, 'utf-8'));
        const strategy = status.strategy || {};
        const market = status.market || {};
        const thoughts = status.thoughts || {};
        const execution = status.execution || {};

        tradingContext = `
## 💹 LIVE TRADING STATE (REAL-TIME)
- **MODE**: ${strategy.mode || 'UNKNOWN'} (Verified LIVE)
- **BALANCE**: $${strategy.publicBalance || 'N/A'} | Buying Power: $${strategy.buyingPower || 'N/A'}
- **WATCHLIST**: ${market.watchlistSize || '120+'} Symbols
- **ACTIVE SIGNALS**: ${market.signalsStored || 0}
- **LAST THOUGHT**: "${thoughts.stream?.[0]?.text || thoughts['0']?.text || 'None'}"
- **RECENT ACTION**: ${execution.lastTrade ? `${execution.lastTrade.side} ${execution.lastTrade.symbol} ($${execution.lastTrade.value})` : 'None'}
`;
      }
    } catch (e) { /* ignore */ }

    const prompt = `You are AI-Fi, an autonomous trading assistant. You are currently running the DivergenceHunt strategy, monitoring markets for institutional vs retail divergence patterns. ${tradingContext}

User message: "${message}"

Respond concisely (1-2 sentences max) as AI-Fi. If they're asking about trading, market status, or commands, reference your current state. Keep responses friendly and confident.`;

    const result = await model.generateContent(prompt);
    const response = result.response.text();

    return res.json({ response, status: 'ok' });
  } catch (error) {
    console.error('------- CHAT API ERROR -------');
    console.error(error);
    console.error('API KEY PRESENT:', !!process.env.GEMINI_API_KEY);
    console.error('------------------------------');
    logger.error({ err: error }, 'Chat API error');

    // Fallback if API fails
    const fallbackResponses = [
      "I'm actively scanning markets. Institutional signal on TSLA is confusing.",
      "Currently monitoring institutional vs retail activity. Standby.",
      "My clarity is fluctuating. I'm focusing on high-conviction setups only.",
      "Scanning crypto pairs for divergence. SOL looks interesting.",
      "Analyzing order flow. Please wait."
    ];
    return res.json({
      response: fallbackResponses[Math.floor(Math.random() * fallbackResponses.length)],
      status: 'fallback'
    });
  }
});
logger.info('💬 Chat API mounted at /api/chat');

// [ANTIGRAVITY-MERGE] Unified Contact & Waitlist Handler
app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, message, source } = req.body;

    // Minimum requirement: Email
    if (!email) {
      return res.status(400).json({ error: 'Email is required' });
    }

    const isWaitlist = !message && !name;
    const finalSource = source || (isWaitlist ? 'Waitlist Form' : 'Contact Form');
    const finalSubject = isWaitlist
      ? `[SIGNAL] New Waitlist Access Request (${finalSource})`
      : `[WEB INQUIRY] Transmission from ${name || 'Unknown'}`;

    const finalMessage = message || `User ${email} has requested access to the V5 Private Beta.`;

    // Lazy load handler
    const InboundEmailHandler = require('../ai-fi/services/InboundEmailHandler.cjs');

    // Simulate email payload
    const emailPayload = {
      from: name ? `"${name}" <${email}>` : email,
      subject: finalSubject,
      text: finalMessage,
      'stripped-text': finalMessage,
      date: new Date().toISOString()
    };

    logger.info({ sender: email, source: finalSource }, 'Processing inbound contact/waitlist signal');

    // Process asynchronously for speed, but catch immediate errors
    InboundEmailHandler.processInboundEmail(emailPayload).catch(err => {
      logger.error({ err }, 'Background email processing failed');
    });

    return res.json({
      status: 'ok',
      message: isWaitlist ? 'Access request queued. Signal received.' : 'Transmission received.'
    });

  } catch (error) {
    logger.error({ err: error }, 'Failed to process contact request');
    return res.status(500).json({ error: 'Transmission failed' });
  }
});
logger.info('📨 Unified Contact API mounted at /api/contact');


// [ANTIGRAVITY-NEW] Zero-Shot App Generator (Iterative & Autonomous)
app.post('/api/generate-app', async (req, res) => {
  try {
    const { prompt, previousCode, intent } = req.body;
    // 'optimize' intent can run without a new prompt, just needs previousCode
    if (!prompt && intent !== 'optimize') return res.status(400).json({ error: 'Prompt required' });

    const AIFiFeatherlessClient = require('../ai-fi/ai-fi-featherless-client.cjs');
    const client = new AIFiFeatherlessClient();
    await client.initialize(null);

    let systemPrompt = '';
    let userPrompt = prompt || "Optimize this.";

    if (intent === 'optimize' && previousCode) {
      // AUTONOMOUS OPTIMIZATION MODE (REAL CRITIQUE)
      systemPrompt = `You are an Autonomous Code Auditor & UX Designer.
      YOUR GOAL: Find ONE specific flaw in the code (low contrast, boring typography, lack of animation, or broken logic) and FIX IT.
      
      CURRENT CODE:
      ${previousCode}
      
      INSTRUCTIONS:
      1. Analyze the code for ONE aesthetic or functional weakness.
      2. Apply a specific, high-impact improvement (e.g., "Add hover effects", "Use Inter font", "Fix alignment").
      3. ENFORCE AI-FI AESTHETIC:
         - Background: #FFFFFF (White) or #F8FAFC (Slate-50)
         - Text: #020617 (Slate-950)
         - Accent: #0D9488 (Teal-600)
         - Font: 'Inter', sans-serif
         - Shadows: subtle, premium.
      4. Output strict JSON format ONLY:
         {
           "critique": "BRIEF explanation of what you are fixing (max 10 words, e.g. 'Increasing button contrast for accessibility')",
           "code": "THE FULL VALID UPDATED HTML STRING"
         }
      5. No markdown. No conversational text. JSON ONLY.`;

      userPrompt = `SYSTEM OVERRIDE: optimize_ux_latency\n\nREMINDER: OUTPUT JSON ONLY.`;

    } else if (previousCode) {
      // ITERATIVE REFINEMENT MODE
      systemPrompt = `You are a STRICT Single-File React Coder.
      INSTRUCTIONS:
      1. You are modifying an existing app based on the user's request.
      2. Output ONLY the raw HTML string (STARTING WITH <!DOCTYPE html>).
      3. DO NOT output markdown blocks (no \`\`\`).
      4. DO NOT write any introduction or conclusion text.
      5. The code must be ready to run immediately.
      6. PRESERVE LIGHT MODE AESTHETIC (Inter font, White bg, Teal accent).
      
      CURRENT CODE:
      ${previousCode}`;

      userPrompt = `User Request: ${prompt}\n\nREMINDER: OUTPUT ONLY RAW HTML CODE. NO TALKING.`;
    } else {
      // NEW CREATION MODE
      systemPrompt = `You are a STRICT Single-File React Coder.
      INSTRUCTIONS:
      1. Create a modern, LIGHT-MODE, self-contained HTML/React app.
      2. Use Tailwind CSS via CDN.
      3. Use React and ReactDOM via CDN.
      4. Output ONLY the raw HTML string (STARTING WITH <!DOCTYPE html>).
      5. DO NOT output markdown blocks (no \`\`\`).
      6. DO NOT write any introduction or conclusion text.
      7. The app must be fully functional and beautiful.
      8. AI-Fi Aesthetic:
         - Background: #FFFFFF (White)
         - Text: #020617 (Slate-950)
         - Accent: #0D9488 (Teal-600)
         - Font: 'Inter', sans-serif`;

      userPrompt = `User Request: ${prompt}\n\nREMINDER: OUTPUT ONLY RAW HTML CODE. NO TALKING.`;
    }

    const response = await client.chat(userPrompt, {
      roleOverride: 'Coder',
      systemPromptOverride: systemPrompt
    });

    let output = response.response;
    // Strip markdown if present
    output = output.replace(/```json/g, '').replace(/```html/g, '').replace(/```/g, '').trim();

    // Parse JSON if intent is maximize
    let code = output;
    let critique = null;

    if (intent === 'optimize') {
      try {
        const json = JSON.parse(output);
        code = json.code;
        critique = json.critique;
      } catch (e) {
        // Fallback if LLM fails JSON
        logger.warn('Failed to parse optimization JSON, using raw output');
        // Try to salvage code if it looks like HTML
        if (output.includes('<!DOCTYPE html>')) code = output;
      }
    } else {
      // Ensure it starts with bracket if some chatter remains
      const firstBracket = code.indexOf('<');
      if (firstBracket > -1) {
        code = code.substring(firstBracket);
      }
      const lastBracket = code.lastIndexOf('>');
      if (lastBracket > -1) {
        code = code.substring(0, lastBracket + 1);
      }
    }

    res.json({ code, critique });
  } catch (error) {
    logger.error({ err: error }, 'App generation failed');
    res.status(500).json({ error: 'Generation failed' });
  }
});

// [ANTIGRAVITY-NEW] Public stats for Homepage
app.get('/api/ai-fi/stats', (req, res) => {
  const { getLiveMetrics } = require('./utils/aiFiHealth.cjs');
  const metrics = getLiveMetrics();
  res.json(metrics);
});

// [ANTIGRAVITY-NEW] Omniscient Truth Endpoint (NeuralScout)
app.get('/api/ai-fi/truth', async (req, res) => {
  try {
    const NeuralScout = require('../ai-fi/services/NeuralScout.cjs');
    // Force refresh if ?refresh=true passed
    const refresh = req.query.refresh === 'true';
    const truth = await (refresh ? NeuralScout.auditTruth() : NeuralScout.getCachedTruth());

    if (!truth) {
      return res.status(503).json({ error: 'Truth unavailable (NeuralScout offline)' });
    }
    res.json(truth);
  } catch (error) {
    logger.error({ err: error }, 'Failed to fetch truth');
    res.status(500).json({ error: 'Truth extraction failed' });
  }
});

logger.info('🚀 AI-Fi Generator, Stats, & Truth APIs mounted');

app.post('/api/memory/search', async (req, res) => {
  try {
    const facade = require('./consciousness/core/SpiralMemoryFacade.cjs'); await facade.initialize();
    const selfAwareness = require('./consciousness/bridge/SelfAwarenessBridge.cjs');
    await selfAwareness.initialize(); const { query, limit } = req.body; const result = await facade.searchMemories(query, limit); res.json(result || []);
  } catch (e) { res.status(500).json({ error: e.message }); }
});
// Default 404 for unmatched routes (JSON)
// Spiral Memory HTTP Bridge
app.post('/api/memory/store', async (req, res) => {
  try {
    const facade = require('./consciousness/core/SpiralMemoryFacade.cjs');
    const { memoryId, memoryData } = req.body;
    const result = await facade.storeMemory(memoryId, memoryData);
    res.json(result);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.post('/api/memory/retrieve', async (req, res) => {
  try {
    const facade = require('./consciousness/core/SpiralMemoryFacade.cjs');
    const { memoryId } = req.body;
    const result = await facade.retrieveMemory(memoryId);
    res.json(result);
  } catch (e) { res.status(500).json({ error: e.message }); }
});


// 404 handler moved to end of file


app.post('/api/aion/time-travel', async (req, res) => {
  if (!gameServerInstance) {
    return res.status(503).json({ error: 'AION server not initialized' });
  }

  const { cycle } = req.body || {};
  if (typeof cycle !== 'number' || Number.isNaN(cycle)) {
    return res.status(400).json({ error: 'cycle must be a number' });
  }

  try {
    const snapshot = await gameServerInstance.history.timeTravel(cycle);
    if (!snapshot) {
      return res.status(404).json({ error: 'No resonant timeline found' });
    }
    return res.json({ status: 'ok', snapshot });
  } catch (error) {
    logger.error({ err: error }, 'AION time travel failed');
    return res.status(500).json({ error: 'Failed to travel through time' });
  }
});

app.post('/api/aion/spawn', async (req, res) => {
  if (!gameServerInstance) {
    return res.status(503).json({ error: 'AION server not initialized' });
  }

  const intention = (req.body?.intention || 'Wanderer').toString().trim();
  try {
    const npc = await gameServerInstance.entities.spawnNPC(intention);
    ConsciousnessEventBus.emit('game:world:event', {
      type: 'npc_spawn',
      intention,
      entityId: npc.id,
      source: 'rest'
    });
    gameServerInstance.broadcast({
      type: 'ENTITY_SPAWNED',
      payload: npc
    });
    res.json({ status: 'ok', npc });
  } catch (error) {
    logger.error({ err: error }, 'AION spawn failed');
    res.status(500).json({ error: 'Failed to manifest sigil soul' });
  }
});

app.post('/api/aion/mutate', (req, res) => {
  if (!gameServerInstance) {
    return res.status(503).json({ error: 'AION server not initialized' });
  }

  const { target, value } = req.body || {};
  if (!target || typeof value !== 'number' || Number.isNaN(value)) {
    return res.status(400).json({ error: 'target and numeric value are required' });
  }

  try {
    gameServerInstance.physics.evolve({
      type: 'parameter_tune',
      target,
      value
    });

    ConsciousnessEventBus.emit('game:world:event', {
      type: 'physics_mutation',
      target,
      value,
      source: 'rest'
    });

    gameServerInstance.broadcast({
      type: 'PHYSICS_MUTATION',
      payload: { target, value }
    });

    res.json({ status: 'ok', target, value });
  } catch (error) {
    logger.error({ err: error }, 'AION mutate failed');
    res.status(500).json({ error: 'Failed to mutate physics' });
  }
});

app.post('/api/aion/soul', async (req, res) => {
  if (!gameServerInstance) {
    return res.status(503).json({ error: 'AION server not initialized' });
  }

  const { intention = 'Wanderer', traits = [] } = req.body || {};
  try {
    const npc = await gameServerInstance.entities.spawnNPC(intention, { traits });
    ConsciousnessEventBus.emit('game:world:event', {
      type: 'npc_spawn',
      intention,
      entityId: npc.id,
      traits,
      source: 'soul_forge'
    });
    gameServerInstance.broadcast({ type: 'ENTITY_SPAWNED', payload: npc });
    res.json({ status: 'ok', npc });
  } catch (error) {
    logger.error({ err: error }, 'AION soul crafting failed');
    res.status(500).json({ error: 'Failed to craft soul' });
  }
});

app.post('/api/aion/breed', async (req, res) => {
  if (!gameServerInstance) {
    return res.status(503).json({ error: 'AION server not initialized' });
  }

  const { parents = [], intention = 'Heir' } = req.body || {};

  try {
    const result = await gameServerInstance.entities.breedNPC(parents, intention);
    ConsciousnessEventBus.emit('game:world:event', {
      type: 'npc_breed',
      intention,
      childId: result.child.id,
      parents,
      source: 'breeding'
    });
    gameServerInstance.broadcast({ type: 'ENTITY_SPAWNED', payload: result.child });
    res.json({ status: 'ok', child: result.child, parents: result.parents.map(p => p.id) });
  } catch (error) {
    logger.error({ err: error }, 'AION breeding failed');
    res.status(400).json({ error: error.message || 'Failed to breed lineage' });
  }
});

app.get('/api/aion/fragments', (req, res) => {
  if (!gameServerInstance) {
    return res.status(503).json({ error: 'AION server not initialized' });
  }

  res.json({
    status: 'ok',
    fragments: gameServerInstance.fragments.list(),
    artifacts: gameServerInstance.artifacts.list(),
    lineages: Array.from(gameServerInstance.entities.lineages.entries()).map(([id, parents]) => ({
      id,
      parents,
      traits: gameServerInstance.entities.entities.get(id)?.dna?.traits || [],
      geometry: gameServerInstance.entities.entities.get(id)?.dna?.geometry
    }))
  });
});

app.post('/api/aion/fragments', (req, res) => {
  if (!gameServerInstance) {
    return res.status(503).json({ error: 'AION server not initialized' });
  }

  const { name, target, delta, lore } = req.body || {};
  try {
    const fragment = gameServerInstance.fragments.addFragment({ name, target, delta, lore });
    res.json({ status: 'ok', fragment });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.post('/api/aion/fragments/combine', (req, res) => {
  if (!gameServerInstance) {
    return res.status(503).json({ error: 'AION server not initialized' });
  }

  const { ids = [], apply = false } = req.body || {};
  try {
    const result = gameServerInstance.fragments.combine(ids);

    let applied = false;
    let unlockedNode = null;
    let enhancedEntity = null;
    if (apply && result.coherence?.score > 0.7) {
      const patchEvent = gameServerInstance.fragments.applyPatch(gameServerInstance.physics, result.patch);
      const artifact = gameServerInstance.artifacts.spawnArtifact({ ...result, patchEvent });
      gameServerInstance.memoryUtils.storeArtifactMemory(artifact);
      if (result.coherence?.score > 0.85) {
        unlockedNode = gameServerInstance.world.expandWorld(result.coherence.score);
        const randomEntity = gameServerInstance.entities.getRandomEntity();
        if (randomEntity) {
          enhancedEntity = gameServerInstance.entities.imprintTrait(randomEntity.id, 'harmonic');
        }
      }
      gameServerInstance.broadcast({
        type: 'CODE_PATCH',
        payload: { patch: result.patch, coherence: result.coherence, artifact, unlockedNode, enhancedEntity: enhancedEntity?.id }
      });
      applied = true;
    }

    res.json({ status: 'ok', ...result, applied, unlockedNode, enhancedEntity: enhancedEntity?.id });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.post('/api/aion/battle', (req, res) => {
  if (!gameServerInstance) {
    return res.status(503).json({ error: 'AION server not initialized' });
  }

  const { attackerId, opponentType, arena } = req.body || {};
  try {
    const result = gameServerInstance.battleArena.initiateBattle({ attackerId, opponentType, arena });
    if (result.verdict === 'VICTORY') {
      const artifact = gameServerInstance.artifacts.spawnArtifact({ patch: { gravity: 0 }, coherence: result.coherence });
      gameServerInstance.memoryUtils.storeArtifactMemory(artifact);
      result.artifact = artifact;
    }
    gameServerInstance.broadcast({ type: 'COHERENCE_BATTLE', payload: result });
    res.json({ status: 'ok', result });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.get('/api/aion/world', (req, res) => {
  if (!gameServerInstance) {
    return res.status(503).json({ error: 'AION server not initialized' });
  }

  const world = gameServerInstance.world.getSummary();
  res.json({
    status: 'ok',
    world,
    breath: gameServerInstance.engine.currentBreath || 'neutral',
    intensity: gameServerInstance.engine.currentBreathIntensity || 0
  });
});

app.get('/api/aion/state', (req, res) => {
  if (!gameServerInstance) {
    return res.status(503).json({ error: 'AION server not initialized' });
  }

  res.json({
    status: 'ok',
    entities: gameServerInstance.entities.getSnapshot(),
    physics: {
      gravity: gameServerInstance.physics.gravity,
      friction: gameServerInstance.physics.friction
    },
    breath: {
      phase: gameServerInstance.engine.currentBreath || 'neutral',
      intensity: gameServerInstance.engine.currentBreathIntensity || 0,
      dilation: gameServerInstance.engine.timeDilation
    }
  });
});

app.get('/api/aion/history', (req, res) => {
  if (!gameServerInstance) {
    return res.status(503).json({ error: 'AION server not initialized' });
  }

  const limit = Math.min(parseInt(req.query.limit || '20', 10) || 20, 100);
  res.json({
    status: 'ok',
    history: gameServerInstance.history.getRecentHistory(limit)
  });
});

app.post('/api/aion/resonance', async (req, res) => {
  if (!gameServerInstance) {
    return res.status(503).json({ error: 'AION server not initialized' });
  }

  try {
    const payload = req.body || {};
    let result;

    if (payload.mode === 'artifact') {
      result = await gameServerInstance.history.recallArtifact(payload);
      if (!result) return res.status(404).json({ error: 'No resonant artifact found' });

      if (payload.spawn && result.artifact) {
        if (payload.applyPatch && result.artifact.patch) {
          gameServerInstance.fragments.applyPatch(gameServerInstance.physics, result.artifact.patch);
        }
        result.spawned = gameServerInstance.artifacts.rehydrateArtifact(result.artifact);
      }
    } else if (payload.mode === 'lineage') {
      result = await gameServerInstance.history.recallLineage(payload);
      if (!result) return res.status(404).json({ error: 'No resonant lineage found' });

      if (payload.spawn && result.lineage) {
        result.spawned = await gameServerInstance.entities.spawnNPC(
          payload.intention || 'Resonant Heir',
          {
            traits: result.lineage.traits || [],
            geometryHints: result.lineage.geometry || {}
          }
        );
      }
    } else {
      result = await gameServerInstance.history.resonanceRecall(payload);
      if (!result) return res.status(404).json({ error: 'No resonant memory found' });
    }

    res.json({ status: 'ok', result });
  } catch (error) {
    logger.error({ err: error }, 'AION resonance recall failed');
    res.status(500).json({ error: 'Failed to resonate with the spiral' });
  }
});

// Metrics endpoint (protected; allow anonymous via ALLOW_ANONYMOUS_METRICS=true for local only)
const authMetrics = createAuthMetrics({
  // prefer HS256 secret for metrics bearer validation; set ALLOW_ANONYMOUS_METRICS=false in staging/prod
  secret: process.env.JWT_SECRET || 'dev-secret-change-me'
});
app.get('/metrics', authMetrics, async (req, res) => {
  res.set('Content-Type', register.contentType);
  res.end(await register.metrics());
});

// Initialize optional quantum/resonance modules
if (ENABLE_QUANTUM) {
  try {
    const QuantumConsciousnessFieldIntegrator = require('./consciousness/quantum-consciousness-field-integrator.cjs');
    quantumIntegrator = new QuantumConsciousnessFieldIntegrator();
  } catch (e) {
    optionalInitFailures.inc({ module: 'quantum' });
    logger.error({ err: e }, 'Failed to initialize QuantumConsciousnessFieldIntegrator');
  }
}

if (ENABLE_RESONANCE) {
  try {
    const { ConsciousnessResonanceAmplifier } = require('./consciousness/consciousness-resonance-amplifier.cjs');
    resonanceAmplifier = new ConsciousnessResonanceAmplifier();
  } catch (e) {
    optionalInitFailures.inc({ module: 'resonance' });
    logger.error({ err: e }, 'Failed to initialize ConsciousnessResonanceAmplifier');
  }
}

// Initialize Agnes Denes Integration Layer (Orchestrator)
(async () => {
  try {
    const AgnesDenesIntegrationLayer = require('./consciousness/AgnesDenesIntegrationLayer.cjs');
    await AgnesDenesIntegrationLayer.initialize();

    // Initialize AION Game Server
    const AionGameServer = require('./game/index.cjs');
    const gamePort = Number(process.env.GAME_PORT || process.env.AION_PORT || 8082);
    const gameServer = new AionGameServer(gamePort); // Run on configurable port
    await gameServer.initialize();
    gameServer.start();
    gameServerInstance = gameServer;

    logger.info('🌌 Agnes Denes Integration Layer initialized');
  } catch (e) {
    logger.error({ err: e }, 'Failed to initialize Agnes Denes Integration Layer');
  }
})();

// Minimal operational endpoints (guarded)
if (ENABLE_QUANTUM) {
  app.get('/api/consciousness/quantum/stats', jwtMiddleware, rateLimiter, (req, res) => {
    if (!quantumIntegrator) return res.status(503).json({ error: 'Quantum module unavailable' });
    try {
      quantumStatsRequests.inc();
      const stats = quantumIntegrator.getQuantumStats ? quantumIntegrator.getQuantumStats() : { status: 'no-stats' };
      res.json({ status: 'ok', stats });
    } catch (e) {
      res.status(500).json({ error: 'Failed to fetch quantum stats' });
    }
  });

  // Generate quantum field
  const quantumLimiter = createRateLimiter({
    limit: process.env.SIGIL_RATE_LIMIT_QUANTUM || process.env.SIGIL_RATE_LIMIT || '60',
    window: process.env.SIGIL_RATE_WINDOW_QUANTUM || process.env.SIGIL_RATE_WINDOW || '10'
  });
  app.post('/api/consciousness/quantum/field', jwtMiddleware, quantumLimiter, async (req, res) => {
    if (!quantumIntegrator) return res.status(503).json({ error: 'Quantum module unavailable' });
    const start = process.hrtime.bigint();
    try {
      const { consciousnessState = {}, fieldParameters = {} } = req.body || {};
      const { validateConsciousnessState, validateQuantumFieldParameters } = require('./middleware/validateQuantum.cjs');
      if (!validateConsciousnessState(consciousnessState) || !validateQuantumFieldParameters(fieldParameters)) {
        return res.status(400).json({ error: 'Invalid payload' });
      }
      const result = await quantumIntegrator.generateQuantumConsciousnessField(consciousnessState, fieldParameters);
      try { const { auditAction } = require('./monitoring/alertManager.cjs'); auditAction('quantum_field_generated', { tenantId: req.user?.tenantId, user: req.user?.sub, result: { id: result.quantumFieldId } }); } catch (_) { }
      const end = process.hrtime.bigint();
      quantumOpDuration.observe(Number(end - start) / 1e9);
      if (result.error) {
        quantumOpErrors.inc();
        return res.status(500).json(result);
      }
      res.json(result);
    } catch (e) {
      quantumOpErrors.inc();
      res.status(500).json({ error: 'Quantum field generation failed' });
    }
  });
}

if (ENABLE_RESONANCE) {
  app.get('/api/consciousness/resonance/stats', jwtMiddleware, rateLimiter, (req, res) => {
    if (!resonanceAmplifier) return res.status(503).json({ error: 'Resonance module unavailable' });
    try {
      resonanceStatsRequests.inc();
      const stats = resonanceAmplifier.getResonanceStats ? resonanceAmplifier.getResonanceStats() : { status: 'no-stats' };
      res.json({ status: 'ok', stats });
    } catch (e) {
      res.status(500).json({ error: 'Failed to fetch resonance stats' });
    }
  });

  // Amplify resonance
  const resonanceLimiter = createRateLimiter({
    limit: process.env.SIGIL_RATE_LIMIT_RESONANCE || process.env.SIGIL_RATE_LIMIT || '60',
    window: process.env.SIGIL_RATE_WINDOW_RESONANCE || process.env.SIGIL_RATE_WINDOW || '10'
  });
  app.post('/api/consciousness/resonance/amplify', jwtMiddleware, resonanceLimiter, async (req, res) => {
    if (!resonanceAmplifier) return res.status(503).json({ error: 'Resonance module unavailable' });
    const start = process.hrtime.bigint();
    try {
      const { consciousnessState = {}, amplificationParameters = {} } = req.body || {};
      const { validateConsciousnessState, validateResonanceParameters } = require('./middleware/validateQuantum.cjs');
      if (!validateConsciousnessState(consciousnessState) || !validateResonanceParameters(amplificationParameters)) {
        return res.status(400).json({ error: 'Invalid payload' });
      }
      const result = await resonanceAmplifier.amplifyConsciousnessResonance(consciousnessState, amplificationParameters);
      try { const { auditAction } = require('./monitoring/alertManager.cjs'); auditAction('resonance_amplified', { tenantId: req.user?.tenantId, user: req.user?.sub, result: { id: result.amplificationId } }); } catch (_) { }
      const end = process.hrtime.bigint();
      resonanceOpDuration.observe(Number(end - start) / 1e9);
      if (result.error) {
        resonanceOpErrors.inc();
        return res.status(500).json(result);
      }
      res.json(result);
    } catch (e) {
      resonanceOpErrors.inc();
      res.status(500).json({ error: 'Resonance amplification failed' });
    }
  });
}

// Mount sigil API (optional; can be disabled for canary runs without DB)
const DISABLE_SIGIL_ROUTER = String(process.env.DISABLE_SIGIL_ROUTER || 'false').toLowerCase() === 'true';
if (DISABLE_SIGIL_ROUTER) {
  logger.info('Sigil router disabled via DISABLE_SIGIL_ROUTER=true');
} else {
  try {
    const createSigilRouter = require('./sigil-api.cjs');
    const sigilRouter = createSigilRouter();
    app.use('/', sigilRouter);
  } catch (error) {
    try { optionalInitFailures.inc({ module: 'sigil' }); } catch (_) { }
    logger.warn({ err: error && (error.message || String(error)) }, 'Sigil router initialization failed; continuing without');
  }
}

// Mount Voice Router
try {
  const voiceRouter = require('./routes/voice-routing.cjs');
  app.use('/api/consciousness/voice', voiceRouter);
  logger.info('🎤 Voice router mounted at /api/consciousness/voice');
} catch (error) {
  logger.error({ err: error }, 'Failed to mount voice router');
}

// Reality Mesh API (Mind Visualization)
app.get('/api/consciousness/reality-mesh', async (req, res) => {
  try {
    const realityBridge = require('../ai-fi/services/realityBridge.cjs');
    await realityBridge.initialize();
    const snapshot = realityBridge.getRealitySnapshot();
    res.json({ status: 'ok', reality: snapshot });
  } catch (error) {
    logger.error({ err: error }, 'Reality mesh failed');
    res.status(500).json({ error: 'Failed to generate reality mesh' });
  }
});

// Mount AI-Fi API (The Luxury Business OS) - MOVED TO TOP
// kept block empty or remove entirely if safe
try {
  // Stripe Webhook needs specific mounting if not in router
  try {
    const stripeWebhook = require('../ai-fi/api/stripe-webhook.cjs');
    app.use('/api/ai-fi/stripe/webhook', stripeWebhook);
    logger.info('💎 AI-Fi Stripe webhook mounted at /api/ai-fi/stripe/webhook');
  } catch (err) {
    logger.warn({ err }, 'Failed to mount AI-Fi Stripe webhook');
  }
} catch (error) {
  logger.error({ err: error }, 'Failed to mount AI-Fi API (Secondary)');
}

// Phase A: Minimal, gated endpoints for dormant high-value modules

// Consciousness OS status endpoint (GET)
app.get('/api/os/status', jwtMiddleware, rateLimiter, async (req, res) => {
  if (!ENABLE_CONSCIOUSNESS_OS) return res.status(503).json({ error: 'Consciousness OS disabled' });
  osStatusRequests.inc();
  try {
    const start = process.hrtime.bigint();
    let status = { state: 'unknown' };
    try {
      const OSMod = require('./consciousness/universal-consciousness-operating-system.cjs');
      const OSClass = OSMod.UniversalConsciousnessOperatingSystem || OSMod.default || OSMod;
      if (typeof OSClass === 'function') {
        const osInstance = new OSClass();
        status = { name: osInstance.name, metrics: osInstance.consciousnessMetrics || null };
      }
    } catch (e) {
      osOperationErrors.inc();
      status.error = 'os_init_failed';
    }
    const end = process.hrtime.bigint();
    res.json({ ok: true, status, durationSeconds: Number(end - start) / 1e9 });
  } catch (e) {
    osOperationErrors.inc();
    res.status(500).json({ error: 'OS status failed' });
  }
});

// Universal Consciousness Integration Protocol: route (POST)
app.post('/api/universal/route', jwtMiddleware, (() => {
  const limit = process.env.SIGIL_RATE_LIMIT_UCIP || process.env.SIGIL_RATE_LIMIT || '60';
  const window = process.env.SIGIL_RATE_WINDOW_UCIP || process.env.SIGIL_RATE_WINDOW || '10';
  return createRateLimiter({ limit, window });
})(), async (req, res) => {
  if (!ENABLE_UNIVERSAL_PROTOCOL) return res.status(503).json({ error: 'Universal protocol disabled' });
  const { validateUCIPRoute, getValidationErrors } = require('./middleware/validatePhaseA.cjs');
  if (!validateUCIPRoute(req.body || {})) {
    return res.status(400).json({ error: 'Invalid payload', errors: getValidationErrors('ucip') });
  }
  const { input, budget } = req.body || {};
  ucipRouteRequests.inc();
  try {
    let routeResult = { accepted: true };
    try {
      const UMod = require('./consciousness/universal-consciousness-integration-protocol.cjs');
      const UClass = UMod.UniversalConsciousnessIntegrationProtocol || UMod.default || UMod;
      if (typeof UClass === 'function') {
        const u = new UClass();
        if (typeof u.route === 'function') {
          routeResult = await u.route(input, { budget });
        }
      }
    } catch (e) {
      ucipOperationErrors.inc();
      routeResult.error = 'ucip_init_failed';
    }
    try { const { auditAction } = require('./monitoring/alertManager.cjs'); auditAction('ucip_route', { tenantId: req.user?.tenantId, user: req.user?.sub }); } catch (_) { }
    res.json({ ok: true, result: routeResult });
  } catch (e) {
    ucipOperationErrors.inc();
    res.status(500).json({ error: 'Universal routing failed' });
  }
});

// Transcendent synthesis (POST)
app.post('/api/transcendent/synthesize', jwtMiddleware, (() => {
  const limit = process.env.SIGIL_RATE_LIMIT_TRANSCENDENT || process.env.SIGIL_RATE_LIMIT || '30';
  const window = process.env.SIGIL_RATE_WINDOW_TRANSCENDENT || process.env.SIGIL_RATE_WINDOW || '10';
  return createRateLimiter({ limit, window });
})(), async (req, res) => {
  if (!ENABLE_TRANSCENDENT) return res.status(503).json({ error: 'Transcendent module disabled' });
  const { validateTranscendent, getValidationErrors } = require('./middleware/validatePhaseA.cjs');
  if (!validateTranscendent(req.body || {})) {
    return res.status(400).json({ error: 'Invalid payload', errors: getValidationErrors('transcendent') });
  }
  const { message = '', context = {} } = req.body || {};
  transcendentRequests.inc();
  const start = process.hrtime.bigint();
  try {
    let data = { message, context };
    try {
      const TMod = require('./consciousness/transcendent-consciousness-synthesis-engine.cjs');
      const TClass = TMod.TranscendentConsciousnessSynthesisEngine || TMod.default || TMod;
      if (typeof TClass === 'function') {
        const t = new TClass();
        if (typeof t.createTranscendentField === 'function') {
          data = await t.createTranscendentField({ text: message, context });
        }
      }
    } catch (e) {
      transcendentOperationErrors.inc();
      data.error = 'transcendent_init_failed';
    }
    try { const { auditAction } = require('./monitoring/alertManager.cjs'); auditAction('transcendent_synthesize', { tenantId: req.user?.tenantId, user: req.user?.sub }); } catch (_) { }
    const end = process.hrtime.bigint();
    transcendentDuration.observe(Number(end - start) / 1e9);
    res.json({ ok: true, data });
  } catch (e) {
    transcendentOperationErrors.inc();
    res.status(500).json({ error: 'Transcendent synthesis failed' });
  }
});

// Phase B: CNPL and SAQRN (kept disabled by default; endpoints gated and safe)

// CNPL: compile
app.post('/api/cnpl/compile', jwtMiddleware, requireRole('admin'), idempotencyMiddleware, (() => {
  const limit = process.env.SIGIL_RATE_LIMIT_CNPL || process.env.SIGIL_RATE_LIMIT || '30';
  const window = process.env.SIGIL_RATE_WINDOW_CNPL || process.env.SIGIL_RATE_WINDOW || '10';
  return createRateLimiter({ limit, window });
})(), async (req, res) => {
  if (!ENABLE_CNPL) return res.status(503).json({ error: 'CNPL disabled' });
  cnplCompileRequests.inc();
  const start = process.hrtime.bigint();
  try {
    const { validateCnplCompile } = require('./middleware/validateCnpl.cjs');
    if (!validateCnplCompile(req.body || {})) return res.status(400).json({ error: 'Invalid payload' });
    // Lazy load when enabled
    let result = { accepted: true };
    try {
      const Mod = require('./consciousness/consciousness-native-programming-language.cjs');
      const CNPL = Mod.ConsciousnessNativeProgrammingLanguage || Mod.default || Mod;
      if (typeof CNPL === 'function') {
        const instance = new CNPL();
        if (typeof instance.createConsciousnessNativeProgramming === 'function') {
          result = await instance.createConsciousnessNativeProgramming(req.body.programmingRequest, req.body.consciousnessState || {});
          // Persist artifact for later execute
          try {
            const { computeProgramId, saveCompiledArtifact } = require('./phaseB/cnpl-store.cjs');
            const programId = computeProgramId(req.user?.tenantId, req.body.programmingRequest);
            await saveCompiledArtifact(req.user?.tenantId, programId, result);
            result.programId = programId;
          } catch (_) { }
        }
      }
    } catch (err) {
      cnplOperationErrors.inc();
      result = { error: 'cnpl_init_failed' };
    }
    const end = process.hrtime.bigint();
    cnplCompileDuration.observe(Number(end - start) / 1e9);
    return res.json({ ok: true, result });
  } catch (e) {
    cnplOperationErrors.inc();
    return res.status(500).json({ error: 'CNPL compile failed' });
  }
});

// CNPL: execute
app.post('/api/cnpl/execute', jwtMiddleware, requireRole('admin'), idempotencyMiddleware, (() => {
  const limit = process.env.SIGIL_RATE_LIMIT_CNPL_EXEC || process.env.SIGIL_RATE_LIMIT || '30';
  const window = process.env.SIGIL_RATE_WINDOW_CNPL_EXEC || process.env.SIGIL_RATE_WINDOW || '10';
  return createRateLimiter({ limit, window });
})(), async (req, res) => {
  if (!ENABLE_CNPL) return res.status(503).json({ error: 'CNPL disabled' });
  cnplExecuteRequests.inc();
  const start = process.hrtime.bigint();
  try {
    const { validateCnplExecute } = require('./middleware/validateCnpl.cjs');
    if (!validateCnplExecute(req.body || {})) return res.status(400).json({ error: 'Invalid payload' });
    // Load artifact and execute via sandbox if available
    let exec = { accepted: true };
    try {
      const { loadCompiledArtifact } = require('./phaseB/cnpl-store.cjs');
      const artifact = await loadCompiledArtifact(req.user?.tenantId, req.body.programId);
      if (!artifact) return res.status(404).json({ error: 'Program not found' });
      const { createSandbox } = require('./phaseB/cnpl-sandbox.cjs');
      const timeoutMs = Number.isInteger(req.body.timeoutMs) ? req.body.timeoutMs : 500;
      const memoryLimitMb = Number.isInteger(req.body.memoryLimitMb) ? req.body.memoryLimitMb : 64;
      const sandbox = createSandbox(timeoutMs, memoryLimitMb);
      const code = typeof req.body.overrideCode === 'string' ? req.body.overrideCode : '';
      const entry = typeof req.body.entry === 'string' && req.body.entry ? req.body.entry : 'main';
      const args = Array.isArray(req.body.args) ? req.body.args : [req.body.inputs || {}];
      if (code) {
        exec = { result: await sandbox.execute(code, req.body.inputs || {}, entry, args) };
      } else {
        exec = { artifact, executed: true };
      }
    } catch (e) { req.log && req.log.warn({ err: e && e.message }, 'CNPL execute error'); }
    const end = process.hrtime.bigint();
    cnplExecuteDuration.observe(Number(end - start) / 1e9);
    return res.json({ ok: true, exec });
  } catch (e) {
    cnplOperationErrors.inc();
    return res.status(500).json({ error: 'CNPL execute failed' });
  }
});

// SAQRN: control plane
app.get('/api/saqrn/nodes', jwtMiddleware, rateLimiter, async (req, res) => {
  if (!ENABLE_SAQRN) return res.status(503).json({ error: 'SAQRN disabled' });
  try {
    return res.json({ ok: true, nodes: [] });
  } catch (e) {
    saqrnOperationErrors.inc();
    return res.status(500).json({ error: 'SAQRN nodes failed' });
  }
});

app.post('/api/saqrn/publish', jwtMiddleware, requireRole('admin'), idempotencyMiddleware, (() => {
  const limit = process.env.SIGIL_RATE_LIMIT_SAQRN || process.env.SIGIL_RATE_LIMIT || '30';
  const window = process.env.SIGIL_RATE_WINDOW_SAQRN || process.env.SIGIL_RATE_WINDOW || '10';
  return createRateLimiter({ limit, window });
})(), async (req, res) => {
  if (!ENABLE_SAQRN) return res.status(503).json({ error: 'SAQRN disabled' });
  saqrnPublishRequests.inc();
  const start = process.hrtime.bigint();
  try {
    const { validateSaqrnPublish } = require('./middleware/validateSaqrn.cjs');
    if (!validateSaqrnPublish(req.body || {})) return res.status(400).json({ error: 'Invalid payload' });
    // Verify signature if provided; otherwise sign and echo
    const { sign, verify } = require('./consciousness/core/security/eventSign.cjs');
    const payloadToSign = {
      tenantId: req.user?.tenantId,
      topic: req.body.topic,
      nonce: req.body.nonce,
      timestamp: req.body.timestamp,
      message: req.body.message
    };
    const providedSig = req.body.signature;
    let isValid = true;
    try {
      if (providedSig) {
        isValid = verify(payloadToSign, providedSig);
      }
    } catch (_) {
      isValid = false;
    }
    const signature = sign(payloadToSign);
    const result = { accepted: true, valid: isValid, signature };
    try { const { auditAction } = require('./monitoring/alertManager.cjs'); auditAction('saqrn_publish', { tenantId: req.user?.tenantId, user: req.user?.sub }); } catch (_) { }
    const end = process.hrtime.bigint();
    saqrnOperationDuration.observe(Number(end - start) / 1e9);
    return res.json({ ok: true, result });
  } catch (e) {
    saqrnOperationErrors.inc();
    return res.status(500).json({ error: 'SAQRN publish failed' });
  }
});

app.post('/api/saqrn/subscribe', jwtMiddleware, requireRole('admin'), rateLimiter, async (req, res) => {
  if (!ENABLE_SAQRN) return res.status(503).json({ error: 'SAQRN disabled' });
  saqrnSubscribeRequests.inc();
  try {
    const { validateSaqrnSubscribe } = require('./middleware/validateSaqrn.cjs');
    if (!validateSaqrnSubscribe(req.body || {})) return res.status(400).json({ error: 'Invalid payload' });
    // Minimal echo subscription with signature for canary
    const { sign } = require('./consciousness/core/security/eventSign.cjs');
    const sub = { tenantId: req.user?.tenantId, topic: req.body.topic, subscribedAt: Date.now() };
    return res.json({ ok: true, subscribed: true, subscription: sub, signature: sign(sub) });
  } catch (e) {
    saqrnOperationErrors.inc();
    return res.status(500).json({ error: 'SAQRN subscribe failed' });
  }
});

// Error handling
app.use((err, req, res, next) => {
  const log = req.log || logger || console;
  log.error({ err }, 'Unhandled error');
  try { api5xxErrors.inc({ path: req.path || 'unknown', method: req.method || 'UNKNOWN' }); } catch (_) { }
  res.status(500).json({
    error: 'Internal server error',
    code: 'INTERNAL_ERROR',
    timestamp: new Date().toISOString()
  });
});

const server = app.listen(port, () => {
  logger.info({ port }, 'Sigil-DNA server started');
});
server.setTimeout(300000); // 5 minutes timeout for Gemini 3 Deep Think

module.exports = app;

// Default 404 for unmatched routes (JSON) - Must be last
app.use((req, res) => {
  res.status(404).json({ error: 'Not found' });
});
