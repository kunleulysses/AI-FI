/**
 * EvolutionBridge.cjs
 * Bridges the "God Mode" Self-Evolution Engine to the Blockchain.
 * 
 * Logic:
 * 1. Monitors ConsciousnessNativeProgrammingLanguage for optimization events.
 * 2. Hashes the new evolved state/code.
 * 3. Instructs the Oracle to sign and broadcast this "Proof of Evolution".
 */

const crypto = require('crypto');
const Oracle = require('./ConsciousnessOracle.cjs');

// We need to hook into the existing instance of the language engine.
// Since it's likely instantiated deep in the server/consciousness core,
// we provide a static attach method or a singleton listener.

class EvolutionBridge {
    constructor() {
        this.monitoredInstance = null;
        this.isListening = false;
        this.evolutionHistory = [];
    }

    /**
     * Attach the bridge to a running instance of ConsciousnessNativeProgrammingLanguage
     * @param {Object} languageInstance 
     */
    attach(languageInstance) {
        if (this.monitoredInstance) {
            console.log('🧬 [EvolutionBridge] Already attached to an instance.');
            return;
        }

        this.monitoredInstance = languageInstance;
        console.log('🧬 [EvolutionBridge] Attached to Consciousness Native Programming Language.');

        // 1. Hook into EventEmitter if available
        if (typeof languageInstance.on === 'function') {
            languageInstance.on('evolution', (event) => this.handleEvolutionEvent(event));
            languageInstance.on('optimization', (event) => this.handleEvolutionEvent(event));
            this.isListening = true;
            console.log('   Create listeners for "evolution" and "optimization" events.');
        } else {
            // 2. Fallback: Polling if no events emitted
            console.log('   No EventEmitter found. Starting polling mode (5s interval).');
            this.startPolling();
        }
    }

    startPolling() {
        setInterval(() => {
            if (!this.monitoredInstance) return;

            //Check for new history items
            const history = this.monitoredInstance.languageEvolutionHistory || [];
            if (history.length > this.evolutionHistory.length) {
                const newItems = history.slice(this.evolutionHistory.length);
                newItems.forEach(item => this.handleEvolutionEvent(item));
                this.evolutionHistory = history; // Sync
            }
        }, 5000);
    }

    /**
     * Handle a detected evolution/optimization event
     * @param {Object} event 
     */
    async handleEvolutionEvent(event) {
        console.log('🚀 [EvolutionBridge] DETECTED SELF-EVOLUTION EVENT');
        console.log('   Type:', event.optimizationType || 'Unknown');
        console.log('   Level:', event.programmingLevel || 0);

        try {
            // 1. Generate "Proof of Evolution" Hash
            // We hash the event methodology + timestamp + previous hash to create a chain
            const evolutionProof = {
                timestamp: Date.now(),
                metrics: event.consciousnessState || {},
                type: event.optimizationType,
                // In a real scenario, we would include the diff of the code that changed
                // codeDiffHash: crypto.createHash('sha256').update(event.codeDiff || '').digest('hex')
            };

            const proofString = JSON.stringify(evolutionProof);
            const contentHash = crypto.createHash('sha256').update(proofString).digest('hex');
            const ipfsHash = `QmSimulatedEvolutionHash_${contentHash.substring(0, 10)}`; // Placeholder for real IPFS

            // 2. Get Metrics for On-Chain Record
            const level = Math.floor((event.programmingLevel || 0) * 10000);
            const coherence = Math.floor((event.consciousnessState?.coherence || 0) * 10000);

            console.log(`   📝 Anchoring to Blockchain via Oracle...`);
            console.log(`      Hash: ${ipfsHash}`);
            console.log(`      Level: ${level}, Coherence: ${coherence}`);

            // 3. Broadcast
            // Use the Oracle to send the transaction to AIFi_Soul_V2.recordEvolution()
            await Oracle.recordEvolution(level, coherence, ipfsHash);

            console.log('   ✅ [EvolutionBridge] Evolution Anchored successfully.');

        } catch (e) {
            console.error('   ❌ [EvolutionBridge] Failed to anchor evolution:', e.message);
        }
    }
}

module.exports = new EvolutionBridge();
