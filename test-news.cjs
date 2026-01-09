const NewsScraper = require('./ai-fi/services/FinancialNewsScraper.cjs');
const ElizaOSBridge = require('./ai-fi/services/ElizaOSBridge.cjs');

async function testNews() {
    console.log('🧪 Testing Financial News Scraper...');

    console.log('🔌 Initializing ElizaOSBridge...');
    await ElizaOSBridge.initialize();

    const result = await NewsScraper.scrapeBreakingNews('AI agent business automation');

    if (result.success) {
        console.log('✅ News catalysts found:');
        console.log(JSON.stringify(result.catalysts, null, 2));
    } else {
        console.error('❌ News scrap failed:', result.reason || result.error);
    }
}

testNews();
