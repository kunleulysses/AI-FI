const PublicClient = require('./ai-fi/services/PublicClient.cjs');

async function checkAge() {
    try {
        const positions = await PublicClient.getPositions();
        const now = Date.now();
        console.log('🕒 TIME STOP ANALYSIS (Max: 15m)\n');

        positions.forEach(p => {
            const openTime = new Date(p.openedAt).getTime();
            const ageMs = now - openTime;
            const ageMins = ageMs / 60000;
            const remaining = 15 - ageMins;

            console.log(`📦 ${p.instrument.symbol}`);
            console.log(`   Opened: ${p.openedAt}`);
            console.log(`   Age:    ${ageMins.toFixed(1)} mins`);
            console.log(`   Status: ${remaining > 0 ? `⏳ ${remaining.toFixed(1)}m remaining` : '🚨 OVERDUE - LIQUIDATION IMMINENT'}`);
            console.log('---');
        });
    } catch (e) {
        console.error(e);
    }
}
checkAge();
