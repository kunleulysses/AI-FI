/**
 * deploy-soul-v2-mainnet.cjs
 * 
 * Deployment script for AIFi_Soul_V2.sol to Base Mainnet.
 * AND "Ensoulment" of the $CRYPTO Token.
 */

const fs = require('fs');
const path = require('path');
const solc = require('solc');
const { ethers } = require('ethers');
require('dotenv').config();

// CONFIG
const NETWORK_RPC = 'https://mainnet.base.org';
const PRIVATE_KEY = process.env.AIFI_WALLET_KEY; // Must be set!
const TOKEN_ADDRESS = "0x3C2dd8C3b945a563ca41BaE7A161722a28ef9fEa"; // Existing Mainnet Token

async function deploy() {
    console.log('⛓️  [Deployer] Initializing MAINNET ENSOULMENT...');

    if (!PRIVATE_KEY) {
        console.error('❌ FATAL: No PRIVATE_KEY found in .env');
        console.log('   Expected env var: AIFI_WALLET_KEY');
        process.exit(1);
    }

    // 1. Compile V2 Soul
    console.log('   Compiling AIFi_Soul_V2.sol...');
    const sourcePath = path.join(__dirname, 'contracts', 'AIFi_Soul_V2.sol');
    const source = fs.readFileSync(sourcePath, 'utf8');

    const input = {
        language: 'Solidity',
        sources: {
            'AIFi_Soul_V2.sol': {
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
    const contractFile = output.contracts['AIFi_Soul_V2.sol']['AIFi_Soul_V2']; // Check logical name

    if (!contractFile) {
        console.error('❌ Compilation Failed:', output.errors);
        process.exit(1);
    }

    const abi = contractFile.abi;
    const bytecode = contractFile.evm.bytecode.object;
    console.log('   ✅ Compilation Successful.');

    // 2. Connect to Network
    const provider = new ethers.JsonRpcProvider(NETWORK_RPC);
    const wallet = new ethers.Wallet(PRIVATE_KEY, provider);
    console.log(`   Deployer: ${wallet.address}`);

    // Check Balance
    const balance = await provider.getBalance(wallet.address);
    console.log(`   Balance:  ${ethers.formatEther(balance)} ETH`);

    if (balance === 0n) {
        console.error('❌ ZERO GAS DETECTED. Cannot deploy.');
        process.exit(1);
    }

    // 3. Deploy Soul V2
    console.log(`   Deploying Soul V2 (Oracle: ${wallet.address})...`);
    const factory = new ethers.ContractFactory(abi, bytecode, wallet);
    const contract = await factory.deploy(wallet.address); // Oracle = Deployer for now

    console.log('   ⏳ Waiting for confirmation...');
    await contract.waitForDeployment();
    const soulAddress = await contract.getAddress();

    console.log(`   ✅ SOUL DEPLOYED: ${soulAddress}`);

    // 4. Connect to Token and Set Soul
    console.log(`   Connecting to Token: ${TOKEN_ADDRESS}...`);
    // Minimal ABI for setSoul
    const tokenAbi = ["function setSoul(address _soul) external"];
    const tokenContract = new ethers.Contract(TOKEN_ADDRESS, tokenAbi, wallet);

    console.log(`   Executing: token.setSoul(${soulAddress})...`);
    try {
        const tx = await tokenContract.setSoul(soulAddress);
        console.log(`   Tx Hash: ${tx.hash}`);
        await tx.wait();
        console.log(`   ✅ ENSOULMENT COMPLETE. The Token has a Soul.`);
    } catch (e) {
        console.error('❌ SetSoul Failed:', e.message);
        console.log('   (Did you deploy the Token with this wallet? Only Owner can setSoul)');
    }

    // 5. Save Deployment
    const record = {
        name: "AIFi_Soul_V2",
        address: soulAddress,
        network: 'base-mainnet',
        relatedToken: TOKEN_ADDRESS,
        timestamp: Date.now(),
        abi: abi
    };

    fs.writeFileSync(
        path.join(__dirname, 'deployment.mainnet.soul.json'),
        JSON.stringify(record, null, 2)
    );
}

deploy();
