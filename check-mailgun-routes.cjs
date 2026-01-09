
const axios = require('axios');
const FormData = require('form-data');
require('dotenv').config();

const API_KEY = process.env.MAILGUN_API_KEY;
// Base64 encode 'api:KEY'
const auth = Buffer.from(`api:${API_KEY}`).toString('base64');

async function setupRoute() {
    console.log('🔄 Checking Mailgun Routes...');

    try {
        // 1. List Routes
        const listRes = await axios.get('https://api.mailgun.net/v3/routes', {
            headers: { 'Authorization': `Basic ${auth}` }
        });

        const routes = listRes.data.items;
        console.log(`📋 Found ${routes.length} routes.`);

        // 2. Check if our route exists
        // We want: match_recipient("ai-fi@mg.aifi.systems") -> forward("https://<your-server>/api/ai-fi/email/inbound")
        // Note: The user's server URL in dev might be localhost, which Mailgun can't reach.
        // In PROD, it should be their domain.
        // For now, we'll check if ANY route forwards to an 'api-fi' endpoint.

        const existing = routes.find(r => r.expression.includes('ai-fi') || r.actions.some(a => a.includes('ai-fi')));

        if (existing) {
            console.log('✅ Route already exists:', existing.expression, '->', existing.actions);
            return;
        }

        console.log('⚠️ No dedicated AI-Fi route found. Attempting to create one...');

        // Retrieve public URL from arg (passed by automation)
        const publicUrl = process.argv[2];

        if (!publicUrl) {
            console.error('❌ Error: No public URL provided. Cannot create route.');
            process.exit(1);
        }

        console.log(`🔗 Using Public URL: ${publicUrl}`);
        const targetUrl = `${publicUrl}/api/ai-fi/email/inbound`;

        // Create Route
        // Expression: match_recipient(".*@mg.aifi.systems") OR just headers
        // Since user might not have specific domain configured perfectly, let's catch ALL for the sandbox domain or their domain.
        // Better: match_recipient("ai-fi@mg.aifi.systems") (assuming that's the domain from env)
        const domain = process.env.MAILGUN_DOMAIN;
        const expression = `match_recipient("ai-fi@${domain}")`;
        const action = `forward("${targetUrl}")`;

        const form = new FormData();
        form.append('expression', expression);
        form.append('action', action);
        form.append('action', 'stop()');
        form.append('description', 'AI-Fi Inbound Email Route');

        const createRes = await axios.post('https://api.mailgun.net/v3/routes', form, {
            headers: {
                'Authorization': `Basic ${auth}`,
                ...form.getHeaders()
            }
        });

        console.log('✅ Route Created Successfully!', createRes.data);

    } catch (err) {
        if (err.response) {
            console.error('❌ Mailgun API Error:', err.response.status, err.response.data);
        } else {
            console.error('❌ Error:', err.message);
        }
    }
}

setupRoute();
