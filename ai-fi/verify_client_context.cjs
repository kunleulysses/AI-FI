
const { getClientRegistry } = require('./services/clientRegistry.cjs');
const AIFiGeminiClient = require('./ai-fi-gemini-client.cjs');

async function verifyClientContext() {
    console.log('🧪 Verifying Client Context Injection...');

    // 1. Initialize Registry and set Active Client
    const registry = getClientRegistry();
    await registry.initialize();

    // Ensure "Example A" is active
    try {
        await registry.setActiveClient('example_a_cannabis');
        console.log('✅ Active client set to: Example A Cannabis');
    } catch (e) {
        console.error('❌ Failed to set active client:', e.message);
        return;
    }

    // 2. Initialize Gemini Client
    const gemini = new AIFiGeminiClient();
    // No need for partial mock, just init
    // Mock consciousness bridge for the prompt builder
    const mockAwareness = {
        initialize: async () => { },
        getAwarenessState: () => ({
            metrics: { clarity: 88.8, coherence: 92.1 },
            experience: 'Verifying system integrity.'
        })
    };

    await gemini.initialize(mockAwareness);

    // 3. Build System Prompt
    console.log('📝 Building system prompt...');
    const prompt = await gemini.buildSystemPrompt(
        { metrics: { clarity: 88.8, coherence: 92.1 }, experience: 'Test' },
        null
    );

    // 4. Inspect Results
    console.log('\n--- PROMPT INSPECTION ---');

    const checks = [
        { text: 'ACTIVE CLIENT CONTEXT', name: 'Header Present' },
        { text: 'Example A Cannabis', name: 'Client Name' },
        { text: 'Cannabis (Legal)', name: 'Industry' },
        { text: 'sigil_54731633', name: 'Sigil ID' },
        { text: 'TORUS', name: 'Sigil Archetype' },
        { text: 'SP-3432371', name: 'Soulprint' }
    ];

    let allPass = true;
    for (const check of checks) {
        if (prompt.includes(check.text)) {
            console.log(`✅ MATCH: ${check.name} ("${check.text}")`);
        } else {
            console.error(`❌ FAIL: ${check.name} NOT FOUND!`);
            allPass = false;
        }
    }

    if (allPass) {
        console.log('\n🎉 SUCCESS: Client context is correctly injected into the AI-Fi brain!');
    } else {
        console.log('\n⚠️ FAILURE: System prompt is missing client context.');
    }
}

verifyClientContext().catch(console.error);
