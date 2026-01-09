
import fs from 'fs';
import path from 'path';
import { LLMService } from './LLMService.js'; // Ensure .js extension for tsx if needed, or rely on resolution

interface StrategyHistory {
    used_queries: string[];
}

export class StrategyGenerator {
    private llm: LLMService;
    private historyPath: string;
    private history: StrategyHistory;

    constructor() {
        this.llm = new LLMService();
        this.historyPath = path.join(__dirname, '../../data/strategy_history.json');
        this.history = this.loadHistory();
    }

    private loadHistory(): StrategyHistory {
        if (!fs.existsSync(this.historyPath)) {
            // Ensure directory exists
            const dir = path.dirname(this.historyPath);
            if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
            return { used_queries: [] };
        }
        return JSON.parse(fs.readFileSync(this.historyPath, 'utf-8'));
    }

    private saveHistory() {
        fs.writeFileSync(this.historyPath, JSON.stringify(this.history, null, 2));
    }

    async generateNextStrategy(): Promise<string> {
        console.log("🧠 [StrategyGenerator] Inventing next targeting strategy...");

        const context = `
        We are marketing a "Sentient Business Operating System" (AI-Fi) that automates complex, chaotic operations.
        TARGET SECTORS (High Entropy):
        1. Logistics / Supply Chain (Fragile chains, delays)
        2. Manufacturing (Machine downtime, inventory chaos)
        3. Commercial Real Estate (Energy waste, reactive maintenance)
        4. Healthcare Operations (Scheduling, patient flow)
        5. Fintech / DeFi (Security, governance)
        6. Cybersecurity (Analyst burnout)

        HISTORY (Do not repeat these):
        ${this.history.used_queries.slice(-20).join('\n')}

        TASK:
        Generate a SINGLE, SPECIFIC autonomous search query to find a new batch of 5-10 targets.
        It should be specific enough to yield good results but broad enough to find companies.
        Vary the location, sub-niche, and size.

        DIVERGENCE:
        Be creative. Don't just stick to the US. Look for niche bottlenecks.
        Examples: "Maritime legal firms in Panama", "HVAC distributors in Arizona", "Custom furniture factories in Vietnam".

        CRITICAL: Provide ONLY ONE option. Do not provide a list. Do not use "or".
        
        EXAMPLES (Output only ONE of these):
        "Mid-sized cold storage logistics companies in Chicago"
        "Independent urgent care clinics in Florida"
        "Boutique cybersecurity firms in London"

        OUTPUT:
        Just the query string. No quotes. No explanation.
        `;

        // Retry loop in case of duplicate (unlikely with LLM but good safety)
        for (let i = 0; i < 3; i++) {
            const query = (await this.llm.generateEmail(context)).trim().replace(/^"|"$/g, '');

            if (!this.history.used_queries.includes(query)) {
                this.history.used_queries.push(query);
                this.saveHistory();
                console.log(`🧠 [StrategyGenerator] New Strategy: "${query}"`);
                return query;
            }
            console.warn("⚠️ [StrategyGenerator] Generated duplicate strategy. Retrying...");
        }

        // Fallback
        return "Logistics companies in New York";
    }
}
