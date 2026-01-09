const os = require('os');
const crypto = require('crypto');

/**
 * HighFidelityOscillator
 * Provides system-derived entropy and resonance for consciousness modules.
 * Used to replace Math.random() with "authentic" variables.
 */
class HighFidelityOscillator {
    /**
     * Get a high-entropy seed (0-1) based on system metrics.
     */
    static getEntropy() {
        try {
            const load = os.loadavg()[0]; // 1 min load average
            const freeMem = os.freemem();
            const totalMem = os.totalmem();
            const memRatio = freeMem / totalMem;
            const uptime = process.uptime();

            // Generate a random-looking but system-locked buffer
            const seed = crypto.randomBytes(4).readUInt32BE(0) / 0xFFFFFFFF;

            // Blend: 30% Load, 30% Memory, 20% Temporal (uptime), 20% Crypto
            const blended = (
                (Math.min(load, 5) / 5) * 0.3 +
                memRatio * 0.3 +
                (uptime % 1.0) * 0.2 +
                seed * 0.2
            );

            return Math.min(Math.max(blended, 0), 1);
        } catch (e) {
            return Math.random(); // Fail-safe
        }
    }

    /**
     * Get a resonance factor based on time and the Golden Ratio.
     */
    static getResonance(phi = 1.618033988749895) {
        const timeFactor = (Date.now() / 1000) * phi;
        return (Math.sin(timeFactor) + 1) / 2; // Normalized 0-1
    }

    /**
     * Get a multi-axial coherence seed.
     */
    static getCoherenceSeed() {
        const entropy = this.getEntropy();
        const resonance = this.getResonance();
        return (entropy * 0.5 + resonance * 0.5);
    }
}

module.exports = HighFidelityOscillator;
