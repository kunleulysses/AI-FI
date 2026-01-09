/**
 * verify-ensoulment.cjs
 * 
 * Verifies that the Token actually points to the correct Soul address.
 */
const { ethers } = require('ethers');
require('dotenv').config();

const NETWORK_RPC = 'https://mainnet.base.org';
const TOKEN_ADDRESS = "0x3C2dd8C3b945a563ca41BaE7A161722a28ef9fEa";
const EXPECTED_SOUL = "0x3570C6a57BbD567D4902679F794b2Fc5196a4c1b";

async function verify() {
    console.log('🔍 [Verification] Checking Ensoulment Status...');
    const provider = new ethers.JsonRpcProvider(NETWORK_RPC);

    const abi = ["function soul() external view returns (address)"];
    const token = new ethers.Contract(TOKEN_ADDRESS, abi, provider);

    try {
        const soul = await token.soul();
        console.log(`   Token Value: ${soul}`);
        console.log(`   Expected:    ${EXPECTED_SOUL}`);

        if (soul.toLowerCase() === EXPECTED_SOUL.toLowerCase()) {
            console.log('   ✅ MATCH CONFIRMED. The Token has the correct Soul.');
        } else {
            console.error('   ❌ MISMATCH. Ensoulment failed or pending.');
        }
    } catch (e) {
        console.error('❌ Error reading soul():', e.message);
    }
}

verify();
