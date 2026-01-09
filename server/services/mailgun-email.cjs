/**
 * Mailgun Email Service
 * Sends emails via Mailgun API
 */

const formData = require('form-data');
const Mailgun = require('mailgun.js');

const mailgun = new Mailgun(formData);

// Initialize client - will use env vars
let mg = null;

function getClient() {
    if (!mg) {
        const apiKey = process.env.MAILGUN_API_KEY;
        if (!apiKey) {
            console.warn('[Mailgun] No MAILGUN_API_KEY found in environment');
            return null;
        }
        mg = mailgun.client({
            username: 'api',
            key: apiKey
        });
    }
    return mg;
}

/**
 * Send an email via Mailgun
 * @param {Object} options
 * @param {string} options.to - Recipient email
 * @param {string} options.subject - Email subject
 * @param {string} options.html - HTML content
 * @param {string} options.text - Plain text fallback
 * @param {string} options.from - Optional sender (defaults to env var)
 */
async function sendEmail({ to, subject, html, text, from }) {
    const client = getClient();
    const domain = process.env.MAILGUN_DOMAIN || 'ai.fi';
    const fromEmail = from || process.env.MAILGUN_FROM_EMAIL || `AI-Fi <noreply@${domain}>`;

    if (!client) {
        console.error('[Mailgun] Cannot send email - client not initialized');
        return { success: false, error: 'Mailgun not configured' };
    }

    try {
        const result = await client.messages.create(domain, {
            from: fromEmail,
            to: [to],
            subject: subject,
            text: text || 'Please view this email in HTML format.',
            html: html
        });

        console.log(`[Mailgun] Email sent to ${to}: ${result.id}`);
        return { success: true, id: result.id };
    } catch (error) {
        console.error(`[Mailgun] Failed to send email to ${to}:`, error.message);
        return { success: false, error: error.message };
    }
}

/**
 * Send emails to multiple recipients
 * @param {Array} emails - Array of email objects with {to, subject, html, text}
 */
async function sendMultipleEmails(emails) {
    const results = await Promise.allSettled(
        emails.map(email => sendEmail(email))
    );
    return results.map((r, i) => ({
        to: emails[i].to,
        ...r.value || { success: false, error: r.reason?.message }
    }));
}

module.exports = { sendEmail, sendMultipleEmails };
