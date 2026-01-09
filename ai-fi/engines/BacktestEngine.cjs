/**
 * BacktestEngine.cjs
 * 
 * Test strategies against historical data before going live.
 * Proves the edge before risking real capital.
 */

class BacktestEngine {
    constructor() {
        this.historicalData = [];
        this.trades = [];
        this.metrics = {};
    }

    async initialize() {
        console.log('📊 [BacktestEngine] Initializing backtesting harness...');
        console.log('✅ [BacktestEngine] Ready.');
        return this;
    }

    /**
     * Load historical price data
     */
    async loadHistoricalData(symbol, startDate, endDate) {
        console.log(`📥 [BacktestEngine] Loading ${symbol} data from ${startDate} to ${endDate}...`);

        // In production, fetch from Polygon.io or similar
        // For now, generate synthetic data
        const data = this.generateSyntheticData(symbol, startDate, endDate);
        this.historicalData = data;

        console.log(`✅ [BacktestEngine] Loaded ${data.length} data points.`);
        return data;
    }

    /**
     * Generate synthetic price data for testing
     */
    generateSyntheticData(symbol, startDate, endDate) {
        const data = [];
        let price = 100;
        const start = new Date(startDate);
        const end = new Date(endDate);

        for (let d = start; d <= end; d.setDate(d.getDate() + 1)) {
            // Random walk with slight upward bias
            const change = (Math.random() - 0.48) * 5;
            price = Math.max(1, price + change);

            data.push({
                symbol,
                date: new Date(d).toISOString().split('T')[0],
                open: price * (1 + (Math.random() - 0.5) * 0.02),
                high: price * (1 + Math.random() * 0.03),
                low: price * (1 - Math.random() * 0.03),
                close: price,
                volume: Math.floor(Math.random() * 1000000) + 100000,
                institutionalFlow: Math.random() * 100,
                retailSentiment: Math.random() * 100
            });
        }

        return data;
    }

    /**
     * Run a strategy against historical data
     */
    async runStrategy(strategyFn, options = {}) {
        console.log('🔄 [BacktestEngine] Running backtest...');

        const startingCapital = options.capital || 10000;
        let capital = startingCapital;
        let position = null;
        this.trades = [];

        for (let i = 1; i < this.historicalData.length; i++) {
            const today = this.historicalData[i];
            const yesterday = this.historicalData[i - 1];

            // Generate signal using the strategy
            const signal = strategyFn(today, yesterday, position);

            if (signal === 'BUY' && !position) {
                // Enter position
                const shares = Math.floor(capital / today.close);
                position = {
                    entryPrice: today.close,
                    shares,
                    entryDate: today.date
                };
                capital -= shares * today.close;

                this.trades.push({
                    type: 'BUY',
                    date: today.date,
                    price: today.close,
                    shares,
                    capital
                });
            } else if (signal === 'SELL' && position) {
                // Exit position
                capital += position.shares * today.close;
                const profit = (today.close - position.entryPrice) * position.shares;

                this.trades.push({
                    type: 'SELL',
                    date: today.date,
                    price: today.close,
                    shares: position.shares,
                    profit,
                    capital
                });

                position = null;
            }
        }

        // Close any remaining position
        if (position) {
            const lastPrice = this.historicalData[this.historicalData.length - 1].close;
            capital += position.shares * lastPrice;
        }

        // Calculate metrics
        this.metrics = this.calculateMetrics(startingCapital, capital);

        console.log('✅ [BacktestEngine] Backtest complete.');
        return {
            trades: this.trades,
            metrics: this.metrics
        };
    }

    /**
     * Calculate performance metrics
     */
    calculateMetrics(startingCapital, endingCapital) {
        const totalReturn = ((endingCapital - startingCapital) / startingCapital) * 100;
        const winningTrades = this.trades.filter(t => t.type === 'SELL' && t.profit > 0).length;
        const losingTrades = this.trades.filter(t => t.type === 'SELL' && t.profit <= 0).length;
        const totalTrades = this.trades.filter(t => t.type === 'SELL').length;
        const winRate = totalTrades > 0 ? (winningTrades / totalTrades) * 100 : 0;

        // Calculate max drawdown
        let peak = startingCapital;
        let maxDrawdown = 0;
        for (const trade of this.trades) {
            if (trade.capital > peak) peak = trade.capital;
            const drawdown = ((peak - trade.capital) / peak) * 100;
            if (drawdown > maxDrawdown) maxDrawdown = drawdown;
        }

        return {
            startingCapital,
            endingCapital: endingCapital.toFixed(2),
            totalReturn: totalReturn.toFixed(2) + '%',
            totalTrades,
            winningTrades,
            losingTrades,
            winRate: winRate.toFixed(1) + '%',
            maxDrawdown: maxDrawdown.toFixed(2) + '%'
        };
    }

    /**
     * Generate backtest report
     */
    generateReport() {
        console.log('\n═══════════════════════════════════════');
        console.log('       BACKTEST REPORT');
        console.log('═══════════════════════════════════════');
        console.log(`Starting Capital: $${this.metrics.startingCapital}`);
        console.log(`Ending Capital:   $${this.metrics.endingCapital}`);
        console.log(`Total Return:     ${this.metrics.totalReturn}`);
        console.log(`───────────────────────────────────────`);
        console.log(`Total Trades:     ${this.metrics.totalTrades}`);
        console.log(`Winners:          ${this.metrics.winningTrades}`);
        console.log(`Losers:           ${this.metrics.losingTrades}`);
        console.log(`Win Rate:         ${this.metrics.winRate}`);
        console.log(`Max Drawdown:     ${this.metrics.maxDrawdown}`);
        console.log('═══════════════════════════════════════\n');

        return this.metrics;
    }

    /**
     * Test the Divergence Hunt strategy
     */
    async testDivergenceHunt() {
        await this.loadHistoricalData('TEST', '2024-01-01', '2024-12-01');

        // Simulate the divergence hunt logic
        const divergenceStrategy = (today, yesterday, position) => {
            // BUY: High institutional, low retail
            if (today.institutionalFlow > 70 && today.retailSentiment < 30) {
                return 'BUY';
            }
            // SELL: Take profit at 30% or stop loss at 10%
            if (position) {
                const change = (today.close - position.entryPrice) / position.entryPrice;
                if (change > 0.30 || change < -0.10) {
                    return 'SELL';
                }
            }
            return 'HOLD';
        };

        await this.runStrategy(divergenceStrategy, { capital: 10000 });
        return this.generateReport();
    }
}

module.exports = new BacktestEngine();
