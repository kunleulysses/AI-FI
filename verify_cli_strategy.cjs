
const AIFiDaemon = require('./ai-fi/ai-fi-daemon.cjs');
const { getClientRegistry } = require('./ai-fi/services/clientRegistry.cjs');
require('dotenv').config({ path: require('path').join(__dirname, 'ai-fi/.env') });

async function verifyCLIStrategy() {
    console.log('🧪 VERIFYING CLI STRATEGY COMMAND');
    console.log('---------------------------------');

    const daemon = new AIFiDaemon({ interactiveMode: true });
    await daemon.initialize();

    // 1. Set Context
    await getClientRegistry().setActiveClient('example_a_cannabis');
    console.log('✅ Active Client: Example A Cannabis');

    // 2. Simulate User Input in CLI
    const userInput = "Generate strategic plan for Q4";
    console.log(`\n⌨️  USER INPUT: "${userInput}"`);

    const start = Date.now();
    const result = await daemon.processCommand(userInput);
    const duration = Date.now() - start;

    console.log(`\n🖥️  CLI OUTPUT [${duration}ms]:`);
    console.log('---------------------------------');
    console.log(result.response);
    console.log('---------------------------------');

    if (result.response.includes('STRATEGIC OPTIMIZATION PLAN') && result.response.includes('Structure:')) {
        console.log('\n✅ SUCCESS: CLI command recognized and plan generated.');
    } else {
        console.error('\n❌ FAILURE: Response did not match expected format.');
        process.exit(1);
    }

    await daemon.shutdown();
}

verifyCLIStrategy().catch(console.error);
