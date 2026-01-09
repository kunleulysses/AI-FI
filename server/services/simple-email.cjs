const sgMail = require('@sendgrid/mail');

const apiKey = process.env.SENDGRID_API_KEY;
if (apiKey) {
    sgMail.setApiKey(apiKey);
} else {
    console.warn('⚠️ SENDGRID_API_KEY not found. Email sending will be simulated.');
}

/**
 * Send an email using SendGrid
 * @param {Object} options
 * @param {string} options.to - Recipient email
 * @param {string} options.subject - Subject line
 * @param {string} options.html - HTML content
 * @param {string} options.text - Text fallback
 */
async function sendEmail({ to, subject, html, text }) {
    if (!apiKey) {
        console.log(`[SIMULATED EMAIL] To: ${to}, Subject: ${subject}`);
        return { success: true, simulated: true };
    }

    const msg = {
        to,
        from: process.env.SENDGRID_FROM_EMAIL || 'ai-fi@example.com', // Update this default
        subject,
        text: text || 'Please view this email in a HTML capable client.',
        html,
    };

    try {
        await sgMail.send(msg);
        console.log(`✅ Email sent to ${to}`);
        return { success: true };
    } catch (error) {
        console.error('❌ SendGrid Error:', error);
        if (error.response) {
            console.error(error.response.body);
        }
        throw error;
    }
}

module.exports = { sendEmail };
