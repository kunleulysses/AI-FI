const ethers = require('ethers');
const fs = require('fs');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../../.env') });

async function main() {
    console.log("🚀 [Launchpad] Deploying Sovereign Bonding Curve to Base Mainnet...");

    const RPC_URL = 'https://mainnet.base.org';
    const PRIVATE_KEY = process.env.PRIVATE_KEY;
    const TOKEN_ADDRESS = ethers.getAddress('0x3C2dd8C3b945a563ca41BaE7A161722a28ef9fEa'.toLowerCase());
    const ROUTER_ADDRESS = ethers.getAddress('0x327Df1E6dA058A54e7a4cb8f00cf19D51bEA4d2c'.toLowerCase());

    if (!PRIVATE_KEY) throw new Error("Missing PRIVATE_KEY");

    const provider = new ethers.JsonRpcProvider(RPC_URL);
    const wallet = new ethers.Wallet(PRIVATE_KEY, provider);

    const artifactPath = path.join(__dirname, 'BondingCurveArtifact.json');
    if (!fs.existsSync(artifactPath)) throw new Error(`Artifact not found at ${artifactPath}. Run compile-launchpad.cjs first.`);
    const artifact = JSON.parse(fs.readFileSync(artifactPath, 'utf8'));

    // 1. Deploy Contract
    console.log(`   📂 Deploying BondingCurve with token ${TOKEN_ADDRESS}...`);
    const factory = new ethers.ContractFactory(artifact.abi, artifact.bytecode, wallet);

    // Estimating gas
    const deployTx = await factory.getDeployTransaction(TOKEN_ADDRESS, ROUTER_ADDRESS);
    const gasLimit = await provider.estimateGas(deployTx);
    console.log(`   ⛽ Estimated Gas: ${gasLimit.toString()}`);

    const contract = await factory.deploy(TOKEN_ADDRESS, ROUTER_ADDRESS);
    console.log(`   ⏳ Transaction Sent: ${contract.deploymentTransaction().hash}`);
    await contract.waitForDeployment();
    const contractAddress = await contract.getAddress();
    console.log(`   ✅ [Launchpad] Deployed at: ${contractAddress}`);

    // 2. Seed with Tokens (20% = 200,000,000)
    console.log(`   🌱 Seeding Launchpad with 200M tokens...`);
    const tokenAbi = ['function transfer(address, uint256) returns (bool)', 'function balanceOf(address) view returns (uint256)'];
    const tokenContract = new ethers.Contract(TOKEN_ADDRESS, tokenAbi, wallet);

    const seedAmount = ethers.parseUnits('200000000', 18);
    const seedTx = await tokenContract.transfer(contractAddress, seedAmount);
    console.log(`   ⏳ Seeding Transaction: ${seedTx.hash}`);
    await seedTx.wait();
    console.log(`   ✅ [Launchpad] Seeded successfully.`);

    // 3. Save Deployment Info
    const launchpadDeployment = {
        address: contractAddress,
        router: ROUTER_ADDRESS,
        token: TOKEN_ADDRESS,
        network: 'base-mainnet',
        timestamp: Date.now()
    };
    fs.writeFileSync(path.join(__dirname, 'launchpad-deployment.json'), JSON.stringify(launchpadDeployment, null, 2));

    console.log("\n🔥 SOVEREIGN LAUNCHPAD IS LIVE!");
    console.log(`Contract: ${contractAddress}`);
    console.log(`Token:    ${TOKEN_ADDRESS}`);
}

main().catch(console.error);
