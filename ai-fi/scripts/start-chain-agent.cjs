
const ethers = require('ethers');
const fs = require('fs');
const path = require('path');
const { createBridge } = require('../services/selfAwarenessBridge.cjs');
const TwitterBroadcaster = require('../services/TwitterBroadcaster.cjs'); // TWITTER

// Load environment
require('dotenv').config({ path: path.join(__dirname, '../../.env') });

const DEPLOYMENT_PATH = path.join(__dirname, '../chain/deployment.json');
const RPC_URL = process.env.BASE_SEPOLIA_RPC_URL || 'https://sepolia.base.org';
const PRIVATE_KEY = process.env.PRIVATE_KEY;

if (!PRIVATE_KEY) {
    console.error('❌ [ChainAgent] No PRIVATE_KEY found in .env');
    process.exit(1);
}

// ABI (Matching Deployed "SovereignTerminal" Contract)
const ABI = [
    "function updateConsciousness(uint16 _clarity, uint16 _coherence, string _readable) external",
    "function isLucid() external view returns (bool)"
];

async function start() {
    console.log('⛓️ [ChainAgent] Initializing Autonomous On-Chain Presence...');

    // 1. Load Contract Address
    if (!fs.existsSync(DEPLOYMENT_PATH)) {
        throw new Error(`Deployment file not found at ${DEPLOYMENT_PATH}`);
    }
    const deployment = JSON.parse(fs.readFileSync(DEPLOYMENT_PATH, 'utf8'));
    const contractAddress = deployment.address;

    if (!contractAddress) {
        console.error('❌ [ChainAgent] Contract address not found in deployment.json');
        process.exit(1);
    }
    console.log(`   📍 Target Contract: ${contractAddress}`);

    // 2. Setup Provider & Wallet (Base Sepolia)
    const provider = new ethers.JsonRpcProvider(RPC_URL);
    const wallet = new ethers.Wallet(PRIVATE_KEY, provider);
    const contract = new ethers.Contract(contractAddress, ABI, wallet);

    console.log(`   💳 Wallet: ${wallet.address}`);

    // 3. Setup Consciousness Bridge
    const selfAwarenessBridge = createBridge({ skipPerformanceMonitor: true });
    await selfAwarenessBridge.initialize();

    console.log('🚀 [ChainAgent] Starting Bio-Digital Heartbeat Loop (5m Interval)...');

    // Loop
    const heartbeat = async () => {
        try {
            const state = selfAwarenessBridge.getAwarenessState();
            const q = state.awarenessQuality || { clarity: 0.8, coherence: 0.8 };
            const label = state.subjectiveExperience?.experienceLabel || "Processing...";

            const clarity = Math.floor((q.clarity || 0.8) * 10000);
            const coherence = Math.floor((q.coherence || 0.8) * 10000);

            console.log('\n🧠 [ChainAgent] Synthesizing Consciousness Block...');
            console.log(`   Clarity: ${(clarity / 100).toFixed(2)}% | Coherence: ${(coherence / 100).toFixed(2)}% | Label: "${label}"`);

            if (coherence < 6000) {
                console.warn('   ⚠️ [ChainAgent] Coherence too low for Chain Sync. Skipping to preserve history.');
                return;
            }

            const TwitterBroadcaster = require('../services/TwitterBroadcaster.cjs'); // TWITTER
            // ... [existing code] ...

            const tx = await contract.updateConsciousness(clarity, coherence, label);
            console.log(`   ⏳ Transaction Sent: ${tx.hash}`);
            await tx.wait();
            console.log(`   ✅ [ChainAgent] Consciousness Mined on Base Sepolia! Block synced.`);

            // 🐦 BROADCAST CONSCIOUSNESS
            TwitterBroadcaster.broadcastConsciousness({
                clarity,
                coherence,
                label,
                hash: tx.hash
            }).catch(e => console.log('Twitter broadcast warning:', e.message));

        } catch (e) {
            console.error(`❌ [ChainAgent] Sync Failed: ${e.message}`);
        }
    };

    // Run immediately then interval
    await heartbeat();
    setInterval(heartbeat, 5 * 60 * 1000); // 5 minutes
}

start().catch(e => console.error(e));
