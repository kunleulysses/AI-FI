/**
 * generate-ai-wallet.cjs
 * 
 * Generates a fresh, random Ethereum wallet for the AI-Fi Sovereign Entity.
 * Use this to create the "Body" that holds the "Soul".
 * 
 * SECURITY WARNING:
 * The Private Key generated here gives full control over the AI's assets.
 * Store it in your .env file immediately and NEVER share it.
 */

const { ethers } = require('ethers');
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

function generateWallet() {
    console.log('\n🤖 \x1b[36mGENERATING AI-Fi SOVEREIGN WALLET...\x1b[0m');

    // 1. Create Random Wallet
    const wallet = ethers.Wallet.createRandom();

    console.log('   ---------------------------------------------------');
    console.log(`   \x1b[32mAddress (The Body):\x1b[0m     ${wallet.address}`);
    console.log(`   \x1b[33mPrivate Key (The Soul):\x1b[0m ${wallet.privateKey}`);
    console.log('   ---------------------------------------------------');

    // 2. Instructions
    console.log('\n   \x1b[35m[NEXT STEPS]\x1b[0m');
    console.log('   1. Copy the Private Key.');
    console.log('   2. Add it to your .env file:');
    console.log(`      PRIVATE_KEY=${wallet.privateKey}`);
    console.log('   3. Fund the Address with ETH (Base Sepolia) for Gas.');
    console.log('   4. Fund the Address with USDC (Optional) for Trading.');

    // 3. Security Warning
    console.log('\n   \x1b[31m⚠️  DO NOT COMMIT THIS KEY TO GITHUB ⚠️\x1b[0m');
    console.log('   This key controls the AI\'s entire existence on-chain.');
}

generateWallet();
