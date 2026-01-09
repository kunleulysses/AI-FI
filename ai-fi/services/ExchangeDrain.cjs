/**
 * ExchangeDrain.cjs
 * 
 * HACK #41: "THE EXCHANGE-DRAIN" (The Liquidity Crisis)
 * 
 * Objective: Detect Bank Runs.
 * Implementation: DIRECT RPC Balance Check. NO API Keys.
 * 
 */

const ethers = require('ethers');

class ExchangeDrain {
    constructor() {
        this.binanceCold = '0xF977814e90dA44bFA03b6295A0616a897441aceC';
        this.lastBalance = null;
    }

    async checkReserves(provider) {
        console.log('🏦 [ExchangeDrain] Monitoring Cold Storage (RPC Query)...');

        if (!provider) return;

        try {
            // DIRECT RPC Call - No "Attempt", just Do.
            const balanceWei = await provider.getBalance(this.binanceCold);
            const balanceEth = Number(ethers.formatEther(balanceWei));

            // console.log(`   🏦 Binance 8 Balance: ${balanceEth.toFixed(2)} ETH`);

            if (this.lastBalance && balanceEth < (this.lastBalance * 0.95)) {
                console.log(`   🚨 BINANCE OUTFLOW: Reserves dropped 5% in one cycle!`);
                // In a real persistence layer, we'd save this state
            }
            this.lastBalance = balanceEth;

        } catch (e) {
            console.warn(`   ⚠️ ExchangeDrain RPC Error: ${e.message}`);
        }
    }
}

module.exports = new ExchangeDrain();
