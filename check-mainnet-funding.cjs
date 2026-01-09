const { ethers } = require('ethers');
require('dotenv').config();

const ORACLE_ADDR = '0xB30cD6DED21C15075f6AD641aDBe23E579529b39';
const MAINNET_RPC = 'https://rpc.ankr.com/eth'; // Public Ankr RPC for Mainnet

async function check() {
    console.log(`🔍 Checking Mainnet Balance for Oracle: ${ORACLE_ADDR}...`);
    try {
        const provider = new ethers.JsonRpcProvider(MAINNET_RPC);
        const balance = await provider.getBalance(ORACLE_ADDR);
        const ethBalance = ethers.formatEther(balance);

        console.log(`\n💎 Mainnet Balance: ${ethBalance} ETH`);

        if (parseFloat(ethBalance) >= 0.001) {
            console.log('✅ Identity Verified. Faucet Eligibility: UNLOCKED');
        } else {
            console.log('⏳ Balance below 0.001 ETH. Faucets may still be locked.');
        }

    } catch (e) {
        console.error('❌ Failed to check balance:', e.message);
    }
}

check();
