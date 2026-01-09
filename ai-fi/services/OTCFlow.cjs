/**
 * OTCFlow.cjs
 * 
 * HACK #48: "THE OTC-RADAR" (Shadow Flow)
 * 
 * Objective: Track Market Maker Inventory.
 * Implementation: DIRECT RPC Event Filter (Transfer -> Wintermute).
 * 
 */

const ethers = require('ethers');

class OTCFlow {
    constructor() {
        this.wintermute = '0xdbf5e9c5206d0db70a90108bf936DA60221dC080';
        // ERC20 Transfer Topic
        this.topic = '0xddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef';
    }

    async scanShadows(provider) {
        console.log('🌚 [OTCFlow] Scanning Shadow Events (RPC Query)...');

        if (!provider) return;

        try {
            const block = await provider.getBlockNumber();
            // Look for Transfers TO Wintermute (topic[2])
            // topic0 = Transfer, topic1 = from, topic2 = to
            const paddedAddress = ethers.zeroPadValue(this.wintermute, 32);

            const logs = await provider.getLogs({
                fromBlock: block - 5,
                toBlock: block,
                topics: [
                    this.topic,
                    null,
                    paddedAddress
                ]
            });

            if (logs.length > 0) {
                console.log(`   🌚 WINTERMUTE INFLOW: ${logs.length} transfers in last 5 blocks.`);
                // We would parse address(log.address) to know which token
            }

        } catch (e) {
            // ignore
        }
    }
}

module.exports = new OTCFlow();
