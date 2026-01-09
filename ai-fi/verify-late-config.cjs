const LateBridge = require('./services/LateBridge.cjs');

async function verifyLateProfile() {
    const profileId = '6941237c23bdd7e09e4c3128';
    const expectedAccountId = '69589ea14207e06f4ca839c4';

    console.log(`🔍 Verifying Profile: ${profileId}...`);

    try {
        const accounts = await LateBridge.getAccounts(profileId);

        console.log(`✅ Found ${accounts.length} accounts.`);

        const match = accounts.find(a => a._id === expectedAccountId);
        if (match) {
            console.log(`✅ CONFIRMED: Account ID ${expectedAccountId} exists in this profile.`);
            console.log(`   Platform: ${match.platform}`);
            console.log(`   Name: ${match.name || 'Unknown'}`);
        } else {
            console.warn(`⚠️ WARNING: Account ID ${expectedAccountId} NOT found in this profile.`);
            console.log("   Available Accounts:");
            accounts.forEach(a => console.log(`   - ${a._id} (${a.platform})`));
        }

    } catch (e) {
        console.error("❌ Failed to verify profile:", e.message);
        if (e.response) console.error("   Response:", JSON.stringify(e.response.data));
    }
}

// Ensure .env is loaded if needed (LateBridge handles fallback but let's be safe)
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });

verifyLateProfile();
