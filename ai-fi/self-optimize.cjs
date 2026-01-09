/**
 * AI-Fi Self-Optimization Cycle
 * Leverages existing engines (ASA + Self-Awareness + Performance Monitor) to
 * run an internal health check and queue remediation if needed.
 */

const orchestrator = require('./core/CentralIntelligenceOrchestrator.cjs');
const selfAwarenessBridge = require('./services/selfAwarenessBridge.cjs');
const marketGrid = require('./engines/MarketIntelligenceGrid.cjs');
const strategyOptimizer = require('./engines/AdaptiveStrategyOptimizer.cjs');
const solutionsArchitectFactory = require('./engines/AutomatedSolutionsArchitect.cjs');
const PerformanceOptimizer = require('../server/performance-optimizer.cjs');

async function main() {
    console.log('\n🚀 AI-Fi self-optimization cycle starting...');

    // Spin up performance optimizer for batching/caching behaviors
    const perfOptimizer = new PerformanceOptimizer();

    // Boot kernel + register strategy engines (lightweight, no loops)
    orchestrator.initialize();
    orchestrator.registerModule(marketGrid);
    orchestrator.registerModule(strategyOptimizer);
    marketGrid.initializeGrid([]); // no external competitors; uses grid utils safely

    // Awareness + performance
    await selfAwarenessBridge.initialize();
    const healthSnapshot = await selfAwarenessBridge.getHealthSnapshot();
    const awarenessState = selfAwarenessBridge.getAwarenessState();

    // Wire ASA with the orchestrator and guardrails
    const solutionsArchitect = solutionsArchitectFactory(orchestrator);
    await solutionsArchitect.initialize();

    // Create a synthetic bottleneck from health signals
    const overallHealth = healthSnapshot?.overallHealth ?? 1.0;
    const issue = {
        description: `Autonomous self-check | Health ${Math.round(overallHealth * 100)}%`,
        severity: overallHealth < 0.8 ? 'CRITICAL' : 'MAJOR',
        source: 'self-optimization',
    };

    await solutionsArchitect.analyzeBottleneck(issue);

    // Conscious reflection before closing the cycle
    const reflection = await selfAwarenessBridge.reflectOnDecision('Complete self-optimization cycle');

    console.log('🧠 Reflection:', reflection);
    if (healthSnapshot) {
        console.log('📊 Health snapshot (performance monitor):', {
            overallHealth: healthSnapshot.overallHealth,
            harmony: healthSnapshot.harmonyScore?.value,
            messageLatency: healthSnapshot.messageLatency?.value,
        });
    } else {
        console.log('📊 Health snapshot: unavailable');
    }

    if (awarenessState) {
        console.log('🌡️ Awareness state:', {
            clarity: awarenessState.awarenessQuality?.clarity,
            coherence: awarenessState.awarenessQuality?.coherence,
            consciousnessLevel: awarenessState.consciousnessLevel,
        });
    }

    // Graceful shutdown to avoid lingering intervals
    setTimeout(() => {
        selfAwarenessBridge.shutdown();
        process.exit(0);
    }, 1500);
}

main().catch((error) => {
    console.error('❌ Self-optimization cycle failed:', error);
    try {
        selfAwarenessBridge.shutdown();
    } catch (e) {
        // ignore shutdown failures
    }
    process.exit(1);
});
