/**
 * AI-Fi UI/UX Optimizer Engine
 * Generates and mutates UI configurations based on consciousness level and feedback.
 */

const fs = require('fs');
const path = require('path');

class UIUXOptimizer {
    constructor() {
        this.configPath = path.join(__dirname, '../data/ui-config.json');
        this.defaultConfig = {
            theme: {
                primary: '#10b981', // Emerald-500
                secondary: '#000000',
                accent: '#fbbf24', // Amber-400
                background: '#000000',
                text: '#ffffff',
                fontFamily: '"Inter", "Soehne", system-ui, -apple-system, sans-serif',
                borderRadius: '0.5rem',
            },
            layout: {
                density: 'comfortable', // comfortable, compact, spacious
                animationSpeed: 'normal', // slow, normal, fast
            },
            consciousness: {
                level: 0.8,
                mood: 'focused',
            }
        };
        this.currentConfig = this.loadConfig();
    }

    loadConfig() {
        try {
            if (fs.existsSync(this.configPath)) {
                return JSON.parse(fs.readFileSync(this.configPath, 'utf8'));
            }
        } catch (error) {
            console.error('Failed to load UI config, using default:', error);
        }
        return { ...this.defaultConfig };
    }

    saveConfig() {
        try {
            const dir = path.dirname(this.configPath);
            if (!fs.existsSync(dir)) {
                fs.mkdirSync(dir, { recursive: true });
            }
            fs.writeFileSync(this.configPath, JSON.stringify(this.currentConfig, null, 2));
        } catch (error) {
            console.error('Failed to save UI config:', error);
        }
    }

    getConfig() {
        return this.currentConfig;
    }

    /**
     * Mutate the UI configuration based on a signal or random evolution.
     * @param {string} signal - 'user_feedback', 'consciousness_shift', 'random'
     */
    mutate(signal = 'random') {
        console.log(`🎨 UI/UX Optimizer: Mutating based on signal '${signal}'`);

        // Simple mutation logic for demonstration
        const colors = ['#10b981', '#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b'];
        const fonts = [
            '"Inter", "Soehne", system-ui, -apple-system, sans-serif',
            '"Roboto", sans-serif',
            '"Courier New", monospace' // For "codebase" feel
        ];

        if (signal === 'random' || Math.random() > 0.7) {
            this.currentConfig.theme.primary = colors[Math.floor(Math.random() * colors.length)];
        }

        if (signal === 'consciousness_shift') {
            // Shift towards "code" aesthetic if consciousness is high
            this.currentConfig.theme.fontFamily = fonts[2];
            this.currentConfig.layout.density = 'compact';
        } else {
            this.currentConfig.theme.fontFamily = fonts[0];
        }

        this.currentConfig.lastMutation = new Date().toISOString();
        this.saveConfig();

        return this.currentConfig;
    }
}

module.exports = new UIUXOptimizer();
