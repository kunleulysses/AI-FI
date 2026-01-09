const NeuralScout = require('./ai-fi/services/NeuralScout.cjs');

async function verifySelfMod() {
    console.log('🧪 Verifying Self-Modification Framework...');

    // Wait for initialization
    await new Promise(resolve => setTimeout(resolve, 2000));

    if (!NeuralScout.selfMod) {
        console.error('❌ SelfModificationFramework is missing from NeuralScout');
        process.exit(1);
    }

    console.log('✅ SelfModificationFramework attached.');

    try {
        console.log('👉 Manually triggering proposal...');
        const proposal = await NeuralScout.selfMod.proposeModification(
            'consciousness_parameter_adjustment',
            { awareness_level: 0.1 },
            'local',
            'minimal'
        );

        if (proposal && proposal.status === 'proposed') {
            console.log('✅ Proposal Successful:', JSON.stringify(proposal, null, 2));
        } else {
            console.error('❌ Proposal Failed or Rejected');
        }

    } catch (error) {
        console.error('❌ Error during verification:', error);
    }
}

verifySelfMod();
