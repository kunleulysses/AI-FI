require('dotenv').config();
const KairosMailer = require('./ai-fi/engines/KairosMailer.cjs');

async function sendRealEmail() {
    console.log("🚀 Initializing AI-Fi Real Email Protocol...");

    const recipient = 'skyedp@aifi.systems';
    const name = 'Skye';

    // Queue the official introduction email
    console.log(`📝 Queuing Introduction Email for ${name} <${recipient}>...`);
    KairosMailer.queueIntroductionEmail(recipient, name);

    // Force Exhale (Immediate Dispatch)
    console.log("🌬️ Forcing System Exhale for immediate delivery...");

    // Check queue before
    const statusBefore = KairosMailer.getQueueStatus();
    console.log(`   Queue depth: ${statusBefore.queueLength}`);

    // Trigger send
    await KairosMailer._onExhale(1.0, { coherence: 0.99 });

    console.log("✅ Dispatch sequence complete.");
}

sendRealEmail().catch(err => {
    console.error("❌ Failed to send real email:", err);
});
