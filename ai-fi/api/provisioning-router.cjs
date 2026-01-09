/**
 * Provisioning API
 * Handles the setup and configuration of connectors.
 * Stores credentials securely in the SecretVault.
 */

const express = require('express');
const router = express.Router();
const secretVault = require('../services/secretVault.cjs');
const connectorRegistry = require('../services/connectorRegistry.cjs');
const transportOrchestrator = require('../services/transportOrchestrator.cjs');

/**
 * POST /api/ai-fi/connectors/provision
 * Provisions a connector with credentials.
 */
router.post('/provision', async (req, res) => {
    const { tenantId, connectorId, config } = req.body;

    if (!tenantId || !connectorId || !config) {
        return res.status(400).json({ error: 'Missing required fields.' });
    }

    try {
        // 1. Store secrets in Vault
        // We iterate through config keys and store them securely
        for (const [key, value] of Object.entries(config)) {
            // We prefix keys with connectorId to avoid collisions if needed, 
            // but for now our TransportOrchestrator expects specific keys like 'twilio_sid'.
            // The frontend should send keys matching what the adapter expects.
            await secretVault.store(tenantId, key, value);
        }

        // 2. Register/Update connector status
        // We assume the connector is now "connected"
        // In a real flow, we might test the connection first

        // Test connection (optional but recommended)
        // const client = await transportOrchestrator.getClient(getChannelForConnector(connectorId), tenantId);
        // const health = await client.health();
        // if (health.status !== 'ok') throw new Error('Connection test failed');

        await connectorRegistry.connectConnector(tenantId, connectorId, {
            // We don't store secrets in registry, only metadata
            connectedAt: new Date().toISOString()
        });

        // 3. Invalidate Orchestrator Cache
        transportOrchestrator.invalidateCache(tenantId);

        res.json({
            status: 'success',
            message: `Connector ${connectorId} provisioned successfully.`
        });

    } catch (error) {
        console.error('[Provisioning] Failed:', error);
        res.status(500).json({ error: 'Provisioning failed.' });
    }
});

function getChannelForConnector(id) {
    if (id === 'twilio') return 'sms';
    if (id === 'sendgrid') return 'email';
    if (id === 'n8n') return 'workflow';
    return 'unknown';
}

module.exports = router;
