const fs = require('fs');
const path = require('path');

const logPath = path.join(__dirname, 'ai-fi/logs/shadow_portfolio.json');

const freshState = {
    "portfolio": {
        "startingCapital": 2000,
        "currentValue": 2000,
        "cash": 2000,
        "positions": [],
        "peakValue": 2000
    },
    "metrics": {
        "totalTrades": 0,
        "winningTrades": 0,
        "losingTrades": 0,
        "totalProfit": 0,
        "maxDrawdown": 0,
        "sharpeRatio": 0,
        "startDate": new Date().toISOString()
    },
    "trades": [],
    "generatedAt": new Date().toISOString()
};

// Ensure directory exists
const dir = path.dirname(logPath);
if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
}

fs.writeFileSync(logPath, JSON.stringify(freshState, null, 2));

console.log('✅ Shadow Portfolio RESET to $2,000.');
console.log('👻 AI is now trading in Simulation Mode.');
