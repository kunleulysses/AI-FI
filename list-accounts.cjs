const PublicClient = require('./ai-fi/services/PublicClient.cjs');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });

async function listAccounts() {
    console.log('🔍 Fetching all Public.com accounts...');
    try {
        await PublicClient.ensureToken();
        const accounts = await PublicClient.getAccounts();
        console.log(JSON.stringify(accounts, null, 2));
    } catch (e) {
        console.error('Failed:', e.message);
    }
}

listAccounts();
