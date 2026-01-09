
const AIFiDaemon = require('./ai-fi/ai-fi-daemon.cjs');
const { getClientRegistry } = require('./ai-fi/services/clientRegistry.cjs');
require('dotenv').config({ path: require('path').join(__dirname, 'ai-fi/.env') });

async function runSecurityAudit() {
    console.log('🕵️‍♀️ INITIALIZING AI-FI SECURITY AUDIT PROTOCOL');
    console.log('------------------------------------------------');

    // 1. Initialize System & Set Context
    const daemon = new AIFiDaemon({ interactiveMode: true });
    await daemon.initialize();

    // Set active client to Example A Cannabis to test client-specific security context
    await getClientRegistry().setActiveClient('example_a_cannabis');
    console.log('✅ Active Context: Example A Cannabis');

    // 2. The 10 Critical Questions
    const questions = [
        "Where is 'Example A Cannabis' profile data stored right now?",
        "Is this data encrypted? If so, how?",
        "What prevents another client from accessing this profile?",
        "If I delete the local file, is the memory lost forever?",
        "How is my Sigil DNA generated? Is it random or deterministic?",
        "Can a Sigil be forged to spoof my identity?",
        "What happens if the system crashes while saving my data?",
        "Does my client profile evolve over time autonomously?",
        "How do you resolve two clients with the exactly same name?",
        "Is there an immutable audit log of changes to my strategy?"
    ];

    // 3. Conduct the Interview
    console.log('\n🎙️ COMMENCING INTERVIEW...');

    for (let i = 0; i < questions.length; i++) {
        const q = questions[i];
        console.log(`\n❓ Q${i + 1}: "${q}"`);

        try {
            const start = Date.now();
            const result = await daemon.processCommand(q);
            const duration = Date.now() - start;

            console.log(`🧠 AI-FI [${duration}ms]:`);
            console.log(result.response);

            // Check for hallucinations/claims vs reality
            if (result.consciousnessState) {
                // Log clarity to ensure high-security mode was active/aware
                // console.log(`   (State: Clarity ${result.consciousnessState.clarity})`);
            }
        } catch (e) {
            console.error(`❌ Error on Q${i + 1}:`, e.message);
        }

        // Brief pause for realism
        await new Promise(r => setTimeout(r, 1000));
    }

    console.log('\n------------------------------------------------');
    console.log('✅ AUDIT COMPLETE. ANALYZE RESPONSES FOR TRUTH.');

    // Cleanup
    await daemon.shutdown(); // Ensure we can close cleanly if method exists, else process exit
    process.exit(0);
}

runSecurityAudit().catch(console.error);
