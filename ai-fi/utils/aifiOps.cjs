const path = require('path');
const fs = require('fs/promises');
const { exec } = require('child_process');
const util = require('util');

const execAsync = util.promisify(exec);

// Paths anchored at repo root
const AIFI_CLIENT_DIR = path.resolve(__dirname, '../../client/ai-fi');
const DIST_DIR = path.join(AIFI_CLIENT_DIR, 'dist');
const ASSETS_DIR = path.join(DIST_DIR, 'assets');

async function getAiFiAssetSnapshot() {
    try {
        const files = await fs.readdir(ASSETS_DIR);
        const js = files.filter((f) => f.endsWith('.js'));
        const css = files.filter((f) => f.endsWith('.css'));
        return { ok: true, js, css, files };
    } catch (error) {
        return { ok: false, error: error.message };
    }
}

async function buildAiFiClient() {
    const start = Date.now();
    const { stdout, stderr } = await execAsync('npm run build', { cwd: AIFI_CLIENT_DIR });
    const durationMs = Date.now() - start;
    const assets = await getAiFiAssetSnapshot();
    return { ok: true, durationMs, stdout, stderr, assets };
}

module.exports = {
    AIFI_CLIENT_DIR,
    DIST_DIR,
    ASSETS_DIR,
    getAiFiAssetSnapshot,
    buildAiFiClient
};
