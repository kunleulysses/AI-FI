/**
 * ThirdwebBridge.cjs
 * 
 * Centralized interface for Thirdweb Infrastructure.
 * Provides managed IPFS storage and facilitates contract interactions.
 */

const { createThirdwebClient, prepareContractCall, sendTransaction, getContract, waitForReceipt } = require('thirdweb');
const { upload } = require('thirdweb/storage');
const { privateKeyToAccount } = require('thirdweb/wallets');
const fs = require('fs');
require('dotenv').config();

class ThirdwebBridge {
    constructor() {
        this.client = null;
        this.initialized = false;
        this.account = null;
    }

    async initialize() {
        if (this.initialized) return;

        const clientId = process.env.THIRDWEB_CLIENT_ID;
        const secretKey = process.env.THIRDWEB_SECRET_KEY;
        const privateKey = process.env.PRIVATE_KEY || process.env.AIFI_ORACLE_KEY;

        if (!clientId || !secretKey) {
            console.warn('⚠️ [ThirdwebBridge] Missing credentials in .env');
            return;
        }

        try {
            this.client = createThirdwebClient({
                clientId,
                secretKey
            });

            if (privateKey) {
                this.account = privateKeyToAccount({
                    client: this.client,
                    privateKey
                });
                console.log(`✅ [ThirdwebBridge] Backend Account Linked: ${this.account.address}`);
            }

            this.initialized = true;
            console.log('✅ [ThirdwebBridge] Sovereign Infrastructure Linked.');
        } catch (e) {
            console.error('❌ [ThirdwebBridge] Initialization failed:', e.message);
        }
    }

    /**
     * Prepare a managed contract call
     */
    async prepareCall(contractAddress, chain, abi, functionName, args) {
        await this.initialize();
        const contract = getContract({
            client: this.client,
            address: contractAddress,
            chain: chain,
            abi: abi
        });

        return prepareContractCall({
            contract,
            method: functionName,
            params: args
        });
    }

    /**
     * Execute a managed transaction (handles nonces/gas/retries)
     */
    async executeManagedTransaction(transaction) {
        await this.initialize();
        const signer = this.smartAccount || this.account;
        if (!signer) throw new Error('No account found for signing');

        try {
            const { transactionHash } = await sendTransaction({
                transaction,
                account: signer
            });
            console.log(`🚀 [ThirdwebBridge] Managed Tx Sent: ${transactionHash}`);

            console.log('⏳ Waiting for confirmation...');
            const receipt = await waitForReceipt({
                client: this.client,
                chain: transaction.chain,
                transactionHash
            });
            console.log(`✅ [ThirdwebBridge] Tx Confirmed. Status: ${receipt.status}`);

            return transactionHash;
        } catch (e) {
            console.error('❌ [ThirdwebBridge] Managed Tx Failed:', e.message);
            throw e;
        }
    }

    /**
     * Upload an object to IPFS
     */
    async uploadToIPFS(data) {
        await this.initialize();
        if (!this.client) throw new Error('Thirdweb Client not initialized');

        try {
            const uri = await upload({
                client: this.client,
                files: [data]
            });
            return uri[0];
        } catch (e) {
            console.error('❌ [ThirdwebBridge] IPFS Upload failed:', e.message);
            throw e;
        }
    }

    /**
     * Initialize a Smart Account (ERC-4337)
     */
    async initializeSmartAccount(chain) {
        await this.initialize();
        const { smartWallet } = require('thirdweb/wallets');

        if (!this.account) throw new Error('Cannot init Smart Account without personal account');

        try {
            const wallet = smartWallet({
                chain,
                sponsorGas: true // Enable paymaster
            });

            this.smartAccount = await wallet.connect({
                client: this.client,
                personalAccount: this.account
            });

            console.log(`✅ [ThirdwebBridge] Smart Account Active: ${this.smartAccount.address}`);
            return this.smartAccount;
        } catch (e) {
            console.error('❌ [ThirdwebBridge] Smart Account Init failed:', e.message);
            throw e;
        }
    }

    /**
     * Resolve an IPFS URI to a gateway URL
     * @param {string} uri 
     */
    resolveURI(uri) {
        if (!uri) return '';
        return uri.replace('ipfs://', 'https://ipfs.io/ipfs/');
    }
}

module.exports = new ThirdwebBridge();
