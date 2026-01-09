
const axios = require('axios');
require('dotenv').config();

const API_KEY = process.env.MAILGUN_API_KEY;
const DOMAIN = process.env.MAILGUN_DOMAIN;
const auth = Buffer.from(`api:${API_KEY}`).toString('base64');

async function checkEvents() {
    console.log(`📡 Checking Mailgun Events for: ${DOMAIN}...`);

    try {
        const url = `https://api.mailgun.net/v3/${DOMAIN}/events`;
        const res = await axios.get(url, {
            headers: { 'Authorization': `Basic ${auth}` },
            params: {
                limit: 5,
                event: 'failed OR delivered OR accepted' // Filter interesting events
            }
        });

        const events = res.data.items;
        if (events.length === 0) {
            console.log('📭 No recent events found.');
            return;
        }

        console.log('\n--- Recent Events (Newest First) ---');
        events.forEach(e => {
            const time = new Date(e.timestamp * 1000).toISOString();
            console.log(`[${time}] ${e.event.toUpperCase()} - ${e.recipient}`);
            if (e.event === 'failed') {
                console.log(`   ❌ Reason: ${e['delivery-status']?.message || e.reason}`);
                console.log(`   ❌ Description: ${e['delivery-status']?.description}`);
            }
            if (e.event === 'stored') {
                console.log(`   💾 Stored at: ${e.storage.url}`);
            }
            if (e.message) {
                console.log(`   Subject: ${e.message.headers.subject}`);
            }
        });

    } catch (err) {
        console.error('API Error:', err.response ? err.response.data : err.message);
    }
}

checkEvents();
