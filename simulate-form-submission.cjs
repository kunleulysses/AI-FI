
const axios = require('axios');
const fs = require('fs');

async function testForms() {
    const baseUrl = 'http://localhost:3000/api/ai-fi';

    console.log("🧪 Testing Form Endpoints...");

    // 1. Test Waitlist
    try {
        console.log("\n📝 Testing /waitlist...");
        const resWait = await axios.post(`${baseUrl}/waitlist`, {
            email: 'test-waitlist@example.com'
        });
        console.log('✅ Waitlist Response:', resWait.data);
    } catch (err) {
        console.error('❌ Waitlist Failed:', err.response?.data || err.message);
    }

    // 2. Test Contact
    try {
        console.log("\n📬 Testing /contact...");
        const resContact = await axios.post(`${baseUrl}/contact`, {
            email: 'test-contact@example.com',
            message: 'I want to integrate AI-Fi into my hedge fund.',
            source: 'simulation'
        });
        console.log('✅ Contact Response:', resContact.data);
    } catch (err) {
        console.error('❌ Contact Failed:', err.response?.data || err.message);
    }
}

testForms();
