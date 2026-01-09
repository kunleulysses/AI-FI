const axios = require('axios');

async function checkAccounts() {
    const apiKey = process.env.LATE_API_KEY || 'sk_14adfc50491fcfb28fb9679d227fb7e04d2fefb4ab22c7b3489f51af97ad41e8';
    const baseUrl = 'https://getlate.dev/api/v1';

    try {
        console.log('🔍 Fetching accounts...');
        const response = await axios.get(`${baseUrl}/accounts`, {
            headers: { 'Authorization': `Bearer ${apiKey}` }
        });

        console.log('✅ Response:', JSON.stringify(response.data, null, 2));
    } catch (error) {
        console.error('❌ Error:', error.response?.data || error.message);
    }
}

checkAccounts();
