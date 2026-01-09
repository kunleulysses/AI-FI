
const AIFiDaemon = require('./ai-fi/ai-fi-daemon.cjs');
const { getClientRegistry } = require('./ai-fi/services/clientRegistry.cjs');
require('dotenv').config({ path: require('path').join(__dirname, 'ai-fi/.env') });

async function askScalingRoadmap() {
    console.log('🚀 ASKING AI-FI: "What do you need to fully scale?"');
    console.log('--------------------------------------------------');

    const daemon = new AIFiDaemon({ interactiveMode: true });
    await daemon.initialize();

    // Set context to concrete business to ground the answer
    await getClientRegistry().setActiveClient('example_a_cannabis');
    console.log('✅ Context: Example A Cannabis');

    const prompt = `
    I want you to fully, completely, and autonomously scale this business in every aspect and facet.
    
    To do this effectively, what specific things need to be built out? 
    Provide a detailed technical and operational roadmap including:
    1. specific APIS you need access to (financial, social, logistics, etc).
    2. New FEATURES modules you require in your architecture.
    3. MONITORING DASHBOARDS needed for human oversight.
    4. INFRASTRUCTURE upgrades (compute, storage, etc).
    
    Be specific. What is missing?
    `;

    console.log(`\n🗣️  USER PROMPT: ${prompt}`);

    const start = Date.now();
    const result = await daemon.processCommand(prompt);
    const duration = Date.now() - start;

    console.log(`\n🧠 AI-FI ROADMAP [${duration}ms]:`);
    console.log('---------------------------------');
    console.log(result.response);
    console.log('---------------------------------');

    await daemon.shutdown();
}

askScalingRoadmap().catch(console.error);
