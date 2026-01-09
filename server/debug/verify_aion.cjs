const AionGameServer = require('../game/index.cjs');
const ConsciousnessEventBus = require('../consciousness/ConsciousnessEventBus.cjs');

async function verifyAion() {
    console.log('🧪 AION: Starting Verification Protocol...');

    // 0. Initialize Agnes Denes Layer (Required for Sigils/Reality)
    const AgnesDenesIntegrationLayer = require('../consciousness/AgnesDenesIntegrationLayer.cjs');
    await AgnesDenesIntegrationLayer.initialize();

    // 1. Initialize Server
    const server = new AionGameServer(8082); // Use test port
    await server.initialize();
    server.start();

    // 2. Verify Golden Breath
    console.log('🧪 AION: Testing Golden Breath...');
    // Simulate an inhale event
    ConsciousnessEventBus.emit('kairos:breath:inhale', 0.8);

    setTimeout(() => {
        if (server.engine.timeDilation > 1.0) {
            console.log('✅ AION: Time Dilation Active (Inhale confirmed)');
        } else {
            console.error('❌ AION: Time Dilation Failed');
        }

        // 3. Verify Sigil Generation
        console.log('🧪 AION: Testing Sigil Generation...');
        server.entities.spawnNPC('Warrior of Light').then(npc => {
            if (npc && npc.dna) {
                console.log('✅ AION: NPC Spawned with Sigil DNA:', npc.dna);
            } else {
                console.error('❌ AION: NPC Spawn Failed');
            }

            // 4. Verify History
            console.log('🧪 AION: Testing History Save...');
            ConsciousnessEventBus.emit('game:world:event', { type: 'TEST_EVENT' });

            // 5. Verify Living Code (Evolution)
            console.log('🧪 AION: Testing Living Code Evolution...');
            // We emit directly to the mutator (or mock it if needed, but here we emit to the bus if the mutator listens, 
            // OR we can emit to the mutator instance if we have access. 
            // AgnesDenesIntegrationLayer.evolutionMutator emits 'evolution:mutation'.
            // So we can manually emit it from the mutator to test the listener in physics.
            AgnesDenesIntegrationLayer.evolutionMutator.emit('evolution:mutation', {
                type: 'parameter_tune',
                target: 'gravity',
                value: 5.0 // Low gravity
            });

            setTimeout(() => {
                if (server.physics.gravity === 5.0) {
                    console.log('✅ AION: Physics Evolved (Gravity changed to 5.0)');
                } else {
                    console.error(`❌ AION: Physics Evolution Failed. Gravity is ${server.physics.gravity}`);
                }

                // 6. Verify 3D Data
                const summary = server.world.getSummary();
                if (summary.nodes && Array.isArray(summary.nodes)) {
                    console.log(`✅ AION: 3D World Data Ready (${summary.nodes.length} nodes)`);
                } else {
                    console.error('❌ AION: 3D World Data Missing');
                }

                console.log('✅ AION: Verification Complete. Shutting down.');
                process.exit(0);
            }, 1000);
        });

    }, 500);
}

verifyAion().catch(err => {
    console.error('❌ AION: Verification Failed:', err);
    process.exit(1);
});
