/**
 * ai-fi/commands/analyze.cjs
 * 
 * "Next Level" Site Analyzer Command.
 * Uses shared AnalysisService.
 */

const AnalysisService = require('../services/AnalysisService.cjs');

async function execute(url) {
    console.log(`\n🚀 [AI-Fi] Initiating Deep Analysis Protocol on: ${url}`);

    try {
        const report = await AnalysisService.runDeepAnalysis(url);

        // Render Output to Console
        console.log(`   ✅ Target Acquired: ${report.brandName}`);
        console.log(`      Tech Stack: ${report.scanData.techStack.join(', ') || 'Unknown'}`);

        if (report.competitors.length > 0) {
            console.log(`   ✅ Identified Competitors: ${report.competitors.join(', ')}`);
        }

        console.log('\n   > Phase 3: Synthesizing Executive Strategy (Llama 3 70B)...');
        console.log('\n===============================================================');
        console.log(report.strategyReport);
        console.log('===============================================================');
        console.log('\n✅ Mission Complete.');

    } catch (e) {
        console.error(`❌ Analysis Failed: ${e.message}`);
    }
}

module.exports = { execute };
