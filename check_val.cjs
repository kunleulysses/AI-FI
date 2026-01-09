const { ethers } = require('ethers');
const rpc = 'https://mainnet.base.org';
const provider = new ethers.JsonRpcProvider(rpc);
const abi = ["function ethRaised() view returns (uint256)", "function getTokensForEth(uint256) view returns (uint256)"];
const contract = new ethers.Contract("0xEe7cf8D6a3C788dEAF2a12FF461489c6FD588413", abi, provider);

async function check() {
    const raised = await contract.ethRaised();
    console.log(`ETH Raised: ${ethers.formatEther(raised)}`);
    // Price check
    const amountFor1Eth = await contract.getTokensForEth(ethers.parseEther("1.0"));
    console.log(`Tokens for 1 ETH: ${ethers.formatEther(amountFor1Eth)}`);
}
check();
