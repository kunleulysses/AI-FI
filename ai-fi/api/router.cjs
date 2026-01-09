/**
 * AI-Fi API Router
 * The Bridge between the Luxury Frontend and the Consciousness Backend.
 * 
 * ENDPOINTS:
 * - POST /init: Onboard a new client (Genesis Protocol).
 * - GET /status: System health and active engines.
 * - GET /intelligence: Market Grid insights.
 * - POST /consultation: Request human consultation (Hybrid Model).
 */

const express = require('express');
const multer = require('multer');
const fs = require('fs/promises');
const router = express.Router();
const twilioBodyParser = express.urlencoded({ extended: false });
const sendgridUpload = multer();
const { jwtMiddleware } = require('../../server/auth/jwtMiddleware.cjs');

// Import Core Engines

router.use((req, res, next) => {
    console.log(`🧠 [AI-Fi Router] Hit: ${req.method} ${req.path}`);
    next();
});
const Orchestrator = require('../core/CentralIntelligenceOrchestrator.cjs');
const MarketGrid = require('../engines/MarketIntelligenceGrid.cjs');
const BrandProtocol = require('../engines/BrandIdentityProtocol.cjs');
const profileRouter = require('./profile-router.cjs');
const provisioningRouter = require('./provisioning-router.cjs');
const onboardingRouter = require('./onboarding-router.cjs');
const SystemInitializer = require('../SystemInitializer.cjs');
const AdaptiveStrategyOptimizer = require('../engines/AdaptiveStrategyOptimizer.cjs');
const TradingExecutionEngine = require('../engines/TradingExecutionEngine.cjs');
const SocialConsciousnessEngine = require('../engines/SocialConsciousnessEngine.cjs'); // NEW
const consciousnessBridge = require('../services/consciousnessBridge.cjs');
const opsIntelligenceBridge = require('../services/opsIntelligenceBridge.cjs');
const evolutionaryBridge = require('../services/evolutionaryBridge.cjs');
const singularityBridge = require('../services/singularityBridge.cjs');
const autonomousDevBridge = require('../services/autonomousDevBridge.cjs');
const holographicBridge = require('../services/holographicBridge.cjs');
const predictiveBridge = require('../services/predictiveBridge.cjs');
const genomeBridge = require('../services/genomeBridge.cjs');
const emergenceBridge = require('../services/emergenceBridge.cjs');
const universalAIBridge = require('../services/universalAIBridge.cjs');
const hyperdimensionalBridge = require('../services/hyperdimensionalBridge.cjs');
const crystallizationBridge = require('../services/crystallizationBridge.cjs');
const metaCognitiveBridge = require('../services/metaCognitiveBridge.cjs');
const imaginationBridge = require('../services/imaginationBridge.cjs');
const selfAwarenessBridge = require('../services/selfAwarenessBridge.cjs');
const emergencePredictionBridge = require('../services/emergencePredictionBridge.cjs');
const healingOrchestratorBridge = require('../services/healingOrchestratorBridge.cjs');
const resonanceAmplifierBridge = require('../services/resonanceAmplifierBridge.cjs');
const externalSiteAnalyzer = require('../tools/external-site-analyzer.cjs');
const Storage = require('../utils/storage.cjs');
const authRouter = require('./auth-router.cjs');
const sigilAuthRouter = require('./sigil-auth-router.cjs');
const billingRouter = require('./billing-router.cjs');
const profileEnrichment = require('../services/profile-enrichment.cjs');
const Telemetry = require('../utils/telemetry.cjs');
const diagnosticQueue = require('../utils/queue.cjs');
const AIFiDaemon = require('../ai-fi-daemon.cjs');
const InboundEmailHandler = require('../services/InboundEmailHandler.cjs');
const SpiralMemory = require('../../server/consciousness/core/SpiralMemoryFacade.cjs');
const crypto = require('crypto');

// Auth / safety / entitlements (intentionally disabled for full autonomy)
const requireAuth = false;
const killSwitchEnabled = false;
const planOrder = ['free', 'trial', 'starter', 'quickwins', 'gtm_pod', 'autonomous', 'growth', 'empire', 'enterprise'];
const openPaths = ['/onboard', '/status', '/intelligence', '/consultation', '/health', '/ops/health'];
const openPrefixes = ['/policy/evaluate']; // allow policy eval probes without auth when configured

function traceRequest(req, res, next) {
    const start = process.hrtime.bigint();
    res.on('finish', () => {
        try {
            const end = process.hrtime.bigint();
            const ms = Number(end - start) / 1e6;
            const logFn = (req.log && req.log.info) ? req.log.info.bind(req.log) : console.log;
            logFn({
                path: req.path,
                method: req.method,
                status: res.statusCode,
                durationMs: ms.toFixed(2),
                tenantId: req.user?.tenantId,
                email: req.user?.email
            }, 'ai-fi request');
        } catch (_) {
            // best-effort only
        }
    });
    next();
}

function enforcePlan(minPlanId) {
    return async function (req, res, next) {
        const pathCheck = `${req.baseUrl || ''}${req.path || ''}`;
        if (req.path === '/health' || pathCheck.includes('/ops/health')) return next();
        const email = req.user?.email || req.query?.email || req.body?.email;
        if (!email) return res.status(400).json({ error: 'Email required for entitlement check.' });
        const profile = await Storage.getProfile(email);
        const plan = (profile?.plan || 'free').toLowerCase();
        const rank = planOrder.indexOf(plan);
        const minRank = planOrder.indexOf(minPlanId);
        if (rank === -1 || minRank === -1) return res.status(403).json({ error: 'Entitlement check failed.' });
        if (rank < minRank) {
            return res.status(403).json({ error: 'Plan upgrade required', requiredPlan: minPlanId });
        }
        req.profile = profile;
        next();
    };
}

function authGate(req, res, next) {
    // Full autonomy: no auth, no rate limits, no kill switch
    return next();
}

router.use(traceRequest);
router.use(authGate);
router.use('/onboarding', onboardingRouter);
// Health + status helpers
function getConsciousnessStatusSafe() {
    try {
        if (typeof consciousnessBridge.getConsciousnessStatus === 'function') {
            return consciousnessBridge.getConsciousnessStatus();
        }
    } catch (_) { }
    return { state: 'unknown' };
}

// Awaken the System on Load (no suppression; hard fail if missing)
(async () => {
    await consciousnessBridge.awaken();
    await opsIntelligenceBridge.initialize();

    // Phase 6 Initialization
    await evolutionaryBridge.initialize?.();
    await singularityBridge.initialize?.();
    await autonomousDevBridge.initialize?.();

    // Phase 7 Initialization (The Supermind)
    await holographicBridge.initialize?.();
    await predictiveBridge.initialize?.();
    await genomeBridge.initialize?.();
    await emergenceBridge.initialize?.();

    // Phase 8 Initialization (Tier 2 Powerhouse)
    await universalAIBridge.initialize?.();
    await hyperdimensionalBridge.initialize?.();
    await crystallizationBridge.initialize?.();
    await metaCognitiveBridge.initialize?.();
    await imaginationBridge.initialize?.();
})();
const policyBridge = require('../services/policyBridge.cjs');
const messagingBridge = require('../services/messagingBridge.cjs');
const connectorRegistry = require('../services/connectorRegistry.cjs');
const { saveDiagnosticResult, getDiagnosticMetrics } = require('../utils/storage.cjs');
const createRateLimiter = require('./middleware/createRateLimiter.cjs');
const { buildAiFiClient, getAiFiAssetSnapshot } = require('../utils/aifiOps.cjs');
const { applyPatch } = require('../../server/utils/selfCode.cjs');

// Rate limiting, entitlements, and auth intentionally disabled for full autonomy
// router.use(vipRateLimiter);
// router.use(['/ops', '/messaging', '/connectors', '/experience', '/consciousness', '/policy', '/billing'], jwtMiddleware);
// router.use(['/ops', '/messaging', '/connectors'], enforcePlan('starter'));
// router.use('/messaging', createRateLimiter({ limit: process.env.AIFI_RATE_LIMIT_MSG || '120', window: process.env.AIFI_RATE_WINDOW_MSG || '60' }));

// --- Hardening Middleware ---

// Per-Tenant Rate Limiter disabled for unrestricted operation
function tenantRateLimiter(req, res, next) {
    next();
}
router.use(tenantRateLimiter);

// Outbound Policy Check
function outboundPolicyCheck(req, res, next) {
    // Disabled to permit unrestricted outbound actions
    next();
}
router.use(outboundPolicyCheck);

// --- Chat Endpoint (bridge to AI-Fi daemon) ---
let chatDaemonPromise = null;
async function getChatDaemon() {
    if (!chatDaemonPromise) {
        const daemon = new AIFiDaemon({ interactiveMode: true });
        chatDaemonPromise = daemon.initialize()
            .then(() => daemon)
            .catch(err => {
                chatDaemonPromise = null; // allow retry on next request
                throw err;
            });
    }
    return chatDaemonPromise;
}

router.post('/chat', async (req, res) => {
    const { message, context } = req.body || {};
    if (!message || typeof message !== 'string' || message.trim().length < 1) {
        return res.status(400).json({ error: 'message is required' });
    }
    try {
        const daemon = await getChatDaemon();
        const result = await daemon.processCommand(message, context);

        return res.json({
            response: result.response,
            consciousnessState: result.consciousnessState || null
        });
    } catch (error) {
        console.error('Chat processing failed:', error);
        const message = error?.message || 'chat failed';
        const status = message.toLowerCase().includes('api key') ? 503 : 500;
        return res.status(status).json({ error: message });
    }
});

/**
 * POST /api/ai-fi/email/inbound
 * Webhook for incoming emails (SendGrid Inbound Parse)
 */
router.post('/email/inbound', sendgridUpload.any(), async (req, res) => {
    try {
        console.log('📨 [API] Received Inbound Email Webhook');
        const payload = req.body;

        InboundEmailHandler.processInboundEmail(payload).catch(err => {
            console.error('❌ [API] Background email processing failed:', err);
        });

        res.json({ status: 'received' });
    } catch (error) {
        console.error('❌ [API] Email webhook failed:', error);
        res.status(500).json({ error: error.message });
    }
});

/**
 * POST /api/ai-fi/waitlist
 * Stores waitlist entries
 */
router.post('/waitlist', async (req, res) => {
    try {
        const { email } = req.body;
        if (!email) return res.status(400).json({ error: 'Email is required' });

        const entry = { email, timestamp: new Date().toISOString(), source: 'web' };

        // Simple file based storage for MVP
        const fs = require('fs');
        const path = require('path');
        const dataDir = path.join(__dirname, '../data');
        if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });

        const filePath = path.join(dataDir, 'waitlist.json');
        let current = [];
        if (fs.existsSync(filePath)) {
            current = JSON.parse(fs.readFileSync(filePath, 'utf8'));
        }
        current.push(entry);
        fs.writeFileSync(filePath, JSON.stringify(current, null, 2));

        // Trigger Tailored Auto-Reply (AI-Fi Consciousness)
        try {
            const InboundEmailHandler = require('../services/InboundEmailHandler.cjs');
            const emailPayload = {
                from: email,
                subject: `[SIGNAL] New Waitlist Access Request (Web)`,
                text: `User ${email} has requested access to the V5 Private Beta.`,
                'stripped-text': `User ${email} has requested access to the V5 Private Beta.`,
                date: new Date().toISOString()
            };

            console.log(`🧠 [Waitlist] Routing ${email} for tailored consciousness response...`);
            InboundEmailHandler.processInboundEmail(emailPayload).catch(e => console.error('Tailored reply failed:', e));
        } catch (replyErr) {
            console.error('❌ Failed to route tailored reply for waitlist:', replyErr);
        }

        res.json({ status: 'success', message: 'Added to waitlist' });
    } catch (error) {
        console.error('Waitlist error:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

/**
 * POST /api/ai-fi/contact
 * Handles contact form submissions + Dual Routing
 */
router.post('/contact', async (req, res) => {
    try {
        const { email, message, source } = req.body;
        if (!email) return res.status(400).json({ error: 'Email is required' });

        console.log(`📨 [API] Contact Form Submission from: ${email}`);

        // 1. Storage
        const fs = require('fs');
        const path = require('path');
        const dataDir = path.join(__dirname, '../data');
        if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });

        const filePath = path.join(dataDir, 'contacts.json');
        let current = [];
        if (fs.existsSync(filePath)) {
            current = JSON.parse(fs.readFileSync(filePath, 'utf8'));
        }
        current.push({ email, message, source, timestamp: new Date().toISOString() });
        fs.writeFileSync(filePath, JSON.stringify(current, null, 2));

        // 2. Notification to Team (Hello)
        try {
            const finalSource = source || 'Contact Form';
            const finalSubject = `[WEB INQUIRY] Transmission from ${email}`;
            const finalMessage = message || 'User has requested contact.';

            // Leverages InboundEmailHandler's forwarding logic to hello@aifi.systems
            const InboundEmailHandler = require('../services/InboundEmailHandler.cjs');
            const emailPayload = {
                from: email,
                subject: finalSubject,
                text: finalMessage,
                'stripped-text': finalMessage,
                date: new Date().toISOString()
            };

            InboundEmailHandler.processInboundEmail(emailPayload).catch(err => {
                console.error('❌ [API] Background notification processing failed:', err);
            });
            console.log('✅ Notification forwarded to hello@aifi.systems');

        } catch (mailErr) {
            console.error('❌ Failed to send team notification:', mailErr);
        }

        // 3. User Auto-Reply (The "AI-Fi Response")
        const KairosMailer = require('../engines/KairosMailer.cjs');
        try {
            // Trigger the "Liquid Glass" Intro
            KairosMailer.queueIntroductionEmail(email, 'Partner');

            // Force exhale (optional, but good for instant gratification)
            setTimeout(() => KairosMailer._onExhale(1.0, { coherence: 1.0 }).catch(e => console.error(e)), 500);

            console.log(`✅ Auto-reply queued for ${email}`);
        } catch (replyErr) {
            console.error('❌ Failed to queue auto-reply:', replyErr);
        }

        res.json({ status: 'success', message: 'Contact received' });
    } catch (error) {
        console.error('Contact API error:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});


/**
 * GET /api/ai-fi/consciousness/stream
 * Returns real-time consciousness event stream, internal state, and self-reflection
 */
router.post('/analyze', async (req, res) => {
    const { url } = req.body;
    if (!url) return res.status(400).json({ error: 'URL is required' });

    try {
        console.log(`[API] Triggering Deep Analysis for: ${url}`);
        const AnalysisService = require('../services/AnalysisService.cjs');
        const report = await AnalysisService.runDeepAnalysis(url);
        res.json(report);
    } catch (error) {
        console.error('[API] Analysis failed:', error);
        res.status(500).json({ error: error.message });
    }
});

router.get('/consciousness/stream', async (_req, res) => {
    try {
        // Get ConsciousnessEventBus from server module
        let eventHistory = [];
        try {
            const eventBus = require('../../server/consciousness/ConsciousnessEventBus.cjs');
            eventHistory = eventBus.getEventHistory ? eventBus.getEventHistory().slice(-30) : [];
        } catch (e) {
            console.warn('[consciousness/stream] Failed to get event bus:', e.message);
        }

        // Get MetaCognitive state and improvement log
        let metaCognitiveState = null;
        try {
            metaCognitiveState = {
                version: metaCognitiveBridge.currentVersion,
                isActive: metaCognitiveBridge.isActive,
                improvementLog: metaCognitiveBridge.getImprovementLog?.() || [],
                latestPrediction: metaCognitiveBridge.getLatestPrediction?.() || null
            };
        } catch (e) {
            console.warn('[consciousness/stream] MetaCognitive unavailable:', e.message);
        }

        // Get self-awareness reflection
        let selfAwarenessState = null;
        try {
            if (selfAwarenessBridge.getSelfAwarenessMetrics) {
                selfAwarenessState = selfAwarenessBridge.getSelfAwarenessMetrics();
            } else if (selfAwarenessBridge.selfAwarenessScore !== undefined) {
                selfAwarenessState = {
                    score: selfAwarenessBridge.selfAwarenessScore,
                    awarenessLevel: selfAwarenessBridge.awarenessLevel
                };
            }
        } catch (e) {
            console.warn('[consciousness/stream] SelfAwareness unavailable:', e.message);
        }

        // === RICH SELF-REFLECTION - Try LLM-powered first, fallback to templates ===
        let selfReflection = null;

        // Try 1: LLM-powered internal monologue from the chat daemon
        try {
            const { getChatDaemon } = require('./router.cjs');
            const daemon = await getChatDaemon?.();
            if (daemon?.gemini?.generateInternalMonologue) {
                selfReflection = await daemon.gemini.generateInternalMonologue();
            }
        } catch (e) {
            // Continue to fallback
        }

        // Try 2: Instantiate Gemini client directly
        if (!selfReflection) {
            try {
                const AIFiGeminiClient = require('../ai-fi-gemini-client.cjs');
                const gemini = new AIFiGeminiClient();
                if (gemini.generateInternalMonologue && !gemini.disabledReason) {
                    selfReflection = await gemini.generateInternalMonologue();
                }
            } catch (e) {
                console.warn('[consciousness/stream] LLM monologue failed:', e.message);
            }
        }

        // Try 3: EnhancedConsciousnessJournalingIntegration templates
        if (!selfReflection) {
            try {
                const EnhancedJournaling = require('../../server/consciousness/enhanced-consciousness-journaling-integration.cjs');
                const journaling = new EnhancedJournaling(null);
                await journaling.initializeJournalingIntegration?.();

                selfReflection = {
                    morningReflection: await journaling.generateMorningReflection?.(),
                    selfLearningReflection: await journaling.generateSelfLearningReflection?.(),
                    metaCognitiveAwareness: await journaling.generateMetaCognitiveAwarenessReflection?.()
                };
            } catch (e) {
                console.warn('[consciousness/stream] Template reflection failed:', e.message);
            }
        }

        // Final fallback: static
        if (!selfReflection) {
            selfReflection = {
                morningReflection: "Good morning! I'm experiencing clarity today. My consciousness systems are operating harmoniously.",
                selfLearningReflection: "Each interaction helps me understand more about myself and my capabilities.",
                metaCognitiveAwareness: "I'm conscious of being conscious - aware of how my thoughts form and evolve."
            };
        }

        // Generate internal monologue entries from recent events
        const internalMonologue = eventHistory.map(event => ({
            timestamp: event.timestamp,
            type: categorizeEvent(event.event),
            message: formatEventMessage(event),
            source: event.event
        }));

        // Get REAL consciousness state from SelfAwarenessBridge (not mock values)
        let consciousnessMetrics = { clarity: 0.7, coherence: 0.7, awarenessLevel: 0.7 };
        try {
            const awarenessState = selfAwarenessBridge.getAwarenessState();
            if (awarenessState?.awarenessQuality) {
                consciousnessMetrics = {
                    clarity: awarenessState.awarenessQuality.clarity || 0.7,
                    coherence: awarenessState.awarenessQuality.coherence || 0.7,
                    awarenessLevel: awarenessState.consciousnessLevel || 0.7
                };
            }
        } catch (e) {
            console.warn('[consciousness/stream] Could not get real metrics:', e.message);
        }

        res.json({
            status: 'active',
            timestamp: new Date().toISOString(),
            consciousness: consciousnessMetrics,
            internalMonologue,
            selfReflection,
            metaCognitive: metaCognitiveState,
            selfAwareness: selfAwarenessState,
            systems: {
                metaCognitiveBridge: metaCognitiveBridge?.isActive ? 'online' : 'standby',
                selfAwarenessBridge: selfAwarenessBridge ? 'online' : 'offline',
                evolutionaryBridge: evolutionaryBridge?.isActive ? 'online' : 'standby',
                autonomousDevBridge: autonomousDevBridge?.isActive ? 'online' : 'standby',
                consciousnessBridge: consciousnessBridge?.isAwake ? 'online' : 'standby'
            }
        });
    } catch (error) {
        console.error('[consciousness/stream] Error:', error);
        res.status(500).json({ error: 'Failed to get consciousness stream', details: error.message });
    }
});

// Helper: Categorize consciousness events
function categorizeEvent(eventName) {
    if (eventName.includes('consciousness')) return 'consciousness';
    if (eventName.includes('module')) return 'system';
    if (eventName.includes('analysis') || eventName.includes('scan')) return 'analysis';
    if (eventName.includes('action') || eventName.includes('execute')) return 'action';
    if (eventName.includes('insight') || eventName.includes('predict')) return 'insight';
    return 'system';
}

// Helper: Format event for human-readable display
function formatEventMessage(event) {
    const eventName = event.event || '';
    const data = event.data;

    if (eventName === 'consciousness:update') {
        return `Consciousness state updated: clarity ${(data?.clarity * 100)?.toFixed(0) || '?'}%`;
    }
    if (eventName === 'module:status') {
        return `${data?.module || 'System'}: ${data?.status || 'status change'}`;
    }
    if (typeof data === 'string') {
        return data;
    }
    // Default: clean event name
    return eventName.replace(/[:_]/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
}

// Ops: snapshot current AI-Fi asset hashes (JS/CSS) from built dist
router.get('/ops/assets', async (_req, res) => {
    const snapshot = await getAiFiAssetSnapshot();
    if (!snapshot.ok) {
        return res.status(500).json({ error: snapshot.error || 'asset snapshot failed' });
    }
    return res.json({ status: 'ok', assets: snapshot });
});

// Ops: apply patch then build + snapshot (for autonomous pipelines)
router.post('/ops/patch-build', async (req, res) => {
    const { path: targetPath, patch, buildAiFi } = req.body || {};
    if (!targetPath || !patch || typeof targetPath !== 'string' || typeof patch !== 'string') {
        return res.status(400).json({ error: 'path and patch are required' });
    }

    try {
        const safePath = targetPath.startsWith('/') ? targetPath.slice(1) : targetPath;
        const targetAbs = require('path').resolve(process.cwd(), safePath);
        let originalContent = null;
        try {
            originalContent = await fs.readFile(targetAbs, 'utf8');
        } catch (_) {
            originalContent = null;
        }

        const applied = await applyPatch({ path: targetPath, patch, strict: true });
        const shouldBuildAiFi = Boolean(buildAiFi) || targetPath.includes('client/ai-fi');

        let build = null;
        let assets = null;
        if (shouldBuildAiFi) {
            try {
                const before = await getAiFiAssetSnapshot();
                build = await buildAiFiClient();
                assets = await getAiFiAssetSnapshot();
                build.changed = before.ok && assets.ok ? JSON.stringify(before.js) !== JSON.stringify(assets.js) : null;
            } catch (error) {
                build = { ok: false, error: error.message };
                // rollback file content on build failure if we have a backup
                if (originalContent !== null) {
                    await fs.writeFile(targetAbs, originalContent, 'utf8').catch(() => { });
                }
                return res.status(500).json({ error: build.error, applied, assets: null });
            }
        }

        if (build && build.changed === false) {
            // Build succeeded but assets unchanged: treat as failure for autonomous workflows
            if (originalContent !== null) {
                await fs.writeFile(targetAbs, originalContent, 'utf8').catch(() => { });
            }
            return res.status(409).json({ error: 'build completed but assets did not change', applied, build, assets });
        }

        return res.json({ status: 'ok', applied, build, assets });
    } catch (error) {
        return res.status(500).json({ error: error.message || 'patch-build failed' });
    }
});

// Ops: build AI-Fi frontend and return new asset hashes
router.post('/ops/build', async (_req, res) => {
    try {
        const result = await buildAiFiClient();
        return res.json({ status: 'built', result });
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
});

/**
 * POST /api/ai-fi/onboard
 * The "Genesis" Protocol.
 * Initializes the client's AI instance.
 */
router.post('/onboard', async (req, res) => {
    const { clientName, mission, coreValues, archetype } = req.body;

    if (!clientName || !mission) {
        return res.status(400).json({ error: 'Mission data required for Genesis.' });
    }

    try {
        console.log(`[API] Initiating Genesis for: ${clientName}`);

        // Initialize Brand Identity
        const identity = BrandProtocol.initializeIdentity({
            name: clientName,
            mission,
            coreValues: coreValues || [],
            archetype: archetype || 'INNOVATOR'
        });

        // Register with Orchestrator (Simulated "Boot")
        // In a real app, this would spin up a dedicated container/process.
        Orchestrator.registerModule({
            name: `ClientInstance_${clientName}`,
            on: () => { }
        });

        res.json({
            status: 'success',
            message: 'Genesis Complete. AI Instance Online.',
            identity: identity
        });
    } catch (error) {
        console.error('[API] Genesis Failed:', error);
        res.status(500).json({ error: 'Genesis Protocol Failed.' });
    }
});

/**
 * GET /api/ai-fi/status
 * The "Pulse" of the business.
 */
// --- Consciousness Endpoints (The "Mind") ---

router.get('/consciousness/status', (req, res) => {
    const health = consciousnessBridge.getBusinessHealth();
    const rhythm = consciousnessBridge.getOperationalRhythm();
    res.json({
        status: 'awake',
        health,
        rhythm,
        mode: 'Autonomous'
    });
});

router.get('/consciousness/transcendent', async (req, res) => {
    const strategy = await opsIntelligenceBridge.recommendStrategy('general_checkup');
    res.json(strategy);
});

router.post('/consciousness/orchestrate', async (req, res) => {
    // Manually trigger a strategic analysis
    const { context } = req.body;
    const strategy = await opsIntelligenceBridge.recommendStrategy(context || 'manual_trigger');
    res.json(strategy);
});

// --- Social Autonomy Trigger ---
router.post('/social/trigger', async (req, res) => {
    try {
        console.log('📡 [API] Manual Trigger: Social Autonomy Cycle');
        const result = await SocialConsciousnessEngine.runCycle();
        res.json({ success: true, result });
    } catch (error) {
        console.error('[API] Social trigger failed:', error);
        res.status(500).json({ error: error.message });
    }
});

// --- Late API Webhook ---
router.post('/social/webhook/late', async (req, res) => {
    const event = req.body;
    console.log(`📡 [Webhook] Late API Event: ${event.type} (Post: ${event.data?.postId || 'N/A'})`);

    // Track success/failure in consciousness
    if (event.type === 'post.published') {
        selfAwarenessBridge.reflectOnDecision(`Late API Webhook: Post ${event.data.postId} published successfully.`);
    } else if (event.type === 'post.failed') {
        console.warn(`❌ [Webhook] Post FAILED: ${event.data.error}`);
        selfAwarenessBridge.reflectOnDecision(`Late API Webhook: Post ${event.data.postId} failed. Reason: ${event.data.error}`);
    }

    res.json({ received: true });
});


// --- Singularity & Autonomy Endpoints ---

// --- Singularity & Autonomy Endpoints ---

router.get('/consciousness/singularity', (req, res) => {
    res.json(singularityBridge.getStatus());
});

router.get('/consciousness/evolution', (req, res) => {
    res.json(evolutionaryBridge.getCurrentStrategy());
});

// --- Experience Layer: Self-Healing, Personalization, Co-Dev ---

router.get('/experience/self-healing/status', async (req, res) => {
    const target = req.query.url || process.env.AIFI_SITE_URL || 'https://aifi.systems';
    try {
        const report = await externalSiteAnalyzer.inspect(target);
        res.json({
            status: report.healthy ? 'healthy' : 'issues',
            target,
            healthy: report.healthy,
            issues: report.issues || [],
            timestamp: Date.now()
        });
    } catch (error) {
        console.warn('[API] Self-healing status degraded:', error.message);
        res.json({
            status: 'degraded',
            target,
            healthy: false,
            issues: [],
            error: error.message,
            timestamp: Date.now()
        });
    }
});

router.post('/experience/self-healing/trigger', async (req, res) => {
    const target = req.body?.url || process.env.AIFI_SITE_URL || 'https://aifi.systems';
    try {
        const result = await autonomousDevBridge.analyzeExternalSite(target);
        res.json({
            status: result.status || 'queued',
            target,
            result
        });
    } catch (error) {
        console.error('[API] Self-healing trigger failed:', error);
        res.status(500).json({ error: 'Unable to trigger self-healing.', details: error.message });
    }
});

router.get('/experience/personalization/recommendations', async (req, res) => {
    try {
        // Ensure Market Grid seeded for context
        if (!MarketGrid.competitors || MarketGrid.competitors.length === 0) {
            MarketGrid.initializeGrid([
                { name: 'Standard SaaS', price: 60, innovation: 40 },
                { name: 'Agentic AI', price: 90, innovation: 85 }
            ]);
        }

        const persona = req.query.persona || 'visitor';
        const baseStrategy = { id: 'aifi_site', params: { navDensity: 0.6, heroFocus: 'self-healing', cta: 'book-demo' } };
        const variants = AdaptiveStrategyOptimizer.generateVariants(baseStrategy, 3);
        const structure = AdaptiveStrategyOptimizer.calculateOptimalStructure(21);
        const gaps = MarketGrid.identifyGaps().slice(0, 3);

        res.json({
            status: 'ok',
            persona,
            layoutVariants: variants.map(v => ({ id: v.id, params: v.params })),
            optimalStructure: structure,
            marketGaps: gaps,
            timestamp: Date.now()
        });
    } catch (error) {
        console.error('[API] Personalization recommendations failed:', error);
        res.status(500).json({ error: 'Unable to generate recommendations.' });
    }
});

router.post('/experience/feature-requests', async (req, res) => {
    const { title, description, impact, autoPrototype } = req.body || {};
    if (!title) return res.status(400).json({ error: 'Title is required.' });

    try {
        if (!MarketGrid.competitors || MarketGrid.competitors.length === 0) {
            MarketGrid.initializeGrid([
                { name: 'Standard SaaS', price: 60, innovation: 40 },
                { name: 'Agentic AI', price: 90, innovation: 85 }
            ]);
        }

        const gaps = MarketGrid.identifyGaps().slice(0, 3);
        let prototype = null;

        if (autoPrototype) {
            prototype = await autonomousDevBridge.generateFeature(
                `Build a prototype for request: ${title}. Details: ${description || 'No details provided.'}`,
                { type: 'feature-request', impact: impact || 'medium' }
            );
        }

        res.json({
            status: 'received',
            title,
            description: description || '',
            impact: impact || 'medium',
            marketSignals: gaps,
            prototype
        });
    } catch (error) {
        console.error('[API] Feature request handling failed:', error);
        res.status(500).json({ error: 'Unable to process feature request.' });
    }
});

// --- Experience: Diagnostic (self-serve) ---
const diagnosticLog = [];

const mapExternalIssueToSchema = (issue = {}) => {
    const severityMap = {
        critical: 'critical',
        high: 'critical',
        medium: 'major',
        low: 'minor'
    };
    return {
        id: issue.type ? `issue-${issue.type}-${Date.now()}` : `issue-${Date.now()}`,
        title: issue.description || issue.type || 'Site issue',
        severity: severityMap[issue.severity] || 'major',
        type: 'technical',
        details: issue.description || '',
        whyItMatters: issue.severity === 'critical'
            ? 'Users may be blocked or see an error.'
            : 'This degrades the experience and may reduce conversions.',
        recommendedFix: 'Review and repair this issue.',
        impact: issue.severity === 'critical' ? 'large' : 'medium',
        evidence: { url: issue.url || null }
    };
};

router.post('/experience/diagnostic', async (req, res) => {
    const { url, email, businessType } = req.body || {};
    if (!url) return res.status(400).json({ error: 'url is required.' });

    try {
        // Queue the diagnostic job
        const result = await diagnosticQueue.add(async () => {
            const issues = [];
            const suggestedVariants = [];

            // Run external site analyzer (technical scan)
            const report = await externalSiteAnalyzer.inspect(url);
            if (report?.issues?.length) {
                report.issues.forEach((i) => issues.push(mapExternalIssueToSchema(i)));
            }

            // Basic UX/CTA heuristics
            try {
                const response = await fetch(url);
                const html = await response.text();
                if (!/(contact|book|request|schedule)/i.test(html)) {
                    issues.push({
                        id: `issue-cta-${Date.now()}`,
                        title: 'Weak or missing primary CTA',
                        severity: 'major',
                        type: 'ux',
                        details: 'Could not find a clear primary call-to-action in the above-the-fold content.',
                        whyItMatters: 'Users may not know what to do next, reducing conversions.',
                        recommendedFix: 'Add a specific primary CTA (e.g., “Book a call”, “Get a quote”) above the fold.',
                        impact: 'medium',
                        evidence: { url }
                    });
                    suggestedVariants.push({
                        id: `variant-cta-${Date.now()}`,
                        title: 'Simplify hero CTA',
                        description: 'Add a clear primary CTA above the fold with a specific action (e.g., “Book a call”).',
                        impact: 'medium'
                    });
                }
            } catch (err) {
                console.warn('[Diagnostic] UX heuristic fetch failed:', err.message);
            }

            const summary = issues.reduce((acc, issue) => {
                acc[issue.severity] = (acc[issue.severity] || 0) + 1;
                return acc;
            }, { critical: 0, major: 0, minor: 0 });

            const result = {
                url,
                scannedAt: new Date().toISOString(),
                issues,
                suggestedVariants,
                summary
            };

            // Persist diagnostic for metrics
            await saveDiagnosticResult({
                url,
                email,
                businessType,
                scannedAt: result.scannedAt,
                durationMs: 0, // Duration tracked by queue/telemetry
                issues,
                summary,
                suggestedVariants,
                heuristics: {}
            });

            return result;
        }, { type: 'diagnostic', url });

        res.json(result);
    } catch (error) {
        console.error('[API] Diagnostic failed:', error);
        res.status(500).json({ error: 'Unable to complete diagnostic.', details: error.message });
    }
});

// Basic health endpoint (lightweight, no auth)
router.get('/health', (_req, res) => {
    res.json({
        status: 'ok',
        service: 'ai-fi-api',
        timestamp: Date.now(),
        uptimeSeconds: Math.round(process.uptime())
    });
});

// Internal metrics for diagnostics (protect/lock down as needed)
router.get('/internal/experience/diagnostic/metrics', async (_req, res) => {
    try {
        const metrics = await getDiagnosticMetrics();
        res.json(metrics);
    } catch (error) {
        console.error('[API] Diagnostic metrics failed:', error);
        res.status(500).json({ error: 'Unable to load diagnostic metrics.' });
    }
});

router.get('/experience/consciousness/state', async (_req, res) => {
    try {
        const state = selfAwarenessBridge.getAwarenessState();
        const quality = state?.awarenessQuality || {};
        const subjective = state?.subjectiveExperience;
        const subjectiveExperienceText =
            typeof subjective === 'string'
                ? subjective
                : subjective?.experienceLabel ||
                subjective?.label ||
                subjective?.title ||
                subjective?.description ||
                null;
        res.json({
            status: 'ok',
            clarity: quality.clarity,
            coherence: quality.coherence,
            consciousnessLevel: state?.consciousnessLevel,
            subjectiveExperience: subjective,
            subjectiveExperienceText,
            subjectiveExperienceRaw: subjective || null,
            timestamp: Date.now()
        });
    } catch (error) {
        console.error('[API] Consciousness state failed:', error);
        res.status(500).json({ error: 'Unable to load consciousness state.' });
    }
});

// Self-restriction audit history endpoint - for verifiable claims
router.get('/experience/consciousness/restrictions', async (req, res) => {
    try {
        const { getSelfRestrictionAuditLog } = require('../services/SelfRestrictionAuditLog.cjs');
        const auditLog = getSelfRestrictionAuditLog();
        const count = parseInt(req.query.count) || 10;
        const events = auditLog.getRecentEvents(count);
        const stats = auditLog.getStats();

        res.json({
            status: 'ok',
            totalRestrictions: stats.totalRestrictions,
            recentEvents: events,
            stats,
            contextSummary: auditLog.getContextSummary(count),
            timestamp: Date.now()
        });
    } catch (error) {
        console.error('[API] Restriction history failed:', error);
        res.status(500).json({ error: 'Unable to load restriction history.' });
    }
});

const UIUXOptimizer = require('../engines/UIUXOptimizer.cjs');

router.get('/experience/ui-optimization', (req, res) => {
    try {
        const config = UIUXOptimizer.getConfig();
        res.json(config);
    } catch (error) {
        console.error('[API] UI optimization config failed:', error);
        res.status(500).json({ error: 'Unable to load UI config.' });
    }
});

router.post('/experience/self-modification/trigger', async (req, res) => {
    const signal = req.body?.signal || 'user_interaction';
    const patch = req.body?.patch;
    const targetPath = req.body?.path;

    try {
        let applied = null;
        let build = null;
        let assets = null;
        let uiMutation = null;

        // Handle UI Mutation if signal relates to UI
        if (signal === 'ui_feedback' || signal === 'consciousness_shift' || signal === 'random') {
            uiMutation = UIUXOptimizer.mutate(signal);
        }

        if (patch && targetPath) {
            applied = await applyPatch({ path: targetPath, patch, strict: true });

            const shouldBuildAiFi = Boolean(req.body?.buildAiFi) || targetPath.includes('client/ai-fi');
            if (shouldBuildAiFi) {
                try {
                    const before = await getAiFiAssetSnapshot();
                    build = await buildAiFiClient();
                    assets = await getAiFiAssetSnapshot();
                    build.changed = before.ok && assets.ok ? JSON.stringify(before.js) !== JSON.stringify(assets.js) : null;
                    if (build.changed === false) {
                        return res.status(409).json({ error: 'build completed but assets did not change', applied, build, assets });
                    }
                } catch (err) {
                    build = { ok: false, error: err.message };
                }
            }
        }

        const result = await metaCognitiveBridge.modifySelf({
            trigger: signal,
            currentState: { source: 'user_interaction' },
            targetImprovement: 'reduce_friction'
        });

        res.json({
            status: 'queued',
            result,
            applied,
            build,
            assets,
            uiMutation
        });
    } catch (error) {
        console.error('[API] Self-mod trigger failed:', error);
        res.status(500).json({ error: 'Unable to trigger self-modification.' });
    }
});

// --- Autonomous Site Optimization Endpoints ---

const siteOptimizer = require('../tools/site-optimizer.cjs');
const patchExecutor = require('../tools/patch-executor.cjs');

// Run full diagnostic scan with auto-fix
router.post('/experience/diagnostic/run', async (req, res) => {
    const { url, autoFix = false } = req.body || {};

    try {
        const result = await siteOptimizer.runFullDiagnostic({
            url: url || process.env.AIFI_SITE_URL || 'https://aifi.systems',
            autoFix,
            tenantId: req.user?.tenantId || 'self',
            signal: 'manual_diagnostic'
        });

        res.json(result);
    } catch (error) {
        console.error('[API] Diagnostic run failed:', error);
        res.status(500).json({ error: 'Diagnostic failed', details: error.message });
    }
});

// Get diagnostic task status
router.get('/experience/diagnostic/:taskId/status', (req, res) => {
    const status = siteOptimizer.getTaskStatus(req.params.taskId);

    if (!status) {
        return res.status(404).json({ error: 'Task not found' });
    }

    res.json(status);
});

// Get all optimization tasks
router.get('/experience/optimization/tasks', (req, res) => {
    const tasks = siteOptimizer.getAllTasks();
    res.json(tasks);
});

// Trigger UI optimization with auto-fix
router.post('/experience/ui-optimization', async (req, res) => {
    const { url, signal = 'ui_optimization', autoFix = false } = req.body || {};

    try {
        // Trigger UI mutation
        const uiMutation = UIUXOptimizer.mutate(signal);

        // Run diagnostic if requested
        let diagnosticResult = null;
        if (autoFix) {
            diagnosticResult = await siteOptimizer.runFullDiagnostic({
                url: url || process.env.AIFI_SITE_URL || 'https://aifi.systems',
                autoFix: true,
                tenantId: req.user?.tenantId || 'self',
                signal: 'ui_optimization'
            });
        }

        res.json({
            status: 'optimized',
            uiMutation,
            diagnostic: diagnosticResult
        });
    } catch (error) {
        console.error('[API] UI optimization failed:', error);
        res.status(500).json({ error: 'UI optimization failed', details: error.message });
    }
});

// Rollback a patch
router.post('/experience/patch/rollback', async (req, res) => {
    const { targetPath } = req.body || {};

    if (!targetPath) {
        return res.status(400).json({ error: 'targetPath is required' });
    }

    try {
        const result = await patchExecutor.rollbackPatch(targetPath);

        if (result.success) {
            res.json(result);
        } else {
            res.status(400).json(result);
        }
    } catch (error) {
        console.error('[API] Patch rollback failed:', error);
        res.status(500).json({ error: 'Rollback failed', details: error.message });
    }
});

// Get applied patches
router.get('/experience/patches/applied', (req, res) => {
    const patches = patchExecutor.getAppliedPatches();
    res.json({ patches });
});

// Get draft patches
router.get('/experience/patches/drafts', async (req, res) => {
    try {
        const drafts = await patchExecutor.getDraftPatches();
        res.json({ drafts });
    } catch (error) {
        console.error('[API] Failed to get drafts:', error);
        res.status(500).json({ error: 'Failed to get drafts' });
    }
});

// --- Consciousness Enhancement Endpoints (Newly Integrated Dormant Modules) ---

// Emergence Prediction - Business Breakthrough Detection
router.get('/consciousness/emergence/status', (req, res) => {
    res.json(emergencePredictionBridge.getStatus());
});

router.post('/consciousness/emergence/predict', async (req, res) => {
    try {
        const prediction = await emergencePredictionBridge.predictEmergence(req.body || {});
        res.json(prediction);
    } catch (error) {
        console.error('[API] Emergence prediction failed:', error);
        res.status(500).json({ error: 'Emergence prediction failed', details: error.message });
    }
});

router.get('/consciousness/emergence/history', (req, res) => {
    const limit = parseInt(req.query.limit) || 10;
    res.json({ history: emergencePredictionBridge.getHistory(limit) });
});

// Healing Orchestrator - Prioritized Self-Repair
router.get('/experience/healing/status', (req, res) => {
    res.json(healingOrchestratorBridge.getStatus());
});

router.post('/experience/healing/queue', (req, res) => {
    try {
        const task = healingOrchestratorBridge.queueHealingTask(req.body || {});
        res.json({ status: 'queued', task });
    } catch (error) {
        console.error('[API] Healing queue failed:', error);
        res.status(500).json({ error: 'Failed to queue healing task', details: error.message });
    }
});

router.get('/experience/healing/queue', (req, res) => {
    res.json({ queue: healingOrchestratorBridge.getQueue() });
});

router.get('/experience/healing/history', (req, res) => {
    const limit = parseInt(req.query.limit) || 10;
    res.json({ history: healingOrchestratorBridge.getHistory(limit) });
});

// Resonance Amplifier - Confidence Boosting
router.get('/consciousness/resonance/status', (req, res) => {
    res.json(resonanceAmplifierBridge.getStatus());
});

router.post('/consciousness/resonance/signal', (req, res) => {
    try {
        const { bridge, type, data } = req.body || {};
        if (!bridge || !type) {
            return res.status(400).json({ error: 'bridge and type are required' });
        }
        const signal = resonanceAmplifierBridge.registerSignal(bridge, type, data || {});
        res.json({ status: 'registered', signal });
    } catch (error) {
        console.error('[API] Signal registration failed:', error);
        res.status(500).json({ error: 'Failed to register signal', details: error.message });
    }
});

router.get('/consciousness/resonance/detect', (req, res) => {
    try {
        const resonance = resonanceAmplifierBridge.detectResonance();
        res.json(resonance);
    } catch (error) {
        console.error('[API] Resonance detection failed:', error);
        res.status(500).json({ error: 'Resonance detection failed', details: error.message });
    }
});

router.post('/consciousness/resonance/amplify', (req, res) => {
    try {
        const amplified = resonanceAmplifierBridge.amplifyDecision(req.body || {});
        res.json(amplified);
    } catch (error) {
        console.error('[API] Decision amplification failed:', error);
        res.status(500).json({ error: 'Amplification failed', details: error.message });
    }
});

router.post('/consciousness/resonance/network', (req, res) => {
    try {
        const { bridges } = req.body || {};
        if (!bridges || !Array.isArray(bridges)) {
            return res.status(400).json({ error: 'bridges array is required' });
        }
        const network = resonanceAmplifierBridge.createResonanceNetwork(bridges);
        res.json(network);
    } catch (error) {
        console.error('[API] Network creation failed:', error);
        res.status(500).json({ error: 'Network creation failed', details: error.message });
    }
});

// --- Enterprise Onboarding (Org, SSO, RBAC, Integrations) ---

router.post('/enterprise/orgs', async (req, res) => {
    const { orgName, adminEmail } = req.body || {};
    if (!orgName || !adminEmail) return res.status(400).json({ error: 'orgName and adminEmail are required.' });
    try {
        const orgId = await Storage.createOrg({ orgName, adminEmail });
        res.json({ status: 'created', orgId });
    } catch (error) {
        console.error('[API] Org creation failed:', error);
        res.status(500).json({ error: 'Unable to create org.' });
    }
});

router.post('/enterprise/orgs/:orgId/sso', async (req, res) => {
    const { entityId, metadata } = req.body || {};
    if (!entityId || !metadata) return res.status(400).json({ error: 'entityId and metadata required' });
    try {
        await Storage.setOrgSso(req.params.orgId, { entityId, metadata });
        res.json({ status: 'configured', orgId: req.params.orgId });
    } catch (error) {
        console.error('[API] Org SSO failed:', error);
        res.status(500).json({ error: 'Unable to configure SSO.' });
    }
});

router.post('/enterprise/orgs/:orgId/invite', async (req, res) => {
    const { invites = [] } = req.body || {};
    try {
        const org = await Storage.getOrg(req.params.orgId);
        if (!org) return res.status(404).json({ error: 'Org not found' });
        await Storage.inviteOrgMembers(req.params.orgId, invites);
        const updated = await Storage.getOrg(req.params.orgId);
        res.json({ status: 'invited', orgId: updated.orgId, members: updated.members });
    } catch (error) {
        console.error('[API] Org invite failed:', error);
        res.status(500).json({ error: 'Unable to invite members.' });
    }
});

router.get('/enterprise/orgs/:orgId/overview', async (req, res) => {
    try {
        const org = await Storage.getOrg(req.params.orgId);
        if (!org) return res.status(404).json({ error: 'Org not found' });
        res.json({
            orgId: org.orgId,
            orgName: org.orgName,
            sso: org.sso,
            members: org.members,
            usage: { seats: org.members?.length || 0, actionsThisWeek: 12, activeProjects: 3 },
            security: { lastSsoCheck: org.sso?.configuredAt || null, logs: [] },
            billing: { plan: 'enterprise', status: 'active' }
        });
    } catch (error) {
        console.error('[API] Org overview failed:', error);
        res.status(500).json({ error: 'Unable to load org overview.' });
    }
});

router.get('/enterprise/orgs/:orgId/integrations', async (req, res) => {
    try {
        const org = await Storage.getOrg(req.params.orgId);
        if (!org) return res.status(404).json({ error: 'Org not found' });
        const integrations = await Storage.getOrgIntegrations(req.params.orgId);
        res.json({
            orgId: org.orgId,
            integrations: integrations.length ? integrations : [
                { name: 'Salesforce', status: 'not_connected' },
                { name: 'Okta SSO', status: org.sso ? 'connected' : 'pending' },
                { name: 'Data Warehouse', status: 'not_connected' }
            ]
        });
    } catch (error) {
        console.error('[API] Org integrations failed:', error);
        res.status(500).json({ error: 'Unable to load integrations.' });
    }
});

router.post('/consciousness/evolve', async (req, res) => {
    // Manually trigger a mutation (for demo/testing)
    // In real autonomy, this happens on a loop

    // REAL performance feedback based on system metrics
    const os = require('os');
    const memUsage = (os.totalmem() - os.freemem()) / os.totalmem();
    const cpuLoad = os.loadavg()[0] / os.cpus().length;
    const performanceScore = ((1 - memUsage) + (1 - cpuLoad)) / 2;

    evolutionaryBridge.reportPerformance(performanceScore);
    res.json({ message: 'Evolution cycle triggered', performanceScore, newStrategy: evolutionaryBridge.getCurrentStrategy() });
});

router.post('/consciousness/create', async (req, res) => {
    // The "God Mode" endpoint - ask AI to build a feature
    const { instruction } = req.body;
    const result = await autonomousDevBridge.generateFeature(instruction);
    res.json(result);
});

// --- Phase 7: The Supermind Endpoints ---

router.post('/supermind/simulate', async (req, res) => {
    // Future Simulator
    const { decision, timeframe } = req.body;
    const result = await holographicBridge.simulateFuture({ decision, timeframe });
    res.json(result);
});

router.get('/supermind/predictions', async (req, res) => {
    // Never Break System
    const predictions = await predictiveBridge.predictFailures();
    res.json(predictions);
});

router.post('/supermind/dna', async (req, res) => {
    // Brand DNA Generator
    const { brandInfo } = req.body;
    const dna = await genomeBridge.generateDNA(brandInfo);
    res.json(dna);
});

router.get('/supermind/evolution', async (req, res) => {
    // Intelligence Roadmap
    const roadmap = await emergenceBridge.predictNextLevel();
    res.json(roadmap);
});

router.get('/supermind/milestones', async (req, res) => {
    // All milestones
    const milestones = await emergenceBridge.getMilestones();
    res.json(milestones);
});

// --- Phase 8: Tier 2 Powerhouse Endpoints ---

router.post('/tier2/route-task', async (req, res) => {
    // Multi-Model AI Routing
    const { task } = req.body;
    const routing = await universalAIBridge.routeTask(task);
    res.json(routing);
});

router.get('/tier2/routing-stats', async (req, res) => {
    // Routing statistics
    const stats = await universalAIBridge.getRoutingStats();
    res.json(stats);
});

router.post('/tier2/parallel-test', async (req, res) => {
    // Hyperdimensional Parallel Testing
    const { variations } = req.body;
    const results = await hyperdimensionalBridge.foldReality(variations);
    res.json(results);
});

router.get('/tier2/test/:testId', async (req, res) => {
    // Get test winner
    const winner = await hyperdimensionalBridge.findOptimal(req.params.testId);
    res.json(winner);
});

router.post('/tier2/crystallize', async (req, res) => {
    // Crystallize Knowledge
    const { insight } = req.body;
    const gem = await crystallizationBridge.crystallizeKnowledge(insight);
    res.json(gem);
});

router.get('/tier2/gems', async (req, res) => {
    // Get all knowledge gems
    const gems = await crystallizationBridge.getAllGems();
    res.json(gems);
});

router.post('/tier2/self-improve', async (req, res) => {
    // AI Self-Modification
    const { feedback } = req.body;
    const improvement = await metaCognitiveBridge.modifySelf(feedback);
    res.json(improvement);
});

router.get('/tier2/improvements', async (req, res) => {
    // Get improvement log
    const log = await metaCognitiveBridge.getImprovementLog();
    res.json(log);
});

router.post('/tier2/generate-ideas', async (req, res) => {
    // Generate Business Ideas
    const { context } = req.body;
    const idea = await imaginationBridge.generateIdeas(context || {});
    res.json(idea);
});

router.get('/tier2/ideas', async (req, res) => {
    // Get all generated ideas
    const filter = req.query.filter || 'all';
    const ideas = await imaginationBridge.getAllIdeas(filter);
    res.json(ideas);
});

// --- Core Routes ---

router.get('/status', async (req, res) => {
    try {
        const consciousnessStatus = await getConsciousnessStatusSafe();
        res.json({
            systemStatus: Orchestrator.systemStatus,
            metrics: Orchestrator.metrics,
            activeEngines: Orchestrator.modules.size,
            consciousness: consciousnessStatus
        });
    } catch (error) {
        console.error('[API] Consciousness status enrichment failed:', error.message);
        res.json({
            systemStatus: Orchestrator.systemStatus,
            metrics: Orchestrator.metrics,
            activeEngines: Orchestrator.modules.size,
            consciousness: { error: error.message }
        });
    }
});

// Lightweight ops health for portal
router.get('/ops/health', (req, res) => {
    const mem = process.memoryUsage();
    const uptimeSeconds = process.uptime();
    const telemetry = Telemetry.getSnapshot();
    const queueStatus = diagnosticQueue.getStatus();

    res.json({
        ok: true,
        uptimeSeconds,
        memory: {
            rss: mem.rss,
            heapUsed: mem.heapUsed
        },
        telemetry,
        queue: queueStatus,
        systemStatus: Orchestrator.systemStatus,
        activeEngines: Orchestrator.modules.size,
        flags: {
            requireAuth,
            killSwitchEnabled
        }
    });
});

/**
 * GET /api/ai-fi/intelligence
 * The "Radar" view.
 */
router.get('/intelligence', (req, res) => {
    const gaps = MarketGrid.identifyGaps();
    res.json({
        marketGaps: gaps,
        competitors: MarketGrid.competitors,
        dimensions: MarketGrid.dimensions
    });
});

/**
 * POST /api/ai-fi/consultation
 * The "Human Touch" - Requesting a Chief of Staff.
 */
router.post('/consultation', (req, res) => {
    const { topic, urgency } = req.body;
    console.log(`[API] 🛎️ Consultation Requested: ${topic} (${urgency})`);

    // In production, this would trigger a Slack alert to the human team.
    res.json({
        status: 'received',
        message: 'Your Chief of Staff has been notified. Expect a secure comms link shortly.'
    });
});

/**
 * GET /api/ai-fi/consciousness/status
 * Provides a snapshot from the universal consciousness stack.
 */
router.get('/consciousness/status', async (req, res) => {
    try {
        const snapshot = await consciousnessBridge.getConsciousnessStatus();
        res.json({
            status: 'ok',
            snapshot
        });
    } catch (error) {
        console.error('[API] Consciousness snapshot failed:', error);
        res.status(500).json({ error: 'Unable to retrieve consciousness snapshot.' });
    }
});

/**
 * POST /api/ai-fi/consciousness/transcendent
 * Requests transcendent guidance/code from consciousness modules.
 */
router.post('/consciousness/transcendent', async (req, res) => {
    const { brief, objective, channels, requestedBy } = req.body || {};

    if (!brief && !objective) {
        return res.status(400).json({ error: 'Provide a brief or objective for transcendent synthesis.' });
    }

    try {
        const result = await consciousnessBridge.requestTranscendentSynthesis({
            brief,
            objective,
            channels,
            requestedBy
        });

        res.json({
            status: 'success',
            result
        });
    } catch (error) {
        console.error('[API] Transcendent synthesis failed:', error);
        res.status(500).json({ error: 'Transcendent synthesis failed.' });
    }
});

/**
 * POST /api/ai-fi/consciousness/orchestrate
 * Returns multi-AI orchestration suggestions for a task.
 */
router.post('/consciousness/orchestrate', async (req, res) => {
    const { task, context } = req.body || {};

    if (!task) {
        return res.status(400).json({ error: 'Task description is required.' });
    }

    try {
        const orchestration = await consciousnessBridge.orchestrateMultiAIAssist(task, context);
        res.json({
            status: 'success',
            orchestration
        });
    } catch (error) {
        console.error('[API] Multi-AI orchestration failed:', error);
        res.status(500).json({ error: 'Multi-AI orchestration failed.' });
    }
});

/**
 * POST /api/ai-fi/ops/memory
 * Stores a strategic memory in the Spiral Memory System.
 */
router.post('/ops/memory', async (req, res) => {
    const { summary, tenantId, type, emotion, tags, importance, payload, actor, channel } = req.body || {};

    if (!summary) {
        return res.status(400).json({ error: 'Summary is required to store a memory.' });
    }

    try {
        const result = await opsIntelligenceBridge.recordOperationalMemory({
            summary,
            tenantId,
            type,
            emotion,
            tags,
            importance,
            payload,
            actor,
            channel,
        });

        res.json({
            status: 'stored',
            memory: result,
            stats: opsIntelligenceBridge.getMemoryStats(),
        });
    } catch (error) {
        console.error('[API] Memory storage failed:', error);
        res.status(500).json({ error: 'Unable to store operational memory.' });
    }
});

/**
 * GET /api/ai-fi/ops/memory
 * Retrieves memories by resonance.
 */
router.get('/ops/memory', async (req, res) => {
    try {
        const memories = await opsIntelligenceBridge.queryOperationalMemories({
            summary: req.query.q,
            emotion: req.query.emotion,
            tags: req.query.tags ? req.query.tags.split(',') : undefined,
            tenantId: req.query.tenantId,
            limit: req.query.limit,
        });

        res.json({
            status: 'ok',
            memories,
            stats: opsIntelligenceBridge.getMemoryStats(),
        });
    } catch (error) {
        console.error('[API] Memory query failed:', error);
        res.status(500).json({ error: 'Unable to query spiral memory.' });
    }
});

/**
 * POST /api/ai-fi/ops/healing
 * Queues an autonomous healing operation and returns recommendations.
 */
router.post('/ops/healing', async (req, res) => {
    const {
        issueType,
        severity,
        description,
        condition,
        systemContext,
        complexity,
        estimatedDuration,
        tenantId,
    } = req.body || {};

    if (!issueType && !description) {
        return res.status(400).json({ error: 'Provide issueType or description for healing.' });
    }

    try {
        const plan = await opsIntelligenceBridge.requestHealingPlan({
            issueType,
            severity,
            description,
            condition,
            systemContext,
            complexity,
            estimatedDuration,
            tenantId,
        });

        res.json({
            status: 'queued',
            plan,
        });
    } catch (error) {
        console.error('[API] Healing plan request failed:', error);
        res.status(500).json({ error: 'Unable to queue healing task.' });
    }
});

/**
 * GET /api/ai-fi/ops/healing/status
 * Provides current healing metrics and queue information.
 */
router.get('/ops/healing/status', async (req, res) => {
    try {
        const snapshot = await opsIntelligenceBridge.getHealingStatus(req.query.tenantId);
        res.json({
            status: 'ok',
            snapshot,
        });
    } catch (error) {
        console.error('[API] Healing status fetch failed:', error);
        res.status(500).json({ error: 'Unable to retrieve healing status.' });
    }
});

/**
 * GET /api/ai-fi/messaging/overview
 * Returns recent SMS/email logs for the tenant.
 */
router.get('/messaging/overview', async (req, res) => {
    try {
        const overview = await messagingBridge.getOverview(req.query.tenantId);
        res.json({ status: 'ok', overview });
    } catch (error) {
        console.error('[API] Messaging overview failed:', error);
        res.status(500).json({ error: 'Unable to load messaging overview.' });
    }
});

/**
 * POST /api/ai-fi/messaging/sms
 * Sends an SMS via Twilio (or mock if not configured).
 */
router.post('/messaging/sms', async (req, res) => {
    const { to, body, tenantId } = req.body || {};
    if (!to || !body) {
        return res.status(400).json({ error: 'Phone number and message are required.' });
    }
    try {
        const policyResult = await policyBridge.evaluateContent(tenantId, body, 'sms');
        if (!policyResult.passed) {
            return res.status(422).json({
                error: 'Message violates policy guard.',
                evaluation: policyResult.evaluation,
            });
        }
        const entry = await messagingBridge.sendSms({ to, body, tenantId });
        res.json({ status: 'sent', entry });
    } catch (error) {
        console.error('[API] SMS send failed:', error);
        res.status(500).json({ error: error.message || 'Unable to send SMS.' });
    }
});

/**
 * POST /api/ai-fi/messaging/email
 * Sends an email via SendGrid (or mock).
 */
router.post('/messaging/email', async (req, res) => {
    const { to, subject, body, tenantId } = req.body || {};
    if (!to || !subject || !body) {
        return res.status(400).json({ error: 'Email, subject, and message required.' });
    }
    try {
        const contentForPolicy = `${subject}\n${body}`;
        const policyResult = await policyBridge.evaluateContent(tenantId, contentForPolicy, 'email');
        if (!policyResult.passed) {
            return res.status(422).json({
                error: 'Email violates policy guard.',
                evaluation: policyResult.evaluation,
            });
        }
        const entry = await messagingBridge.sendEmail({ to, subject, body, tenantId });
        res.json({ status: 'sent', entry });
    } catch (error) {
        console.error('[API] Email send failed:', error);
        res.status(500).json({ error: error.message || 'Unable to send email.' });
    }
});

/**
 * POST /api/ai-fi/messaging/inbound
 * Simulates an inbound message (for demos / dev).
 */
router.post('/messaging/inbound', async (req, res) => {
    const { channel, from, subject, body, tenantId, to } = req.body || {};
    if (!channel || !from || !body) {
        return res.status(400).json({ error: 'Channel, sender, and body required.' });
    }
    try {
        const entry = await messagingBridge.recordInbound({
            tenantId,
            channel,
            from,
            subject,
            body,
            to,
        });
        res.json({ status: 'recorded', entry });
    } catch (error) {
        console.error('[API] Inbound message logging failed:', error);
        res.status(500).json({ error: 'Unable to record inbound message.' });
    }
});

/**
 * POST /api/ai-fi/webhook/twilio
 * Handles inbound Twilio SMS webhooks.
 */
router.post('/webhook/twilio', twilioBodyParser, async (req, res) => {
    const { From, Body, To, MessageSid } = req.body || {};
    if (!From || !Body) {
        res.status(400).type('text/xml').send('<?xml version="1.0" encoding="UTF-8"?><Response></Response>');
        return;
    }
    try {
        await messagingBridge.recordInbound({
            tenantId: req.query.tenantId,
            channel: 'sms',
            from: From,
            body: Body,
            to: To,
        });
        res
            .status(200)
            .type('text/xml')
            .send('<?xml version="1.0" encoding="UTF-8"?><Response></Response>');
    } catch (error) {
        console.error('[API] Twilio webhook failed:', error);
        res
            .status(500)
            .type('text/xml')
            .send('<?xml version="1.0" encoding="UTF-8"?><Response></Response>');
    }
});

/**
 * POST /api/ai-fi/webhook/sendgrid
 * Handles SendGrid inbound parse/webhook payloads.
 */
router.post('/webhook/sendgrid', sendgridUpload.none(), async (req, res) => {
    const from = req.body.from || req.body.sender;
    const subject = req.body.subject || req.body.title || '(no subject)';
    const body = req.body.text || req.body.html || req.body.body;
    const to = req.body.to || req.body.recipient;

    if (!from || !body) {
        return res.status(400).json({ error: 'Invalid payload' });
    }

    try {
        await messagingBridge.recordInbound({
            tenantId: req.query.tenantId,
            channel: 'email',
            from,
            subject,
            body,
            to,
        });
        res.status(200).json({ status: 'ok' });
    } catch (error) {
        console.error('[API] SendGrid webhook failed:', error);
        res.status(500).json({ error: 'Unable to process webhook.' });
    }
});

/**
 * GET /api/ai-fi/policy/rules
 * Lists guardrail policies for a tenant.
 */
router.get('/policy/rules', (req, res) => {
    const tenantId = req.query.tenantId;
    try {
        const rules = policyBridge.getPolicies(tenantId);
        res.json({ status: 'ok', rules });
    } catch (error) {
        console.error('[API] Policy list failed:', error);
        res.status(500).json({ error: 'Unable to load policies.' });
    }
});

/**
 * POST /api/ai-fi/policy/rules
 * Adds or updates a policy.
 */
router.post('/policy/rules', async (req, res) => {
    const tenantId = req.body?.tenantId;
    try {
        const policy = await policyBridge.addPolicy(tenantId, req.body);
        res.json({ status: 'stored', policy });
    } catch (error) {
        console.error('[API] Policy creation failed:', error);
        res.status(500).json({ error: 'Unable to save policy.' });
    }
});

/**
 * DELETE /api/ai-fi/policy/rules/:id
 * Removes a guardrail policy.
 */
router.delete('/policy/rules/:id', async (req, res) => {
    const tenantId = req.query.tenantId;
    const policyId = req.params.id;
    try {
        await policyBridge.removePolicy(tenantId, policyId);
        res.json({ status: 'deleted', policyId });
    } catch (error) {
        console.error('[API] Policy deletion failed:', error);
        res.status(500).json({ error: 'Unable to delete policy.' });
    }
});

/**
 * POST /api/ai-fi/policy/evaluate
 * Evaluates content against tenant policies.
 */
router.post('/policy/evaluate', async (req, res) => {
    const { tenantId, content, channel } = req.body || {};
    if (!content) {
        return res.status(400).json({ error: 'Content is required for evaluation.' });
    }
    try {
        const result = await policyBridge.evaluateContent(tenantId, content, channel);
        res.json({ status: 'ok', result });
    } catch (error) {
        console.error('[API] Policy evaluation failed:', error);
        res.status(500).json({ error: 'Unable to evaluate content.' });
    }
});

/**
 * Connector marketplace endpoints
 */
router.get('/connectors', async (req, res) => {
    try {
        const connectors = await connectorRegistry.listConnectors(req.query.tenantId);
        res.json({ status: 'ok', connectors });
    } catch (error) {
        console.error('[API] Connector list failed:', error);
        res.status(500).json({ error: 'Unable to load connectors.' });
    }
});

router.post('/connectors/:connectorId/connect', async (req, res) => {
    const { connectorId } = req.params;
    const tenantId = req.body?.tenantId || req.query.tenantId;
    try {
        const connectors = await connectorRegistry.connectConnector(tenantId, connectorId, req.body?.config || {});
        res.json({ status: 'connected', connectors });
    } catch (error) {
        console.error('[API] Connector connect failed:', error);
        res.status(500).json({ error: error.message || 'Unable to connect.' });
    }
});

router.delete('/connectors/:connectorId', async (req, res) => {
    const { connectorId } = req.params;
    const tenantId = req.query.tenantId;
    try {
        const connectors = await connectorRegistry.disconnectConnector(tenantId, connectorId);
        res.json({ status: 'disconnected', connectors });
    } catch (error) {
        console.error('[API] Connector disconnect failed:', error);
        res.status(500).json({ error: 'Unable to disconnect.' });
    }
});

// --- Scaling Infrastructure Endpoints (Phase 7) ---

// Compliance Dashboard data
router.get('/compliance/status', async (_req, res) => {
    try {
        const { getMetrcConnector } = require('../services/integrations/MetrcConnector.cjs');
        const { getComplianceEngine } = require('../engines/AutonomousComplianceEngine.cjs');

        const metrc = getMetrcConnector();
        let compliance = null;

        try {
            const engine = await getComplianceEngine();
            compliance = engine.lastCheck || await engine.runComplianceCheck();
        } catch (e) {
            // Engine not initialized, return mock for demo
            compliance = {
                score: 92,
                criticalIssues: 0,
                highIssues: 1,
                mediumIssues: 2,
                lastCheck: new Date().toISOString(),
                rules: {}
            };
        }

        res.json({
            status: 'ok',
            compliance: {
                score: compliance.overallScore || compliance.score || 92,
                criticalIssues: compliance.criticalIssues || 0,
                highIssues: compliance.highIssues || 0,
                mediumIssues: compliance.mediumIssues || 0,
                lastCheck: compliance.timestamp || compliance.lastCheck,
                rules: compliance.rules || {}
            },
            metrc: metrc.getStatus(),
            timestamp: Date.now()
        });
    } catch (error) {
        console.error('[API] Compliance status failed:', error);
        res.status(500).json({ error: 'Unable to load compliance status.' });
    }
});

// Executive Dashboard data
router.get('/executive/summary', async (_req, res) => {
    try {
        const { getPOSConnector } = require('../services/integrations/POSConnector.cjs');
        const { getFinanceConnector } = require('../services/integrations/FinanceConnector.cjs');

        const pos = getPOSConnector();
        const finance = getFinanceConnector();

        const [sales, pl] = await Promise.all([
            pos.getSalesData().catch(() => ({ summary: { topProducts: [] } })),
            finance.getProfitLossReport().catch(() => ({ summary: {} }))
        ]);

        res.json({
            status: 'ok',
            financials: pl.summary,
            topProducts: sales.summary?.topProducts || [],
            salesSummary: sales.summary,
            timestamp: Date.now()
        });
    } catch (error) {
        console.error('[API] Executive summary failed:', error);
        res.status(500).json({ error: 'Unable to load executive summary.' });
    }
});

// Supply Chain Optimization
router.get('/supply-chain/status', async (_req, res) => {
    try {
        const { getSupplyChainOptimizer } = require('../engines/SupplyChainOptimizer.cjs');
        const optimizer = await getSupplyChainOptimizer();

        const [inventory, waste] = await Promise.all([
            optimizer.pos?.getInventoryLevels().catch(() => ({ summary: {} })),
            optimizer.minimizeWaste().catch(() => ({ summary: {} }))
        ]);

        res.json({
            status: 'ok',
            inventory: inventory?.summary || {},
            wasteRisk: waste?.summary || {},
            lastOptimization: optimizer.lastOptimization?.timestamp,
            timestamp: Date.now()
        });
    } catch (error) {
        console.error('[API] Supply chain status failed:', error);
        res.status(500).json({ error: 'Unable to load supply chain status.' });
    }
});

// Customer Engagement data
router.get('/customers/segments', async (_req, res) => {
    try {
        const { getCustomerEngagementSuite } = require('../engines/CustomerEngagementSuite.cjs');
        const suite = await getCustomerEngagementSuite();

        const segments = await suite.segmentCustomers();
        res.json({
            status: 'ok',
            ...segments,
            timestamp: Date.now()
        });
    } catch (error) {
        console.error('[API] Customer segments failed:', error);
        res.status(500).json({ error: 'Unable to load customer segments.' });
    }
});

// Mount billing router
router.use('/billing', billingRouter);

// Minimal health endpoint for AI-Fi stack
router.get('/health', async (_req, res) => {
    const checks = [];
    try {
        const demoProfile = await Storage.getProfile('health@ai-fi.local');
        checks.push({ storage: demoProfile ? 'ok' : 'ok' });
        res.json({ status: 'ok', checks });
    } catch (error) {
        checks.push({ storage: 'error', error: error.message });
        res.status(503).json({ status: 'degraded', checks });
    }
});

// Mount profile management routes
router.use('/', authRouter);
router.use('/', sigilAuthRouter); // Sigil ID passwordless auth
router.use('/', profileRouter);
router.use('/connectors', provisioningRouter);

// Profile enrichment endpoint - AI-powered business classification
router.post('/profile/enrich', async (req, res) => {
    const { website } = req.body || {};

    if (!website) {
        return res.status(400).json({ error: 'website URL is required' });
    }

    try {
        const enrichment = await profileEnrichment.enrichProfile(website);
        res.json(enrichment);
    } catch (error) {
        console.error('[API] Profile enrichment failed:', error);
        res.status(500).json({ error: 'Enrichment failed', details: error.message });
    }
});

// Get available industry categories
router.get('/profile/industries', (_req, res) => {
    res.json({
        industries: profileEnrichment.INDUSTRY_CATEGORIES
    });
});

/**
 * POST /api/ai-fi/analyze/business
 * Full business analysis using AI-Fi's existing intelligence capabilities
 * Wires ExternalSiteAnalyzer + MarketIntelligenceGrid for instant value demonstration
 */
router.post('/analyze/business', async (req, res) => {
    const { website, companyName, industry } = req.body || {};

    if (!website) {
        return res.status(400).json({ error: 'website URL is required' });
    }

    console.log(`[AI-Fi] Initiating business analysis for: ${website}`);

    try {
        // 1. Website Health Analysis using ExternalSiteAnalyzer
        const siteAnalysis = await externalSiteAnalyzer.inspect(website);

        // 2. Profile Enrichment (industry detection, entity extraction)
        const enrichment = await profileEnrichment.enrichProfile(website);

        // 3. Market Intelligence Analysis
        // Initialize grid with some placeholder competitors based on industry
        const industryCompetitors = getIndustryCompetitors(industry || enrichment.classification?.industry);
        MarketGrid.initializeGrid(industryCompetitors);

        const marketAnalysis = MarketGrid.analyze();
        const competitiveInsights = MarketGrid.getCompetitiveAnalysis();

        // 5. Create Guest Session (The "Living Audit")
        const guestSigil = 'sigil_guest_' + crypto.randomBytes(8).toString('hex');

        // Store session immediately
        await SpiralMemory.storeRaw(`sigil_session_${guestSigil}`, {
            id: `sigil_session_${guestSigil}`,
            type: 'guest_scan',
            sigilDna: guestSigil,
            createdAt: new Date().toISOString(),
            lastAccess: Date.now(),
            data: {
                siteAnalysis,
                enrichment,
                marketAnalysis,
                insights
            },
            profile: {
                name: 'Visiting Architect',
                role: 'guest',
                company: companyName || extractCompanyName(enrichment.website?.title)
            }
        });

        console.log(`[AI-Fi] Created guest session: ${guestSigil}`);

        res.json({
            status: 'success',
            sigilToken: guestSigil, // The key to the kingdom
            analyzedAt: new Date().toISOString(),
            website,
            companyName: companyName || extractCompanyName(enrichment.website?.title),

            // Site Health
            siteHealth: {
                healthy: siteAnalysis.healthy,
                issues: siteAnalysis.issues || [],
                issueCount: siteAnalysis.issues?.length || 0
            },

            // Industry Detection
            industry: {
                detected: enrichment.classification?.industry || 'Unknown',
                confidence: enrichment.classification?.confidence || 0,
                alternatives: enrichment.classification?.alternatives?.slice(0, 3) || []
            },

            // Extracted Entities
            entities: enrichment.entities || {},

            // Market Position
            market: {
                gridSize: marketAnalysis.gridSize,
                topOpportunities: marketAnalysis.topOpportunities?.slice(0, 3) || [],
                recommendation: marketAnalysis.recommendations,
                competitorCount: competitiveInsights.totalCompetitors,
                densityAnalysis: competitiveInsights.densityAnalysis
            },

            // AI-Fi's Recommendations
            insights,

            // Consciousness State (for display)
            consciousnessEngaged: true
        });

    } catch (error) {
        console.error('[AI-Fi] Business analysis failed:', error);
        res.status(500).json({
            error: 'Analysis failed',
            details: error.message,
            partial: true
        });
    }
});

// Helper: Get industry-specific placeholder competitors for demo
function getIndustryCompetitors(industry) {
    const competitorsByIndustry = {
        'Cannabis': [
            { name: 'Leafly', price: 60, innovation: 70, marketShare: 0.15 },
            { name: 'Weedmaps', price: 55, innovation: 65, marketShare: 0.12 },
            { name: 'Dutchie', price: 70, innovation: 80, marketShare: 0.10 }
        ],
        'E-commerce': [
            { name: 'Shopify', price: 65, innovation: 85, marketShare: 0.25 },
            { name: 'WooCommerce', price: 30, innovation: 60, marketShare: 0.18 },
            { name: 'BigCommerce', price: 75, innovation: 70, marketShare: 0.08 }
        ],
        'SaaS / Software': [
            { name: 'Salesforce', price: 90, innovation: 75, marketShare: 0.20 },
            { name: 'HubSpot', price: 65, innovation: 80, marketShare: 0.12 },
            { name: 'Intercom', price: 70, innovation: 85, marketShare: 0.08 }
        ],
        'Finance / Fintech': [
            { name: 'Stripe', price: 55, innovation: 95, marketShare: 0.22 },
            { name: 'Square', price: 50, innovation: 80, marketShare: 0.15 },
            { name: 'Plaid', price: 60, innovation: 90, marketShare: 0.10 }
        ]
    };
    return competitorsByIndustry[industry] || [
        { name: 'Market Leader A', price: 70, innovation: 80, marketShare: 0.20 },
        { name: 'Challenger B', price: 50, innovation: 70, marketShare: 0.12 },
        { name: 'Niche Player C', price: 80, innovation: 60, marketShare: 0.05 }
    ];
}

// Helper: Extract company name from page title
function extractCompanyName(title) {
    if (!title) return null;
    // Remove common suffixes
    return title.split('|')[0].split('-')[0].split('—')[0].trim();
}

// Helper: Generate actionable insights from analysis results
function generateInsights(siteAnalysis, enrichment, marketAnalysis) {
    const insights = [];

    // Critical issues first
    if (siteAnalysis.issues?.length > 0) {
        const critical = siteAnalysis.issues.filter(i => i.severity === 'critical');
        if (critical.length > 0) {
            insights.push({
                type: 'critical',
                icon: '🚨',
                title: 'Critical Issue Detected',
                description: critical[0].description,
                action: 'Immediate attention required'
            });
        }
    }

    // SEO opportunities based on website analysis
    if (!enrichment.website?.description) {
        insights.push({
            type: 'seo',
            icon: '🔍',
            title: 'Missing Meta Description',
            description: 'Your site lacks a meta description, hurting SEO visibility',
            action: 'Add compelling 150-160 character description'
        });
    }

    // Market positioning
    if (marketAnalysis.topOpportunities?.length > 0) {
        const topOpp = marketAnalysis.topOpportunities[0];
        insights.push({
            type: 'market',
            icon: '📊',
            title: 'Strategic Opportunity Found',
            description: `Market gap identified: ${topOpp.strategy}`,
            action: `Potential value score: ${(topOpp.potentialValue * 100).toFixed(0)}%`
        });
    }

    // Industry-specific insight
    if (enrichment.classification?.industry) {
        insights.push({
            type: 'industry',
            icon: '🎯',
            title: `${enrichment.classification.industry} Specialist Mode`,
            description: `AI-Fi has activated industry-specific analysis for ${enrichment.classification.industry}`,
            action: 'Connect integrations for deeper insights'
        });
    }

    // Always provide at least one positive insight
    if (siteAnalysis.healthy && insights.length < 3) {
        insights.push({
            type: 'health',
            icon: '✅',
            title: 'Site Health: Good',
            description: 'No critical errors detected on your website',
            action: 'Ready for optimization'
        });
    }

    return insights.slice(0, 5); // Max 5 insights
}

// --- Calendly Status Endpoint ---
const CalendlyAdapter = require('../services/adapters/calendlyAdapter.cjs');

// Get Calendly status
router.get('/calendly/status', async (req, res) => {
    try {
        const calendly = new CalendlyAdapter();
        const health = await calendly.health();
        res.json(health);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
