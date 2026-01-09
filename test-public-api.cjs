
const PublicClient = require('./ai-fi/services/PublicClient.cjs');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });

(async () => {
    console.log('Testing Public.com API Connection...');
    console.log('Access Token present:', !!process.env.PUBLIC_ACCESS_TOKEN);

    try {
        const account = await PublicClient.getAccount();
        console.log('✅ Account fetch successful');
        console.log('Total Value:', account.total_value);
        console.log('Buying Power:', account.buying_power);
    } catch (e) {
        console.error('❌ Error fetching account:', e.message);
    }
})();
