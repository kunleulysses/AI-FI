const LateBridge = require('./services/LateBridge.cjs');
const axios = require('axios');

async function debugEndpoints() {
    console.log("🔍 Debugging Late.dev Endpoints...");

    const endpoints = [
        { method: 'GET', url: '/webhooks' },
        { method: 'POST', url: '/webhooks' },
        { method: 'PUT', url: '/webhooks' },
        { method: 'GET', url: '/user' }, // Check auth
    ];

    for (const ep of endpoints) {
        try {
            console.log(`testing ${ep.method} ${ep.url}...`);
            await axios({
                method: ep.method,
                url: `${LateBridge.baseUrl}${ep.url}`,
                headers: { 'Authorization': `Bearer ${LateBridge.apiKey}` }
            });
            console.log(`✅ ${ep.method} ${ep.url} SUCCEEDED (200)`);
        } catch (e) {
            console.log(`❌ ${ep.method} ${ep.url} FAILED (${e.response?.status || e.message})`);
        }
    }
}

debugEndpoints();
