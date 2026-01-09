
const { sendEmail } = require('../services/mailgun-email.cjs');
require('dotenv').config({ path: '/opt/featherweight/FlappyJournal/.env' });

async function testDelivery() {
    console.log('Testing delivery to ulyssesfounder@aifi.systems...');

    // 1. Send Simple Text Email (No HTML complexity)
    const result = await sendEmail({
        to: 'ulyssesfounder@aifi.systems',
        subject: 'AI-Fi Delivery Test (Simple Text)',
        text: 'This is a delivery test from the AI-Fi backend. If you see this, the pipe is working.',
        html: '<p>This is a delivery test from the AI-Fi backend. If you see this, the pipe is working.</p>',
        from: 'AI-Fi Debug <noreply@mg.aifi.systems>'
    });

    console.log('Result:', result);
}

testDelivery();
