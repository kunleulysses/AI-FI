const PublicClient = require('../services/PublicClient.cjs');

(async () => {
    try {
        const account = await PublicClient.getAccount();
        if (account.positions.length > 0) {
            console.log('🔍 RAW POSITION DATA:');
            console.log(JSON.stringify(account.positions[0], null, 2));
        } else {
            console.log('No positions found.');
        }
    } catch (e) {
        console.error(e);
    }
})();
