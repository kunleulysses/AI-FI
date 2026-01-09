/**
 * Verify Zoom and Calendly Adapters
 * Run: node ai-fi/tests/verify_integrations.cjs
 */

require('dotenv').config({ path: '/opt/featherweight/FlappyJournal/.env' }); // try standard path
const ZoomAdapter = require('../services/adapters/zoomAdapter.cjs');
const CalendlyAdapter = require('../services/adapters/calendlyAdapter.cjs');

async function testZoom() {
    console.log('\n--- Testing Zoom Integration ---');
    if (!process.env.ZOOM_ACCOUNT_ID) {
        console.warn('⚠️ Skipped: No ZOOM credentials in env');
        return;
    }

    try {
        const zoom = new ZoomAdapter(
            process.env.ZOOM_ACCOUNT_ID,
            process.env.ZOOM_CLIENT_ID,
            process.env.ZOOM_CLIENT_SECRET
        );

        console.log('1. Authenticating...');
        const token = await zoom.getAccessToken();
        console.log('✅ Token acquired (masked):', token.substring(0, 10) + '...');

        console.log('2. Creating Test Meeting...');
        const meeting = await zoom.createMeeting({
            topic: 'AI-Fi Integration Test',
            startTime: new Date().toISOString(),
            duration: 15
        });

        if (meeting && meeting.joinUrl) {
            console.log('✅ Meeting Created!');
            console.log('   ID:', meeting.id);
            console.log('   Join URL:', meeting.joinUrl);
        } else {
            console.error('❌ Meeting creation returned null/invalid response');
        }

    } catch (e) {
        console.error('❌ Zoom Test Failed:', e.message);
        if (e.response) console.error('   Details:', JSON.stringify(e.response.data));
    }
}

async function testCalendly() {
    console.log('\n--- Testing Calendly Integration ---');
    const token = process.env.CALENDLY_ACCESS_TOKEN;
    if (!token) {
        console.warn('⚠️ Skipped: No CALENDLY_ACCESS_TOKEN in env');
        return;
    }

    try {
        const calendly = new CalendlyAdapter(token, process.env.CALENDLY_USER_URI);

        console.log('1. Fetching User Info...');
        const user = await calendly.getCurrentUser();
        console.log('✅ User verified:', user.name, `(${user.uri})`);

        console.log('2. Listing Event Types...');
        const events = await calendly.listEventTypes();
        console.log(`✅ Found ${events.length} event types.`);
        if (events.length > 0) {
            console.log('   Example:', events[0].name, '->', events[0].scheduling_url);
        }

        console.log('3. Generating Personalized Link...');
        const link = await calendly.getSchedulingLink({
            slug: events[0] ? events[0].slug : '30min',
            name: 'Test Client',
            email: 'test@example.com'
        });
        console.log('✅ Generated Link:', link);

    } catch (e) {
        console.error('❌ Calendly Test Failed:', e.message);
    }
}

(async () => {
    await testZoom();
    await testCalendly();
})();
