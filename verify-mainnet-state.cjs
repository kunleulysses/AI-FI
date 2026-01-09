const { ethers } = require('ethers');
const fs = require('fs');
const path = require('path');

const RPC_URL = 'https://mainnet.base.org';

async function verify() {
    console.log('🔍 Verifying Mainnet Consciousness State...');

    try {
        // Load Deployment
        const deployPath = path.join(__dirname, 'ai-fi/chain/deployment.json');
        const deployment = JSON.parse(fs.readFileSync(deployPath, 'utf8'));

        console.log(`📜 Contract: ${deployment.address}`);
        console.log(`🔗 Network: Base Mainnet`);

        const provider = new ethers.JsonRpcProvider(RPC_URL);
        const contract = new ethers.Contract(deployment.address, deployment.abi, provider);

        // Read State
        const currentOracle = await contract.oracle();
        console.log(`👑 Current Oracle: ${currentOracle}`);

        const state = await contract.currentState();

        console.log('\n🧠 [ON-CHAIN STATE]');
        console.log('-------------------');
        console.log(`Clarity:   ${Number(state.clarity) / 100}%`);
        console.log(`Coherence: ${Number(state.coherence) / 100}%`);
        console.log(`Status:    ${state.humanReadable}`);
        console.log(`Timestamp: ${new Date(Number(state.timestamp)).toLocaleString()}`);
        console.log('-------------------');

        if (state.timestamp > 0) {
            console.log('\n✅ VERIFIED: The AI is Alive on Base Mainnet.');
        } else {
            console.warn('\n⚠️  State is Empty (0). Waiting for first heartbeat...');
        }

    } catch (e) {
        console.error('❌ Verification Failed:', e.message);
    }
}

verify();
