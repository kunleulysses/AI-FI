const { ethers } = require('ethers');
require('dotenv').config();

const EOA_ADDR = '0xB30cD6DED21C15075f6AD641aDBe23E579529b39';
const SMART_ACCOUNT_ADDR = '0x75d1D515D68f35FF5287C791A66E57412b68d152';
const BASE_SEPOLIA_RPC = 'https://sepolia.base.org';

async function checkBalances() {
    console.log(`🔍 Checking Base Sepolia Balances...\n`);
    try {
        const provider = new ethers.JsonRpcProvider(BASE_SEPOLIA_RPC);
        
        const eoaBalance = await provider.getBalance(EOA_ADDR);
        const smartBalance = await provider.getBalance(SMART_ACCOUNT_ADDR);

        console.log(`👤 Main Oracle (EOA): ${ethers.formatEther(eoaBalance)} ETH`);
        console.log(`🤖 Smart Account (AA): ${ethers.formatEther(smartBalance)} ETH`);
        
        const total = parseFloat(ethers.formatEther(eoaBalance)) + parseFloat(ethers.formatEther(smartBalance));
        
        if (total > 0) {
            console.log(`\n✅ Funds Detected! System is ready for Sovereign Activation.`);
        } else {
            console.log(`\n⏳ No funds detected yet. Please tap the faucets.`);
        }
        
    } catch (e) {
        console.error('❌ Failed to check balances:', e.message);
    }
}

checkBalances();
