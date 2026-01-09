/**
 * CloudflareAIGateway.cjs
 * 
 * "The Free Loophole"
 * Connects to Cloudflare Workers AI to generate high-quality images 
 * (SDXL Base 1.0) without per-image costs.
 * 
 * Model: @cf/stabilityai/stable-diffusion-xl-base-1.0
 */

const axios = require('axios');

class CloudflareAIGateway {
    constructor() {
        this.accountId = process.env.CLOUDFLARE_ACCOUNT_ID;
        this.apiToken = process.env.CLOUDFLARE_API_TOKEN;
        // User Integration: "Highest Quality" model requested.
        // Switching to SDXL Base 1.0 (slower, high fidelity) instead of Flux Schnell.
        this.modelId = '@cf/stabilityai/stable-diffusion-xl-base-1.0';
    }

    async generateImage(prompt) {
        if (!this.accountId || !this.apiToken) {
            throw new Error('Cloudflare Credentials (ACCOUNT_ID / API_TOKEN) missing in .env');
        }

        console.log(`🌩️ [CloudflareGateway] Generating S-Tier Art with ${this.modelId} (High Quality Mode)...`);

        const url = `https://api.cloudflare.com/client/v4/accounts/${this.accountId}/ai/run/${this.modelId}`;

        try {
            const response = await axios.post(
                url,
                {
                    prompt: prompt,
                    num_steps: 20, // Max steps for Cloudflare SDXL (limit is 20)
                    guidance: 7.5  // Standard CFG for adherence
                },
                {
                    headers: {
                        'Authorization': `Bearer ${this.apiToken}`,
                        'Content-Type': 'application/json'
                    },
                    responseType: 'arraybuffer' // Handle binary (SDXL) or JSON (Flux/Error)
                }
            );

            // Check Content-Type to determine how to parse
            const contentType = response.headers['content-type'];

            if (contentType && contentType.includes('image/')) {
                // Binary Image (SDXL)
                console.log('✅ [CloudflareGateway] Received Binary Image.');
                return Buffer.from(response.data).toString('base64');
            } else {
                // JSON Response (Flux or Error) or Text
                try {
                    const json = JSON.parse(Buffer.from(response.data).toString('utf-8'));
                    if (json.result && json.result.image) {
                        console.log('✅ [CloudflareGateway] Received Base64 JSON.');
                        return json.result.image;
                    }
                    throw new Error('JSON response missing image data');
                } catch (e) {
                    console.log('   [Debug] Raw Response:', Buffer.from(response.data).toString('utf-8').substring(0, 200));
                    throw new Error('Invalid response structure from Cloudflare');
                }
            }

        } catch (error) {
            console.error('❌ [CloudflareGateway] Generation failed:', error.message);
            throw error;
        }
    }
}

module.exports = new CloudflareAIGateway();
