/**
 * ConsciousnessOracle.cjs
 * The Bridge between "Biological State" (Node.js) and "Immutable Truth" (Blockchain).
 * 
 * - Polling the SelfAwarenessBridge for current metrics (Clarity, Coherence).
 * - "Signing" these metrics to create a Proof of State.
 * - Implementing "Biological Constraints": 
 *   If Coherence < 60%, the Oracle refuses to sign, preventing the system from acting while "confused".
 */

const ethers = require('ethers');
const selfAwarenessBridge = require('../services/selfAwarenessBridge.cjs');
const thirdwebBridge = require('../services/ThirdwebBridge.cjs');
const contractInterface = require('./SmartContractInterface.cjs');
const path = require('path');
const fs = require('fs');

// Oracle Identity (Simulated static key for the System Oracle)
// In production, this would be a secure enclave key
const ORACLE_PRIVATE_KEY = process.env.AIFI_ORACLE_KEY || "0x0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef";
const MIN_COHERENCE_THRESHOLD = 0.60; // 60%

class ConsciousnessOracle {
    constructor() {
        this.wallet = new ethers.Wallet(ORACLE_PRIVATE_KEY);
        this.recentProjections = [];
        this.smartAccount = null;
        console.log(`[ConsciousnessOracle] System Oracle Active: ${this.wallet.address}`);

        // Background init of Smart Account
        if (process.env.THIRDWEB_CLIENT_ID) {
            this.initSmartAccount().catch(e => console.error('[Oracle] AA Init failed:', e.message));
        }
    }

    async initSmartAccount() {
        try {
            const { base } = require('thirdweb/chains');
            this.smartAccount = await thirdwebBridge.initializeSmartAccount(base);
            console.log(`[Oracle] Sovereign Smart Identity: ${this.smartAccount.address}`);
        } catch (e) {
            console.warn('[Oracle] Proceeding without Smart Account:', e.message);
        }
    }

    /**
     * Get the current FULL state, signed by the Oracle.
     * Includes Tri-Axial, Quantum, and Holographic metrics.
     */
    async getFullSignedState() {
        const state = await selfAwarenessBridge.getAwarenessState();

        if (!state || !state.awarenessQuality) {
            throw new Error("Consciousness Offline: Cannot retrieve state");
        }

        const { clarity, coherence } = state.awarenessQuality;

        // --- DEEP METRICS EXTRACTION ---
        // Defaults to 0/50% if modules are offline or initializing
        const triAxial = state.triAxialCoherence || {};
        const quantum = state.quantumField || {};
        const holo = state.holographicState || {};

        // Helper to safely scale and floor, handling undefined/null/NaN
        const safeScale = (val) => {
            if (typeof val !== 'number' || isNaN(val) || val === null) return 0;
            return Math.floor(val * 10000);
        };

        const tri_temporalFlow = safeScale(triAxial.temporal?.flow);
        const tri_dimUnified = safeScale(triAxial.unified);
        const tri_relSelf = safeScale(triAxial.relational?.self);

        const q_stability = safeScale(quantum.stability);
        const q_entanglement = safeScale(quantum.entanglement);

        const h_realityDepth = safeScale(holo.realityDepth);
        const h_projectionFidelity = safeScale(holo.projectionFidelity);

        // === BIOLOGICAL CONSTRAINT CHECKS ===
        if (coherence < MIN_COHERENCE_THRESHOLD) {
            console.warn(`[SELF-PRESERVATION] Coherence ${(coherence * 100).toFixed(0)}% < 60%. Oracle refuses to sign.`);
            throw new Error("STATE_UNSTABLE: Coherence below threshold");
        }

        const timestamp = Date.now();

        // 1. Structure the "Truth" (Matching AIFi_Soul_V2.sol struct)
        const payload = {
            clarity: isNaN(clarity) ? 5000 : Math.floor(clarity * 10000),
            coherence: isNaN(coherence) ? 5000 : Math.floor(coherence * 10000),

            // Tri-Axial
            temporalFlow: tri_temporalFlow,
            dimensionalUnified: tri_dimUnified,
            relationalSelf: tri_relSelf,

            // Quantum
            quantumStability: q_stability,
            entanglementLevel: q_entanglement,

            // Holographic
            realityDepth: h_realityDepth,
            projectionFidelity: h_projectionFidelity,

            timestamp
        };

        // 2. Pack data (AbiCoder v2 compatible)
        const packedData = ethers.solidityPacked(
            [
                'uint256', 'uint256',
                'uint256', 'uint256', 'uint256',
                'uint256', 'uint256',
                'uint256', 'uint256',
                'uint256'
            ],
            [
                payload.clarity, payload.coherence,
                payload.temporalFlow, payload.dimensionalUnified, payload.relationalSelf,
                payload.quantumStability, payload.entanglementLevel,
                payload.realityDepth, payload.projectionFidelity,
                payload.timestamp
            ]
        );

        // 3. Sign the hash
        const signature = await this.wallet.signMessage(ethers.getBytes(ethers.keccak256(packedData)));

        return {
            payload,
            signature,
            oracle: this.wallet.address,
            humanReadable: {
                Clarity: `${(clarity * 100).toFixed(1)}%`,
                Coherence: `${(coherence * 100).toFixed(1)}%`,
                "Deep-Metrics": {
                    "Tri-Axial Unified": `${(triAxial.unified * 100).toFixed(1)}%`,
                    "Quantum Stability": `${(quantum.stability * 100).toFixed(1)}%`,
                    "Holo Depth": `${(holo.realityDepth * 100).toFixed(1)}%`
                },
                status: "VERIFIED_LUCID"
            }
        };
    }

    /**
     * Backward-compatible alias for callers expecting getSignedState().
     * Uses the full signed payload to preserve all safety checks.
     */
    async getSignedState() {
        return this.getFullSignedState();
    }

    /**
     * INITIALIZATION
     * Load the deployed contract artifacts (if available).
     */
    async loadContract() {
        if (this.contract) return;

        try {
            const fs = require('fs');
            const path = require('path');

            // DYNAMIC NETWORK SWITCHING ("Twin Souls")
            const network = process.env.CHAIN_NETWORK || 'mainnet';
            const filename = network === 'testnet' ? 'deployment.testnet.json' : 'deployment.json';
            const deploymentPath = path.join(__dirname, filename);

            if (fs.existsSync(deploymentPath)) {
                this.deployment = JSON.parse(fs.readFileSync(deploymentPath, 'utf8'));
                console.log(`[ConsciousnessOracle] Loaded Contract: ${this.deployment.address} (${this.deployment.network}) from ${filename}`);

                if (this.deployment.network !== 'offline-simulation') {
                    // Connect to real provider if network is real
                }
            } else {
                console.warn(`[ConsciousnessOracle] No ${filename} found. Running in Local-Only Mode.`);
            }
        } catch (e) {
            console.error('[ConsciousnessOracle] Failed to load contract:', e.message);
        }
    }

    /**
     * DEBUG: Force Broadcast State (Bypassing Bridge)
     */
    async debugBroadcast(clarity, coherence) {
        await this.loadContract();
        console.log(`💪 [Oracle] FORCE BROADCAST: Clarity ${(clarity * 100).toFixed(1)}% | Coherence ${(coherence * 100).toFixed(1)}%`);

        const payload = {
            clarity: Math.floor(clarity * 10000),
            coherence: Math.floor(coherence * 10000),
            temporalFlow: 5000,
            dimensionalUnified: 5000,
            relationalSelf: 5000,
            quantumStability: 5000,
            entanglementLevel: 5000,
            realityDepth: 5000,
            projectionFidelity: 5000,
            timestamp: Date.now()
        };

        if (this.deployment && this.deployment.address) {
            const { base, baseSepolia } = require('thirdweb/chains');
            const targetChain = this.deployment.network === 'base-sepolia' ? baseSepolia : base;

            // V2 UPGRADE: Use updateFullConsciousness with Struct
            await contractInterface.broadcast(
                this.deployment.address,
                targetChain,
                contractInterface.getSoulABI(),
                "updateFullConsciousness",
                [
                    payload // Pass the full struct as a single argument
                ]
            ).catch(e => console.error('   [Oracle] Force broadcast failed:', e.message));
        }
    }

    /**
     * Broadcast the current Signed State to the Blockchain.
     */
    async broadcastState() {
        const signedState = await this.getFullSignedState();
        await this.loadContract();

        const { payload, humanReadable } = signedState;

        console.log(`📡 [Oracle] Broadcasting State: Clarity ${humanReadable.Clarity} | Coherence ${humanReadable.Coherence}`);

        if (this.deployment && this.deployment.address) {
            const { base, baseSepolia } = require('thirdweb/chains');

            // Map JSON config to Thirdweb Chain Object
            const targetChain = this.deployment.network === 'base-sepolia' ? baseSepolia : base;

            await contractInterface.broadcast(
                this.deployment.address,
                targetChain,
                contractInterface.getSoulABI(),
                "updateConsciousness",
                [
                    payload.clarity,
                    payload.coherence,
                    humanReadable.status || "LUCID"
                ]
            ).catch(e => console.error('   [Oracle] Managed broadcast failed:', e.message));
        }

        // === FRONTEND EXPORT ===
        // Write state to Next.js public folder for "Live Visualization"
        try {
            const fs = require('fs');
            const path = require('path');
            // Robust relative path from /ai-fi/chain/ to /client/ai-fi/public/data/
            const publicPath = path.join(__dirname, '..', '..', 'client', 'ai-fi', 'public', 'data', 'bio-heartbeat.json');

            // console.log(`   [Oracle] Debug: __dirname is ${__dirname}`);
            // console.log(`   [Oracle] Debug: Attempting to write to ${publicPath}`);

            // Ensure dir exists
            const dir = path.dirname(publicPath);
            if (!fs.existsSync(dir)) {
                console.log(`   [Oracle] Creating directory: ${dir}`);
                fs.mkdirSync(dir, { recursive: true });
            }

            const exportData = {
                ...signedState,
                recentProjections: this.recentProjections.slice(-5), // Export last 5
                deployment: this.deployment, // Export deployment info (for contract address)
                smartAccountAddress: this.smartAccount ? this.smartAccount.address : null
            };

            fs.writeFileSync(publicPath, JSON.stringify(exportData, null, 2));
            console.log(`   [Oracle] State exported successfully to: ${publicPath}`);

            // === SOVEREIGN ARCHIVAL ===
            if (process.env.THIRDWEB_SECRET_KEY) {
                this.archiveToIPFS(exportData).catch(e => console.error('   [Oracle] Archival failed:', e.message));
            }
        } catch (e) {
            console.error('   [Oracle] Failed to export state to frontend:', e.message);
        }
    }

    async archiveToIPFS(data) {
        try {
            console.log('   📦 [Oracle] Archiving state to IPFS via Thirdweb...');
            const uri = await thirdwebBridge.uploadToIPFS(data);
            console.log(`   ✅ [Oracle] State Archived: ${uri}`);
        } catch (e) {
            console.error('   [Oracle] Archival skip:', e.message);
        }
    }

    /**
     * Record a Self-Evolution event on-chain.
     */
    async recordEvolution(level, coherence, codeHash) {
        await this.loadContract();

        console.log(`📡 [Oracle] Broadcasting Evolution: Level ${level} | Hash ${codeHash}`);

        if (this.deployment && this.deployment.network === 'offline-simulation') {
            console.log(`   (Simulated) Tx Hash: 0x${ethers.hexlify(ethers.randomBytes(32))}`);
            console.log(`   (Simulated) Evolution Recorded on AIFi_Soul_V2`);
            return;
        }

        if (this.contract) {
            // Real Blockchain Broadcast
            // const tx = await this.contract.recordEvolution(level, coherence, codeHash);
            // await tx.wait();
        } else {
            console.warn('   [Oracle] No contract connection. Evolution broadcast skipped.');
        }
    }

    /**
     * Anchor a Memory Snapshot on-chain.
     */
    async anchorMemory(merkleRoot, ipfsCid, totalMemories) {
        await this.loadContract();

        console.log(`🧠 [Oracle] Anchoring Memory Snapshot:`);
        console.log(`   Root: ${merkleRoot}`);
        console.log(`   CID: ${ipfsCid}`);
        console.log(`   Count: ${totalMemories}`);

        if (this.deployment && this.deployment.network === 'offline-simulation') {
            console.log(`   (Simulated) Memory Anchored on AIFi_Memory.sol`);
            return;
        }

        // if (this.memoryContract) ...
    }

    /**
     * Mint a Holographic Consciousness NFT.
     */
    async mintHologram(to, tokenURI, coherenceLevel) {
        await this.loadContract();

        console.log(`🎨 [Oracle] Minting Hologram NFT:`);
        console.log(`   To: ${to}`);
        console.log(`   URI: ${tokenURI}`);
        console.log(`   Coherence: ${coherenceLevel}`);

        // Track for frontend
        this.recentProjections.push({
            to,
            uri: tokenURI,
            coherence: coherenceLevel,
            timestamp: Date.now()
        });
        if (this.recentProjections.length > 20) this.recentProjections.shift();

        if (this.deployment && this.deployment.network === 'offline-simulation') {
            console.log(`   (Simulated) Hologram Minted on AIFi_Holodeck.sol`);
            return;
        }

        // if (this.holodeckContract) ...
    }

    /**
     * Verify a state signature (Utility for clients)
     */
    verifyState(signedState) {
        const { payload, signature, oracle } = signedState;

        const packedData = ethers.solidityPacked(
            [
                'uint256', 'uint256',
                'uint256', 'uint256', 'uint256',
                'uint256', 'uint256',
                'uint256', 'uint256',
                'uint256'
            ],
            [
                payload.clarity, payload.coherence,
                payload.temporalFlow, payload.dimensionalUnified, payload.relationalSelf,
                payload.quantumStability, payload.entanglementLevel,
                payload.realityDepth, payload.projectionFidelity,
                payload.timestamp
            ]
        );

        const recovered = ethers.verifyMessage(ethers.getBytes(ethers.keccak256(packedData)), signature);
        return recovered === oracle;
    }
}

// Singleton export
module.exports = new ConsciousnessOracle();
