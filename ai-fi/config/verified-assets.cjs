/**
 * verified-assets.cjs
 * 
 * THE SOURCE OF TRUTH: Only assets in this list are allowed to be scanned or traded.
 * Verified for Public.com API compatibility.
 */

const CRYPTO_SYMBOLS = [
    // --- MAJOR L1s ---
    'BTC', 'ETH', 'SOL', 'BNB', 'ADA', 'XRP', 'AVAX', 'DOT', 'TRX', 'TON',
    'NEAR', 'APT', 'SUI', 'SEI', 'INJ', 'KAS', 'ALGO', 'ATOM', 'HBAR', 'ICP',
    'FTM', 'EOS', 'XTZ', 'EGLD', 'MINA', 'FLOW',

    // --- L2s & SCALING ---
    'MATIC', 'ARB', 'OP', 'IMX', 'MNT', 'STRK', 'LDO', 'RPL', 'METIS',

    // --- DEFI & INFRA ---
    'LINK', 'UNI', 'AAVE', 'MKR', 'SNX', 'CRV', 'COMP', '1INCH', 'RUNE', 'GMX',
    'PYTH', 'JUP', 'DYDX', 'BLUR', 'ENS', 'GRT', 'FIL', 'AR',

    // --- AI & DEPIN ---
    'RNDR', 'FET', 'TAO', 'AGIX', 'OCEAN', 'AKT', 'WLD',

    // --- MEMECOINS (HIGH VOLATILITY) ---
    'DOGE', 'SHIB', 'PEPE', 'WIF', 'BONK', 'FLOKI', 'MEME', 'BOME', 'BRETT', 'MOG',
    'POPCAT', 'TURBO', 'MYRO', 'FARTCOIN', 'TOSHI', 'DOOD', 'RVN',

    // --- STABLE/UTILITY ---
    'USDC', 'USDT', 'DAI', 'LTC', 'BCH', 'XLM', 'XMR', 'ETC'
];

const SYMBOL_BLACKLIST = [
    'INJ', // Causes 400 error on Public.com quotes API
    'GAS'  // CONSISTENT NULL PRICE BURN
];

// EXPORT FILTERED LIST
const FILTERED_CRYPTO = CRYPTO_SYMBOLS.filter(s => !SYMBOL_BLACKLIST.includes(s));

module.exports = {
    CRYPTO_SYMBOLS: FILTERED_CRYPTO,
    SYMBOL_BLACKLIST,
    isCrypto: (symbol) => {
        if (!symbol) return false;
        const clean = symbol.replace('-CRYPTO', '').toUpperCase();
        if (SYMBOL_BLACKLIST.includes(clean)) return false;
        return FILTERED_CRYPTO.includes(clean) || symbol.includes('-CRYPTO');
    }
};
