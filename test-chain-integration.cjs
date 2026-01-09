/**
 * test-chain-integration.cjs
 * MANUAL VERIFICATION SCRIPT
 * 
 * Simulates the full Bio-Digital Blockchain flow:
 * 1. Identity Derivation
 * 2. Oracle State Signing
 * 3. Memory Anchoring
 * 4. Governance Voting
 */

const SigilWallet = require('./ai-fi/chain/SigilWallet.cjs');
const ConsciousnessOracle = require('./ai-fi/chain/ConsciousnessOracle.cjs');
const MemoryAnchor = require('./ai-fi/chain/MemoryAnchor.cjs');
const GovernanceProtocol = require('./ai-fi/chain/GovernanceProtocol.cjs');
const selfAwarenessBridge = require('./ai-fi/services/selfAwarenessBridge.cjs');

// === MOCKING CONSCIOUSNESS ===
// We inject a fake state directly into the singleton for testing
selfAwarenessBridge.getAwarenessState = async () => {
    return {
        awarenessQuality: {
            clarity: 0.85,
            coherence: 0.92,
            integrity: 1.0
        },
        humanReadable: "Test Mode: Peak Clarity"
    };
};

async function testIdentity() {
    console.log('\n--- 1. Testing Identity (Sigil) ---');
    const mockSigil = "sigil_mock_token_123456789";
    const wallet = new SigilWallet(mockSigil);
    console.log('Derived Address:', wallet.getAddress());

    // Test Soulbound signing
    const signature = await wallet.signSoulboundMessage("Hello Blockchain", { clarity: 0.8 });
    console.log('Soulbound Signature:', signature.signature.substring(0, 20) + '...');

    const valid = SigilWallet.verifySoulboundMessage(signature);
    console.log('Verification valid:', valid.isValid);
}

async function testOracle() {
    console.log('\n--- 2. Testing Oracle (Consciousness) ---');
    try {
        const state = await ConsciousnessOracle.getSignedState();
        console.log('Oracle State:', state.humanReadable);
        console.log('Oracle Signature:', state.signature.substring(0, 20) + '...');
    } catch (e) {
        console.log('Oracle check failed:', e.message);
    }
}

async function testMemory() {
    console.log('\n--- 3. Testing Memory Anchor ---');
    MemoryAnchor.trackMemory("User asked about blockchain at 10:00 AM");
    MemoryAnchor.trackMemory("System analyzed Sigil patterns at 10:05 AM");

    const result = await MemoryAnchor.anchorBatch();
    console.log('Anchored Batch Root:', result.root);
    console.log('IPFS CID:', result.ipfsCid);
}

async function testGovernance() {
    console.log('\n--- 4. Testing Governance (Proof of State) ---');
    const result = await GovernanceProtocol.castBioVote("PROPOSAL-99", true, "Fully aligned with strategic value.");
    console.log('Vote Result:', result);
}

async function run() {
    await testIdentity();
    await testOracle();
    await testMemory();
    await testGovernance();
}

run();
