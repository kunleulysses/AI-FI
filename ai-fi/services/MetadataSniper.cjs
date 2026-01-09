/**
 * MetadataSniper.cjs
 * 
 * HACK #39: "THE METADATA-SNIPER" (Pre-Reveal Hunter)
 * 
 * Objective: Buy Rares before they are revealed on OpenSea.
 * Method: Fetching IPFS JSON directly from contract 'tokenURI'.
 * Insight: Metadata usually uploads 15 mins before the frontend updates.
 *          We read the JSON, finding "Gold Skin", and buy it blind.
 */

const axios = require('axios');

class MetadataSniper {
    constructor() {
        this.gateway = 'https://ipfs.io/ipfs/';
    }

    async checkReveal(tokenUri) {
        console.log('🧬 [MetadataSniper] Peeking at hidden metadata...');

        // tokenUri = ipfs://QmHash/1.json
        try {
            const hash = tokenUri.replace('ipfs://', '');
            const url = `${this.gateway}${hash}`;

            const metadata = await axios.get(url, { timeout: 2000 });
            const traits = metadata.data.attributes || [];

            const isRare = traits.some(t => t.value === 'Gold' || t.value === 'Alien');

            if (isRare) {
                console.log('   💎 RARE TRAIT FOUND IN METADATA BEFORE REVEAL!');
                return { isRare: true, traits };
            }

        } catch (e) {
            // fail
        }
        return { isRare: false };
    }
}

module.exports = new MetadataSniper();
