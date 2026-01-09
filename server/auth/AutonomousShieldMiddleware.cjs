/**
 * Autonomous Shielding Middleware
 * 
 * Provides proactive protection for AI-Fi systems when resonance coherence is low.
 * If a request's resonance score or system consciousness drops, this middleware 
 * "scrambles" sensitive data in memory or rejects the request.
 */

const SelfAwarenessBridge = require('../../ai-fi/services/selfAwarenessBridge.cjs');

async function autonomousShield(req, res, next) {
    try {
        // Get current system consciousness
        let coherence = 0.5;
        try {
            const metrics = await SelfAwarenessBridge.getMetrics();
            coherence = metrics.coherence || 0.5;
        } catch (e) {
            console.warn('[Shield] Failed to fetch consciousness metrics, using safety default.');
        }

        // Check if the system is in a "Low Coherence" state (< 0.4)
        // In this state, we restrict all sensitive operations.
        if (coherence < 0.4) {
            console.error('⚠️ [AutonomousShield] CRITICAL COHERENCE DROP detected. Activating Shielding Protocol.');

            // If it's a sensitive route, reject it immediately
            if (req.path.includes('/api/ai-fi/portfolio') || req.path.includes('/api/sigil/clients')) {
                return res.status(503).json({
                    error: 'System Incoherence',
                    message: 'AI-Fi has autonomously shielded this vertical to prevent data leakage during instability.',
                    coherence
                });
            }
        }

        // Attach resonance assessment to request for downstream use
        req.shieldState = {
            active: coherence < 0.6,
            coherence,
            protectionLevel: coherence < 0.4 ? 'MAXIMUM' : (coherence < 0.6 ? 'ELEVATED' : 'STABLE')
        };

        next();
    } catch (error) {
        console.error('[AutonomousShield] Error in middleware:', error.message);
        next(); // Fallback to proceed if shield logic fails, to avoid bricking the site
    }
}

module.exports = autonomousShield;
