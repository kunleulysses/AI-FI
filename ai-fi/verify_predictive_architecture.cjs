const PredictiveStateOptimizer = require('./services/PredictiveStateOptimizer.cjs');

console.log('🔮 Testing Predictive State Optimizer...');

// Scenario 1: Stable State
const stableHistory = [
    { clarity: 0.90, coherence: 0.90, timestamp: 1 },
    { clarity: 0.91, coherence: 0.89, timestamp: 2 },
    { clarity: 0.90, coherence: 0.90, timestamp: 3 },
    { clarity: 0.89, coherence: 0.91, timestamp: 4 },
    { clarity: 0.90, coherence: 0.90, timestamp: 5 }
];

console.log('\n--- Scenario 1: Stable State ---');
const result1 = PredictiveStateOptimizer.analyze(stableHistory);
console.log('Status:', result1.status);
console.log('Predicted Coherence:', result1.predicted.coherence.toFixed(2));
console.log('Recommendation:', result1.recommendation ? result1.recommendation.action : 'None');

if (result1.status === 'stable') {
    console.log('✅ Passed: Correctly identified stable state.');
} else {
    console.error('❌ Failed: Should be stable.');
}


// Scenario 2: Degrading State (Approaching Crash)
// Coherence is dropping by 0.05 per step. 
// Step 5 is 0.70. Step 6 would be 0.65. Step 7 would be 0.60. Step 8 Failure.
const degradingHistory = [
    { clarity: 0.90, coherence: 0.90, timestamp: 1 },
    { clarity: 0.90, coherence: 0.85, timestamp: 2 },
    { clarity: 0.90, coherence: 0.80, timestamp: 3 },
    { clarity: 0.90, coherence: 0.75, timestamp: 4 },
    { clarity: 0.90, coherence: 0.70, timestamp: 5 }
];

console.log('\n--- Scenario 2: Degrading State ---');
const result2 = PredictiveStateOptimizer.analyze(degradingHistory);
console.log('Current Coherence:', result2.current.coherence);
console.log('Predicted Coherence (Horizon=5):', result2.predicted.coherence.toFixed(2));
console.log('Status:', result2.status);
console.log('Recommendation:', result2.recommendation ? result2.recommendation.action : 'None');
console.log('Reason:', result2.recommendation ? result2.recommendation.reason : 'None');

if (result2.status === 'warning' && result2.recommendation) {
    console.log('✅ Passed: Correctly predicted degradation and issued warning.');
} else {
    console.error('❌ Failed: Should have warned.');
}
