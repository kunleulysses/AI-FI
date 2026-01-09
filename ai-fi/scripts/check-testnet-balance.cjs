
const ethers = require('ethers');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../../.env') });

const RPC_URL = process.env.BASE_SEPOLIA_RPC_URL || 'https://sepolia.base.org';
const PRIVATE_KEY = process.env.PRIVATE_KEY;

async function check() {
    console.log('🔍 Auditing Testnet Wallet...');
    const provider = new ethers.JsonRpcProvider(RPC_URL);
    const wallet = new ethers.Wallet(PRIVATE_KEY, provider);

    const balanceWei = await provider.getBalance(wallet.address);
    const balanceEth = ethers.formatEther(balanceWei);

    console.log(`Address: ${wallet.address}`);
    console.log(`ETH Balance: ${balanceEth} ETH (Testnet Gas)`);

    // Check deployment.json for AIFi_Token
    const depPath = path.join(__dirname, '../chain/deployment.json');
    if (require('fs').existsSync(depPath)) {
        const dep = require(depPath);
        // Sometimes deployment.json is an array or object.
        // Based on previous cat, it seemed to be a single object for "AIFi_Soul"? 
        // Or maybe I missed the AIFi_Token deployment if it was separate.
        console.log(`Deployment Info: Contract at ${dep.address}`);
    } else {
        console.log('No deployment record found.');
    }
}

check().catch(console.error);
