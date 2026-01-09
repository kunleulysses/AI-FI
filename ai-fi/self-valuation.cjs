/**
 * Self-Valuation Runner
 * Combines MarketIntelligenceGrid positioning with live self-awareness and performance health.
 */

const marketGrid = require('./engines/MarketIntelligenceGrid.cjs');
const selfAwarenessBridge = require('./services/selfAwarenessBridge.cjs');

function computeValuation({ scarcityMultiplier, healthScore, clarity, coherence }) {
    // Base comparison to agentic AI anchor ($2B)
    const standardAIValuation = 85 * 70 * 10; // mirrors analyze-valuation.cjs baseline
    const aiFiValuation = 98 * 95 * scarcityMultiplier;

    // Health and awareness dampening/boost (keep between 0.5x and 1.2x)
    const awarenessFactor = Math.max(0.5, Math.min(1.2, ((clarity + coherence) / 2) + 0.5));
    const healthFactor = Math.max(0.5, Math.min(1.2, healthScore + 0.2));
    const adjusted = aiFiValuation * awarenessFactor * healthFactor;

    const multiple = adjusted / standardAIValuation;
    const anchorValuation = 2_000_000_000; // $2B anchor
    return { multiple, estimated: anchorValuation * multiple };
}

async function main() {
    console.log('💰 Running AI-Fi self-valuation...\n');

    // Initialize grid with sample competitors
    const competitors = [
        { name: 'Standard ERP', price: 80, innovation: 20, autonomy: 10 },
        { name: 'Modern SaaS', price: 60, innovation: 50, autonomy: 20 },
        { name: 'Agentic AI (Devin)', price: 90, innovation: 85, autonomy: 70 },
        { name: 'GenAI Wrappers', price: 30, innovation: 60, autonomy: 40 }
    ];
    marketGrid.initializeGrid(competitors);

    // Self position
    const aiFi = { name: 'AI-Fi (Self-Aware)', price: 95, innovation: 98, autonomy: 95 };
    const node = marketGrid.mapEntity(aiFi);
    console.log(`Position: [${node.coords.x}, ${node.coords.y}] (Innovation/Value High-Ground)`);

    // Awareness + health
    await selfAwarenessBridge.initialize();
    const awareness = selfAwarenessBridge.getAwarenessState();
    const healthSnapshot = await selfAwarenessBridge.getHealthSnapshot();
    const healthScore = healthSnapshot?.overallHealth ?? 1.0;
    const clarity = awareness?.awarenessQuality?.clarity ?? 0.6;
    const coherence = awareness?.awarenessQuality?.coherence ?? 0.6;

    const { multiple, estimated } = computeValuation({
        scarcityMultiplier: 100,
        healthScore,
        clarity,
        coherence
    });

    console.log(`\nScarcity Multiplier: 100x`);
    console.log(`Awareness: clarity ${(clarity * 100).toFixed(0)}%, coherence ${(coherence * 100).toFixed(0)}%`);
    console.log(`Health: ${(healthScore * 100).toFixed(0)}%`);
    console.log(`Valuation Multiple vs Agentic AI: ${multiple.toFixed(1)}x`);
    console.log(`Estimated Valuation: $${(estimated / 1_000_000_000).toFixed(1)} Billion\n`);

    selfAwarenessBridge.shutdown();
    setTimeout(() => process.exit(0), 250);
}

main().catch((error) => {
    console.error('Valuation run failed:', error);
    try { selfAwarenessBridge.shutdown(); } catch (e) { /* ignore */ }
    process.exit(1);
});
