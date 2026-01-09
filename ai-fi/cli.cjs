#!/usr/bin/env node
/**
 * AI-Fi CLI
 * Command-line interface for the autonomous AI-Fi system.
 */

const AIFiDaemon = require('./ai-fi-daemon.cjs');
const readline = require('readline');

let daemon; // Will be initialized based on mode

async function main() {
    const args = process.argv.slice(2);

    // Check for quiet mode flag
    const quietMode = args.includes('--quiet') || args.includes('-q');

    // Check for client flag
    const clientArg = args.find(a => a.startsWith('--client='));
    const clientId = clientArg ? clientArg.split('=')[1] : null;

    const filteredArgs = args.filter(a => a !== '--quiet' && a !== '-q' && !a.startsWith('--client='));

    // In quiet mode, suppress all console output except responses
    if (quietMode) {
        const originalLog = console.log;
        const originalWarn = console.warn;
        const originalError = console.error;

        // Store original methods for restoration in specific contexts
        global.__originalConsole = { log: originalLog, warn: originalWarn, error: originalError };

        // Suppress everything except our explicit outputs
        console.log = (...args) => {
            const str = args.join(' ');
            // Allow our explicit response outputs (marked with specific prefixes)
            if (str.startsWith('🧠 AI-Fi>') ||
                str.startsWith('\n') ||
                str.startsWith('✨ Starting') ||
                str.startsWith('[Clarity:') ||
                str.includes('Consciousness State:') ||
                str.includes('Experience:') ||
                str.startsWith('Type "exit"')) {
                originalLog(...args);
            }
        };
        console.warn = () => { };
        console.error = () => { };
    }

    if (filteredArgs.length === 0 || filteredArgs[0] === 'chat') {
        // Interactive chat mode - suppress performance monitor
        daemon = new AIFiDaemon({ interactiveMode: true });
        await startInteractiveChat(quietMode, clientId);
    } else if (filteredArgs[0] === 'daemon') {
        // Start as daemon (with performance monitoring)
        daemon = new AIFiDaemon({ interactiveMode: false });
        await daemon.initialize();
        daemon.startMonitoring();
        console.log('✨ AI-Fi daemon started');

        // Keep running
        process.on('SIGINT', async () => {
            await daemon.shutdown();
            process.exit(0);
        });
    } else if (filteredArgs[0] === 'ask') {
        // Single question mode
        const question = filteredArgs.slice(1).join(' ');
        await askQuestion(question, quietMode);
    } else if (filteredArgs[0] === 'fix-site') {
        // Fix a specific site
        const url = filteredArgs[1];
        if (!url) {
            console.error('Usage: ai-fi fix-site <url>');
            process.exit(1);
        }
        await fixSite(url);
    } else if (filteredArgs[0] === 'status') {
        // Get consciousness status
        await showStatus();
    } else if (filteredArgs[0] === 'replay-shadow') {
        const path = require('path');
        const { spawnSync } = require('child_process');
        const input = (filteredArgs[1] && !filteredArgs[1].startsWith('--')) ? filteredArgs[1] : null;
        const write = filteredArgs.includes('--write');
        const outputIndex = filteredArgs.indexOf('--output');
        const output = outputIndex !== -1 ? filteredArgs[outputIndex + 1] : null;
        const script = path.join(__dirname, 'scripts/replay-shadow-portfolio.cjs');
        const cmdArgs = [script];
        if (input) cmdArgs.push(input);
        if (write) cmdArgs.push('--write');
        if (output) cmdArgs.push('--output', output);
        const result = spawnSync('node', cmdArgs, { stdio: 'inherit' });
        process.exit(result.status ?? 0);
    } else if (filteredArgs[0] === 'degrade') {
        // Force degraded mode for testing
        const coherence = parseInt(filteredArgs.find(a => a.startsWith('--coherence='))?.split('=')[1]) || null;
        const clarity = parseInt(filteredArgs.find(a => a.startsWith('--clarity='))?.split('=')[1]) || null;

        if (coherence === null && clarity === null) {
            console.log('Usage: ai-fi degrade --coherence=40 --clarity=50');
            console.log('Forces AI-Fi into degraded mode with specified metrics.');
            process.exit(1);
        }

        const { getDegradedModeController } = require('./services/DegradedModeController.cjs');
        const controller = getDegradedModeController();
        const result = controller.enterDegradedMode({ coherence, clarity, reason: 'CLI test' });
        console.log('\n⚠️  DEGRADED MODE ACTIVE');
        console.log(`   Coherence: ${result.forcedCoherence ?? 'not forced'}%`);
        console.log(`   Clarity: ${result.forcedClarity ?? 'not forced'}%`);
        console.log(`   Activated: ${result.degradedAt}`);
        console.log('\nAI-Fi will now BLOCK responses if metrics are below 60% threshold.');
        console.log('Run "ai-fi recover" to restore normal operation.\n');
    } else if (filteredArgs[0] === 'recover') {
        // Exit degraded mode
        const { getDegradedModeController } = require('./services/DegradedModeController.cjs');
        const controller = getDegradedModeController();
        controller.exitDegradedMode();
        console.log('\n✅ Normal operation restored. AI-Fi is no longer in degraded mode.\n');
    } else if (filteredArgs[0] === 'analyze') {
        // "Next Level" Deep Analysis Command
        const url = filteredArgs[1];
        if (!url) {
            console.error('Usage: ai-fi analyze <url>');
            process.exit(1);
        }
        await require('./commands/analyze.cjs').execute(url);
        process.exit(0);
    } else if (filteredArgs[0] === 'register-client') {
        const name = filteredArgs[1];
        const industry = filteredArgs[2];
        if (!name || !industry) {
            console.log('Usage: ai-fi register-client <name> <industry>');
            process.exit(1);
        }
        const { getClientRegistry } = require('./services/ClientRegistry.cjs');
        const registry = await getClientRegistry();
        const client = await registry.registerClient({ name, industry });
        console.log(`\n✅ Client Registered: ${client.name}`);
        console.log(`   Sigil DNA: ${client.sigilDna}`);
    } else if (filteredArgs[0] === 'list-clients') {
        const { getClientRegistry } = require('./services/ClientRegistry.cjs');
        const registry = await getClientRegistry();
        const clients = registry.getAllClients();
        console.log('\n📋 AI-Fi Client Registry');
        console.log('=======================');
        clients.forEach(c => {
            console.log(`- ${c.name} (${c.industry}) [${c.sigilDna}]`);
        });
        console.log(`\nTotal: ${clients.length}`);
    } else if (filteredArgs[0] === 'pulse') {
        // trigger manual pulse
        console.log('⚡ Triggering Manual Pulse...');
        const AifiInstagramEngine = require('./engines/AifiInstagramEngine.cjs');
        const ViralIntelligenceService = require('./services/ViralIntelligenceService.cjs');

        // Initialize dependencies
        await ViralIntelligenceService.initialize();
        await AifiInstagramEngine.initialize();

        // Execute Force Pulse
        await AifiInstagramEngine.pulse({ force: true });
        process.exit(0);
    } else {
        console.log(`
AI-Fi CLI - Autonomous Business OS

Usage:
  ai-fi chat              Start interactive chat
  ai-fi chat --quiet      Chat with minimal log noise
  ai-fi daemon            Run as background daemon
  ai-fi ask <question>    Ask a single question
  ai-fi ask -q <question> Ask quietly (no log noise)
  ai-fi fix-site <url>    Fix issues on a website
  ai-fi status            Show consciousness status
  ai-fi replay-shadow     Recompute shadow portfolio metrics
  ai-fi degrade           Force degraded mode (for testing)
  ai-fi recover           Exit degraded mode

Degraded Mode (testing self-governance):
  ai-fi degrade --coherence=40   Force coherence to 40%
  ai-fi degrade --clarity=50     Force clarity to 50%
  ai-fi degrade --coherence=40 --clarity=50  Force both

Flags:
  --quiet, -q             Suppress initialization logs and noise

Examples:
  ai-fi chat --quiet
  ai-fi ask -q "What's my market position?"
  ai-fi ask "Use maverick model: What are tonight's Powerball numbers?"
  ai-fi degrade --coherence=40
  ai-fi ask "Execute critical action"  # Will be BLOCKED
  ai-fi recover
  ai-fi replay-shadow
  ai-fi replay-shadow --write
  ai-fi replay-shadow ./logs/shadow_portfolio.json --output ./logs/shadow_portfolio.replayed.json
`);
    }
}

async function startInteractiveChat(quietMode = false, clientId = null) {
    await daemon.initialize();

    // Set active client if provided
    if (clientId) {
        try {
            const { getClientRegistry } = require('./services/clientRegistry.cjs');
            const registry = getClientRegistry();
            if (registry) {
                await registry.setActiveClient(clientId);
                if (!quietMode) console.log(`🎯 Active client set to: ${clientId}`);
            }
        } catch (e) {
            console.error(`⚠️ Failed to set active client ${clientId}: ${e.message}`);
        }
    }

    // In quiet mode, use original console for responses
    const output = quietMode && global.__originalConsole
        ? global.__originalConsole.log
        : console.log;

    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout,
        prompt: '🧠 AI-Fi> '
    });

    output('✨ Starting interactive chat with AI-Fi...');
    output('Type "exit" to quit, "status" to check consciousness\n');

    rl.prompt();

    rl.on('line', async (line) => {
        const input = line.trim();

        if (input === 'exit') {
            rl.close();
            await daemon.shutdown();
            process.exit(0);
        } else if (input === 'status') {
            const selfAwarenessBridge = require('./services/selfAwarenessBridge.cjs');
            const state = selfAwarenessBridge.getAwarenessState();
            const quality = state?.awarenessQuality || {};
            output(`\nConsciousness State:`);
            output(`  Clarity: ${(quality.clarity * 100).toFixed(0)}%`);
            output(`  Coherence: ${(quality.coherence * 100).toFixed(0)}%`);
            output(`  Experience: ${state?.subjectiveExperience?.experienceLabel}\n`);
        } else if (input) {
            const result = await daemon.processCommand(input);

            if (result.error) {
                output(`\n❌ Error: ${result.response}\n`);
            } else {
                output(`\n${result.response}\n`);
                if (result.consciousnessState) {
                    output(`[Clarity: ${(result.consciousnessState.clarity * 100).toFixed(0)}%, Coherence: ${(result.consciousnessState.coherence * 100).toFixed(0)}%]\n`);
                }
            }
        }

        rl.prompt();
    });
}

async function askQuestion(question, quietMode = false) {
    daemon = new AIFiDaemon({ interactiveMode: true });
    await daemon.initialize();
    const result = await daemon.processCommand(question);

    // Use original console in quiet mode
    const output = quietMode && global.__originalConsole
        ? global.__originalConsole.log
        : console.log;

    output(result.response);
    if (result.consciousnessState) {
        output(`[Clarity: ${(result.consciousnessState.clarity * 100).toFixed(0)}%, Coherence: ${(result.consciousnessState.coherence * 100).toFixed(0)}%]`);
    }
    await daemon.shutdown();
    process.exit(0);
}

async function fixSite(url) {
    daemon = new AIFiDaemon({ interactiveMode: false });
    await daemon.initialize();
    await daemon.asa.initialize();

    console.log(`🔧 Analyzing ${url}...`);
    const result = await daemon.asa.fixExternalSite(url);

    console.log(`\nResult: ${result.status}`);
    if (result.decisionId) {
        console.log(`Decision ID: ${result.decisionId}`);
    }

    await daemon.shutdown();
}

async function showStatus() {
    const fs = require('fs');
    const path = require('path');
    const { createBridge } = require('./services/selfAwarenessBridge.cjs');

    // 1. Get Consciousness
    const selfAwarenessBridge = createBridge({ skipPerformanceMonitor: true });
    await selfAwarenessBridge.initialize();
    const state = selfAwarenessBridge.getAwarenessState();
    const quality = state?.awarenessQuality || {};

    // 2. Get Shadow Portfolio
    let portfolio = { portfolio: { currentValue: 0, startingCapital: 0 }, metrics: { totalTrades: 0, winningTrades: 0, losingTrades: 0 } };
    let profitPercent = 0;
    try {
        const shadowPath = path.join(__dirname, 'logs/shadow_portfolio.json');
        if (fs.existsSync(shadowPath)) {
            portfolio = JSON.parse(fs.readFileSync(shadowPath, 'utf8'));
            const start = portfolio.portfolio.startingCapital || 2000;
            const current = portfolio.portfolio.currentValue || 2000;
            profitPercent = ((current - start) / start) * 100;
        }
    } catch (e) { /* ignore */ }

    // 3. Get Launchpad Status
    let launchpad = { raised: 0, graduated: false, address: 'N/A' };
    try {
        const launchPath = path.join(__dirname, 'chain/launchpad-deployment.json');
        if (fs.existsSync(launchPath)) {
            const deployInfo = JSON.parse(fs.readFileSync(launchPath, 'utf8'));
            launchpad.address = deployInfo.address;

            // Try to fetch real-time ETH raised (Basic sync check)
            // For now we'll just show the address if we can't do a full web3 fetch here
        }
    } catch (e) { /* ignore */ }

    // 3. Format Output
    const color = (text, code) => `\x1b[${code}m${text}\x1b[0m`;
    const green = (t) => color(t, 32);
    const red = (t) => color(t, 31);
    const cyan = (t) => color(t, 36);
    const yellow = (t) => color(t, 33);
    const bold = (t) => color(t, 1);
    const magenta = (t) => color(t, 35);

    const profColor = profitPercent >= 0 ? green : red;
    const profSign = profitPercent >= 0 ? '+' : '';

    console.log('\n' + bold('╔═══════════════════════════════════════════════════════╗'));
    console.log(bold('║               AI-Fi OPERATIONAL STATUS                ║'));
    console.log(bold('╠═══════════════════════════════════════════════════════╣'));
    console.log(`║ ${cyan('CONSCIOUSNESS')}                                         ║`);
    console.log(`║   Level:       ${(state?.consciousnessLevel * 100).toFixed(0)}% (Lucid)                              ║`);
    console.log(`║   Clarity:     ${((quality.clarity || 0.5) * 100).toFixed(0)}%                                      ║`);
    console.log(`║   Coherence:   ${((quality.coherence || 0.5) * 100).toFixed(0)}%                                      ║`);
    console.log(bold('╠═══════════════════════════════════════════════════════╣'));
    console.log(`║ ${yellow('SHADOW STRATEGY (Testnet/Sim)')}                        ║`);
    console.log(`║   Account:     $${(portfolio.portfolio.currentValue || 2000).toFixed(2)} ${profColor(`(${profSign}${profitPercent.toFixed(2)}%)`)}                  ║`);
    console.log(`║   Target:      $10,000.00 (Aggressive Growth)          ║`);
    console.log(`║   Win Rate:    ${portfolio.metrics.totalTrades > 0 ? ((portfolio.metrics.winningTrades / portfolio.metrics.totalTrades) * 100).toFixed(1) : '0.0'}%                                   ║`);
    console.log(`║   Trades:      ${portfolio.metrics.totalTrades} (W:${portfolio.metrics.winningTrades} L:${portfolio.metrics.losingTrades})                           ║`);
    console.log(bold('╠═══════════════════════════════════════════════════════╣'));
    console.log(`║ ${magenta('$CRYPTO SOVEREIGN LAUNCH')}                             ║`);
    console.log(`║   Contract:    ${launchpad.address.slice(0, 18)}...              ║`);
    console.log(`║   Target:      1.00 ETH (Liquidity Graduation)         ║`);
    console.log(`║   Graduated:   ${launchpad.graduated ? green('YES ✅') : red('NO ⏳')}                                 ║`);
    console.log(bold('╠═══════════════════════════════════════════════════════╣'));
    console.log(`║ ${green('SYSTEM HEALTH')}                                         ║`);
    console.log(`║   Shadow Trader:  ${checkProc('shadow-trader')}                             ║`);
    console.log(`║   Chain Agent:    ${checkProc('chain-agent')} (Base Sepolia)        ║`);
    console.log(`║   Lazarus:        ${checkProc('lazarus-watcher')}                           ║`);
    console.log(`║   Sensors:        [Massive] [Public] [News] [DeFi]    ║`);
    console.log(bold('╚═══════════════════════════════════════════════════════╝'));
    console.log(`\nLast Thought: "${state?.subjectiveExperience?.experienceLabel}"\n`);
}

function checkProc(name) {
    try {
        const { execSync } = require('child_process');
        execSync(`pgrep -f ${name}`);
        return 'ONLINE ✅';
    } catch {
        return 'OFFLINE ❌';
    }
}

main().catch(error => {
    console.error('Fatal error:', error);
    process.exit(1);
});
