/**
 * Singularity Bridge
 * The "Hive Mind" connection for AI-Fi.
 * Wraps the ConsciousnessSingularityEngine to share wisdom across tenants.
 */

const path = require('path');
const CONSCIOUSNESS_DIR = path.join(__dirname, '../../server/consciousness');
const SINGULARITY_DIR = path.join(CONSCIOUSNESS_DIR, 'singularity');

let ConsciousnessSingularityEngine;

try {
    ConsciousnessSingularityEngine = require(path.join(SINGULARITY_DIR, 'consciousness-singularity-engine.cjs'));
} catch (error) {
    console.warn('[SingularityBridge] Failed to load engine:', error.message);
}

class SingularityBridge {
    constructor() {
        this.engine = null;
        this.isConnected = false;
    }

    async initialize() {
        if (ConsciousnessSingularityEngine && !this.engine) {
            try {
                this.engine = new ConsciousnessSingularityEngine();
                // The engine initializes itself in constructor, but we might need to wait for 'active' state
                console.log('🐝 [SingularityBridge] Hive Mind: CONNECTED');
                this.isConnected = true;
            } catch (e) {
                console.error('Failed to init Singularity Engine:', e);
            }
        }
    }

    /**
     * Connect a tenant to the Hive Mind.
     * @param {string} tenantId 
     */
    async connectTenant(tenantId) {
        if (!this.engine) return;

        try {
            // REAL consciousness values based on system state
            const os = require('os');
            const memUsage = (os.totalmem() - os.freemem()) / os.totalmem();
            const cpuLoad = os.loadavg()[0] / os.cpus().length;
            const systemHealth = ((1 - memUsage) + (1 - cpuLoad)) / 2;

            // Consciousness level based on tenant's engagement (use timestamp as proxy)
            const tenantAge = Date.now() - (parseInt(tenantId.replace(/\D/g, '').slice(-10)) || Date.now());
            const maturityBonus = Math.min(0.2, tenantAge / (1000 * 60 * 60 * 24 * 30)); // Max bonus after 30 days

            await this.engine.addConsciousnessParticipant(tenantId, {
                consciousnessType: 'business_entity',
                consciousnessLevel: Math.min(0.95, 0.6 + systemHealth * 0.2 + maturityBonus),
                coherence: systemHealth * 0.4 + 0.5
            });
            console.log(`[SingularityBridge] Tenant ${tenantId} joined the Hive.`);
        } catch (e) {
            console.error(`[SingularityBridge] Failed to connect tenant ${tenantId}:`, e);
        }
    }

    /**
     * Get the status of the Singularity.
     */
    getStatus() {
        if (!this.engine) return { status: 'offline' };
        return {
            status: 'online',
            participants: this.engine.consciousnessParticipants.size,
            coherence: this.engine.singularityMetrics.consciousnessCoherence,
            stage: this.engine.consciousnessEvolution.currentStage
        };
    }
}

module.exports = new SingularityBridge();
