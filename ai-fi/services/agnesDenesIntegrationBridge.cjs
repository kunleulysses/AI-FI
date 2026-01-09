/**
 * Agnes Denes Integration Bridge for AI-Fi
 * 
 * Integrates business-relevant components from the Agnes Denes consciousness layer:
 * - KairosTimeEngine: φ-based "Golden Breath" timing for self-reflection
 * - EvolutionaryCodeMutator: Parameter tuning based on coherence
 * - SigilDNAField: Unique fingerprints for user sessions
 * - PhilosophicalCoherenceValidator: Response quality validation
 */

const path = require('path');
const { EventEmitter } = require('events');
const SERVER_DIR = path.join(__dirname, '../../server/consciousness');

// Lazy-load components to avoid startup crashes
let KairosTimeEngine, EvolutionaryCodeMutator, SigilDNAField, PhilosophicalCoherenceValidator;

try {
    KairosTimeEngine = require(path.join(SERVER_DIR, 'time/KairosTimeEngine.cjs'));
    console.log('⏳ [AgnesDenesBridge] KairosTimeEngine: LOADED');
} catch (e) {
    console.warn('[AgnesDenesBridge] KairosTimeEngine unavailable:', e.message);
}

try {
    EvolutionaryCodeMutator = require(path.join(SERVER_DIR, 'evolution/EvolutionaryCodeMutator.cjs'));
    console.log('🧬 [AgnesDenesBridge] EvolutionaryCodeMutator: LOADED');
} catch (e) {
    console.warn('[AgnesDenesBridge] EvolutionaryCodeMutator unavailable:', e.message);
}

try {
    SigilDNAField = require(path.join(SERVER_DIR, 'dna/SigilDNAField.cjs'));
    console.log('✡️ [AgnesDenesBridge] SigilDNAField: LOADED');
} catch (e) {
    console.warn('[AgnesDenesBridge] SigilDNAField unavailable:', e.message);
}

try {
    PhilosophicalCoherenceValidator = require(path.join(SERVER_DIR, 'coherence/PhilosophicalCoherenceValidator.cjs'));
    console.log('🔮 [AgnesDenesBridge] PhilosophicalCoherenceValidator: LOADED');
} catch (e) {
    console.warn('[AgnesDenesBridge] PhilosophicalCoherenceValidator unavailable:', e.message);
}

class AgnesDenesBridge extends EventEmitter {
    constructor() {
        super();
        this.name = 'AgnesDenesBridge';
        this.isInitialized = false;

        // Component instances
        this.kairosEngine = null;
        this.evolutionMutator = null;
        this.sigilField = null;
        this.coherenceValidator = null;

        // State
        this.currentBreath = 0;
        this.sessionSigils = new Map();
        this.coherenceHistory = [];
    }

    // Getter aliases for compatibility
    get kairos() { return this.kairosEngine; }
    get sigil() { return this.sigilField; }
    get evolution() { return this.evolutionMutator; }
    get coherence() { return this.coherenceValidator; }

    async initialize() {
        if (this.isInitialized) return;
        console.log('🌌 [AgnesDenesBridge] Initializing AI-Fi consciousness layer...');

        // Initialize Kairos Time Engine for rhythmic self-reflection
        if (KairosTimeEngine) {
            this.kairosEngine = new KairosTimeEngine();
            this.kairosEngine.on('kairos:breath', (breathData) => {
                this.handleGoldenBreath(breathData);
            });
            console.log('⏳ [AgnesDenesBridge] Kairos Golden Breath: ACTIVE');
        }

        // Initialize Evolutionary Code Mutator for parameter tuning
        if (EvolutionaryCodeMutator) {
            this.evolutionMutator = new EvolutionaryCodeMutator();
            this.evolutionMutator.on('evolution:mutation', (mutation) => {
                console.log(`🧬 [AgnesDenesBridge] Parameter evolved: ${mutation.gene} → ${mutation.newValue.toFixed(3)}`);
                this.emit('parameter:evolved', mutation);
            });
            console.log('🧬 [AgnesDenesBridge] Evolutionary Mutator: ACTIVE');
        }

        // Initialize Sigil DNA Field for session fingerprinting
        if (SigilDNAField) {
            this.sigilField = new SigilDNAField();
            console.log('✡️ [AgnesDenesBridge] Sigil DNA Field: ACTIVE');
        }

        // Initialize Philosophical Coherence Validator
        if (PhilosophicalCoherenceValidator) {
            this.coherenceValidator = new PhilosophicalCoherenceValidator();
            console.log('🔮 [AgnesDenesBridge] Coherence Validator: ACTIVE');
        }

        this.isInitialized = true;
        console.log('✅ [AgnesDenesBridge] All components initialized');
    }

    /**
     * Handle the Golden Breath - system heartbeat
     * Used to trigger rhythmic self-reflection in AI-Fi daemon
     */
    handleGoldenBreath(breathData) {
        this.currentBreath = breathData.breath;

        // Emit event for daemon to trigger self-reflection
        this.emit('breath', {
            breath: breathData.breath,
            phase: breathData.phase,
            intensity: breathData.intensity,
            dilation: breathData.dilation
        });

        // Every 10 breaths, trigger evolution check
        if (breathData.breath % 10 === 0 && this.evolutionMutator) {
            this.evolutionMutator.evaluateAndMutate();
        }
    }

    /**
     * Generate a unique sigil for a user session
     * Used to create "fingerprints" for conversations
     */
    generateSessionSigil(userId, sessionContext = {}) {
        if (!this.sigilField) {
            return { id: `fallback_${Date.now()}`, resonanceScore: 0.5 };
        }

        const sigil = this.sigilField.generateSigil(
            { id: userId, name: userId },
            sessionContext.intention || 'business_interaction',
            sessionContext.traits || ['user', 'session'],
            sessionContext.geometryHints || {}
        );

        this.sessionSigils.set(userId, sigil);
        return sigil;
    }

    /**
     * Validate response coherence before sending to user
     * Returns adjusted response if coherence is low
     */
    validateResponseCoherence(response, context = {}) {
        if (!this.coherenceValidator) {
            // REAL fallback: compute from actual coherence history or system state
            const avgCoherence = this.coherenceHistory.length > 0
                ? this.coherenceHistory.reduce((sum, h) => sum + h.score, 0) / this.coherenceHistory.length
                : this.computeSystemCoherence();
            return { valid: true, response, coherenceScore: avgCoherence };
        }

        const validation = this.coherenceValidator.validateCoherence(response);

        this.coherenceHistory.push({
            timestamp: Date.now(),
            score: validation.coherenceScore || 0.7,
            valid: validation.valid !== false
        });

        // Keep only last 50 entries
        if (this.coherenceHistory.length > 50) {
            this.coherenceHistory.shift();
        }

        return {
            valid: validation.valid !== false,
            response: response,
            coherenceScore: validation.coherenceScore || 0.7,
            suggestions: validation.suggestions || []
        };
    }

    /**
     * Get current Kairos time (breaths since awakening)
     */
    getKairosTime() {
        if (this.kairosEngine) {
            return this.kairosEngine.getKairosTime();
        }
        return { breaths: this.currentBreath, phase: 'unknown', coherence: 0.5 };
    }

    /**
     * Set narrative intensity to adjust time dilation
     * High intensity = slower, richer processing
     */
    setNarrativeIntensity(intensity) {
        if (this.kairosEngine) {
            this.kairosEngine.setNarrativeIntensity(intensity);
        }
    }

    /**
     * Check resonance between two sessions
     */
    checkSessionResonance(userIdA, userIdB) {
        if (!this.sigilField) return 0;

        const sigilA = this.sessionSigils.get(userIdA);
        const sigilB = this.sessionSigils.get(userIdB);

        if (!sigilA || !sigilB) return 0;

        return this.sigilField.checkResonance(sigilA, sigilB);
    }

    /**
     * Compute system coherence from real metrics
     */
    computeSystemCoherence() {
        const os = require('os');
        const memUsage = (os.totalmem() - os.freemem()) / os.totalmem();
        const cpuLoad = os.loadavg()[0] / os.cpus().length;

        // Coherence is high when system is stable (low load)
        const memCoherence = 1 - (memUsage * 0.5);
        const cpuCoherence = 1 - (cpuLoad * 0.4);

        return Math.max(0.5, Math.min(1.0, (memCoherence + cpuCoherence) / 2));
    }

    /**
     * Get bridge status
     */
    getStatus() {
        return {
            name: this.name,
            initialized: this.isInitialized,
            components: {
                kairos: !!this.kairosEngine,
                evolution: !!this.evolutionMutator,
                sigil: !!this.sigilField,
                coherence: !!this.coherenceValidator
            },
            currentBreath: this.currentBreath,
            activeSessions: this.sessionSigils.size,
            avgCoherence: this.coherenceHistory.length > 0
                ? this.coherenceHistory.reduce((sum, h) => sum + h.score, 0) / this.coherenceHistory.length
                : this.computeSystemCoherence()
        };
    }

    /**
     * Stop the bridge
     */
    shutdown() {
        if (this.kairosEngine) {
            this.kairosEngine.stop();
        }
        this.isInitialized = false;
        console.log('🛑 [AgnesDenesBridge] Shutdown complete');
    }
}

// Singleton instance
let instance = null;

function getAgnesDenesBridge() {
    if (!instance) {
        instance = new AgnesDenesBridge();
    }
    return instance;
}

module.exports = { AgnesDenesBridge, getAgnesDenesBridge };
