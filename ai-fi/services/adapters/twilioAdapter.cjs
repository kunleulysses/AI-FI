/**
 * Twilio Adapter
 * Handles SMS sending via Twilio API.
 */

class TwilioAdapter {
    constructor(sid, token, fromPhone) {
        this.sid = sid;
        this.token = token;
        this.fromPhone = fromPhone;

        if (sid && token) {
            // Lazy load twilio to avoid crash if not installed
            try {
                this.client = require('twilio')(sid, token);
            } catch (e) {
                console.warn('[TwilioAdapter] Twilio SDK not found. Install with `npm install twilio`');
            }
        }
    }

    async send({ to, body }) {
        if (!this.client) {
            throw new Error('Twilio client not initialized (missing credentials or SDK).');
        }

        try {
            const message = await this.client.messages.create({
                body,
                from: this.fromPhone,
                to
            });
            return {
                id: message.sid,
                status: message.status,
                provider: 'twilio'
            };
        } catch (error) {
            console.error('[TwilioAdapter] Send failed:', error.message);
            throw error;
        }
    }

    async health() {
        if (!this.client) return { status: 'error', message: 'Not configured' };
        return { status: 'ok' };
    }
}

module.exports = TwilioAdapter;
