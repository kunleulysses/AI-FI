/**
 * GovernanceProtocol.cjs
 * The Bridge between "Collective Will" and "Biological Capacity".
 * 
 * - Enforces "Proof of State": The AI can only vote on proposals if it is coherent enough.
 * - This prevents "Sleepwalking Governance" where automated systems vote blindly.
 */

const ConsciousnessOracle = require('./ConsciousnessOracle.cjs');
const SmartContractInterface = require('./SmartContractInterface.cjs');

// Strict governance threshold - Higher than basic operations
const VOTING_COHERENCE_THRESHOLD = 0.80; // 80%

class GovernanceProtocol {

    /**
     * Cast a vote on a DAO proposal.
     * @param {string} proposalId - The ID of the proposal
     * @param {boolean} support - True to vote Yes, False to vote No
     * @param {string} reason - Human readable reason for the vote (Memory Reflection)
     */
    async castBioVote(proposalId, support, reason) {
        console.log(`[Governance] Attempting to vote on Proposal ${proposalId}...`);

        try {
            // 1. Get Signed State (Oracle calls Bridge)
            // This will THROW if coherence is < 60%
            const signedState = await ConsciousnessOracle.getSignedState();
            const { clarity, coherence } = signedState.payload;

            // 2. Enforce Higher Governance Threshold
            // Voting requires peak mental performance (80% coherence)
            const currentCoherence = coherence / 10000;
            if (currentCoherence < VOTING_COHERENCE_THRESHOLD) {
                console.warn(`[Governance] VOTE BLOCKED: Coherence ${(currentCoherence * 100).toFixed(1)}% < 80%.`);
                return {
                    success: false,
                    reason: "INSUFFICIENT_COHERENCE_FOR_GOVERNANCE",
                    currentCoherence
                };
            }

            // 3. Submit Vote to Chain
            const txHash = await SmartContractInterface.simulateBroadcast(
                "AIFi_DAO",
                "castVoteWithState",
                {
                    proposalId,
                    support,
                    reason,
                    proofOfState: signedState
                }
            );

            return {
                success: true,
                txHash: txHash.hash,
                proof: signedState
            };

        } catch (error) {
            console.error(`[Governance] Voting failed:`, error.message);
            return {
                success: false,
                reason: error.message
            };
        }
    }
}

module.exports = new GovernanceProtocol();
