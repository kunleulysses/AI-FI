/**
 * NarrativeDetector.cjs
 * v7.0: Lightweight narrative classification utility.
 * Used by Shadow Trader for memory tagging without requiring full MarketIntelligenceGrid init.
 */

const NARRATIVES = {
    AI_BOOM: ['FET', 'RNDR', 'AGIX', 'NEAR', 'TAO', 'ARKB', 'NVDA', 'SMCI'],
    MEME_MANIA: ['DOGE', 'SHIB', 'PEPE', 'BONK', 'WIF', 'FLOKI'],
    L1_WARS: ['SOL', 'ETH', 'ADA', 'AVAX', 'SUI', 'APT', 'ATOM', 'DOT'],
    DEFI_SUMMER: ['AAVE', 'UNI', 'MKR', 'CRV', 'COMP', 'SNX'],
    BTC_DOMINANCE: ['BTC', 'WBTC', 'MSTR'],
    STABLECOIN_DRAMA: ['USDT', 'USDC', 'DAI', 'TUSD']
};

function detectNarrative(symbol) {
    for (const [narrative, symbols] of Object.entries(NARRATIVES)) {
        if (symbols.includes(symbol)) return narrative;
    }
    return 'ORGANIC_GROWTH';
}

module.exports = { detectNarrative, NARRATIVES };
