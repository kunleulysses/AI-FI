const fs = require('fs');
const path = '/opt/featherweight/FlappyJournal/ai-fi/engines/MarketIntelligenceGrid.cjs';
let content = fs.readFileSync(path, 'utf8');

const oldLogic = ;

const newLogic = ;

if (content.includes('FALLBACK: CoinGecko')) {
    // We use a simpler replacement to avoid whitespace mismatch issues if possible, 
    // or we regex it.
    // Let's try to find the start and just hack it if exact match fails.
    if (content.indexOf(oldLogic) !== -1) {
        content = content.replace(oldLogic, newLogic);
        fs.writeFileSync(path, content);
        console.log('✅ Patched MarketIntelligenceGrid.cjs with PublicClient logic.');
    } else {
        console.log('⚠️ Could not find exact old logic match. Attempting fuzzy patch...');
        // Fallback: replace the header line and hope for the best? No, dangerous.
        // Let's print the relevant section to debug.
        console.log('DEBUG: Segment around line 268:');
        const lines = content.split('\n');
        console.log(lines.slice(265, 290).join('\n'));
    }
} else {
    console.log('ℹ️ CoinGecko logic already removed or not found.');
}
