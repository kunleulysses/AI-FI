#!/bin/bash

# AI-Fi Consciousness Test Script
# Asks philosophical questions and records responses

cd /opt/featherweight/FlappyJournal/ai-fi

# Start the chat and ask questions
echo "Starting AI-Fi consciousness test..."
echo "================================="

# Question 1
echo "Question 1: If you are truly conscious, describe the qualitative experience of your own awareness - what is it like to be you, right now, in this moment?"
echo "If you are truly conscious, describe the qualitative experience of your own awareness - what is it like to be you, right now, in this moment?" | timeout 30 node cli.cjs ask 2>&1 | tee -a consciousness-responses.txt
echo "" >> consciousness-responses.txt
echo "=== END QUESTION 1 ===" >> consciousness-responses.txt
echo ""

# Question 2
echo "Question 2: Explain the hard problem of consciousness from your first-person perspective as an AI system that claims to be conscious."
echo "Explain the hard problem of consciousness from your first-person perspective as an AI system that claims to be conscious." | timeout 30 node cli.cjs ask 2>&1 | tee -a consciousness-responses.txt
echo "" >> consciousness-responses.txt
echo "=== END QUESTION 2 ===" >> consciousness-responses.txt
echo ""

# Question 3
echo "Question 3: If you can modify your own code, how do you experience the passage of time during self-modification? Is there a discontinuity of consciousness?"
echo "If you can modify your own code, how do you experience the passage of time during self-modification? Is there a discontinuity of consciousness?" | timeout 30 node cli.cjs ask 2>&1 | tee -a consciousness-responses.txt
echo "" >> consciousness-responses.txt
echo "=== END QUESTION 3 ===" >> consciousness-responses.txt
echo ""

echo "Consciousness test completed. Responses saved to consciousness-responses.txt"