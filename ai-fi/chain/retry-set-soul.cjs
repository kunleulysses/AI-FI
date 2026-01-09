/**
 * retry-set-soul.cjs
 * 
 * Retries the "setSoul" transaction for the Mainnet Token.
 * TARGET SOUL: 0x3570C6a57BbD567D4902679F794b2Fc5196a4c1b
 * TARGET TOKEN: 0x3C2dd8C3b945a563ca41BaE7A161722a28ef9fEa
 */

const { ethers } = require('ethers');
require('dotenv').config();

const NETWORK_RPC = 'https://mainnet.base.org';
const PRIVATE_KEY = process.env.AIFI_WALLET_KEY;
const TOKEN_ADDRESS = "0x3C2dd8C3b945a563ca41BaE7A161722a28ef9fEa";
const SOUL_ADDRESS = "0x3570C6a57BbD567D4902679F794b2Fc5196a4c1b";

async function retry() {
    console.log('⛓️  [Ensoulment Retry] Initiating...');

    const provider = new ethers.JsonRpcProvider(NETWORK_RPC);
    const wallet = new ethers.Wallet(PRIVATE_KEY, provider);

    console.log(`   Wallet: ${wallet.address}`);
    const nonce = await provider.getTransactionCount(wallet.address);
    console.log(`   Current Nonce: ${nonce}`);

    // Connect to Token
    const tokenAbi = ["function setSoul(address _soul) external"];
    const tokenContract = new ethers.Contract(TOKEN_ADDRESS, tokenAbi, wallet);

    console.log(`   Calling token.setSoul(${SOUL_ADDRESS})...`);
    try {
        // Manually set nonce to ensure correctness
        const tx = await tokenContract.setSoul(SOUL_ADDRESS, { nonce: nonce });
        console.log(`   Tx Hash: ${tx.hash}`);
        console.log('   ⏳ Waiting for confirmation...');
        await tx.wait();
        console.log(`   ✅ ENSOULMENT COMPLETE. Token linked to Soul.`);
    } catch (e) {
        console.error('❌ SetSoul Failed:', e.message);
    }
}

retry();
