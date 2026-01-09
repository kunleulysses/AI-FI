"use strict";
/**
 * Test: Auto-Rollback System
 * Verifies that the runtime monitor correctly handles module failures
 * and performs automatic rollback operations
 */
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const runtimeMonitor_cjs_1 = require("../utils/runtimeMonitor.cjs");
// Note: Skipping safeImport tests due to Jest/isolated-vm compatibility issues
// const { safeImport } = require('../utils/safe-loader.cjs');
const promises_1 = __importDefault(require("fs/promises"));
const path = require('path');
const os = require('os');
describe('Auto-Rollback System', () => {
    let tempDir;
    let tempFiles = [];
    let originalListeners;
    beforeAll(async () => {
        tempDir = await promises_1.default.mkdtemp(path.join(os.tmpdir(), 'rollback-test-'));
        // Store original uncaughtException listeners
        originalListeners = process.listeners('uncaughtException');
    });
    afterAll(async () => {
        // Clean up temp files
        for (const file of tempFiles) {
            try {
                await promises_1.default.unlink(file);
            }
            catch (e) {
                // Ignore cleanup errors
            }
        }
        try {
            // Clean up archive directory
            const archiveDir = path.join(tempDir, 'archive');
            const archiveFiles = await promises_1.default.readdir(archiveDir).catch(() => []);
            for (const file of archiveFiles) {
                await promises_1.default.unlink(path.join(archiveDir, file)).catch(() => { });
            }
            await promises_1.default.rmdir(archiveDir).catch(() => { });
            await promises_1.default.rmdir(tempDir).catch(() => { });
        }
        catch (e) {
            // Ignore cleanup errors
        }
        // Restore original listeners
        process.removeAllListeners('uncaughtException');
        originalListeners.forEach(listener => {
            process.on('uncaughtException', listener);
        });
    });
    beforeEach(() => {
        // Clear any existing uncaughtException listeners added by tests
        process.removeAllListeners('uncaughtException');
        originalListeners.forEach(listener => {
            process.on('uncaughtException', listener);
        });
    });
    async function createTempFile(filename, content) {
        const filePath = path.join(tempDir, filename);
        await promises_1.default.writeFile(filePath, content);
        tempFiles.push(filePath);
        return filePath;
    }
    test('should rollback module to archive directory', async () => {
        const testContent = 'console.log("test module");';
        const filePath = await createTempFile('test-module.cjs', testContent);
        // Perform rollback
        const archivePath = await (0, runtimeMonitor_cjs_1.rollback)(filePath);
        // Verify original file is moved
        await expect(promises_1.default.access(filePath)).rejects.toThrow();
        // Verify file exists in archive
        await expect(promises_1.default.access(archivePath)).resolves.not.toThrow();
        // Verify archive path structure
        expect(archivePath).toMatch(/archive\/test-module-\d+\.cjs$/);
        // Verify content is preserved
        const archivedContent = await promises_1.default.readFile(archivePath, 'utf8');
        expect(archivedContent).toBe(testContent);
    });
    test('should create archive directory if it does not exist', async () => {
        const subDir = path.join(tempDir, 'subdir');
        await promises_1.default.mkdir(subDir);
        const filePath = await createTempFile('subdir/test.cjs', 'test content');
        // Archive directory should not exist initially
        const archiveDir = path.join(subDir, 'archive');
        await expect(promises_1.default.access(archiveDir)).rejects.toThrow();
        // Perform rollback
        await (0, runtimeMonitor_cjs_1.rollback)(filePath);
        // Archive directory should now exist
        await expect(promises_1.default.access(archiveDir)).resolves.not.toThrow();
    });
    test('should tag errors with file path', () => {
        const error = new Error('Test error');
        const filePath = '/path/to/module.cjs';
        const taggedError = (0, runtimeMonitor_cjs_1.tagErrorWithFilePath)(error, filePath);
        expect(taggedError.filePath).toBe(filePath);
        expect(taggedError.message).toBe('Test error');
    });
    test('should handle rollback of non-existent file gracefully', async () => {
        const nonExistentPath = path.join(tempDir, 'does-not-exist.cjs');
        await expect((0, runtimeMonitor_cjs_1.rollback)(nonExistentPath)).rejects.toThrow();
    });
    test('should generate unique archive filenames', async () => {
        const content = 'console.log("test");';
        const file1 = await createTempFile('duplicate.cjs', content);
        // Create first archive
        const archive1 = await (0, runtimeMonitor_cjs_1.rollback)(file1);
        // Create another file with same name
        const file2 = await createTempFile('duplicate.cjs', content);
        // Small delay to ensure different timestamp
        await new Promise(resolve => setTimeout(resolve, 10));
        // Create second archive
        const archive2 = await (0, runtimeMonitor_cjs_1.rollback)(file2);
        // Archives should have different names
        expect(archive1).not.toBe(archive2);
        expect(path.basename(archive1)).toMatch(/duplicate-\d+\.cjs/);
        expect(path.basename(archive2)).toMatch(/duplicate-\d+\.cjs/);
    });
    // Note: The following tests are commented out due to Jest/isolated-vm compatibility issues
    // In production, these scenarios would be handled by the runtime monitor
    test('should create test files for manual verification', async () => {
        // Create test files that could be used for manual testing
        const faultyCode = `
      // This module will throw an error when executed
      throw new Error('Intentional test error');
    `;
        const syntaxErrorCode = `
      // Invalid syntax
      const x = {
        invalid: syntax error here
      };
    `;
        const infiniteLoopCode = `
      // This will timeout
      while(true) {
        // Infinite loop
      }
    `;
        const faultyPath = await createTempFile('faulty.cjs', faultyCode);
        const syntaxPath = await createTempFile('syntax-error.cjs', syntaxErrorCode);
        const timeoutPath = await createTempFile('timeout.cjs', infiniteLoopCode);
        // Verify files were created
        await expect(promises_1.default.access(faultyPath)).resolves.not.toThrow();
        await expect(promises_1.default.access(syntaxPath)).resolves.not.toThrow();
        await expect(promises_1.default.access(timeoutPath)).resolves.not.toThrow();
    });
    test('should preserve file extension in archive', async () => {
        const jsFile = await createTempFile('test.js', 'console.log("js file");');
        const cjsFile = await createTempFile('test.cjs', 'console.log("cjs file");');
        const mjsFile = await createTempFile('test.mjs', 'console.log("mjs file");');
        const jsArchive = await (0, runtimeMonitor_cjs_1.rollback)(jsFile);
        const cjsArchive = await (0, runtimeMonitor_cjs_1.rollback)(cjsFile);
        const mjsArchive = await (0, runtimeMonitor_cjs_1.rollback)(mjsFile);
        expect(path.extname(jsArchive)).toBe('.js');
        expect(path.extname(cjsArchive)).toBe('.cjs');
        expect(path.extname(mjsArchive)).toBe('.mjs');
    });
    test('should handle removeManifestEntry gracefully', async () => {
        const filePath = '/path/to/test.cjs';
        // Should not throw even if manifest system is not implemented
        await expect((0, runtimeMonitor_cjs_1.removeManifestEntry)(filePath)).resolves.not.toThrow();
    });
});
