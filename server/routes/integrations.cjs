const express = require('express');
const router = express.Router();
const connectorRegistry = require('../../ai-fi/services/connectorRegistry.cjs');

// GET /api/integrations
// List all available connectors and their connection status
router.get('/', async (req, res) => {
    try {
        const connectors = await connectorRegistry.listConnectors();
        res.json({ ok: true, connectors });
    } catch (error) {
        console.error('[Integrations] List failed:', error);
        res.status(500).json({ error: 'Failed to list integrations' });
    }
});

// POST /api/integrations/:id/connect
// Securely store API keys/config
router.post('/:id/connect', async (req, res) => {
    try {
        const { id } = req.params;
        const config = req.body; // { apiKey: '...', clientId: '...' }

        // Basic validation
        if (!config || Object.keys(config).length === 0) {
            return res.status(400).json({ error: 'Configuration required' });
        }

        const updated = await connectorRegistry.connectConnector('global', id, config);

        // Log to consciousness (without exposing keys)
        console.log(`🔌 [Integrations] Connected: ${id}`);

        res.json({ ok: true, connectors: updated });
    } catch (error) {
        console.error('[Integrations] Connect failed:', error);
        res.status(500).json({ error: error.message });
    }
});

// POST /api/integrations/:id/disconnect
router.post('/:id/disconnect', async (req, res) => {
    try {
        const { id } = req.params;
        const updated = await connectorRegistry.disconnectConnector('global', id);
        console.log(`🔌 [Integrations] Disconnected: ${id}`);
        res.json({ ok: true, connectors: updated });
    } catch (error) {
        console.error('[Integrations] Disconnect failed:', error);
        res.status(500).json({ error: 'Failed to disconnect' });
    }
});

module.exports = router;
