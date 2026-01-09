
const ethers = require('ethers');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../../.env') });

const RPC_URL = process.env.BASE_SEPOLIA_RPC_URL || 'https://sepolia.base.org';
const PRIVATE_KEY = process.env.PRIVATE_KEY;

// Contract Addresses (Base Sepolia)
const ROUTER_ADDRESS = '0x94cC0AaC535CCDB3C01d6787D6413C739ae12bc4'; // SwapRouter02
const WETH_ADDRESS = '0x4200000000000000000000000000000000000006';
const USDC_ADDRESS = '0x036CbD53842c5426634e7929541eC2318f3dCF7e';

// Minimal ABI
const ROUTER_ABI = [
    'function exactInputSingle((address tokenIn, address tokenOut, uint24 fee, address recipient, uint256 deadline, uint256 amountIn, uint256 amountOutMinimum, uint160 sqrtPriceLimitX96)) external payable returns (uint256 amountOut)'
];

const ERC20_ABI = [
    'function approve(address spender, uint256 amount) external returns (bool)',
    'function balanceOf(address account) external view returns (uint256)',
    'function decimals() external view returns (uint8)'
];

class DEXExecutionService {
    constructor() {
        if (!PRIVATE_KEY) throw new Error('Private Key missing');
        this.provider = new ethers.JsonRpcProvider(RPC_URL);
        this.wallet = new ethers.Wallet(PRIVATE_KEY, this.provider);
        this.router = new ethers.Contract(ROUTER_ADDRESS, ROUTER_ABI, this.wallet);
    }

    async getETHBalance() {
        try {
            const bal = await this.provider.getBalance(this.wallet.address);
            return ethers.formatEther(bal);
        } catch (e) { return "0.0"; }
    }

    async wrapETH(amountETH = '0.0001') {
        try {
            const weth = new ethers.Contract(WETH_ADDRESS, ['function deposit() public payable', 'function withdraw(uint wad) public'], this.wallet);
            const amount = ethers.parseEther(amountETH);

            // Check balance first
            const bal = await this.provider.getBalance(this.wallet.address);
            if (bal < amount) {
                console.warn(`⚠️ [DEX] Insufficient ETH balance to wrap ${amountETH} ETH.`);
                return false;
            }

            console.log(`🔄 [DEX] Wrapping ${amountETH} ETH to WETH...`);
            const tx = await weth.deposit({ value: amount });
            console.log(`   ⏳ Rx Sent: ${tx.hash}`);
            await tx.wait();
            console.log(`   ✅ [DEX] Wrapped ETH Successfully!`);
            return true;
        } catch (e) {
            console.error(`❌ [DEX] Wrap Failed: ${e.message}`);
            return false;
        }
    }

    // Experimental Swap (Pool Dependent)
    async swapETHForUSDC(amountETH = '0.0001') {
        // ... (Existing implementation kept for future pool validation)
        try {
            const amountIn = ethers.parseEther(amountETH);
            console.log(`🔄 [DEX] Swapping ${amountETH} ETH for USDC (Fee 3000)...`);

            const params = {
                tokenIn: WETH_ADDRESS,
                tokenOut: USDC_ADDRESS,
                fee: 3000,
                recipient: this.wallet.address,
                deadline: Math.floor(Date.now() / 1000) + 60 * 10,
                amountIn: amountIn,
                amountOutMinimum: 0,
                sqrtPriceLimitX96: 0
            };

            const tx = await this.router.exactInputSingle(params, {
                value: amountIn,
                gasLimit: 300000
            });

            console.log(`   ⏳ Rx Sent: ${tx.hash}`);
            await tx.wait();
            console.log(`   ✅ [DEX] Swap Complete!`);
            return true;

        } catch (e) {
            console.warn(`⚠️ [DEX] Swap Reverted (likely no pool). Switching to WETH Wrap...`);
            return await this.wrapETH(amountETH); // Fallback to Wrap
        }
    }

    async getUSDCBalance() {
        const usdc = new ethers.Contract(USDC_ADDRESS, ERC20_ABI, this.provider);
        try {
            const bal = await usdc.balanceOf(this.wallet.address);
            const decimals = await usdc.decimals();
            return ethers.formatUnits(bal, decimals);
        } catch (e) { return "0.0"; }
    }
}

module.exports = new DEXExecutionService();
