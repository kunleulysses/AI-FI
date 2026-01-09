const PublicClient = require('../services/PublicClient.cjs');

(async () => {
    console.log('🔍 FETCHING RAW ACCOUNT DATA...');
    try {
        const account = await PublicClient.getAccount();

        console.log('\n------ KEY METRICS ------');
        console.log(`Total Value:  $${account.total_value}`);
        console.log(`Buying Power: $${account.buying_power}`);
        console.log(`Cash:         $${account.raw?.authorization?.settledFunds || 'N/A'}`); // Try to find deep fields

        console.log('\n------ RAW BUYING POWER OBJECT ------');
        console.log(JSON.stringify(account.raw?.buyingPower, null, 2));

        console.log('\n------ RAW EQUITY OBJECT ------');
        console.log(JSON.stringify(account.raw?.equity, null, 2));

    } catch (e) {
        console.error('CRITICAL ERROR:', e);
    }
})();
