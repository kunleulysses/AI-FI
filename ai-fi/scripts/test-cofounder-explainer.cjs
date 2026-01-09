console.log("🚀 BOOTING TEST SCRIPT...");
const AvatarExpressionEngine = require('../engines/AvatarExpressionEngine.cjs');

async function runTest() {
    console.log('🧪 Starting Live Test: COFOUNDER ("The Architect") Explainer');

    try {
        // Trigger the engine explicitly for the Co-founder character
        // Topic: PHILOSOPHY (Matches the "Architect" persona well)
        const result = await AvatarExpressionEngine.createExplainer('PHILOSOPHY', 'COFOUNDER');

        console.log('\n✅ Cycle Complete!');
        console.log('   Result:', JSON.stringify(result, null, 2));

    } catch (error) {
        console.error('\n❌ Test Failed:', error.message);
    }
}

runTest();
