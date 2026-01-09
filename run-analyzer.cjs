const ExternalSiteAnalyzer = require('./ai-fi/tools/external-site-analyzer.cjs');
// Try to load ReplicateBridge or fallback to a mock for now if not available
let ReplicateBridge;
try {
    ReplicateBridge = require('./ai-fi/services/ReplicateBridge.cjs');
} catch (e) {
    console.warn('⚠️ ReplicateBridge not found. LLM analysis will be simulated.');
}

async function generateStrategyReport(scanData) {
    if (!ReplicateBridge) {
        return "⚠️ LLM Bridge unavailable. Cannot generate strategy report.";
    }

    const systemPrompt = "You are an Elite Digital Strategy Consultant for AI-Fi. Analyze the website scan data provided. IDENTIFY: 1) The Brand Vibe/Tone. 2) The likely technical maturity. 3) Three specific, high-tech opportunities for growth using AI agents. BE CONCISE. Format as Markdown.";

    // Simplify JSON for LLM context window
    const context = JSON.stringify({
        url: scanData.url,
        title: scanData.metadata.title,
        description: scanData.metadata.description,
        techStack: scanData.marketingStack,
        structure: scanData.structure,
        triggers: scanData.opportunityTriggers,
        sampleText: scanData.extractedText.substring(0, 1000) + "..."
    }, null, 2);

    console.log('\n🤖 Generating Strategy Report via Replicate...');
    try {
        const report = await ReplicateBridge.generateText(systemPrompt + "\n\nDATA:\n" + context);
        return report;
    } catch (e) {
        return `❌ LLM Generation Failed: ${e.message}`;
    }
}

async function run() {
    console.log('🔍 Scanning shakawear.com...');
    try {
        const report = await ExternalSiteAnalyzer.inspect('https://shakawear.com');
        console.log('\n✅ SCAN COMPLETE');
        console.log('------------------------------------------------');
        console.log('TECH STACK: ', report.marketingStack.join(', ') || 'None detected');
        console.log('TRIGGERS:   ', report.opportunityTriggers.join(', ') || 'None');
        console.log('STRUCTURE:  ', JSON.stringify(report.structure));
        console.log('------------------------------------------------');

        // Generate AI Report
        const strategy = await generateStrategyReport(report);
        console.log('\n📝 STRATEGY REPORT:');
        console.log(strategy);

    } catch (e) {
        console.error('❌ Scan failed:', e);
    }
}

run();
