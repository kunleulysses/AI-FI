const thirdwebBridge = require('../services/ThirdwebBridge.cjs');

const fs = require('fs');
const path = require('path');

const deployPath = path.join(__dirname, 'deployment.json');
let DEPLOYMENT_ABI = [];
if (fs.existsSync(deployPath)) {
    DEPLOYMENT_ABI = JSON.parse(fs.readFileSync(deployPath, 'utf8')).abi;
}

const ABI_DEFINITIONS = {
    // AIFi_Soul.sol: Use strict JSON ABI from deployment
    SOUL: DEPLOYMENT_ABI,

    // GlobalMemory.sol: The immutable history log
    MEMORY: [
        "function anchorMemoryRoot(bytes32 merkelRoot, string ipfsHash) external",
        "event MemoryAnchored(bytes32 indexed root, uint256 timestamp)"
    ]
};

class SmartContractInterface {
    constructor() {
        this.abis = ABI_DEFINITIONS;
    }

    getSoulABI() { return this.abis.SOUL; }
    getMemoryABI() { return this.abis.MEMORY; }

    /**
     * Managed Broadcast via Thirdweb
     */
    async broadcast(contractAddress, chain, abi, functionName, args) {
        try {
            console.log(`📡 [SmartContractInterface] Managed Broadcast: ${functionName} to ${contractAddress}`);

            const transaction = await thirdwebBridge.prepareCall(
                contractAddress,
                chain,
                abi,
                functionName,
                args
            );

            const hash = await thirdwebBridge.executeManagedTransaction(transaction);
            console.log(`✅ [SmartContractInterface] Transaction Successful: ${hash}`);
            return { hash };
        } catch (e) {
            console.error(`❌ [SmartContractInterface] Broadcast failed:`, e.message);

            // Fallback to simulation if on-chain fails (for dev resilience)
            // return this.simulateBroadcast(contractAddress, functionName, args);
            throw e;
        }
    }

    async simulateBroadcast(contractAddress, functionName, params) {
        console.log(`\n🔗 [SIMULATION] ${functionName} at ${contractAddress}`);
        console.log(`   Params:`, JSON.stringify(params, (k, v) => typeof v === 'bigint' ? v.toString() : v));
        return { hash: "0x_sim_" + require('crypto').randomBytes(16).toString('hex') };
    }
}

module.exports = new SmartContractInterface();
