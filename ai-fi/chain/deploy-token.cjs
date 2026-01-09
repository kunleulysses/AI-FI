const fs = require('fs');
const path = require('path');
const solc = require('solc');
const { ethers } = require('ethers');
require('dotenv').config();

const RPC_URL = 'https://mainnet.base.org';
const INITIAL_SUPPLY = 1_000_000_000; // 1 Billion Tokens

async function deployToken() {
    console.log('🪙  Deploying $CRYPTO Token to Base Mainnet...');

    try {
        // 1. Compile
        const contractPath = path.join(__dirname, 'contracts', 'AIFi_Token.sol');
        const source = fs.readFileSync(contractPath, 'utf8');

        const input = {
            language: 'Solidity',
            sources: {
                'AIFi_Token.sol': { content: source }
            },
            settings: {
                outputSelection: {
                    '*': { '*': ['*'] }
                }
            }
        };

        const output = JSON.parse(solc.compile(JSON.stringify(input)));
        const contract = output.contracts['AIFi_Token.sol']['AIFi_Token'];

        if (!contract) {
            console.error('❌ Compilation Failed:', output.errors);
            return;
        }

        const abi = contract.abi;
        const bytecode = contract.evm.bytecode.object;

        // 2. Connect
        const key = process.env.AIFI_WALLET_KEY || process.env.PRIVATE_KEY || process.env.AIFI_ORACLE_KEY;
        const provider = new ethers.JsonRpcProvider(RPC_URL);
        const wallet = new ethers.Wallet(key, provider);

        console.log(`👤 Deployer: ${wallet.address}`);

        // 3. Deploy
        const factory = new ethers.ContractFactory(abi, bytecode, wallet);
        const token = await factory.deploy(INITIAL_SUPPLY); // 1 Billion

        console.log(`⏳ Waiting for confirmation...`);
        await token.waitForDeployment();

        const address = await token.getAddress();
        console.log(`🎉 Token Deployed: ${address}`);
        console.log(`   Name: AI-Fi Neural Equity`);
        console.log(`   Symbol: CRYPTO`);
        console.log(`   Supply: ${INITIAL_SUPPLY.toLocaleString()}`);

        // 4. Save Artifact
        fs.writeFileSync(
            path.join(__dirname, 'token-deployment.json'),
            JSON.stringify({ address, abi, network: 'base', timestamp: Date.now() }, null, 2)
        );

    } catch (e) {
        console.error('❌ Deployment Failed:', e.message);
    }
}

deployToken();
