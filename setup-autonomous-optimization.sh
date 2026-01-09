#!/bin/bash
# Quick start script for AI-Fi Autonomous Site Optimization

echo "🚀 AI-Fi Autonomous Site Optimization - Quick Start"
echo ""

# Check if we're in the right directory
if [ ! -f "ai-fi/tools/site-optimizer.cjs" ]; then
    echo "❌ Error: Must run from FlappyJournal root directory"
    exit 1
fi

echo "Setting up environment variables..."

# Create or update .env file
cat >> .env << EOF

# AI-Fi Autonomous Site Optimization
AIFI_AUTO_APPLY=1              # Enable automatic patch application
AIFI_MONITOR_ENABLED=1         # Start monitoring worker on boot
AIFI_AUTO_FIX=1                # Enable auto-fix in periodic scans
AIFI_SITE_URL=https://aifi.systems

EOF

echo "✅ Environment configured"
echo ""

echo "Testing the system..."
cd ai-fi
node test-autonomous-optimizer.cjs

echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "✨ AI-Fi is now configured for autonomous operation!"
echo ""
echo "Available commands:"
echo ""
echo "  • Run manual scan:"
echo "    node -e \"require('./ai-fi/tools/site-optimizer.cjs').runFullDiagnostic({autoFix:true}).then(console.log)\""
echo ""
echo "  • Start daemon with monitoring:"
echo "    node ai-fi/ai-fi-daemon.cjs"
echo ""
echo "  • API endpoints:"
echo "    POST /api/ai-fi/experience/diagnostic/run"
echo "    GET  /api/ai-fi/experience/optimization/tasks"
echo "    POST /api/ai-fi/experience/patch/rollback"
echo ""
echo "  • Chat commands:"
echo "    'run diagnostics on the website'"
echo ""
echo "📚 See AUTONOMOUS_SITE_OPTIMIZATION.md for full documentation"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
