/**
 * Patch Executor
 * Safe patch application with guardrails, backups, and rollback.
 */

const fs = require('fs/promises');
const path = require('path');

// Allow only web-facing roots for autonomous fixes
const ALLOWED_ROOTS = [
    'client/ai-fi',
    'app-public',
    'public'
];

const AUTO_APPLY_ENABLED = process.env.AIFI_AUTO_APPLY === '1';

class PatchExecutor {
    constructor() {
        this.patchDir = path.join(process.cwd(), 'client/ai-fi/autonomous-patches');
        this.backupDir = path.join(process.cwd(), 'client/ai-fi/autonomous-patches/backups');
        this.appliedPatches = [];
    }

    /**
     * Apply a patch with safety checks
     * @param {Object} options - { patch, targetPath, issueDescription, dryRun }
     */
    async applyPatch(options = {}) {
        const {
            patch,
            targetPath,
            issueDescription = 'Auto-generated fix',
            dryRun = false
        } = options;

        try {
            // 1. Validate target path
            if (!this.isPathAllowed(targetPath)) {
                return {
                    applied: false,
                    error: `Target path not allowed: ${targetPath}. Must be under: ${ALLOWED_ROOTS.join(', ')}`
                };
            }

            // 2. Check auto-apply permission
            if (!dryRun && !AUTO_APPLY_ENABLED) {
                // Save as draft only
                const draftPath = await this.savePatchDraft(patch, targetPath, issueDescription);
                return {
                    applied: false,
                    error: 'Auto-apply not enabled (set AIFI_AUTO_APPLY=1)',
                    draftPath
                };
            }

            // 3. Ensure directories exist
            await this.ensureDirectories();

            // 4. Save patch draft
            const draftPath = await this.savePatchDraft(patch, targetPath, issueDescription);

            if (dryRun) {
                return {
                    applied: false,
                    dryRun: true,
                    draftPath,
                    message: 'Dry run - patch saved but not applied'
                };
            }

            // 5. Resolve absolute path
            const absolutePath = path.resolve(process.cwd(), targetPath);

            // 6. Create backup
            const backupPath = await this.createBackup(absolutePath);

            // 7. Apply patch
            await fs.writeFile(absolutePath, patch, 'utf8');

            // 8. Record application
            this.appliedPatches.push({
                targetPath,
                draftPath,
                backupPath,
                appliedAt: new Date().toISOString(),
                issueDescription
            });

            console.log(`[PatchExecutor] ✅ Patch applied: ${targetPath}`);

            return {
                applied: true,
                targetPath,
                backupPath,
                draftPath,
                message: 'Patch applied successfully'
            };

        } catch (error) {
            console.error('[PatchExecutor] Failed to apply patch:', error);
            return {
                applied: false,
                error: error.message
            };
        }
    }

    /**
     * Rollback a patch using its backup
     */
    async rollbackPatch(targetPath) {
        try {
            const patchRecord = this.appliedPatches.find(p => p.targetPath === targetPath);
            if (!patchRecord) {
                return {
                    success: false,
                    error: 'No patch record found for this path'
                };
            }

            const absolutePath = path.resolve(process.cwd(), targetPath);

            // Restore from backup
            const backupContent = await fs.readFile(patchRecord.backupPath, 'utf8');
            await fs.writeFile(absolutePath, backupContent, 'utf8');

            console.log(`[PatchExecutor] ↩️ Rolled back: ${targetPath}`);

            return {
                success: true,
                message: 'Patch rolled back successfully',
                restoredFrom: patchRecord.backupPath
            };

        } catch (error) {
            console.error('[PatchExecutor] Rollback failed:', error);
            return {
                success: false,
                error: error.message
            };
        }
    }

    /**
     * Check if path is under allowed roots
     */
    isPathAllowed(targetPath) {
        const normalized = targetPath.replace(/\\/g, '/');
        return ALLOWED_ROOTS.some(root => normalized.startsWith(root));
    }

    /**
     * Ensure patch and backup directories exist
     */
    async ensureDirectories() {
        await fs.mkdir(this.patchDir, { recursive: true });
        await fs.mkdir(this.backupDir, { recursive: true });
    }

    /**
     * Save patch as draft
     */
    async savePatchDraft(patch, targetPath, issueDescription) {
        const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
        const filename = `patch_${path.basename(targetPath)}_${timestamp}.txt`;
        const draftPath = path.join(this.patchDir, filename);

        const header = `# Autonomous Patch Draft
# Issue: ${issueDescription}
# Target: ${targetPath}
# Generated: ${new Date().toISOString()}
# Auto-apply: ${AUTO_APPLY_ENABLED ? 'ENABLED' : 'DISABLED'}
#
# ========================================

`;

        await fs.writeFile(draftPath, header + patch, 'utf8');
        console.log(`[PatchExecutor] 📝 Draft saved: ${draftPath}`);

        return draftPath;
    }

    /**
     * Create backup of original file
     */
    async createBackup(absolutePath) {
        try {
            const content = await fs.readFile(absolutePath, 'utf8');
            const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
            const filename = `backup_${path.basename(absolutePath)}_${timestamp}.txt`;
            const backupPath = path.join(this.backupDir, filename);

            await fs.writeFile(backupPath, content, 'utf8');
            console.log(`[PatchExecutor] 💾 Backup created: ${backupPath}`);

            return backupPath;
        } catch (error) {
            // If file doesn't exist, that's okay (new file)
            if (error.code === 'ENOENT') {
                console.log(`[PatchExecutor] No backup needed (new file)`);
                return null;
            }
            throw error;
        }
    }

    /**
     * Get list of applied patches
     */
    getAppliedPatches() {
        return this.appliedPatches;
    }

    /**
     * Get list of draft patches
     */
    async getDraftPatches() {
        try {
            await this.ensureDirectories();
            const files = await fs.readdir(this.patchDir);
            const patches = files.filter(f => f.startsWith('patch_') && f.endsWith('.txt'));
            return patches.map(f => path.join(this.patchDir, f));
        } catch (error) {
            console.error('[PatchExecutor] Failed to list drafts:', error);
            return [];
        }
    }
}

module.exports = new PatchExecutor();
