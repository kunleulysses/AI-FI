const { ethers } = require('ethers');
require('dotenv').config();

const RPC_URL = 'https://sepolia.base.org';
const PRIVATE_KEY = process.env.AIFI_WALLET_KEY || process.env.PRIVATE_KEY || process.env.AIFI_ORACLE_KEY;

async function checkBalance() {
    console.log(`🔍 Checking BALANCE on Base Sepolia (Testnet)...`);

    if (!PRIVATE_KEY) {
        console.error('❌ No Private Key found in .env');
        return;
    }

    try {
        const provider = new ethers.JsonRpcProvider(RPC_URL);
        const wallet = new ethers.Wallet(PRIVATE_KEY, provider);

        console.log(`👤 Wallet: ${wallet.address}`);

        const balance = await provider.getBalance(wallet.address);
        const etherBalance = ethers.formatEther(balance);

        console.log(`💰 Balance: ${etherBalance} ETH (Testnet)`);

        if (parseFloat(etherBalance) < 0.001) {
            console.log('⚠️  LOW BALANCE! You need to tap a faucet.');
            console.log('   Faucet: https://faucet.quicknode.com/base/sepolia');
        } else {
            console.log('✅ Sufficient Gas for testing.');
        }

    } catch (e) {
        console.error('❌ Connection Failed:', e.message);
    }
}

checkBalance();
