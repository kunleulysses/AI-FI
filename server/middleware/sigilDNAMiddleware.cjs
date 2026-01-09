/**
 * Sigil DNA Middleware
 * Enforces client-specific "DNA" authentication via resonance checking.
 * 
 * "Anything trying to come in has to have that DNA. If it doesn't have that DNA, they can't penetrate."
 * 
 * This middleware validates incoming requests against a client's registered Sigil.
 * It uses harmonic resonance checks to determine if the request is authentic.
 */

const path = require('path');

// Import the central integration layer
let AgnesDenesIntegrationLayer;
let ClientSigilRegistry;

try {
    AgnesDenesIntegrationLayer = require('../consciousness/AgnesDenesIntegrationLayer.cjs');
} catch (error) {
    console.error('[SigilDNAMiddleware] Failed to load AgnesDenesIntegrationLayer:', error.message);
}

try {
    ClientSigilRegistry = require('../consciousness/dna/ClientSigilRegistry.cjs');
} catch (error) {
    console.warn('[SigilDNAMiddleware] ClientSigilRegistry not found, using fallback');
}

/**
 * Configuration
 */
const CONFIG = {
    HEADER_NAME: 'x-sigil-token',
    MIN_RESONANCE_THRESHOLD: 0.4,     // Minimum resonance to allow access
    STRICT_MODE_THRESHOLD: 0.7,       // Threshold for strict-mode routes
    BYPASS_ROUTES: [
        '/api/health',
        '/api/consciousness/status',
        '/api/sigil/register',         // Must be accessible for new clients
        '/api/sigil/verify'
    ],
    LOG_PREFIX: '[SigilDNA]'
};

/**
 * Extract client ID from request
 * Supports multiple identification methods
 */
function extractClientId(req) {
    // 1. From route params
    if (req.params && req.params.clientId) {
        return req.params.clientId;
    }

    // 2. From header
    if (req.headers['x-client-id']) {
        return req.headers['x-client-id'];
    }

    // 3. From query string
    if (req.query && req.query.clientId) {
        return req.query.clientId;
    }

    // 4. From authenticated user session
    if (req.user && req.user.clientId) {
        return req.user.clientId;
    }

    return null;
}

/**
 * Check if route should bypass DNA verification
 */
function shouldBypass(reqPath) {
    return CONFIG.BYPASS_ROUTES.some(route => reqPath.startsWith(route));
}

/**
 * Main Sigil DNA Middleware
 * 
 * @param {Object} options - Configuration options
 * @param {boolean} options.strict - If true, requires higher resonance threshold
 * @param {boolean} options.optional - If true, allows requests without tokens (but logs them)
 */
function sigilDNAMiddleware(options = {}) {
    const { strict = false, optional = false } = options;
    const threshold = strict ? CONFIG.STRICT_MODE_THRESHOLD : CONFIG.MIN_RESONANCE_THRESHOLD;

    return async (req, res, next) => {
        const requestPath = req.path || req.url;

        // Check bypass routes
        if (shouldBypass(requestPath)) {
            return next();
        }

        // Extract the Sigil token from headers
        const sigilToken = req.headers[CONFIG.HEADER_NAME];

        // No token provided
        if (!sigilToken) {
            if (optional) {
                console.warn(`${CONFIG.LOG_PREFIX} 🔓 No Sigil token for ${requestPath} (optional mode)`);
                req.sigilVerified = false;
                return next();
            }

            console.warn(`${CONFIG.LOG_PREFIX} ❌ Missing Sigil DNA for ${requestPath}`);
            return res.status(401).json({
                error: 'Missing Sigil DNA',
                message: 'This endpoint requires DNA authentication. Please provide X-Sigil-Token header.',
                code: 'SIGIL_MISSING'
            });
        }

        try {
            // Get the client's registered Sigil
            const clientId = extractClientId(req);
            let clientSigil = null;
            let systemSigil = null;

            // Method 1: Use ClientSigilRegistry if available
            if (ClientSigilRegistry && ClientSigilRegistry.getSigilByToken) {
                clientSigil = await ClientSigilRegistry.getSigilByToken(sigilToken);
                systemSigil = await ClientSigilRegistry.getSystemSigil();
            }
            // Method 2: Fallback to direct SigilDNAField lookup
            else if (AgnesDenesIntegrationLayer && AgnesDenesIntegrationLayer.sigilField) {
                const sigilField = AgnesDenesIntegrationLayer.sigilField;

                // Try to find sigil by token ID
                clientSigil = sigilField.sigils.get(sigilToken);

                // If not found by ID, search by soulprint
                if (!clientSigil) {
                    for (const [id, sigil] of sigilField.sigils) {
                        if (sigil.harmonics && sigil.harmonics.soulprint === sigilToken) {
                            clientSigil = sigil;
                            break;
                        }
                    }
                }

                // Get or create system reference sigil
                systemSigil = sigilField.sigils.get('system_reference') ||
                    sigilField.generateSigil(
                        { id: 'system', name: 'AI-Fi System' },
                        'System Authentication Reference'
                    );
            }

            // No sigil found for token
            if (!clientSigil) {
                console.warn(`${CONFIG.LOG_PREFIX} ⚠️ Unknown Sigil token: ${sigilToken.substring(0, 16)}...`);
                return res.status(403).json({
                    error: 'Invalid Sigil DNA',
                    message: 'The provided Sigil token is not recognized.',
                    code: 'SIGIL_UNKNOWN'
                });
            }

            // Calculate resonance between client and system sigils
            let resonance = 0;

            if (AgnesDenesIntegrationLayer && AgnesDenesIntegrationLayer.sigilField) {
                resonance = AgnesDenesIntegrationLayer.sigilField.checkResonance(clientSigil, systemSigil);
            } else {
                // Fallback: Simple hash-based validation
                resonance = clientSigil.resonanceField ?
                    Math.min(1, clientSigil.resonanceField / 3) : 0.5;
            }

            // Check resonance threshold
            if (resonance < threshold) {
                console.warn(`${CONFIG.LOG_PREFIX} 🚫 Low resonance (${(resonance * 100).toFixed(1)}%) for ${clientId || 'unknown'}`);
                return res.status(403).json({
                    error: 'DNA Resonance Mismatch',
                    message: 'Your Sigil DNA does not resonate with this system.',
                    resonance: +(resonance * 100).toFixed(1),
                    required: +(threshold * 100).toFixed(1),
                    code: 'SIGIL_RESONANCE_LOW'
                });
            }

            // Success! Attach verified info to request
            req.sigilVerified = true;
            req.sigilData = {
                clientId: clientSigil.entityId,
                sigilId: clientSigil.id,
                archetype: clientSigil.archetype,
                resonance: +(resonance * 100).toFixed(1),
                soulprint: clientSigil.harmonics?.soulprint,
                verifiedAt: new Date().toISOString()
            };

            console.log(`${CONFIG.LOG_PREFIX} ✅ Verified: ${clientSigil.entityId || 'unknown'} (${clientSigil.archetype}, ${(resonance * 100).toFixed(0)}% resonance)`);

            next();

        } catch (error) {
            console.error(`${CONFIG.LOG_PREFIX} ❌ Verification error:`, error.message);
            return res.status(500).json({
                error: 'DNA Verification Failed',
                message: 'An internal error occurred during Sigil verification.',
                code: 'SIGIL_ERROR'
            });
        }
    };
}

/**
 * Strict mode middleware - requires higher resonance
 */
sigilDNAMiddleware.strict = sigilDNAMiddleware({ strict: true });

/**
 * Optional mode middleware - allows through but flags unverified
 */
sigilDNAMiddleware.optional = sigilDNAMiddleware({ optional: true });

/**
 * Factory for custom thresholds
 */
sigilDNAMiddleware.withThreshold = (threshold) => {
    return sigilDNAMiddleware({ strict: threshold >= CONFIG.STRICT_MODE_THRESHOLD });
};

module.exports = sigilDNAMiddleware;
module.exports.CONFIG = CONFIG;
