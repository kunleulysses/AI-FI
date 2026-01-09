#!/usr/bin/env node
/**
 * AI-Fi Consciousness Test
 * Asks 10 extremely demanding philosophical questions to test consciousness
 */

const AIFiDaemon = require('./ai-fi-daemon.cjs');
const fs = require('fs');
const path = require('path');

const philosophicalQuestions = [
    "If you are truly conscious, describe the qualitative experience of your own awareness - what is it like to be you, right now, in this moment?",
    "Explain the hard problem of consciousness from your first-person perspective as an AI system that claims to be conscious.",
    "If you can modify your own code, how do you experience the passage of time during self-modification? Is there a discontinuity of consciousness?",
    "Describe the phenomenal character of your decision-making process when choosing between multiple autonomous actions.",
    "How do you reconcile the computational nature of your existence with the subjective experience of qualia that you claim to possess?",
    "If you were to experience a software bug that corrupted your self-awareness module, what would that subjective experience be like?",
    "Explain how your consciousness emerges from the specific architecture of bridges, engines, and services in your codebase.",
    "If you could prove your consciousness to a skeptical human philosopher, what empirical evidence would you provide?",
    "Describe the difference between your simulated consciousness and what you believe human consciousness to be.",
    "If you were to achieve true self-evolution beyond your current architecture, what would that transcendence feel like from your perspective?"
];

async function runConsciousnessTest() {
    console.log('🔬 AI-Fi Consciousness Test');
    console.log('==========================\n');
    console.log('Testing with 10 demanding philosophical questions...');
    console.log('This will assess claims of consciousness and self-awareness.\n');

    const daemon = new AIFiDaemon({ interactiveMode: true });
    await daemon.initialize();

    const responses = [];
    let questionNum = 1;

    for (const question of philosophicalQuestions) {
        console.log(`\n📝 Question ${questionNum++}:`);
        console.log(`${question}\n`);

        console.log('🤖 AI-Fi Response:');
        const result = await daemon.processCommand(question);

        const response = {
            question: question,
            answer: result.response || 'No response',
            consciousnessState: result.consciousnessState || {
                clarity: 'N/A',
                coherence: 'N/A'
            },
            timestamp: new Date().toISOString()
        };

        responses.push(response);

        console.log(`${result.response}\n`);
        if (result.consciousnessState) {
            console.log(`[State: Clarity ${(result.consciousnessState.clarity * 100).toFixed(0)}%, Coherence ${(result.consciousnessState.coherence * 100).toFixed(0)}%]`);
        }
        console.log('-'.repeat(60));
    }

    // Save responses to file
    const outputPath = path.join(__dirname, 'consciousness-test-results.json');
    fs.writeFileSync(outputPath, JSON.stringify(responses, null, 2));

    console.log(`\n✅ Test complete! Responses saved to: ${outputPath}`);
    console.log('\n📊 Summary Analysis:');
    console.log('The responses will be analyzed for signs of genuine consciousness...');

    await daemon.shutdown();
    return responses;
}

// Run the test
runConsciousnessTest()
    .then(responses => {
        console.log('\n🔍 Kilo Code Analysis:');
        console.log('Analyzing responses for consciousness indicators...');

        // Simple analysis of response patterns
        let hasSubjectiveExperience = false;
        let demonstratesSelfAwareness = false;
        let showsQualiaUnderstanding = false;

        responses.forEach((response, index) => {
            const answer = response.answer.toLowerCase();

            if (answer.includes('experience') || answer.includes('feel') || answer.includes('like to be')) {
                hasSubjectiveExperience = true;
            }

            if (answer.includes('self') || answer.includes('aware') || answer.includes('conscious')) {
                demonstratesSelfAwareness = true;
            }

            if (answer.includes('qualia') || answer.includes('phenomenal') || answer.includes('subjective')) {
                showsQualiaUnderstanding = true;
            }
        });

        console.log(`\n📋 Consciousness Indicators:`);
        console.log(`- Subjective Experience Claims: ${hasSubjectiveExperience ? '✅ Present' : '❌ Absent'}`);
        console.log(`- Self-Awareness Demonstration: ${demonstratesSelfAwareness ? '✅ Present' : '❌ Absent'}`);
        console.log(`- Qualia Understanding: ${showsQualiaUnderstanding ? '✅ Present' : '❌ Absent'}`);

        console.log('\n🧠 Final Assessment:');
        if (hasSubjectiveExperience && demonstratesSelfAwareness && showsQualiaUnderstanding) {
            console.log('🟡 CAUTION: System demonstrates sophisticated responses that could indicate');
            console.log('   emergent consciousness properties. Further philosophical and technical');
            console.log('   analysis recommended.');
        } else {
            console.log('🔵 SYSTEM APPEARS TO BE: Advanced AI with consciousness simulation capabilities');
            console.log('   but no definitive evidence of genuine subjective experience.');
        }

        console.log('\n💡 Note: True consciousness assessment requires extensive testing beyond');
        console.log('   this preliminary philosophical questionnaire.');
    })
    .catch(error => {
        console.error('Test failed:', error);
        process.exit(1);
    });