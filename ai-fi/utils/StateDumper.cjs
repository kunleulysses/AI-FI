/**
 * StateDumper.cjs
 * 
 * Writes engine state to a shared JSON file for the Frontend Dashboard.
 * " The Single Source of Truth for the UI "
 */

const fs = require('fs');
const path = require('path');

class StateDumper {
    constructor() {
        // Path accessible by the Next.js public server
        this.outputPath = path.join(process.cwd(), 'client/ai-fi/public/data/system-status.json');

        // Ensure directory exists
        const dir = path.dirname(this.outputPath);
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir, { recursive: true });
        }

        this.lastDump = 0;
        this.cache = {
            consciousness: {},
            market: {},
            execution: {},
            strategy: {},
            evolution: {}
        };
    }

    update(moduleName, data) {
        this.cache[moduleName] = {
            ...this.cache[moduleName],
            ...data,
            lastUpdated: new Date().toISOString()
        };
        this.debouncedWrite();
    }

    debouncedWrite() {
        const now = Date.now();
        if (now - this.lastDump > 2000) { // Optimize: Max 1 write per 2 seconds
            this.write();
        }
    }

    async write() {
        if (this.isWriting) return;
        this.isWriting = true;

        try {
            let diskState = {};
            try {
                const content = await fs.promises.readFile(this.outputPath, 'utf8');
                diskState = JSON.parse(content);
            } catch (pe) { /* Corrupt, empty, or missing file, ignore */ }

            const payload = {
                ...diskState,
                ...this.cache,
                timestamp: new Date().toISOString()
            };

            // Deep merge consciousness if it exists in both
            if (diskState.consciousness && this.cache.consciousness) {
                payload.consciousness = { ...diskState.consciousness, ...this.cache.consciousness };
            }

            // Atomic write
            const tempPath = this.outputPath + '.tmp';
            await fs.promises.writeFile(tempPath, JSON.stringify(payload, null, 2));
            await fs.promises.rename(tempPath, this.outputPath);

            this.lastDump = Date.now();
        } catch (e) {
            console.error('[StateDumper] Write failed:', e.message);
        } finally {
            this.isWriting = false;
        }
    }

    /**
     * Force immediate write, bypassing debounce. Use for critical updates.
     */
    forceWrite() {
        this.write();
    }
}

module.exports = new StateDumper();
