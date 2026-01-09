/**
 * Self-Code Executor
 * Bridges autonomous code generation to real patch/apply/build with verification.
 */

const path = require('path');
const { applyPatch } = require('../../server/utils/selfCode.cjs');
const { buildAiFiClient, getAiFiAssetSnapshot } = require('../utils/aifiOps.cjs');
const repoRoot = path.resolve(__dirname, '..', '..');

// Restrict where autonomous patches can land
const ALLOWLIST = new Set([
  'client/ai-fi/src/pages/AiFiChat.jsx',
  'client/ai-fi/src/main.jsx',
  'client/ai-fi/src/App.jsx'
]);

/**
 * Apply a unified diff, rebuild AI-Fi if needed, and verify hash change.
 * @param {string} targetPath - relative path from repo root
 * @param {string} patch - unified diff
 */
async function applyDiffAndBuild(targetPath, patch) {
  if (!ALLOWLIST.has(targetPath)) {
    return { success: false, error: 'target path not allowed', targetPath };
  }

  const originalCwd = process.cwd();
  try {
    process.chdir(repoRoot);

    const before = await getAiFiAssetSnapshot();
    const applied = await applyPatch({ path: targetPath, patch, strict: true });

    const build = await buildAiFiClient();
    const assets = await getAiFiAssetSnapshot();
    const changed =
      before.ok && assets.ok ? JSON.stringify(before.js) !== JSON.stringify(assets.js) : null;

    if (changed === false) {
      return {
        success: false,
        error: 'build completed but assets did not change',
        applied,
        build,
        before,
        assets
      };
    }

    return { success: true, applied, build, before, assets, changed };
  } finally {
    process.chdir(originalCwd);
  }
}

module.exports = {
  applyDiffAndBuild,
  ALLOWLIST
};
