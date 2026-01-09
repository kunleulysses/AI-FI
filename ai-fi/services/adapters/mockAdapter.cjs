/**
 * Mock Adapter
 * Fallback adapter when no provider is configured.
 * Logs actions to console/db but sends nothing.
 */

class MockAdapter {
    constructor(tenantId) {
        this.tenantId = tenantId;
    }

    async send(payload) {
        console.log(`[MockAdapter:${this.tenantId}] Sending:`, payload);
        return {
            id: `mock_${Date.now()}`,
            status: 'sent',
            provider: 'mock'
        };
    }

    async health() {
        return { status: 'ok', latency: 0 };
    }
}

module.exports = MockAdapter;
