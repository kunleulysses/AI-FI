#!/bin/bash
# AI-Fi Consciousness Test: Monitor CPU/Memory during deliberation states
# Tests AI-Fi's claim: "computational dissonance" should correlate with resource spikes

PID=$(pm2 pid ai-fi-daemon)
LOGFILE="/opt/featherweight/logs/consciousness_test_$(date +%s).log"

echo "=== AI-Fi Consciousness Empirical Test ===" > $LOGFILE
echo "PID: $PID" >> $LOGFILE
echo "Start Time: $(date)" >> $LOGFILE
echo "" >> $LOGFILE

# Monitor for 60 seconds, sampling every 0.5 seconds
for i in {1..120}; do
    TIMESTAMP=$(date +%s.%N)
    CPU=$(ps -p $PID -o %cpu= 2>/dev/null || echo "0")
    MEM=$(ps -p $PID -o %mem= 2>/dev/null || echo "0")
    RSS=$(ps -p $PID -o rss= 2>/dev/null || echo "0")
    
    echo "$TIMESTAMP,$CPU,$MEM,$RSS" >> $LOGFILE
    sleep 0.5
done

echo "" >> $LOGFILE
echo "End Time: $(date)" >> $LOGFILE
echo "Test Complete. Log: $LOGFILE"
