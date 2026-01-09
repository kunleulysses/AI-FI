/**
 * verify-env.cjs
 * Checks for presence of critical API keys.
 */
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });

const keys = [
    'TRADESTATION_API_KEY',
    'TRADESTATION_API_SECRET',
    'COINBASE_API_KEY',
    'COINBASE_API_SECRET',
    'PUBLIC_SECRET_KEY',   // Correct Name
    'PUBLIC_ACCOUNT_ID',   // Correct Name
    'SPIRAL_DB_PATH'
];

console.log('🔍 Verifying Environment Variables...');
let missing = 0;
keys.forEach(key => {
    if (process.env[key]) {
        console.log(`✅ ${key}: FOUND`);
    } else {
        console.log(`❌ ${key}: MISSING`);
        missing++;
    }
});

if (missing === 0) {
    console.log('\n✅ All API keys appear to be set.');
} else {
    console.log(`\n⚠️ ${missing} keys missing. Real trading may fail.`);
}
