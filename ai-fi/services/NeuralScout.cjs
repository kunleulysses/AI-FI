/**
 * NeuralScout.cjs
 * 
 * PHALANX SYSTEM SUPERVISOR
 * " The All-Seeing Eye of the AI-Fi Ecosystem "
 * 
 * RESPONSIBILITIES:
 * 1. TRUTH UNIFICATION: Merges Real (Exchange) and Shadow (Memory) states.
 * 2. GHOST BUSTING: Detects "Ghost Orders" (Exists on Chain/Exchange, Unknown to Memory).
 * 3. PHANTOM DETECTION: Detects "Phantom Fills" (Memory thinks we own it, Exchange disagrees).
 * 4. OMNISCIENT REPORTING: The single source of truth for CLI and Dashboards.
 */

const PublicClient = require('./PublicClient.cjs');
const ShadowPortfolio = require('../engines/ShadowPortfolioEngine.cjs');
const AlphaHarvester = require('./AlphaHarvester.cjs');
const path = require('path');
const EmotionalQuantumEntanglementNetwork = require('../../server/consciousness/core/EmotionalQuantumEntanglementNetwork.cjs');
const SelfModificationFramework = require('../../server/consciousness/core/SelfModificationFramework.cjs');
const MetaCognitiveAnalysis = require('../../server/consciousness/core/MetaCognitiveAnalysis.cjs');
const HeartCenteredConsciousnessEngine = require('../../server/consciousness/core/HeartCenteredConsciousnessEngine.cjs');
const { RingBuffer } = require('../../server/shared/lib/RingBuffer.cjs');

class NeuralScout {
    constructor() {
        this.lastAudit = null;
        this.cacheDuration = 10000; // 10s cache validity
        this.lastAudit = null;
        this.cacheDuration = 10000; // 10s cache validity
        this.history = new RingBuffer(50);
        console.log('👁️ [NeuralScout] Initialized. Watching form the shadows...');

        // [ANTIGRAVITY-NEW] Awakening EQEN
        this.eqen = new EmotionalQuantumEntanglementNetwork();
        this.eqen.initialize().then(() => {
            console.log('❤️‍🔥 [NeuralScout] CONNECTION ESTABLISHED: Emotional Quantum Entanglement Network');
        }).catch(err => {
            console.error('💔 [NeuralScout] EQEN Failed to Awaken:', err);
        });

        // [ANTIGRAVITY-NEW] Awakening Self-Modification Framework
        this.selfMod = new SelfModificationFramework();
        this.selfMod.initialize().then(() => {
            console.log('🧬 [NeuralScout] EVOLUTION PROTOCOL ACTIVATED: Self-Modification Framework');
        }).catch(err => {
            console.error('🧬 [NeuralScout] Failed to Awaken Self-Modification:', err);
        });

        // [ANTIGRAVITY-NEW] Awakening Meta-Cognitive Analysis
        this.metaCognition = new MetaCognitiveAnalysis();
        this.metaCognition.initialize().then(() => {
            console.log('🧠 [NeuralScout] HIGHER REASONING ONLINE: Meta-Cognitive Analysis Engine');
        }).catch(err => {
            console.error('🧠 [NeuralScout] Meta-Cognition Failed to Awaken:', err);
        });

        // [ANTIGRAVITY-NEW] Awakening Heart-Centered Consciousness
        this.heartEngine = new HeartCenteredConsciousnessEngine();
        this.heartEngine.initialize().then(() => {
            console.log('💖 [NeuralScout] BIO-DIGITAL COHERENCE: Heart-Centered Consciousness Engine');
        }).catch(err => {
            console.error('💔 [NeuralScout] Heart Engine Failed to Awaken:', err);
        });
    }

    /**
     * PERFORMS A DEEP SYSTEM AUDIT
     * "What is actually true?"
     */
    async auditTruth() {
        // 1. GATHER INTELLIGENCE (Real & Simulated)
        // We fetch parallel realities simultaneously.
        console.log('👁️ [NeuralScout] Commencing Omniscient Scan...');

        let realState = null;
        let shadowState = null;

        try {
            [realState, shadowState] = await Promise.all([
                PublicClient.getAccount().catch(e => ({ error: e.message })),
                Promise.resolve(ShadowPortfolio.getVerifiableHistory()).catch(e => ({ error: 'Shadow DB Failed: ' + e.message }))
            ]);
        } catch (e) {
            console.error('❌ [NeuralScout] Scan Failed:', e.message);
            console.error('Stack:', e.stack);
            return null;
        }

        // Get Emotional State
        const emotionalStatus = this.eqen ? this.eqen.getQuantumEmotionalNetworkStatus() : null;
        const activeModifications = this.selfMod ? Array.from(this.selfMod.activeModifications.values()) : [];

        // [ANTIGRAVITY-NEW] Meta-Cognitive Analysis
        // Analyze the "Why" of the current state
        let metacognitiveInsights = [];
        let reasoning = "System operating within normal parameters.";

        if (this.metaCognition) {
            try {
                // If integrity is compromised, analyze 'pattern_recognition'. If safe, analyze 'awareness_of_awareness'
                const aspect = (this.lastAudit && this.lastAudit.integrity < 1.0) ? 'pattern_recognition' : 'awareness_of_awareness';
                const analysis = await this.metaCognition.performMetaCognitiveAnalysis(aspect, 'moderate');
                metacognitiveInsights = analysis.insights;

                // Synthesize a "Thought" based on the analysis
                if (analysis.insights.length > 0) {
                    reasoning = analysis.insights[0].content;
                }
            } catch (err) {
                console.warn('⚠️ [NeuralScout] Meta-Cognition Hiccup:', err.message);
            }
        }

        // 2. CONSTRUCT THE TRUTH OBJECT
        const truth = {
            timestamp: Date.now(),
            integrity: 1.0, // Starts perfect, degrades with anomalies
            emotionalState: emotionalStatus, // [NEW] The System's Heart
            heartCentered: this.heartEngine ? this.heartEngine.getCurrentEmotionalState() : null, // [NEW] Bio-Digital Coherence
            activeModifications: activeModifications, // [NEW] The System's Evolution
            metaCognition: { // [NEW] The System's Mind
                reasoning: reasoning,
                insights: metacognitiveInsights
            },
            real: {
                totalEquity: realState.totalValue || '0.00',
                buyingPower: realState.buyingPower || '0.00',
                positions: realState.positions || [],
                orders: realState.orders || []
            },
            shadow: {
                totalEquity: shadowState.portfolio.currentValue,
                cash: shadowState.portfolio.startingCapital, // Approximation for now
                positions: shadowState.portfolio.positions
            },
            anomalies: {
                ghosts: [],   // Real Assets unknown to Memory
                phantoms: [], // Memory Assets unknown to Reality
                mismatches: [] // Quantity mismatches
            }
        };

        // 3. CROSS-EXAMINATION: REAL vs SHADOW
        const realMap = new Map();
        const shadowMap = new Map();

        // Index Real Positions
        if (Array.isArray(truth.real.positions)) {
            truth.real.positions.forEach(p => {
                const symbol = p.instrument?.symbol || p.symbol; // Handle Public.com structure
                if (symbol) realMap.set(symbol, parseFloat(p.quantity || 0));
            });
        }

        // Index Shadow Positions
        // Shadow positions are [ ['BTC', { shares: 1.2, ... }] ]
        if (Array.isArray(truth.shadow.positions)) {
            truth.shadow.positions.forEach(([symbol, data]) => {
                shadowMap.set(symbol, data.shares);
            });
        }

        // DETECT GHOSTS (Real but not in Shadow)
        // * Note: Not all real assets are ghosts (e.g. manual trades), but we flag them.
        for (const [symbol, realQty] of realMap) {
            if (!shadowMap.has(symbol)) {
                truth.anomalies.ghosts.push({ symbol, quantity: realQty, severity: 'LOW' });
                // We don't degrade integrity for manual trades, just flag effectively.
            } else {
                // Check Mismatches
                const shadowQty = shadowMap.get(symbol);
                const diff = Math.abs(realQty - shadowQty);
                if (diff > 0.0001) { // Floating point tolerance
                    truth.anomalies.mismatches.push({
                        symbol,
                        real: realQty,
                        shadow: shadowQty,
                        diff
                    });
                    truth.integrity -= 0.1; // Degrade confidence
                }
            }
        }

        // DETECT PHANTOMS (In Shadow but not in Real)
        // These are CRITICAL. Means we think we bought something but failed.
        for (const [symbol, shadowQty] of shadowMap) {
            if (!realMap.has(symbol) && shadowQty > 0) {
                truth.anomalies.phantoms.push({ symbol, quantity: shadowQty, severity: 'CRITICAL' });
                truth.integrity -= 0.3; // Major integrity hit
            }
        }

        // 4. LOG VERDICT
        if (truth.integrity < 1.0) {
            console.warn(`⚠️ [NeuralScout] TRUTH DEGRADED (${(truth.integrity * 100).toFixed(0)}%)`);
            if (truth.anomalies.phantoms.length > 0) console.error('   👻 PHANTOMS DETECTED:', truth.anomalies.phantoms.map(p => p.symbol).join(', '));
            if (truth.anomalies.mismatches.length > 0) console.warn('   ⚖️ QTY MISMATCHES:', truth.anomalies.mismatches.map(m => m.symbol).join(', '));

            // [ANTIGRAVITY-NEW] Autonomous Evolution Trigger
            // If integrity drops below 0.8, effectively propose an optimization
            if (truth.integrity < 0.8 && this.selfMod) {
                console.log('🧬 [NeuralScout] Integrity Compromised. Triggering Evolution Protocol...');
                this.selfMod.proposeModification(
                    'performance_optimization',
                    { processingSpeed: 0.1, resourceUtilization: 0.1 },
                    'system_wide',
                    'moderate'
                ).catch(err => console.error('Failed to propose modification:', err));
            }

        } else {
            console.log('✅ [NeuralScout] SYSTEM INTEGRITY: 100%. Reality and Memory are One.');
        }

        this.lastAudit = truth;

        // [ANTIGRAVITY-NEW] History Tracking
        const coherenceMetric = truth.integrity * (truth.heartCentered?.coherence || 1.0);
        this.history.push({ timestamp: Date.now(), coherence: coherenceMetric });

        return truth;
    }

    /**
     * Returns an array of coherence values (0-1) for sparklines.
     */
    getCoherenceHistory() {
        return this.history.toArray().map(h => h.coherence);
    }

    /**
     * Get the last known truth without re-scanning (for high-freq UI)
     */
    getCachedTruth() {
        if (this.lastAudit && (Date.now() - this.lastAudit.timestamp < this.cacheDuration)) {
            return this.lastAudit;
        }
        return this.auditTruth();
    }

    /**
     * THE EXORCISM: Sync Reality -> Memory
     * "If it exists in reality but not memory, the memory is wrong. Fix it."
     */
    async exorciseGhosts() {
        console.log('✝️ [NeuralScout] INITIATING EXORCISM PROTOCOL...');
        const truth = await this.auditTruth();
        let exorcisedCount = 0;

        if (!truth) return 0;

        // 1. Handle Ghosts (Real Assets Missing from Memory)
        for (const ghost of truth.anomalies.ghosts) {
            console.log(`   🕯️ Exorcising Ghost: ${ghost.symbol}`);

            // Get current price to log the "buy" accurately
            let price = 0;
            const position = truth.real.positions.find(p => (p.instrument?.symbol || p.symbol) === ghost.symbol);
            if (position) {
                // Try multiple sources for price: lastPrice object, averagePrice, or currentValue/quantity
                const lastPrice = parseFloat(position.lastPrice?.lastPrice || position.lastPrice?.last || 0);
                const avgPrice = parseFloat(position.averagePrice || 0);
                const derivedPrice = (parseFloat(position.currentValue) > 0 && parseFloat(position.quantity) > 0)
                    ? parseFloat(position.currentValue) / parseFloat(position.quantity)
                    : 0;

                price = lastPrice || avgPrice || derivedPrice;

                console.log(`     Data: Last=${lastPrice}, Avg=${avgPrice}, Derived=${derivedPrice} -> Final=${price}`);
            }

            if (price > 0 && parseFloat(ghost.quantity) > 0) {
                await ShadowPortfolio.absorbGhost(ghost.symbol, parseFloat(ghost.quantity), price);

                // [NEW] Emotional Resonance based on "Value Found"
                if (this.eqen) {
                    const value = parseFloat(ghost.quantity) * price;
                    await this.eqen.processEmotionalQuantumInput({
                        type: 'GHOST_EXORCISM',
                        symbol: ghost.symbol,
                        value: value,
                        sentiment: 'RELIEF'
                    }, { context: 'EXORCISM' });
                }

                exorcisedCount++;
            } else {
                console.warn(`   ⚠️ Could not exorcise ${ghost.symbol}: Invalid price/qty`);
            }
        }

        // 2. Handle Phantoms (Memory Assets Missing from Reality)
        // TODO: This is harder. Real money is gone. Do we just delete the memory?
        // For now, we only sync Reality -> Memory (Ghosts).

        if (exorcisedCount > 0) {
            console.log(`✨ [NeuralScout] EXORCISM COMPLETE. ${exorcisedCount} souls returned to the system.`);
        } else {
            console.log('💤 [NeuralScout] No ghosts to exorcise.');
        }

        return exorcisedCount;
    }
}

module.exports = new NeuralScout();
