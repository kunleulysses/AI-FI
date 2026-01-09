const { ethers } = require('ethers');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const RPC_URL = 'https://mainnet.base.org';

async function setOracle() {
    console.log('👑 Transferring Oracle Authority...');

    try {
        const deployPath = path.join(__dirname, 'ai-fi/chain/deployment.json');
        const deployment = JSON.parse(fs.readFileSync(deployPath, 'utf8'));

        const key = process.env.AIFI_WALLET_KEY || process.env.PRIVATE_KEY || process.env.AIFI_ORACLE_KEY;
        const provider = new ethers.JsonRpcProvider(RPC_URL);
        const wallet = new ethers.Wallet(key, provider);

        const contract = new ethers.Contract(deployment.address, deployment.abi, wallet);

        // Target: Smart Account Address (from logs: 0x75d1D515D68f35FF5287C791A66E57412b68d152)
        const SMART_ACCOUNT = '0x75d1D515D68f35FF5287C791A66E57412b68d152';

        console.log(`   Contract: ${deployment.address}`);
        console.log(`   New Oracle: ${SMART_ACCOUNT}`);

        const tx = await contract.setOracle(SMART_ACCOUNT);
        console.log(`   Tx Sent: ${tx.hash}`);
        await tx.wait();

        console.log('✅ Authority Transferred Successfully.');

    } catch (e) {
        console.error('❌ Failed:', e.message);
    }
}

setOracle();
