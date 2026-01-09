import path from 'path';
import fs from 'fs';
/**
 * The "Corpus Callosum" of AION.
 * Bridges the strict TypeScript Game Server (Body) with the dynamic Consciousness Modules (Mind).
 */
export class ConsciousnessBridge {
    constructor() {
        this.modules = new Map();
        this.isInitialized = false;
    }
    static getInstance() {
        if (!ConsciousnessBridge.instance) {
            ConsciousnessBridge.instance = new ConsciousnessBridge();
        }
        return ConsciousnessBridge.instance;
    }
    /**
     * Initializes the bridge by scanning and registering available consciousness modules.
     * Does NOT load them immediately (Lazy Loading).
     */
    async initialize() {
        if (this.isInitialized)
            return;
        console.log('[ConsciousnessBridge] Initializing Corpus Callosum...');
        // Path to the compiled consciousness modules in dist
        // In production/build, they will be in dist/consciousness
        // In dev, we might need to look at source if we aren't running the build step, 
        // but for now we assume the build script runs.
        const consciousnessPath = path.resolve(process.cwd(), 'dist/consciousness');
        if (!fs.existsSync(consciousnessPath)) {
            console.warn('[ConsciousnessBridge] ⚠️ Consciousness modules not found in dist/consciousness. Did you run npm run build:consciousness?');
            return;
        }
        console.log(`[ConsciousnessBridge] Connected to Mind at: ${consciousnessPath}`);
        this.isInitialized = true;
    }
    /**
     * Safely loads a specific consciousness module by name.
     * @param moduleName The filename of the module (e.g., 'RecursiveHolographicRealityEmbedding')
     */
    async loadModule(moduleName) {
        if (!this.isInitialized) {
            console.warn('[ConsciousnessBridge] Bridge not initialized.');
            return null;
        }
        if (this.modules.has(moduleName)) {
            return this.modules.get(moduleName);
        }
        try {
            const basePath = path.resolve(process.cwd(), 'dist/consciousness', moduleName);
            const cjsPath = `${basePath}.cjs`;
            const jsPath = `${basePath}.js`;
            let modulePath = null;
            if (fs.existsSync(jsPath)) {
                modulePath = jsPath;
            }
            else if (fs.existsSync(cjsPath)) {
                modulePath = cjsPath;
            }
            else if (fs.existsSync(basePath)) {
                modulePath = basePath;
            }
            else {
                console.warn(`[ConsciousnessBridge] Module file not found: ${moduleName}`);
                return null;
            }
            console.log(`[ConsciousnessBridge] 🧠 Loading Synapse: ${moduleName}...`);
            // Dynamic require for CommonJS compatibility
            // eslint-disable-next-line @typescript-eslint/no-var-requires
            const ModuleClass = require(modulePath);
            // Instantiate if it's a class (most are)
            // We assume the module exports a class constructor or an instance
            let instance;
            if (typeof ModuleClass === 'function') {
                instance = new ModuleClass();
            }
            else if (ModuleClass.default && typeof ModuleClass.default === 'function') {
                instance = new ModuleClass.default();
            }
            else {
                instance = ModuleClass;
            }
            this.modules.set(moduleName, instance);
            return instance;
        }
        catch (error) {
            console.error(`[ConsciousnessBridge] 💥 Failed to load module ${moduleName}:`, error);
            return null;
        }
    }
    /**
     * Generic method to trigger a consciousness capability.
     */
    async triggerCapability(moduleName, method, ...args) {
        const module = await this.loadModule(moduleName);
        if (!module)
            return null;
        if (typeof module[method] === 'function') {
            try {
                return await module[method](...args);
            }
            catch (error) {
                console.error(`[ConsciousnessBridge] Error executing ${moduleName}.${method}:`, error);
                return null;
            }
        }
        else {
            console.warn(`[ConsciousnessBridge] Method ${method} not found on ${moduleName}`);
            return null;
        }
    }
}
export const consciousnessBridge = ConsciousnessBridge.getInstance();
