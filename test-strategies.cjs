/**
 * test-strategies.cjs
 * Simulates a full run of the new Multi-Strategy Ecosystem.
 */
const MarketIntelligenceGrid = require('./ai-fi/engines/MarketIntelligenceGrid.cjs');
const FlashReactionEngine = require('./ai-fi/engines/FlashReactionEngine.cjs');
const MomentumVectorStrategy = require('./ai-fi/strategies/MomentumVectorStrategy.cjs');
const MeanReversionElasticity = require('./ai-fi/strategies/MeanReversionElasticity.cjs');

async function runSimulation() {
    console.log('🧪 [Simulation] Initializing Strategy Ecosystem...');

    // Mock the Trading Engine to avoid real API Calls/Errors
    const TradingExecutionEngine = require('./ai-fi/engines/TradingExecutionEngine.cjs');
    TradingExecutionEngine.executeOrder = async (order) => {
        console.log(`💸 [MOCK EXECUTION] ${order.strategy} -> ${order.side} ${order.symbol} ($${order.amount})`);
        return { success: true, price: 100, quantity: 1 };
    };

    // Initialize Core Engines
    await MarketIntelligenceGrid.initialize();
    await FlashReactionEngine.initialize(); // Starts the continuous cache loop

    // Start Strategies
    MomentumVectorStrategy.start();
    MeanReversionElasticity.start();

    console.log('⏳ [Simulation] Waiting for Grid Data populate...');

    // Scan a few assets manually to seed the cache
    await MarketIntelligenceGrid.scanWatchlist(['NVDA', 'TSLA', 'GME', 'AMC', 'BTC', 'ETH']);

    // Let the strategies poll for a few seconds
    setTimeout(() => {
        console.log('🛑 [Simulation] Test Complete.');
        process.exit(0);
    }, 15000);
}

runSimulation();
