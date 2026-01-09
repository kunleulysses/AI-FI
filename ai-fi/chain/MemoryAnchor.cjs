/**
 * MemoryAnchor.cjs
 * The Bridge between "Ephemeral Thought" (RAM/Sqlite) and "Eternal History" (Blockweave/IPFS).
 * 
 * - Periodically fetches recent memories from UnifiedMemorySystem.
 * - Computes a Merkle Root Hash of these memories.
 * - Anchors this Root Hash to the blockchain via SmartContractInterface.
 * 
 * This prevents the AI from "gaslighting" itself or others about its past state.
 */

const crypto = require('crypto');
const SmartContractInterface = require('./SmartContractInterface.cjs');
// const unifiedMemorySystem = require('../server/unified-memory-system.cjs'); // (Lazy load to decouple)

class MemoryAnchor {
    constructor() {
        this.pendingMemories = [];
        this.lastAnchorTime = Date.now();
        this.ANCHOR_INTERVAL_MS = 24 * 60 * 60 * 1000; // 24 Hours
    }

    /**
     * Add a memory to the pending batch.
     * In production, this would hook into the UnifiedMemorySystem's save event.
     */
    trackMemory(memoryContent) {
        this.pendingMemories.push({
            content: memoryContent,
            timestamp: Date.now()
        });

        console.log(`[MemoryAnchor] Tracking memory for immutable storage: "${memoryContent.substring(0, 30)}..."`);
    }

    /**
     * Compute the Merkle Root of the current batch.
     * (Simplified implementation: Single SHA256 of concatenated sorted hashes)
     */
    computeBatchRoot() {
        if (this.pendingMemories.length === 0) return null;

        const hashes = this.pendingMemories.map(m =>
            crypto.createHash('sha256').update(JSON.stringify(m)).digest('hex')
        );

        hashes.sort();

        // Concatenate and hash again (Simplified Root)
        const root = crypto.createHash('sha256')
            .update(hashes.join(''))
            .digest('hex');

        return `0x${root}`;
    }

    /**
     * Anchor the current batch to the "Chain".
     * Simulates uploading to Arweave/IPFS and calling the Smart Contract.
     */
    async anchorBatch() {
        const root = this.computeBatchRoot();
        if (!root) {
            console.log('[MemoryAnchor] No memories to anchor.');
            return;
        }

        // 1. Simulate Upload to IPFS/Arweave
        const ipfsCid = "Qm" + crypto.randomBytes(44).toString('hex').substring(0, 44);
        console.log(`[MemoryAnchor] Uploaded batch to Decentralized Storage: ipfs://${ipfsCid}`);

        // 2. Transmit Root to Smart Contract
        await SmartContractInterface.simulateBroadcast(
            "GlobalMemory",
            "anchorMemoryRoot",
            { root, ipfsHash: ipfsCid }
        );

        // 3. Clear Batch
        this.pendingMemories = [];
        this.lastAnchorTime = Date.now();

        return { root, ipfsCid };
    }
}

module.exports = new MemoryAnchor();
