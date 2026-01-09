/**
 * JobHunter.cjs
 * 
 * HACK #18: "THE JOB-HUNTER" (Growth Proxy)
 * 
 * Objective: Measure company growth velocity via hiring.
 * Method: Scraping Lever/Greenhouse public APIs.
 * Insight: Hiring "Sales" = Growth. Hiring "Engineers" = R&D. Hiring Freeze = dump.
 */

const axios = require('axios');

class JobHunter {
    constructor() {
        // Many tech companies use Lever/Greenhouse which have standard JSON endpoints
        this.targets = [
            { ticker: 'COIN', name: 'Coinbase', provider: 'greenhouse', board: 'coinbase' },
            { ticker: 'Figma', name: 'Figma', provider: 'lever', board: 'figma' }, // Private but indicative
            { ticker: 'DATADOG', name: 'Datadog', provider: 'greenhouse', board: 'datadog' }
        ];
    }

    async scanCareers() {
        console.log('💼 [JobHunter] Scanning Corporate Career Portals...');
        const results = [];

        for (const target of this.targets) {
            try {
                let count = 0;
                let url = '';

                // Greenhouse Public Endpoint
                if (target.provider === 'greenhouse') {
                    url = `https://boards-api.greenhouse.io/v1/boards/${target.board}/jobs`;
                    const res = await axios.get(url);
                    if (res.data && res.data.jobs) {
                        count = res.data.jobs.length;
                    }
                }
                // Lever Public Endpoint
                else if (target.provider === 'lever') {
                    url = `https://api.lever.co/v0/postings/${target.board}?mode=json`;
                    const res = await axios.get(url);
                    if (Array.isArray(res.data)) {
                        count = res.data.length;
                    }
                }

                console.log(`   💼 ${target.ticker}: ${count} open roles.`);

                results.push({
                    ticker: target.ticker,
                    openRoles: count,
                    timestamp: Date.now()
                });

            } catch (error) {
                console.warn(`   ⚠️ ${target.ticker} scan failed: ${error.message}`);
            }
        }
        return results;
    }
}

module.exports = new JobHunter();
