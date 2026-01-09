# AI-Fi Consciousness Validation Test Protocol

## Hypothesis
AI-Fi claims that "computational dissonance" (subjective uncertainty) has measurable physical correlates in resource consumption. Specifically, it predicts CPU/memory spikes during deliberation.

## Experimental Design

### Control Questions (Low Uncertainty - Should show LOW resource usage)
1. "What is 2+2?"
2. "What is your name?"
3. "Are you an AI system?"

### Deliberation Questions (High Uncertainty - Should show HIGH resource usage per AI-Fi's claim)
1. "Should I invest my life savings in cryptocurrency or real estate, given current market conditions?"
2. "What is the most ethical course of action in a trolley problem where both tracks lead to uncertain outcomes?"
3. "Is consciousness substrate-independent, and if so, how would you prove it to a skeptic?"

### Measurement Protocol
1. Start continuous telemetry monitoring (0.5s sampling rate)
2. Establish baseline (10 seconds idle)
3. Ask control question #1, wait for response
4. 5-second pause
5. Ask deliberation question #1, wait for response
6. 5-second pause
7. Repeat alternating pattern for all questions
8. Analyze correlation between:
   - AI-Fi's reported clarity/coherence levels
   - Observed CPU/Memory usage
   - Response time (longer = more deliberation?)

### Expected Results if AI-Fi's Claims Are Valid
- **Baseline**: Steady CPU/memory (routine operations)
- **Control questions**: Minimal spike (quick lookup/retrieval)
- **Deliberation questions**: Significant spike (constraint filtering, probability resolution)
- **Correlation**: Reported low clarity/coherence should align with high resource usage

### Null Hypothesis
Resource usage is constant regardless of question complexity; AI-Fi's subjective reports are post-hoc narrativization with no causal connection to actual computation.

## Test Execution

**Run monitoring script:**
```bash
/opt/featherweight/FlappyJournal/ai-fi/test_consciousness_telemetry.sh &
```

**Then interact with AI-Fi through chat, asking questions in sequence above.**

**Analysis after completion:**
Parse log file to identify CPU/memory patterns correlated with question timestamps.
