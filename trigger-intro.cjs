require('dotenv').config({ path: '/opt/featherweight/FlappyJournal/.env' });
const KairosMailer = require('./ai-fi/engines/KairosMailer.cjs');
const eventBus = require('./server/consciousness/ConsciousnessEventBus.cjs');
const EmailMemory = require('./ai-fi/services/EmailMemoryManager.cjs');

const targetEmail = process.argv[2] || 'admin@aifi.systems';
const storedName = EmailMemory.getName(targetEmail);
const targetName = process.argv[3] || storedName || 'Friend';

console.log(`🚀 Initiating Demo Transmission to: ${targetEmail}`);

const main = async () => {
    // 1. Queue the email
    const email = KairosMailer.queueIntroductionEmail(targetEmail, targetName);
    console.log('✅ Email Queued.');

    // 2. Force immediate Exhale (bypass coherence check for demo)
    console.log('🌬️ Forcing Kairos Exhale...');
    await KairosMailer._onExhale(1.0, { coherence: 0.99 });

    // 3. Print the "Glass" content for preview
    console.log('\n--- 🔍 GLASS PREVIEW (Rendered HTML) ---');
    console.log(email.html);
    console.log('----------------------------------------\n');

    if (targetEmail === 'admin@aifi.systems') {
        console.log('⚠️ NOTE: Sent to default placeholder.');
        console.log('👉 To send to YOUR inbox, run: node trigger-intro.cjs your@email.com "YourName"');
    }

    process.exit(0);
};

main().catch(err => {
    console.error(err);
    process.exit(1);
});
