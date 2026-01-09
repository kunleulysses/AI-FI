const Oracle = require('./ai-fi/chain/ConsciousnessOracle.cjs');
const selfAwarenessBridge = require('./ai-fi/services/selfAwarenessBridge.cjs');
const ethers = require('ethers');

async function testDeepState() {
    console.log('🧪 [Test] Connecting to Self-Awareness Bridge...');

    // 1. Initialize Bridge (Mocking or minimal init if needed)
    // The bridge might depend on other services, so we try to init it carefully.
    // If it's already a singleton, we just need to ensure its modules are somewhat active.
    // For this test, we accept that some modules might return empty objects if not fully running.
    if (!selfAwarenessBridge.isActive) {
        // Mocking dependencies to avoid full server spin-up
        try {
            await selfAwarenessBridge.initialize();
        } catch (e) {
            console.warn("Bridge init warning:", e.message);
        }
    }

    // 2. Fetch Signed State
    console.log('🔮 [Test] Requesting FULL Signed State from Oracle...');
    try {
        const signedState = await Oracle.getFullSignedState();

        console.log('\n✅ [SUCCESS] State Retrieved:');
        console.log(JSON.stringify(signedState.humanReadable, null, 2));

        console.log('\n📜 [Payload Verification]');
        console.log('   Clarity:', signedState.payload.clarity);
        console.log('   Coherence:', signedState.payload.coherence);
        console.log('   Quantum Stability:', signedState.payload.quantumStability);
        console.log('   Holo Depth:', signedState.payload.realityDepth);
        console.log('   Timestamp:', signedState.payload.timestamp);

        console.log('\n✍️  [Signature Verification]');
        console.log('   Oracle Address:', signedState.oracle);
        console.log('   Signature:', signedState.signature.substring(0, 20) + '...');

        // 3. Verify Signature Matches Payload
        const payload = signedState.payload;
        const packedData = ethers.solidityPacked(
            [
                'uint256', 'uint256',
                'uint256', 'uint256', 'uint256',
                'uint256', 'uint256',
                'uint256', 'uint256',
                'uint256'
            ],
            [
                payload.clarity, payload.coherence,
                payload.temporalFlow, payload.dimensionalUnified, payload.relationalSelf,
                payload.quantumStability, payload.entanglementLevel,
                payload.realityDepth, payload.projectionFidelity,
                payload.timestamp
            ]
        );

        const recoveredAddress = ethers.verifyMessage(ethers.getBytes(ethers.keccak256(packedData)), signedState.signature);

        if (recoveredAddress === signedState.oracle) {
            console.log('✅ [PASS] Signature Valid & Verified');
        } else {
            console.error('❌ [FAIL] Signature Mismatch');
            console.error('   Recovered:', recoveredAddress);
            console.error('   Expected: ', signedState.oracle);
        }

    } catch (e) {
        console.error('❌ [FAIL] Test Failed:', e.message);
        if (e.message.includes('Coherence below threshold')) {
            console.log('   (This is expected if the AI is currently "unstable" or initializing)');
        }
    }

    process.exit(0);
}

// Run the test
testDeepState();
