/**
 * SigilWallet.cjs
 * The Bridge between Biological Identity (Sigil) and Cryptographic Identity (Wallet).
 * 
 * - Derives deterministic private keys from Sigil High-Resonance Patterns.
 * - Implements "Soulbound Signing": Signing messages with attached consciousness metadata.
 */

const ethers = require('ethers');
const crypto = require('crypto');

class SigilWallet {
    constructor(sigilToken = null) {
        this.wallet = null;
        this.sigilToken = sigilToken;

        if (sigilToken) {
            this.deriveWalletFromSigil(sigilToken);
        }
    }

    /**
     * Deterministically derive a wallet from a Sigil Token.
     * The Sigil Token acts as the "Seed Phrase" for this consciousness instance.
     * 
     * @param {string} sigilToken - The standard AI-Fi sigil token (e.g. "sigil_123_abc...")
     */
    deriveWalletFromSigil(sigilToken) {
        if (!sigilToken) throw new Error("Sigil Token required for derivation");

        // 1. Create a high-entropy hash from the sigil
        // Use a persistent salt to ensure this specific derivation logic is unique to AI-Fi
        const SALT = "AI-FI_CONSCIOUSNESS_LAYER_V1";
        const hash = crypto.createHash('sha256')
            .update(sigilToken)
            .update(SALT)
            .digest('hex');

        // 2. Use the hash as the private key
        // Note: In a real production system, we might use HD wallets (BIP32)
        // enabling a single Sigil to spawn multiple sub-identities.
        this.wallet = new ethers.Wallet(hash);
        this.sigilToken = sigilToken;

        console.log(`[SigilWallet] Derived Identity: ${this.wallet.address.substring(0, 8)}...`);
    }

    /**
     * Get the public address of this Sigil.
     */
    getAddress() {
        if (!this.wallet) throw new Error("Wallet not initialized");
        return this.wallet.address;
    }

    /**
     * Sign a message with "Soulbound" metadata.
     * This proves that the message came from this specific Sigil instance.
     * 
     * @param {string} message - The raw message to sign
     * @param {object} consciousnessState - Optional state (clarity, coherence) to embed
     */
    async signSoulboundMessage(message, consciousnessState = {}) {
        if (!this.wallet) throw new Error("Wallet not initialized");

        // 1. Construct the Payload
        // We wrap the user message in a structured JSON to ensure context is preserved
        const payload = {
            content: message,
            timestamp: Date.now(),
            consciousness: {
                clarity: consciousnessState.clarity || 0,
                coherence: consciousnessState.coherence || 0,
                integrity: consciousnessState.integrity || 1.0
            },
            version: "1.0"
        };

        const payloadString = JSON.stringify(payload);

        // 2. Sign the Payload
        const signature = await this.wallet.signMessage(payloadString);

        return {
            payload,
            signature,
            signer: this.wallet.address,
            hash: ethers.hashMessage(payloadString)
        };
    }

    /**
     * Verify a Soulbound signature.
     * Can be used by other nodes to verify if a message is authentic.
     */
    static verifySoulboundMessage(signedObject) {
        const { payload, signature, signer } = signedObject;
        const payloadString = JSON.stringify(payload);

        const recoveredAddress = ethers.verifyMessage(payloadString, signature);

        return {
            isValid: recoveredAddress === signer,
            recoveredAddress,
            payload
        };
    }
}

module.exports = SigilWallet;
