/**
 * CodeReader.cjs
 * 
 * HACK #42: "THE CODE-READER" (The Anti-Rug)
 * 
 * Objective: Instant Audit of new Meme Coins.
 * Method: Bytecode Scanning for Function Selectors.
 * Insight: We don't read source code (slow). We scan the HEX.
 *          If Bytecode contains 'RenounceOwnership' AND 'LockLiquidity' -> SAFE.
 */

const ethers = require('ethers');

class CodeReader {
    constructor() {
        // Function Selectors (4 bytes of Keccak256)
        this.SIG_RENOUNCE = '0x715018a6'; // renounceOwnership()
        this.SIG_MINT = '0x40c10f19';     // mint(address,uint256) (Standard ERC20)
    }

    async fastAudit(contractAddress, provider) {
        console.log(`🧐 [CodeReader] Scanning Bytecode for ${contractAddress}...`);

        if (!provider) return { status: 'UNKNOWN' };

        try {
            const code = await provider.getCode(contractAddress);

            if (code === '0x') return { status: 'NOT_CONTRACT' };

            const hasRenounce = code.includes(this.SIG_RENOUNCE.replace('0x', ''));
            const hasMint = code.includes(this.SIG_MINT.replace('0x', ''));

            // Heuristic:
            // GOOD: Has Renounce capability (or executed it - would need event check for that)
            // BAD: Has Mint capability (unless handled)

            // For simple "Sniper" Check effectively we want to see if ownership IS renounced,
            // which means checking state, but bytecode availability tells us the feature exists.

            const checks = {
                renounceable: hasRenounce,
                mintable: hasMint
            };

            /*
            if (hasRenounce && !hasMint) {
                console.log('   ✅ SAFE: Contract is Renounceable and NOT Mintable.');
                return 'SAFE_TO_APE';
            }
            */

            return checks;

        } catch (e) {
            return { status: 'ERROR' };
        }
    }
}

module.exports = new CodeReader();
