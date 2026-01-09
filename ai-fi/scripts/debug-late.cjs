const axios = require('axios');

async function checkProfiles() {
    const apiKey = process.env.LATE_API_KEY || 'sk_14adfc50491fcfb28fb9679d227fb7e04d2fefb4ab22c7b3489f51af97ad41e8';
    const baseUrl = 'https://getlate.dev/api/v1';

    try {
        console.log('🔍 Fetching profiles...');
        const pResponse = await axios.get(`${baseUrl}/profiles`, {
            headers: { 'Authorization': `Bearer ${apiKey}` }
        });
        console.log('Profiles:', JSON.stringify(pResponse.data, null, 2));

        console.log('\n🔍 Fetching accounts...');
        const aResponse = await axios.get(`${baseUrl}/accounts`, {
            headers: { 'Authorization': `Bearer ${apiKey}` }
        });
        console.log('Accounts (summary):', aResponse.data.accounts.map(a => ({ platform: a.platform, username: a.username, profileId: a.profileId })));

    } catch (error) {
        console.error('Error:', error.response?.data || error.message);
    }
}

checkProfiles();
