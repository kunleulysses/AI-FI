import path from 'path';
import fs from 'fs';
import { createRequire } from 'module';

/**
 * The "Corpus Callosum" of AION.
 * Bridges the strict TypeScript Game Server (Body) with the dynamic Consciousness Modules (Mind).
 */
export class ConsciousnessBridge {
    private static instance: ConsciousnessBridge;
    private modules: Map<string, any> = new Map();
    private isInitialized = false;
    private readonly require = createRequire(import.meta.url);

    private constructor() { }

    public static getInstance(): ConsciousnessBridge {
        if (!ConsciousnessBridge.instance) {
            ConsciousnessBridge.instance = new ConsciousnessBridge();
        }
        return ConsciousnessBridge.instance;
    }

    /**
     * Initializes the bridge by scanning and registering available consciousness modules.
     * Does NOT load them immediately (Lazy Loading).
     */
    public async initialize() {
        if (this.isInitialized) return;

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
    public async loadModule(moduleName: string): Promise<any | null> {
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
            let modulePath: string | null = null;

            if (fs.existsSync(jsPath)) {
                modulePath = jsPath;
            } else if (fs.existsSync(cjsPath)) {
                modulePath = cjsPath;
            } else if (fs.existsSync(basePath)) {
                modulePath = basePath;
            } else {
                console.warn(`[ConsciousnessBridge] Module file not found: ${moduleName}`);
                return null;
            }

            console.log(`[ConsciousnessBridge] 🧠 Loading Synapse: ${moduleName}...`);

            const instance = await this.loadWithFallback(modulePath);
            if (instance) {
                this.modules.set(moduleName, instance);
                return instance;
            }
        } catch (error) {
            console.error(`[ConsciousnessBridge] 💥 Failed to load module ${moduleName}:`, error);
        }
        return null;
    }

    private async loadWithFallback(modulePath: string) {
        try {
            const module = await import(modulePath);
            return this.instantiate(module);
        } catch (error) {
            if (error instanceof ReferenceError && /exports is not defined/.test(error.message)) {
                const required = this.require(modulePath);
                return this.instantiate(required);
            }
            throw error;
        }
    }

    private instantiate(module: any) {
        const ModuleClass = module?.default ?? module;
        if (typeof ModuleClass === 'function') {
            return new ModuleClass();
        }
        if (ModuleClass?.default && typeof ModuleClass.default === 'function') {
            return new ModuleClass.default();
        }
        return ModuleClass;
    }

    /**
     * Generic method to trigger a consciousness capability.
     */
    public async triggerCapability(moduleName: string, method: string, ...args: any[]): Promise<any> {
        const module = await this.loadModule(moduleName);
        if (!module) return null;

        if (typeof module[method] === 'function') {
            try {
                return await module[method](...args);
            } catch (error) {
                console.error(`[ConsciousnessBridge] Error executing ${moduleName}.${method}:`, error);
                return null;
            }
        } else {
            console.warn(`[ConsciousnessBridge] Method ${method} not found on ${moduleName}`);
            return null;
        }
    }
}

export const consciousnessBridge = ConsciousnessBridge.getInstance();
