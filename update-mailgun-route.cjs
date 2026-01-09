
const axios = require('axios');
const FormData = require('form-data');
require('dotenv').config();

const API_KEY = process.env.MAILGUN_API_KEY;
const auth = Buffer.from(`api:${API_KEY}`).toString('base64');

async function updateRoute() {
    const publicUrl = process.argv[2];
    if (!publicUrl) { console.error('Need URL'); process.exit(1); }

    const targetUrl = `${publicUrl}/api/ai-fi/email/inbound`;
    console.log(`🔗 Updating to: ${targetUrl}`);

    try {
        // 1. List Routes
        const listRes = await axios.get('https://api.mailgun.net/v3/routes', {
            headers: { 'Authorization': `Basic ${auth}` }
        });

        // 2. Delete old AI-Fi routes
        for (const r of listRes.data.items) {
            if (r.description === 'AI-Fi Inbound Email Route' || r.expression.includes('ai-fi')) {
                console.log(`🗑️ Deleting old route: ${r.id} (${r.expression})`);
                await axios.delete(`https://api.mailgun.net/v3/routes/${r.id}`, {
                    headers: { 'Authorization': `Basic ${auth}` }
                });
            }
        }

        // 3. Create new
        const domain = process.env.MAILGUN_DOMAIN;
        const expression = `match_recipient("ai-fi@${domain}")`;
        const form = new FormData();
        form.append('expression', expression);
        form.append('action', `forward("${targetUrl}")`);
        form.append('action', 'stop()');
        form.append('description', 'AI-Fi Inbound Email Route');

        const createRes = await axios.post('https://api.mailgun.net/v3/routes', form, {
            headers: { 'Authorization': `Basic ${auth}`, ...form.getHeaders() }
        });
        console.log('✅ Route Updated!', createRes.data.route.actions);

    } catch (err) {
        console.error('Error:', err.response ? err.response.data : err.message);
    }
}

updateRoute();
