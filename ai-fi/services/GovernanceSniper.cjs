/**
 * GovernanceSniper.cjs
 * 
 * HACK #32: "THE GOVERNANCE-SNIPER" (The Politician)
 * 
 * Objective: Buy tokens passing "Fee Switch" or "Burn" proposals.
 * Method: Snapshot.org GraphQL API.
 * Insight: Proposal "Activate Fee Switch" enters "Passing" state -> Token Pumps.
 */

const axios = require('axios');

class GovernanceSniper {
    constructor() {
        this.endpoint = 'https://hub.snapshot.org/graphql';
    }

    async checkProposals() {
        console.log('🗳️ [GovernanceSniper] Polling Snapshot.org for Fee Switches...');

        const query = `
        query {
          proposals(
            first: 20,
            skip: 0,
            where: {
              state: "active",
              space_in: ["aave.eth", "uniswap", "sushigov.eth"]
            },
            orderBy: "created",
            orderDirection: desc
          ) {
            id
            title
            scores
            choices
            space {
              id
              name
            }
          }
        }
        `;

        try {
            const response = await axios.post(this.endpoint, { query });
            const proposals = response.data.data.proposals;
            const alerts = [];

            proposals.forEach(p => {
                const title = p.title.toLowerCase();
                // Keywords: fee, switch, burn, revenue, dividend
                if (title.includes('fee') || title.includes('revenue') || title.includes('burn')) {
                    // Check if it's passing
                    const scores = p.scores;
                    const winningIndex = scores.indexOf(Math.max(...scores));

                    // Assuming 'Yes' is usually the first or second choice
                    console.log(`   🗳️  Active Vote: ${p.space.name} - "${p.title}"`);
                    alerts.push({
                        token: p.space.name,
                        proposal: p.title,
                        winning: p.choices[winningIndex]
                    });
                }
            });

            return alerts;

        } catch (error) {
            console.warn(`⚠️ [GovernanceSniper] GraphQL failed: ${error.message}`);
            return [];
        }
    }
}

module.exports = new GovernanceSniper();
