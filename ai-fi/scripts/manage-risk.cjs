/**
 * manage-risk.cjs
 * 
 * Scans all open positions and ensures they have active Stop-Loss and Take-Profit orders.
 * If not, it sets them using the TradingExecutionEngine (which now handles fallbacks and internal monitoring).
 */

const PublicClient = require('../services/PublicClient.cjs');
const TradingExecutionEngine = require('../engines/TradingExecutionEngine.cjs');

async function manageRisk() {
    try {
        console.log('🛡️ [RiskManager] Scanning portfolio for unmanaged risk...');

        const account = await PublicClient.getAccount();
        if (!account || !account.positions) {
            console.log('⚠️ [RiskManager] No positions found or account unavailable.');
            return;
        }

        console.log(`📊 Found ${account.positions.length} open positions.`);

        for (const position of account.positions) {
            const symbol = position.instrument.symbol.replace('-CRYPTO', ''); // Normalize symbol
            const quantity = parseFloat(position.quantity);
            const value = parseFloat(position.currentValue);

            if (quantity <= 0 || value < 1) continue; // Skip dust

            console.log(`🔍 Checking risk for ${symbol} ($${value.toFixed(2)})...`);

            // 1. Set Stop Loss (Default 10%)
            const slResult = await TradingExecutionEngine.setStopLoss(symbol, 10);
            console.log(`   SL Status: ${slResult.status}`);

            // 2. Set Take Profit (Default 30%)
            const tpResult = await TradingExecutionEngine.setTakeProfit(symbol, 30);
            console.log(`   TP Status: ${tpResult.status}`);
        }

        console.log('✅ [RiskManager] Risk scan complete.');
        process.exit(0);

    } catch (error) {
        console.error('❌ [RiskManager] Fatal error:', error);
        process.exit(1);
    }
}

manageRisk();
