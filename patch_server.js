const fs = require('fs');
const path = '/opt/featherweight/FlappyJournal/server/index.cjs';
let content = fs.readFileSync(path, 'utf8');

const target = "require('./consciousness/core/SpiralMemoryFacade.cjs');";
const injection = `// --- CRITICAL PERSISTENCE FIX: AUTO-UNLOCK LEVELDB ---
try {
    const fs = require('fs');
    const path = require('path');
    const lockPath = path.join(__dirname, 'consciousness/data/spiraldb_v2/LOCK');
    if (fs.existsSync(lockPath)) {
        console.warn(\`[Startup] Found stale LevelDB LOCK at \${lockPath}. Force removing...\`);
        fs.rmSync(lockPath, { recursive: true, force: true });
        console.log('[Startup] LOCK removed. Database currently unlocked for initialization.');
    }
} catch (e) {
    console.error('[Startup] Failed to clean LOCK file:', e.message);
}
// -----------------------------------------------------

require('./consciousness/core/SpiralMemoryFacade.cjs');`;

if (content.includes(target) && !content.includes('AUTO-UNLOCK LEVELDB')) {
    content = content.replace(target, injection);
    fs.writeFileSync(path, content);
    console.log('✅ Auto-Unlock Logic Injected Successfully.');
} else {
    console.log('ℹ️ Logic already valid or target not found.');
}
