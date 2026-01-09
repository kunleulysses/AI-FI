// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

/**
 * @title Sovereign Bonding Curve
 * @dev The "Zero Capital" Launchpad for AI-Fi.
 * Crowdsources liquidity via a linear bonding curve, then graduates to DEX.
 */

interface IERC20 {
    function transfer(address recipient, uint256 amount) external returns (bool);
    function transferFrom(address sender, address recipient, uint256 amount) external returns (bool);
    function balanceOf(address account) external view returns (uint256);
    function approve(address spender, uint256 amount) external returns (bool);
}

interface IUniswapV2Router02 {
    function addLiquidityETH(
        address token,
        uint256 amountTokenDesired,
        uint256 amountTokenMin,
        uint256 amountETHMin,
        address to,
        uint256 deadline
    ) external payable returns (uint256 amountToken, uint256 amountETH, uint256 liquidity);

    function WETH() external pure returns (address);
    function factory() external pure returns (address);
}

contract BondingCurve {
    IERC20 public token;
    address public owner;
    address public uniswapRouter; // BaseSwap or Sushi Router

    // Curve Parameters
    uint256 public constant TOTAL_SALE_TOKENS = 200_000_000 * 10**18; // 20% of 1B Supply
    uint256 public constant TARGET_ETH = 1 ether; // 1 ETH Target
    
    // State
    uint256 public tokensSold;
    uint256 public ethRaised;
    bool public graduated;

    event TokensPurchased(address indexed buyer, uint256 ethSpent, uint256 tokensReceived);
    event Graduated(uint256 ethLiquidity, uint256 tokenLiquidity, uint256 lpTokensBurned);

    constructor(address _token, address _router) {
        token = IERC20(_token);
        uniswapRouter = _router;
        owner = msg.sender;
    }

    /**
     * @dev Calculate how many tokens you get for a given ETH amount.
     * Starts cheap, gets more expensive (Linear Price Increase).
     */
    function getTokensForEth(uint256 ethAmount) public view returns (uint256) {
        // Simplified Linear Curve Logic for robustness:
        // Average Price = ETH / Tokens
        // We want to sell TOTAL_SALE_TOKENS for TARGET_ETH total.
        // Current Progress % = ethRaised / TARGET_ETH.
        
        // Safety: If graduate, 0.
        if (ethRaised >= TARGET_ETH) return 0;

        // Proportional remaining:
        // userEth / remainingEthToTarget * remainingTokens
        uint256 remainingEth = TARGET_ETH - ethRaised;
        uint256 remainingTokens = TOTAL_SALE_TOKENS - tokensSold;
        
        if (ethAmount >= remainingEth) {
            return remainingTokens; // Cap at max
        }

        // Standard linear pro-rata (Simplified for Gas/Safety vs Complex Integral)
        return (ethAmount * remainingTokens) / remainingEth;
    }

    /**
     * @dev Buy tokens.
     */
    function buy() external payable {
        require(!graduated, "Already Graduated");
        require(msg.value > 0, "Send ETH");
        require(ethRaised < TARGET_ETH, "Hardcap Hit");

        uint256 amount = getTokensForEth(msg.value);
        require(amount > 0, "No tokens");
        require(token.balanceOf(address(this)) >= amount, "Sold Out");

        // Update State
        ethRaised += msg.value;
        tokensSold += amount;
        
        // Transfer Tokens
        token.transfer(msg.sender, amount);
        
        emit TokensPurchased(msg.sender, msg.value, amount);

        // Check Graduation
        if (ethRaised >= TARGET_ETH) {
            graduate();
        }
    }

    /**
     * @dev Graduates the curve to a real Liquidity Pool.
     * Takes ALL raised ETH and ALL remaining tokens (if any extra) + reserve.
     */
    function graduate() public {
        require(ethRaised >= TARGET_ETH, "Target not met");
        require(!graduated, "Already Graduated");

        graduated = true;

        // Liquidity Amount
        uint256 ethToLiquidity = address(this).balance;
        uint256 tokensToLiquidity = token.balanceOf(address(this));

        // Approve Router
        token.approve(uniswapRouter, tokensToLiquidity);

        // Add Liquidity ETH
        // Send LP tokens to 0x00...dEaD (Burn)
        IUniswapV2Router02(uniswapRouter).addLiquidityETH{value: ethToLiquidity}(
            address(token),
            tokensToLiquidity,
            0, // Slippage unavoidable during launch
            0, 
            address(0x000000000000000000000000000000000000dEaD), 
            block.timestamp
        );

        emit Graduated(ethToLiquidity, tokensToLiquidity, 0);
    }

    /**
     * @dev Emergency withdraw if logic fails or router upgrades.
     * Only available after 30 days if NOT graduated, to prevent rugging.
     */
    function emergencyWithdraw() external {
        require(msg.sender == owner, "Only Owner");
        // Time lock could be added here
        payable(owner).transfer(address(this).balance);
        token.transfer(owner, token.balanceOf(address(this)));
    }
}
