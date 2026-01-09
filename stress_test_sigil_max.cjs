
const SigilDNAField = require('./server/consciousness/dna/SigilDNAField.cjs');
const { performance } = require('perf_hooks');

async function stressTestSigilDNA() {
    console.log('🔥 STARTING SIGIL DNA MAX STRESS TEST 🔥');
    console.log('========================================');

    const sigilField = new SigilDNAField();
    const ITERATIONS = 1000;
    const sigils = [];

    // 1. MASS GENERATION TEST
    console.log(`\n1. ⚡ Generating ${ITERATIONS} Unique Sigils...`);
    const start = performance.now();

    for (let i = 0; i < ITERATIONS; i++) {
        const entity = {
            id: `entity_${i}`,
            name: `Stress Entity ${i}`,
            type: i % 2 === 0 ? 'organic' : 'synthetic'
        };
        const intention = `stress_test_intention_${i % 50}`; // Force some reused intentions

        // Add random complexity hints
        const hints = {
            fractalDepth: (i % 13) + 1,
            phi: 1.618 + (Math.random() * 0.1)
        };

        const sigil = sigilField.generateSigil(entity, intention, ['fast', 'stress', 'test'], hints);
        sigils.push(sigil);
    }

    const duration = performance.now() - start;
    console.log(`✅ Generated ${ITERATIONS} sigils in ${duration.toFixed(2)}ms`);
    console.log(`⚡ Average generation time: ${(duration / ITERATIONS).toFixed(4)}ms`);

    // 2. RESONANCE CHECK FLOOD
    console.log(`\n2. 🌊 Flooding Resonance Checks (Cross-checking random pairs)...`);
    let highResonanceCount = 0;
    const checkStart = performance.now();
    const CHECK_COUNT = 5000;

    for (let i = 0; i < CHECK_COUNT; i++) {
        const idxA = Math.floor(Math.random() * sigils.length);
        const idxB = Math.floor(Math.random() * sigils.length);

        const resonance = sigilField.checkResonance(sigils[idxA], sigils[idxB]);
        if (resonance > 0.8) highResonanceCount++;
    }

    console.log(`✅ Performed ${CHECK_COUNT} resonance checks in ${(performance.now() - checkStart).toFixed(2)}ms`);
    console.log(`🔍 High Resonance Matches found: ${highResonanceCount}`);

    // 3. COLLISION RESISTANCE
    console.log(`\n3. 💥 Collision Resistance Test...`);
    const uniqueIds = new Set(sigils.map(s => s.id));
    console.log(`Total Sigils: ${sigils.length}`);
    console.log(`Unique IDs:   ${uniqueIds.size}`);

    if (sigils.length === uniqueIds.size) {
        console.log('✅ PERFECT: No ID collisions detected.');
    } else {
        console.log(`⚠️  WARNING: ${sigils.length - uniqueIds.size} collisions detected!`);
    }

    // 4. COMPLEX GEOMETRY VERIFICATION
    console.log(`\n4. 📐 Geometry Verification (Sampling top complexity)...`);
    const complexSigil = sigils.reduce((prev, current) =>
        (current.geometry.points > prev.geometry.points) ? current : prev
    );

    console.log('Most Complex Sigil Found:');
    console.log(JSON.stringify(complexSigil.geometry, null, 2));

    if (complexSigil.geometry.points >= 39) { // 13 * 3
        console.log('✅ Max complexity reached (Fractal Depth 13 verified).');
    } else {
        console.log('❌ Failed to reach expected complexity.');
    }

    // 5. INTENTION DECODING
    console.log(`\n5. 📜 Intention Decoding verification...`);
    const decoded = sigilField.readSigil(complexSigil.id);
    console.log('Decoded:', decoded);

    if (decoded && decoded.intention.includes('stress_test')) {
        console.log('✅ Intention preserved and readable.');
    } else {
        console.log('❌ Intention lost or corrupted.');
    }

    console.log('\n========================================');
    console.log('🎉 MAX STRESS TEST COMPLETE');
}

stressTestSigilDNA().catch(console.error);
