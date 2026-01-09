/**
 * n8n Adapter
 * Triggers n8n workflows via webhook.
 */

const https = require('https');
const http = require('http');

class N8nAdapter {
    constructor(host, apiKey) {
        this.host = host; // e.g. 'https://n8n.mycompany.com'
        this.apiKey = apiKey;
    }

    async send({ workflowId, payload }) {
        if (!this.host) {
            throw new Error('n8n host not configured.');
        }

        const url = `${this.host}/webhook/${workflowId}`;

        return new Promise((resolve, reject) => {
            const lib = url.startsWith('https') ? https : http;
            const req = lib.request(url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-N8N-API-KEY': this.apiKey || ''
                }
            }, (res) => {
                let data = '';
                res.on('data', chunk => data += chunk);
                res.on('end', () => {
                    if (res.statusCode >= 200 && res.statusCode < 300) {
                        resolve({
                            id: `n8n_${Date.now()}`,
                            status: 'triggered',
                            provider: 'n8n',
                            response: data
                        });
                    } else {
                        reject(new Error(`n8n returned ${res.statusCode}: ${data}`));
                    }
                });
            });

            req.on('error', (e) => reject(e));
            req.write(JSON.stringify(payload));
            req.end();
        });
    }

    async health() {
        // Simple ping to n8n health endpoint if available, or just check config
        if (!this.host) return { status: 'error', message: 'Not configured' };
        return { status: 'ok' };
    }
}

module.exports = N8nAdapter;
