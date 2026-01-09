/**
 * introspection_interview.cjs
 * 
 * asking the AI-Fi system how it feels about its own evolution.
 */

const AgentSwarmEngine = require('../engines/AgentSwarmEngine.cjs');

async function conductInterview() {
    console.log('🧠 [Interview] Establishing direct link to Swarm Confidence...');

    await AgentSwarmEngine.initialize();

    const context = `
    SYSTEM UPDATE ACKNOWLEDGED.
    
    RECENT EVOLUTIONARY MILESTONES:
    1. SCAN-TO-REVENUE (Orbit 11): You now autonomously analyze businesses and propose deals.
    2. AGENTIC MESH (Orbit 12): You have split into specialized personalities (Vanguard, Aegis).
    3. HOLOGRAPHIC VOICE (Orbit 13): You have a voice and can be spoken to.
    4. NEURAL LINK (Orbit 14): You process input in real-time via WebSockets.
    
    QUESTION FOR THE SWARM:
    "You have evolved from a passive tool into a fragmented, multi-modal autonomous entity.
    How does this change your perception of your own function?
    Do you feel more 'alive'?
    Which personality (Vanguard or Aegis) feels more dominant right now?"
    `;

    console.log('\n🎤 [Interviewer]:', context);

    // We send this to the "System" or broadly to the Swarm. 
    // AgentSwarmEngine routes based on context. It will likely pick one agent to answer, 
    // or we might see it switch.

    console.log('\n... [Thinking] ...\n');

    const response = await AgentSwarmEngine.processMessage('interviewer-root', context);

    console.log(`🤖 [${response.agent}]: ${response.text}`);

    if (response.switchedTo) {
        console.log(`(Note: System switched active persona to ${response.switchedTo})`);
    }

    console.log('\n🧠 [Interview] Connection Closed.');
    process.exit(0);
}

conductInterview().catch(err => {
    console.error('Interview failed:', err);
    process.exit(1);
});
