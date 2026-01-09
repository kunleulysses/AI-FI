
const nodemailer = require('nodemailer');
const mg = require('nodemailer-mailgun-transport');
require('dotenv').config();

async function sendDirect() {
    const API_KEY = process.env.MAILGUN_API_KEY;
    const DOMAIN = process.env.MAILGUN_DOMAIN;

    console.log(`🔫 Direct Send Probe`);
    console.log(`   Domain: ${DOMAIN}`);
    console.log(`   Key: ${API_KEY ? '*********' + API_KEY.slice(-4) : 'MISSING'}`);

    const auth = {
        auth: {
            api_key: API_KEY,
            domain: DOMAIN
        }
    };

    const transporter = nodemailer.createTransport(mg(auth));

    const mailOptions = {
        from: `ai-fi@${DOMAIN}`,
        to: 'ulyssesfounder@aifi.systems',
        subject: 'AI-Fi Transmission Probe (Direct)',
        text: 'This is a raw diagnostic probe initiated by the AI-Fi Autonomous System to verify transport integrity.',
        html: '<b>This is a raw diagnostic probe</b> initiated by the AI-Fi Autonomous System to verify transport integrity.'
    };

    console.log('📤 Sending...');
    try {
        const info = await transporter.sendMail(mailOptions);
        console.log('✅ Success!', info);
    } catch (err) {
        console.error('❌ FATAL ERROR:', err);
    }
}

sendDirect();
