const axios = require('axios');

const API_KEY = process.env.LATE_API_KEY || 'sk_14adfc50491fcfb28fb9679d227fb7e04d2fefb4ab22c7b3489f51af97ad41e8';
const BASE_URL = 'https://getlate.dev/api/v1';

async function checkRecentPosts() {
    console.log('🔍 [LateBridge] Fetching recent posts (RAW)...');
    try {
        const response = await axios.get(`${BASE_URL}/posts`, {
            headers: {
                'Authorization': `Bearer ${API_KEY}`
            }
        });

        console.log('Response Status:', response.status);
        console.log('Response Data:', JSON.stringify(response.data, null, 2));

    } catch (error) {
        console.error('❌ Failed to fetch posts:', error.response?.data || error.message);
    }
}

checkRecentPosts();
