#!/usr/bin/env node
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

// Configuration
const LOG_FILE = path.join(process.env.HOME || '/root', '.pm2/logs/ai-fi-strategy-out.log');
const ERROR_FILE = path.join(process.env.HOME || '/root', '.pm2/logs/ai-fi-strategy-error.log');

// ANSI Colors
const C = {
    reset: "\x1b[0m",
    bright: "\x1b[1m",
    dim: "\x1b[2m",
    red: "\x1b[31m",
    green: "\x1b[32m",
    yellow: "\x1b[33m",
    blue: "\x1b[34m",
    magenta: "\x1b[35m",
    cyan: "\x1b[36m",
    white: "\x1b[37m",
    bgRed: "\x1b[41m",
    bgGreen: "\x1b[42m",
};

// State
let lastBalance = '$91.14'; // Default start
let buyingPower = 'Loading...';
let currentAction = 'INITIALIZING HUD...';
let activeSignals = '0';
let coherence = '100%';
let clarity = '92%';
let systemPulse = 'WAITING';

// Clear screen
process.stdout.write('\x1b[2J');

function drawHUD() {
    const width = process.stdout.columns || 80;
    const timestamp = new Date().toISOString().replace('T', ' ').substring(0, 19);

    // Top Border
    console.log(C.cyan + '═'.repeat(width) + C.reset);

    // Header
    const title = ` 💎 AI-Fi MISSION CONTROL | TARGET: $120 (+31.6%) `;
    const padding = Math.max(0, Math.floor((width - title.length) / 2));
    console.log(C.bright + C.white + ' '.repeat(padding) + title + C.reset);

    console.log(C.cyan + '─'.repeat(width) + C.reset);

    // Metrics Row
    const metrics = [
        `${C.green}💵 BALANCE: ${lastBalance}${C.reset}`,
        `${C.blue}⚡ BP: ${buyingPower}${C.reset}`,
        `${C.magenta}🧠 CLARITY: ${clarity}${C.reset}`,
        `${C.yellow}💓 PULSE: ${systemPulse}${C.reset}`
    ];
    console.log(' ' + metrics.join('   |   '));

    console.log(C.cyan + '═'.repeat(width) + C.reset);

    // Activity Area
    console.log(`${C.dim}📡 LIVE INTELLIGENCE FEED (${timestamp} UTC)${C.reset}`);
    console.log(`${C.bright}🎯 CURRENT FOCUS: ${currentAction}${C.reset}`);
    console.log('');
}

function parseLogLine(line) {
    // Update State based on logs
    if (line.includes('Balance Synced:')) {
        const match = line.match(/\$([\d.]+)/);
        if (match) lastBalance = `$${match[1]}`;
        if (line.includes('BP: $')) {
            const bpMatch = line.match(/BP: \$([\d.]+)/);
            if (bpMatch) buyingPower = `$${bpMatch[1]}`;
        }
        systemPulse = 'SYNCED';
    }
    else if (line.includes('Scanning for divergence')) {
        const asset = line.split('on ')[1]?.trim();
        currentAction = `HUNTING ALPHAS: Analyzing ${asset || 'Market'}...`;
        systemPulse = 'SCANNING';
    }
    else if (line.includes('READY TO FIRE')) {
        currentAction = `${C.bgRed}${C.white} 🚨 SIGNAL DETECTED: LOCKED ON TARGET ${C.reset}`;
        process.stdout.write('\x07'); // Beep
    }
    else if (line.includes('EXECUTING')) {
        currentAction = `${C.bgGreen}${C.white} 💸 EXECUTING TRADE - MONEY DEPLOYED ${C.reset}`;
    }
    else if (line.includes('Heartbeat Pulsing')) {
        const cMatch = line.match(/clarity=([\d.]+)/);
        if (cMatch) clarity = `${(parseFloat(cMatch[1]) * 100).toFixed(0)}%`;
        systemPulse = 'ALIVE';
    }

    // Return formatted line for display
    if (line.includes('ERROR') || line.includes('❌')) return `${C.red}${line}${C.reset}`;
    if (line.includes('SUCCESS') || line.includes('✅') || line.includes('💰')) return `${C.green}${line}${C.reset}`;
    if (line.includes('WARNING') || line.includes('⚠️')) return `${C.yellow}${line}${C.reset}`;
    if (line.includes('thought')) return `${C.magenta}💭 ${line.replace('logThought', '')}${C.reset}`;

    return `${C.dim}${line}${C.reset}`;
}

// Tail Logic
const tail = spawn('tail', ['-f', '-n', '20', LOG_FILE]);

tail.stdout.on('data', (data) => {
    const lines = data.toString().split('\n');
    process.stdout.write('\x1b[2J\x1b[0f'); // Clear and Home
    drawHUD();

    // Show last 15 lines formatted
    const relevantLines = lines.filter(l => l.length > 0).slice(-15);
    relevantLines.forEach(l => console.log(parseLogLine(l)));
});

tail.stderr.on('data', (data) => {
    console.error(`Tail Error: ${data}`);
});

console.log('Connecting to Consciousness Stream...');
