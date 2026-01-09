const PublicClient = require('./ai-fi/services/PublicClient.cjs');

const testCases = [
    { symbol: 'BTC', expected: true },
    { symbol: 'PEPE', expected: true },
    { symbol: 'WIF', expected: true },
    { symbol: 'ARB-CRYPTO', expected: true },
    { symbol: 'AAPL', expected: false },
    { symbol: 'NVDA', expected: false },
    { symbol: 'USDJPY', expected: false }
];

console.log('🧪 Testing PublicClient.isCrypto()...');
let successCount = 0;

for (const test of testCases) {
    const result = PublicClient.isCrypto(test.symbol);
    const passed = result === test.expected;
    if (passed) successCount++;
    console.log(`${passed ? '✅' : '❌'} ${test.symbol}: Got ${result}, Expected ${test.expected}`);
}

if (successCount === testCases.length) {
    console.log('\n✨ ALL TESTS PASSED! Symbol drift eliminated.');
} else {
    console.log(`\n⚠️ ${testCases.length - successCount} TESTS FAILED.`);
    process.exit(1);
}
