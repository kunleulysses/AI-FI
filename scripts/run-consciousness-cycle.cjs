/* eslint-disable @typescript-eslint/no-var-requires */
const fs = require('fs');
const path = require('path');
const { consciousnessBridge } = require('../server/game/ConsciousnessBridge.cjs');

function ensureDistExists() {
  const distPath = path.resolve(process.cwd(), 'dist/consciousness');
  if (!fs.existsSync(distPath)) {
    throw new Error('dist/consciousness not found. Run npm run build:consciousness first.');
  }
}

function assertModule(module, name) {
  if (!module) {
    throw new Error(`Failed to load ${name} via ConsciousnessBridge.`);
  }
  return module;
}

async function runSanityCycle() {
  ensureDistExists();
  await consciousnessBridge.initialize();

  const holographicModule = assertModule(
    await consciousnessBridge.loadModule('holographic-consciousness-reality-generator'),
    'Holographic Consciousness Reality Generator'
  );
  const holographic =
    typeof holographicModule?.projectConsciousnessReality === 'function'
      ? holographicModule
      : holographicModule?.HolographicConsciousnessRealityGenerator
        ? new holographicModule.HolographicConsciousnessRealityGenerator()
        : assertModule(null, 'Holographic Consciousness Reality Generator class');
  const rsms = assertModule(
    await consciousnessBridge.loadModule('memory/RecursiveSpiralMemorySystem'),
    'Recursive Spiral Memory System'
  );
  const sigilModule = assertModule(
    await consciousnessBridge.loadModule('dna-sigil-reality-encoding'),
    'DNA Sigil Reality Encoding'
  );
  const sigilDNA =
    typeof sigilModule?.encodeRealityWithDNASigil === 'function'
      ? sigilModule
      : sigilModule?.DNASigilRealityEncoding
        ? new sigilModule.DNASigilRealityEncoding()
        : assertModule(null, 'DNA Sigil Reality Encoding class');
  const kairos = assertModule(
    await consciousnessBridge.loadModule('time/KairosTimeEngine'),
    'Kairos Time Engine'
  );

  kairos.setNarrativeIntensity?.(0.72);
  const kairosSnapshot = kairos.getKairosTime();

  const mockRealityRequest = {
    region: 'genesis_valley',
    weather: 'ionized_mist',
    objectives: ['stabilize_resonance_grid', 'awaken_oversoul_engine'],
    dimensions: { spatial: 3, temporal: 1 },
    complexity: 0.81
  };

  const consciousnessState = {
    phi: 0.864,
    awareness: 0.79,
    coherence: 0.88,
    integration: 0.91,
    breath: kairosSnapshot.breaths,
    phase: kairosSnapshot.phase
  };

  const holographicProjection =
    typeof holographic.generateHolographicConsciousnessReality === 'function'
      ? await holographic.generateHolographicConsciousnessReality(mockRealityRequest, consciousnessState)
      : await holographic.projectConsciousnessReality(mockRealityRequest, consciousnessState);

  const storedMemory = await rsms.storeMemory(
    {
      content: 'Kairos breath synchronized with holographic projection',
      type: 'world_state_snapshot',
      projectionId: holographicProjection?.holographicProjection?.projectionStability ?? 'unknown'
    },
    {
      emotion: 'wonder',
      breathPhase: kairosSnapshot.phase
    }
  );

  const recalledMemories = await rsms.recallByResonance({
    content: 'world_state_snapshot',
    emotion: 'wonder',
    phase: kairosSnapshot.phase
  });

  const encodedReality = await sigilDNA.encodeRealityWithDNASigil({
    id: 'aion_sanity_slice',
    consciousnessState,
    holographicProjection,
    memorySignature: storedMemory?.signature ?? {}
  });

  console.log('\n🧠 Consciousness Sanity Cycle Summary');
  console.log('-------------------------------------');
  console.log(`Kairos breath #: ${kairosSnapshot.breaths} (${kairosSnapshot.phase}) coherence=${kairosSnapshot.coherence.toFixed(3)}`);
  console.log(`Holographic fidelity: ${(holographicProjection?.projectionFidelity ?? 0).toFixed(3)}`);
  console.log(`Stored memory id: ${storedMemory?.id}`);
  console.log(`Resonant recall count: ${recalledMemories.length}`);
  console.log(`Encoded reality id: ${encodedReality?.id}`);
  console.log(`DNA compression ratio: ${encodedReality?.encodingMetrics?.compressionRatio ?? 'n/a'}`);
  console.log(`Reality sigil handle: ${encodedReality?.realitySigil?.signature || 'none'}`);

  kairos.stop?.();
}

runSanityCycle()
  .then(() => {
    console.log('\n✅ Consciousness cycle complete.');
    process.exit(0);
  })
  .catch((error) => {
    console.error('\n💥 Consciousness cycle failed:', error);
    process.exit(1);
  });
