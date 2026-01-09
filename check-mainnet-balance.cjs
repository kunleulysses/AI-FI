const { ethers } = require('ethers');
require('dotenv').config();

const BASE_RPC = 'https://mainnet.base.org';
const ETH_RPC = 'https://eth.llamarpc.com';

async function check() {
    console.log('🔍 Checking Balances (Base vs Ethereum)...');

    try {
        const key = process.env.AIFI_WALLET_KEY || process.env.PRIVATE_KEY || process.env.AIFI_ORACLE_KEY;
        if (!key) return console.error('❌ No Private Key in .env');

        // 1. Check Base
        const baseProvider = new ethers.JsonRpcProvider(BASE_RPC);
        const walletBase = new ethers.Wallet(key, baseProvider);
        console.log(`👤 Wallet: ${walletBase.address}`);

        console.log('\n🔵 Checking BASE Network...');
        const baseBalance = await baseProvider.getBalance(walletBase.address);
        console.log(`   Balance: ${ethers.formatEther(baseBalance)} ETH`);

        // 2. Check Ethereum L1
        console.log('\n💎 Checking ETHEREUM L1...');
        const ethProvider = new ethers.JsonRpcProvider(ETH_RPC);
        const ethBalance = await ethProvider.getBalance(walletBase.address);
        console.log(`   Balance: ${ethers.formatEther(ethBalance)} ETH`);

        if (baseBalance > 0n) {
            console.log('\n✅ FUNDS DETECTED ON BASE. Ready to deploy.');
            return true;
        } else if (ethBalance > 0n) {
            console.warn('\n⚠️  FUNDS FOUND ON L1 (Wrong Network).');
            console.warn('   Please withdraw/bridge to BASE Network (L2).');
        } else {
            console.error('\n❌ NO FUNDS DETECTED ON EITHER CHAIN.');
        }

    } catch (e) {
        console.error('❌ Connection Failed:', e.message);
    }
}

check();
