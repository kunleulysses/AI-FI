/**
 * SendGrid Adapter
 * Handles Email sending via SendGrid API.
 */

class SendGridAdapter {
    constructor(apiKey, fromEmail) {
        this.apiKey = apiKey;
        this.fromEmail = fromEmail;

        if (apiKey) {
            try {
                this.sgMail = require('@sendgrid/mail');
                this.sgMail.setApiKey(apiKey);
            } catch (e) {
                console.warn('[SendGridAdapter] SendGrid SDK not found. Install with `npm install @sendgrid/mail`');
            }
        }
    }

    async send({ to, subject, body }) {
        if (!this.sgMail) {
            throw new Error('SendGrid client not initialized.');
        }

        const msg = {
            to,
            from: this.fromEmail,
            subject,
            text: body,
            html: body.replace(/\n/g, '<br>') // Simple text-to-html fallback
        };

        try {
            const [response] = await this.sgMail.send(msg);
            return {
                id: response.headers['x-message-id'] || `sg_${Date.now()}`,
                status: 'sent',
                provider: 'sendgrid'
            };
        } catch (error) {
            console.error('[SendGridAdapter] Send failed:', error.message);
            throw error;
        }
    }

    async health() {
        if (!this.sgMail) return { status: 'error', message: 'Not configured' };
        return { status: 'ok' };
    }
}

module.exports = SendGridAdapter;
