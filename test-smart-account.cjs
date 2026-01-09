const thirdwebBridge = require('./ai-fi/services/ThirdwebBridge.cjs');
const { baseSepolia } = require('thirdweb/chains');
require('dotenv').config();

async function testSmartAccount() {
    console.log('🚀 Testing Thirdweb Smart Account Initialization...');
    try {
        await thirdwebBridge.initialize();

        console.log('🔗 Connecting Smart Account on Base Sepolia...');
        const smartAccount = await thirdwebBridge.initializeSmartAccount(baseSepolia);

        console.log('✅ Smart Account Initialized Successfully!');
        console.log('Address:', smartAccount.address);

        process.exit(0);
    } catch (e) {
        console.error('❌ Smart Account test failed:', e.message);
        process.exit(1);
    }
}

testSmartAccount();
