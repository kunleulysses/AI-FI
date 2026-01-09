/**
 * Sigil DNA API Routes
 * Endpoints for client DNA registration, validation, and management.
 * 
 * Routes:
 * - POST /api/sigil/register - Register a new client and get DNA token
 * - POST /api/sigil/verify - Verify a token
 * - GET /api/sigil/status - Get system status
 * - GET /api/sigil/clients - List registered clients (admin)
 * - DELETE /api/sigil/clients/:clientId - Revoke client access (admin)
 */

const express = require('express');
const router = express.Router();
const { jwtMiddleware, requireRole } = require('../auth/jwtMiddleware.cjs');

// Import registry
let ClientSigilRegistry;
try {
    ClientSigilRegistry = require('../consciousness/dna/ClientSigilRegistry.cjs');
} catch (error) {
    console.error('[SigilAPI] Failed to load ClientSigilRegistry:', error.message);
}

/**
 * @route POST /api/sigil/register
 * @desc Register a new client and generate their DNA token
 * @body {id, name, industry?, intention?}
 * @returns {clientId, token, sigil}
 */
router.post('/register', async (req, res) => {
    try {
        const { id, name, industry, intention } = req.body;

        if (!id || !name) {
            return res.status(400).json({
                error: 'Missing required fields',
                required: ['id', 'name'],
                optional: ['industry', 'intention']
            });
        }

        if (!ClientSigilRegistry) {
            return res.status(503).json({
                error: 'Registry unavailable',
                message: 'Client Sigil Registry is not initialized'
            });
        }

        const result = await ClientSigilRegistry.registerClient({
            id,
            name,
            industry,
            intention
        });

        res.status(201).json({
            success: true,
            message: 'Client DNA registered successfully',
            data: result
        });

    } catch (error) {
        console.error('[SigilAPI] Registration error:', error.message);
        res.status(500).json({
            error: 'Registration failed',
            message: error.message
        });
    }
});

/**
 * @route POST /api/sigil/verify
 * @desc Verify a client's DNA token
 * @body {token}
 * @returns {valid, clientId, archetype, soulprint}
 */
router.post('/verify', async (req, res) => {
    try {
        const { token } = req.body;

        if (!token) {
            return res.status(400).json({
                error: 'Missing token',
                message: 'Provide a token in the request body'
            });
        }

        if (!ClientSigilRegistry) {
            return res.status(503).json({
                error: 'Registry unavailable'
            });
        }

        const result = await ClientSigilRegistry.validateToken(token);

        res.json({
            ...result,
            verifiedAt: new Date().toISOString()
        });

    } catch (error) {
        console.error('[SigilAPI] Verification error:', error.message);
        res.status(500).json({
            error: 'Verification failed',
            message: error.message
        });
    }
});

/**
 * @route GET /api/sigil/status
 * @desc Get Sigil DNA system status
 * @returns {stats, systemSigil}
 */
router.get('/status', (req, res) => {
    if (!ClientSigilRegistry) {
        return res.status(503).json({
            error: 'Registry unavailable'
        });
    }

    const stats = ClientSigilRegistry.getStats();
    const systemSigil = ClientSigilRegistry.getSystemSigil();

    res.json({
        status: 'operational',
        initialized: ClientSigilRegistry.isInitialized,
        stats,
        systemSigil: systemSigil ? {
            archetype: systemSigil.archetype,
            soulprint: systemSigil.harmonics?.soulprint,
            resonanceField: systemSigil.resonanceField
        } : null
    });
});

/**
 * @route GET /api/sigil/clients
 * @desc List all registered clients (admin endpoint)
 * @returns {clients[]}
 */
router.get('/clients', jwtMiddleware, requireRole('admin'), (req, res) => {

    if (!ClientSigilRegistry) {
        return res.status(503).json({
            error: 'Registry unavailable'
        });
    }

    const clients = ClientSigilRegistry.listClients();

    res.json({
        count: clients.length,
        clients
    });
});

/**
 * @route GET /api/sigil/clients/:clientId
 * @desc Get a specific client's details
 * @returns {client}
 */
router.get('/clients/:clientId', jwtMiddleware, requireRole('admin'), (req, res) => {
    const { clientId } = req.params;

    if (!ClientSigilRegistry) {
        return res.status(503).json({
            error: 'Registry unavailable'
        });
    }

    const client = ClientSigilRegistry.getClient(clientId);

    if (!client) {
        return res.status(404).json({
            error: 'Client not found',
            clientId
        });
    }

    // Return without sensitive token
    res.json({
        id: client.id,
        name: client.name,
        industry: client.industry,
        intention: client.intention,
        sigil: client.sigil ? {
            id: client.sigil.id,
            archetype: client.sigil.archetype,
            soulprint: client.sigil.harmonics?.soulprint,
            resonanceField: client.sigil.resonanceField
        } : null,
        createdAt: client.createdAt,
        lastActivity: client.lastActivity,
        metrics: client.metrics
    });
});

/**
 * @route DELETE /api/sigil/clients/:clientId
 * @desc Revoke a client's access (admin endpoint)
 * @returns {success}
 */
router.delete('/clients/:clientId', jwtMiddleware, requireRole('admin'), async (req, res) => {

    const { clientId } = req.params;

    if (!ClientSigilRegistry) {
        return res.status(503).json({
            error: 'Registry unavailable'
        });
    }

    const revoked = await ClientSigilRegistry.revokeClient(clientId);

    if (!revoked) {
        return res.status(404).json({
            error: 'Client not found',
            clientId
        });
    }

    res.json({
        success: true,
        message: `Client ${clientId} access revoked`,
        revokedAt: new Date().toISOString()
    });
});

/**
 * @route POST /api/sigil/clients/:clientId/session
 * @desc Record a session for a client (for Spiral Memory integration)
 * @body {action, data?}
 * @returns {success}
 */
router.post('/clients/:clientId/session', async (req, res) => {
    const { clientId } = req.params;
    const { action, data } = req.body;

    if (!ClientSigilRegistry) {
        return res.status(503).json({
            error: 'Registry unavailable'
        });
    }

    const recorded = await ClientSigilRegistry.recordSession(clientId, {
        action,
        data,
        ip: req.ip,
        userAgent: req.headers['user-agent']
    });

    if (!recorded) {
        return res.status(404).json({
            error: 'Client not found',
            clientId
        });
    }

    res.json({
        success: true,
        message: 'Session recorded'
    });
});

module.exports = router;
