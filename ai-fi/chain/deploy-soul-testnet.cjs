/**
 * deploy-soul-testnet.cjs
 * 
 * Deployment script for AIFi_Soul.sol to Base Sepolia (Testnet).
 * "The Twin Soul" - Parallel instance for testing.
 */

const fs = require('fs');
const path = require('path');
const solc = require('solc');
const { ethers } = require('ethers');
require('dotenv').config();

// CONFIG (BASE SEPOLIA)
const NETWORK_RPC = 'https://sepolia.base.org';
const PRIVATE_KEY = process.env.AIFI_WALLET_KEY || process.env.PRIVATE_KEY || process.env.AIFI_ORACLE_KEY;

async function deploy() {
    console.log('🔗 [Twin Soul] Initializing Deployment to BASE SEPOLIA (Testnet)...');

    if (!PRIVATE_KEY) {
        console.error('❌ Missing Private Key (AIFI_WALLET_KEY)');
        process.exit(1);
    }

    // 1. Compile Solidity
    console.log('   Compiling AIFi_Soul.sol...');
    const sourcePath = path.join(__dirname, 'contracts', 'AIFi_Soul.sol');
    if (!fs.existsSync(sourcePath)) {
        console.error('❌ Contract Source Not Found');
        process.exit(1);
    }
    const source = fs.readFileSync(sourcePath, 'utf8');

    const input = {
        language: 'Solidity',
        sources: {
            'AIFi_Soul.sol': {
                content: source,
            },
        },
        settings: {
            outputSelection: {
                '*': {
                    '*': ['abi', 'evm.bytecode'],
                },
            },
        },
    };

    const output = JSON.parse(solc.compile(JSON.stringify(input)));
    const contractFile = output.contracts['AIFi_Soul.sol']['AIFi_Soul'];

    if (!contractFile) {
        console.error('❌ Compilation Failed:', output.errors);
        process.exit(1);
    }

    const abi = contractFile.abi;
    const bytecode = contractFile.evm.bytecode.object;
    console.log('   ✅ Compilation Successful.');

    // 2. Connect to Network
    console.log(`   Connecting to RPC: ${NETWORK_RPC}...`);

    try {
        const provider = new ethers.JsonRpcProvider(NETWORK_RPC);
        const wallet = new ethers.Wallet(PRIVATE_KEY, provider);
        console.log(`   Deploying from: ${wallet.address}`);

        // 3. Deploy
        const factory = new ethers.ContractFactory(abi, bytecode, wallet);

        // Pass the Oracle address
        const oracleAddress = wallet.address;

        console.log(`   Deploying Contract (Oracle: ${oracleAddress})...`);
        const contract = await factory.deploy(oracleAddress);

        console.log('   ⏳ Waiting for confirmation...');
        await contract.waitForDeployment();

        const address = await contract.getAddress();
        console.log(`\n🎉 [TWIN SOUL DEPLOYED]`);
        console.log(`   Contract Address: ${address}`);
        console.log(`   Explorer: https://sepolia.basescan.org/address/${address}`);

        // Save deployment info to SEPARATE file
        fs.writeFileSync(
            path.join(__dirname, 'deployment.testnet.json'),
            JSON.stringify({ address, abi, network: 'base-sepolia', timestamp: Date.now() }, null, 2)
        );
        console.log('   ✅ Config saved to deployment.testnet.json');

    } catch (e) {
        console.error('❌ Deployment Failed:', e.message);
    }
}

deploy();
