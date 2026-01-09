/**
 * Transport Orchestrator
 * The central nervous system for all external communications.
 * Instantiates the correct adapter for each tenant and injects credentials.
 */

const secretVault = require('./secretVault.cjs');
const connectorRegistry = require('./connectorRegistry.cjs');

// Adapter definitions (we'll implement these next)
const ADAPTERS = {
    twilio: require('./adapters/twilioAdapter.cjs'),
    sendgrid: require('./adapters/sendgridAdapter.cjs'),
    n8n: require('./adapters/n8nAdapter.cjs'),
    zoom: require('./adapters/zoomAdapter.cjs'),
    calendly: require('./adapters/calendlyAdapter.cjs'),
    mock: require('./adapters/mockAdapter.cjs') // Fallback
};

class TransportOrchestrator {
    constructor() {
        this.clients = new Map(); // Cache instantiated clients: `${tenantId}:${channel}` -> client
    }

    /**
     * Gets a ready-to-use client for a specific channel and tenant.
     * @param {string} channel - 'sms', 'email', 'workflow'
     * @param {string} tenantId 
     */
    async getClient(channel, tenantId) {
        const cacheKey = `${tenantId}:${channel}`;

        // Return cached client if available (and not expired/stale)
        if (this.clients.has(cacheKey)) {
            return this.clients.get(cacheKey);
        }

        // 1. Find the active connector for this channel
        const connectors = await connectorRegistry.listConnectors(tenantId);
        // Logic: find a connector that supports this channel and is connected
        // For now, we map connector IDs to channels roughly
        let connectorId;
        if (channel === 'sms') connectorId = 'twilio';
        else if (channel === 'email') connectorId = 'sendgrid';
        else if (channel === 'workflow') connectorId = 'n8n';
        else if (channel === 'zoom') connectorId = 'zoom';
        else if (channel === 'calendly') connectorId = 'calendly';

        // Check if tenant has this connector enabled
        const isConnected = connectors.find(c => c.id === connectorId && c.status === 'connected');

        // If not connected, return Mock/Fallback adapter
        if (!isConnected) {
            console.log(`[Transport] Tenant ${tenantId} has no ${channel} provider. Using Mock.`);
            return new ADAPTERS.mock(tenantId);
        }

        // 2. Fetch credentials from Vault
        const secrets = await secretVault.retrieveAll(tenantId);

        // 3. Instantiate Adapter
        let adapter;
        try {
            switch (connectorId) {
                case 'twilio':
                    adapter = new ADAPTERS.twilio(secrets.twilio_sid, secrets.twilio_token, secrets.twilio_phone);
                    break;
                case 'sendgrid':
                    adapter = new ADAPTERS.sendgrid(secrets.sendgrid_key, secrets.sendgrid_from);
                    break;
                case 'n8n':
                    adapter = new ADAPTERS.n8n(secrets.n8n_host, secrets.n8n_api_key);
                    break;
                case 'zoom':
                    adapter = new ADAPTERS.zoom(secrets.zoom_account_id, secrets.zoom_client_id, secrets.zoom_client_secret);
                    break;
                case 'calendly':
                    adapter = new ADAPTERS.calendly(secrets.calendly_token, secrets.calendly_user_uri);
                    break;
                default:
                    adapter = new ADAPTERS.mock(tenantId);
            }
        } catch (error) {
            console.error(`[Transport] Failed to instantiate ${connectorId} for ${tenantId}:`, error);
            return new ADAPTERS.mock(tenantId);
        }

        // Cache and return
        this.clients.set(cacheKey, adapter);
        return adapter;
    }

    /**
     * Forces a refresh of a tenant's adapters (e.g. after key rotation).
     */
    invalidateCache(tenantId) {
        for (const key of this.clients.keys()) {
            if (key.startsWith(`${tenantId}:`)) {
                this.clients.delete(key);
            }
        }
        console.log(`[Transport] Invalidated adapter cache for ${tenantId}`);
    }
}

module.exports = new TransportOrchestrator();
