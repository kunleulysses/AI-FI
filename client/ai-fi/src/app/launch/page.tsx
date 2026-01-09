'use client';

import React, { useState, useEffect } from 'react';
import { ethers } from 'ethers';
import {
    LineChart, Line, XAxis, YAxis, Tooltip as ChartTooltip,
    ResponsiveContainer, AreaChart, Area, PieChart, Pie, Cell
} from 'recharts';
import { ArrowRight, ShieldCheck, Zap, Globe, Rocket, Terminal, BarChart3, Info, Wallet, ExternalLink, AlertCircle, CheckCircle } from 'lucide-react';
import { Nav } from '@/components/landing/Nav';

declare global {
    interface Window {
        ethereum?: any;
    }
}

// --- CONFIG ---
const LAUNCHPAD_ADDRESS = '0xEe7cf8D6a3C788dEAF2a12FF461489c6FD588413';
const TOKEN_ADDRESS = '0x3C2dd8C3b945a563ca41BaE7A161722a28ef9fEa';
const RPC_URL = 'https://mainnet.base.org';
const BASE_CHAIN_ID = 8453;
const BASE_CHAIN_HEX = '0x2105';

const BONDING_CURVE_ABI = [
    "function ethRaised() view returns (uint256)",
    "function tokensSold() view returns (uint256)",
    "function graduated() view returns (bool)",
    "function getTokensForEth(uint256) view returns (uint256)",
    "function buy() payable",
    "event TokensPurchased(address indexed buyer, uint256 ethSpent, uint256 tokensReceived)"
];

export default function LaunchTerminal() {
    const [stats, setStats] = useState({
        ethRaised: '0',
        tokensSold: '0',
        graduated: false,
        price: '0',
        progress: 0
    });
    const [buyAmount, setBuyAmount] = useState('0.01');
    const [status, setStatus] = useState<'IDLE' | 'CONNECTING' | 'SWITCHING_CHAIN' | 'TX_PENDING' | 'SUCCESS' | 'FAILED' | 'NO_WALLET'>('IDLE');
    const [statusMessage, setStatusMessage] = useState('');
    const [txHash, setTxHash] = useState('');
    const [history, setHistory] = useState<any[]>([]);
    const [walletAddress, setWalletAddress] = useState('');
    const [isMobile, setIsMobile] = useState(false);
    const [hasWallet, setHasWallet] = useState(true);

    // Deep link URLs for mobile wallets
    const siteUrl = typeof window !== 'undefined' ? window.location.href : 'https://aifi.systems/launch';
    const metamaskDeepLink = `https://metamask.app.link/dapp/${siteUrl.replace('https://', '')}`;
    const coinbaseDeepLink = `https://go.cb-w.com/dapp?cb_url=${encodeURIComponent(siteUrl)}`;

    const refreshStats = async () => {
        try {
            const provider = new ethers.JsonRpcProvider(RPC_URL);
            const contract = new ethers.Contract(LAUNCHPAD_ADDRESS, BONDING_CURVE_ABI, provider);

            const ethRaised = await contract.ethRaised();
            const tokensSold = await contract.tokensSold();
            const graduated = await contract.graduated();

            const tokensForSample = await contract.getTokensForEth(ethers.parseEther('0.01'));
            const pricePerToken = tokensForSample > BigInt(0) ? (0.01 / Number(ethers.formatUnits(tokensForSample, 18))) : 0;

            const ethRaisedNum = Number(ethers.formatEther(ethRaised));
            const progress = (ethRaisedNum / 1.0) * 100;

            setStats({
                ethRaised: ethRaisedNum.toFixed(4),
                tokensSold: ethers.formatUnits(tokensSold, 18),
                graduated,
                price: pricePerToken.toFixed(10),
                progress
            });

            setHistory(prev => {
                const newPoint = { time: new Date().toLocaleTimeString(), price: pricePerToken };
                const updated = [...prev, newPoint];
                return updated.slice(-20);
            });

        } catch (e) {
            console.error("Pulse Failed", e);
        }
    };

    useEffect(() => {
        refreshStats();
        const interval = setInterval(refreshStats, 10000);

        // Check for mobile and wallet availability
        const checkMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
        setIsMobile(checkMobile);
        setHasWallet(!!window.ethereum);

        return () => clearInterval(interval);
    }, []);

    const executeBuy = async () => {
        // Step 1: Check for wallet
        if (!window.ethereum) {
            setStatus('FAILED');
            setStatusMessage('No wallet detected. Please install MetaMask or another Web3 wallet.');
            return;
        }

        try {
            // Step 2: Request wallet connection with timeout
            setStatus('CONNECTING');
            setStatusMessage('Check your wallet extension for a connection popup...');

            // Create a timeout promise
            const timeoutPromise = new Promise((_, reject) =>
                setTimeout(() => reject(new Error('TIMEOUT')), 15000)
            );

            const connectionPromise = window.ethereum.request({ method: 'eth_requestAccounts' });

            let accounts;
            try {
                accounts = await Promise.race([connectionPromise, timeoutPromise]) as string[];
            } catch (timeoutError: any) {
                if (timeoutError.message === 'TIMEOUT') {
                    setStatus('FAILED');
                    setStatusMessage('Wallet connection timed out. Please ensure your wallet extension is unlocked and try again.');
                    return;
                }
                throw timeoutError;
            }

            if (!accounts || accounts.length === 0) {
                setStatus('FAILED');
                setStatusMessage('Wallet connection was rejected.');
                return;
            }
            setWalletAddress(accounts[0]);

            // Step 3: Check and switch to Base network
            setStatus('SWITCHING_CHAIN');
            setStatusMessage('Switching to Base network...');

            const currentChainId = await window.ethereum.request({ method: 'eth_chainId' });
            if (currentChainId !== BASE_CHAIN_HEX) {
                try {
                    await window.ethereum.request({
                        method: 'wallet_switchEthereumChain',
                        params: [{ chainId: BASE_CHAIN_HEX }],
                    });
                } catch (switchError: any) {
                    // Chain not added, try to add it
                    if (switchError.code === 4902) {
                        await window.ethereum.request({
                            method: 'wallet_addEthereumChain',
                            params: [{
                                chainId: BASE_CHAIN_HEX,
                                chainName: 'Base',
                                nativeCurrency: { name: 'Ethereum', symbol: 'ETH', decimals: 18 },
                                rpcUrls: ['https://mainnet.base.org'],
                                blockExplorerUrls: ['https://basescan.org']
                            }],
                        });
                    } else {
                        throw switchError;
                    }
                }
            }

            // Step 4: Execute the buy transaction
            setStatus('TX_PENDING');
            setStatusMessage('Confirm the transaction in your wallet...');

            const provider = new ethers.BrowserProvider(window.ethereum);
            const signer = await provider.getSigner();
            const contract = new ethers.Contract(LAUNCHPAD_ADDRESS, BONDING_CURVE_ABI, signer);

            const tx = await contract.buy({ value: ethers.parseEther(buyAmount) });
            setStatusMessage('Transaction submitted. Waiting for confirmation...');
            setTxHash(tx.hash);

            await tx.wait();

            setStatus('SUCCESS');
            setStatusMessage(`Successfully acquired $CRYPTO!`);
            refreshStats();

        } catch (e: any) {
            console.error('Buy failed:', e);
            setStatus('FAILED');

            if (e.code === 4001 || e.code === 'ACTION_REJECTED') {
                setStatusMessage('Transaction was rejected by user.');
            } else if (e.code === -32603 || e.message?.includes('insufficient funds')) {
                setStatusMessage('Insufficient ETH balance for this transaction.');
            } else {
                setStatusMessage(e.message?.slice(0, 100) || 'Transaction failed. Please try again.');
            }
        }
    };

    const resetStatus = () => {
        setStatus('IDLE');
        setStatusMessage('');
        setTxHash('');
    };

    return (
        <main className="bg-white dot-grid min-h-screen text-slate-950 font-sans selection:bg-teal-100 selection:text-teal-900 overflow-x-hidden pt-24 md:pt-32 pb-16 md:pb-24">
            <Nav />
            <div className="aurora opacity-30" />

            <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
                {/* --- HERO / LOGO --- */}
                <div className="flex flex-col items-center mb-10 md:mb-16 animate-fade-up">
                    <img src="/assets/logo.png" alt="AI-Fi Logo" className="w-20 h-20 md:w-28 md:h-28 mb-6 md:mb-8 drop-shadow-[0_20px_40px_rgba(13,148,136,0.2)]" />
                    <p className="text-[10px] md:text-xs font-bold text-teal-600 uppercase tracking-[0.2em] md:tracking-[0.3em] mb-3 md:mb-4 bg-teal-50 px-3 md:px-4 py-1.5 rounded-full border border-teal-100">Sovereign Fair Launch</p>
                    <h1 className="text-3xl sm:text-4xl md:text-7xl font-black tracking-tight leading-[1.1] md:leading-none text-center mb-4 md:mb-6 px-2">
                        Own the Future of <span className="gradient-text">Autonomous Business.</span>
                    </h1>
                    <p className="text-sm md:text-xl text-slate-500 font-medium max-w-3xl text-center leading-relaxed px-2">
                        <strong className="text-slate-700">$CRYPTO</strong> is the native token of AI-Fi—an operating system that runs businesses autonomously.
                        By holding $CRYPTO, you become a stakeholder in an AI that trades, markets, and manages operations 24/7 without human intervention.
                        <span className="block mt-2 text-slate-400">No venture capitalists. No insider allocations. Just a transparent, community-funded launch on Base.</span>
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">

                    {/* --- LEFT: STATS & CURVE --- */}
                    <div className="lg:col-span-8 space-y-10 animate-fade-up delay-100">

                        {/* THE CHART */}
                        <div className="glass-prism rounded-[2rem] p-8 shadow-premium">
                            <div className="flex justify-between items-center mb-8">
                                <div>
                                    <h2 className="text-sm font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                                        <BarChart3 className="w-4 h-4 text-teal-500" />
                                        Live Bonding Curve
                                    </h2>
                                    <p className="text-xs text-slate-400 mt-1">Price increases as more ETH is deposited.</p>
                                </div>
                                <div className="text-right">
                                    <span className="text-[10px] font-bold text-teal-600 bg-teal-50 px-3 py-1 rounded-full border border-teal-100 uppercase tracking-wider animate-pulse">
                                        Updating Live
                                    </span>
                                </div>
                            </div>

                            <div className="h-[350px] w-full">
                                <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart data={history}>
                                        <defs>
                                            <linearGradient id="curveColor" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#14b8a6" stopOpacity={0.15} />
                                                <stop offset="95%" stopColor="#14b8a6" stopOpacity={0} />
                                            </linearGradient>
                                        </defs>
                                        <XAxis dataKey="time" hide />
                                        <YAxis domain={['auto', 'auto']} hide />
                                        <ChartTooltip
                                            contentStyle={{ borderRadius: '1rem', border: 'none', boxShadow: '0 10px 30px rgba(0,0,0,0.05)', fontSize: '12px' }}
                                        />
                                        <Area
                                            type="monotone"
                                            dataKey="price"
                                            stroke="#14b8a6"
                                            fill="url(#curveColor)"
                                            strokeWidth={3}
                                            isAnimationActive={true}
                                        />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>

                            <div className="grid grid-cols-2 md:grid-cols-3 gap-8 mt-10 pt-10 border-t border-slate-100">
                                <div>
                                    <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-1">Total ETH Raised</p>
                                    <p className="text-3xl font-black text-slate-950">{stats.ethRaised} <span className="text-sm text-slate-300">/ 1.0 ETH</span></p>
                                    <p className="text-[10px] text-slate-400 mt-1">Graduation target</p>
                                </div>
                                <div>
                                    <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-1">Token Price</p>
                                    <p className="text-3xl font-black text-teal-600">{stats.price.slice(0, 10)}<span className="text-sm opacity-50">..</span></p>
                                    <p className="text-[10px] text-slate-400 mt-1">ETH per $CRYPTO</p>
                                </div>
                                <div className="hidden md:block">
                                    <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-1">Launch Progress</p>
                                    <p className="text-3xl font-black text-slate-900">{stats.progress.toFixed(2)}%</p>
                                    <p className="text-[10px] text-slate-400 mt-1">Until Uniswap listing</p>
                                </div>
                            </div>

                            {/* PROGRESS BAR */}
                            <div className="w-full bg-slate-50 h-3 rounded-full mt-8 relative overflow-hidden ring-1 ring-slate-100">
                                <div
                                    className="h-full bg-teal-500 shadow-[0_0_20px_rgba(20,184,166,0.3)] transition-all duration-1000 ease-out"
                                    style={{ width: `${stats.progress}%` }}
                                ></div>
                            </div>
                            <p className="text-[10px] text-slate-400 mt-3 text-center">Once 1 ETH is raised, liquidity automatically moves to Uniswap V2 and LP tokens are burned forever.</p>
                        </div>

                        {/* WHY BUY & ROADMAP GRID */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="bento-card-luxe">
                                <h3 className="text-lg font-bold mb-5 flex items-center gap-2">
                                    <ShieldCheck className="w-5 h-5 text-teal-500" />
                                    Why Acquire $CRYPTO?
                                </h3>
                                <div className="space-y-5 text-[13px] text-slate-600 leading-relaxed font-medium">
                                    <div>
                                        <p className="font-bold text-slate-800 mb-1">Neural Equity</p>
                                        <p>$CRYPTO is not just a token. It represents ownership in an autonomous AI. Holders vote on strategic decisions and benefit as the system grows.</p>
                                    </div>
                                    <div>
                                        <p className="font-bold text-slate-800 mb-1">Autonomous Value</p>
                                        <p>AI-Fi generates revenue through trading, SaaS subscriptions, and automation services. Profits flow back to the treasury, benefiting all holders.</p>
                                    </div>
                                    <div>
                                        <p className="font-bold text-slate-800 mb-1">Zero Lockups</p>
                                        <p>Unlike VC-backed projects, there are no vesting schedules or cliff periods. Your tokens are fully liquid from the moment you acquire them.</p>
                                    </div>
                                </div>
                            </div>
                            <div className="bento-card-luxe">
                                <h3 className="text-lg font-bold mb-5 flex items-center gap-2">
                                    <Rocket className="w-5 h-5 text-violet-500" />
                                    The Roadmap
                                </h3>
                                <div className="space-y-5 text-[13px] text-slate-600 leading-relaxed font-medium">
                                    <div>
                                        <p className="font-bold text-violet-600 mb-1">Phase 1: Sovereign Launchpad <span className="text-[10px] bg-violet-50 text-violet-500 px-2 py-0.5 rounded-full ml-2">CURRENT</span></p>
                                        <p>Community-funded bonding curve. Early buyers get the best price. No presale, no private rounds.</p>
                                    </div>
                                    <div>
                                        <p className="font-bold text-slate-800 mb-1">Phase 2: DEX Graduation</p>
                                        <p>At 1 ETH raised, all liquidity migrates to Uniswap V2. LP tokens are permanently burned—making the pool rug-proof.</p>
                                    </div>
                                    <div>
                                        <p className="font-bold text-slate-800 mb-1">Phase 3: Ecosystem Integration</p>
                                        <p>$CRYPTO unlocks premium AI-Fi features: priority trading signals, governance votes, and exclusive dashboard access.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* --- RIGHT: THE BUY CARD --- */}
                    <div className="lg:col-span-4 space-y-8 animate-fade-up delay-200">
                        <section className="glass-prism rounded-[2.5rem] p-8 shadow-2xl relative overflow-hidden border-2 border-slate-50">
                            <div className="absolute top-0 right-0 p-6">
                                <div className="w-2 h-2 bg-teal-500 rounded-full animate-ping"></div>
                            </div>

                            <h2 className="text-xl font-black mb-2 flex items-center gap-3">
                                Acquire $CRYPTO
                            </h2>
                            <p className="text-xs text-slate-400 mb-6 leading-relaxed">Swap ETH for $CRYPTO at the current bonding curve price. Early participants receive the best rates.</p>

                            <div className="space-y-8">
                                <div>
                                    <label className="text-[11px] font-bold text-slate-400 block mb-3 uppercase tracking-widest">Buy Amount (ETH)</label>
                                    <div className="relative group">
                                        <input
                                            type="number"
                                            value={buyAmount}
                                            onChange={(e) => setBuyAmount(e.target.value)}
                                            className="w-full bg-slate-50/50 border border-slate-100 p-5 rounded-2xl text-2xl font-black focus:outline-none focus:ring-4 focus:ring-teal-500/10 transition-all text-slate-900"
                                            placeholder="0.01"
                                        />
                                        <span className="absolute right-5 top-1/2 -translate-y-1/2 text-sm font-bold text-slate-300 tracking-tighter">BASE</span>
                                    </div>
                                </div>

                                <div className="bg-slate-50/80 rounded-2xl p-6 border border-slate-100">
                                    <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-3">Est. $CRYPTO</p>
                                    <p className="text-3xl font-black text-slate-900">
                                        {((Number(buyAmount) / (Number(stats.price) || 0.00000001)).toLocaleString(undefined, { maximumFractionDigits: 0 }))}
                                    </p>
                                    <p className="text-[10px] text-slate-400 mt-2 font-medium">Approximate value based on current curve.</p>
                                </div>

                                {/* STATUS FEEDBACK AREA */}
                                {status !== 'IDLE' && status !== 'SUCCESS' && status !== 'FAILED' && (
                                    <div className="bg-teal-50 border border-teal-100 rounded-2xl p-4 flex items-center gap-3">
                                        <div className="w-4 h-4 border-2 border-teal-500 border-t-transparent rounded-full animate-spin"></div>
                                        <p className="text-sm text-teal-700 font-medium">{statusMessage}</p>
                                    </div>
                                )}

                                {status === 'SUCCESS' && (
                                    <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4">
                                        <div className="flex items-center gap-2 mb-2">
                                            <CheckCircle className="w-5 h-5 text-emerald-600" />
                                            <p className="text-sm text-emerald-700 font-bold">{statusMessage}</p>
                                        </div>
                                        {txHash && (
                                            <a
                                                href={`https://basescan.org/tx/${txHash}`}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-xs text-emerald-600 hover:underline flex items-center gap-1"
                                            >
                                                View on Basescan <ExternalLink className="w-3 h-3" />
                                            </a>
                                        )}
                                        <button onClick={resetStatus} className="text-xs text-emerald-500 mt-2 hover:underline">Make another purchase</button>
                                    </div>
                                )}

                                {status === 'FAILED' && (
                                    <div className="bg-red-50 border border-red-200 rounded-2xl p-4">
                                        <div className="flex items-center gap-2 mb-2">
                                            <AlertCircle className="w-5 h-5 text-red-500" />
                                            <p className="text-sm text-red-600 font-medium">{statusMessage}</p>
                                        </div>
                                        <button onClick={resetStatus} className="text-xs text-red-500 hover:underline">Try again</button>
                                    </div>
                                )}

                                {status === 'IDLE' && hasWallet && (
                                    <button
                                        onClick={executeBuy}
                                        className="w-full py-6 rounded-2xl text-lg font-bold transition-all duration-300 transform active:scale-[0.98] bg-slate-950 text-white hover:bg-black shadow-xl shadow-slate-900/20 flex items-center justify-center gap-2"
                                    >
                                        <Wallet className="w-5 h-5" />
                                        Connect Wallet & Buy
                                    </button>
                                )}

                                {/* MOBILE / NO WALLET - Show deep links */}
                                {status === 'IDLE' && !hasWallet && (
                                    <div className="space-y-4">
                                        <p className="text-sm text-slate-600 text-center leading-relaxed">
                                            No wallet extension detected. Open this page in your wallet app:
                                        </p>
                                        <a
                                            href={metamaskDeepLink}
                                            className="w-full py-5 rounded-2xl text-base font-bold bg-orange-500 text-white hover:bg-orange-600 shadow-lg flex items-center justify-center gap-3 transition-all"
                                        >
                                            <img src="https://upload.wikimedia.org/wikipedia/commons/3/36/MetaMask_Fox.svg" className="w-6 h-6" alt="" />
                                            Open in MetaMask
                                        </a>
                                        <a
                                            href={coinbaseDeepLink}
                                            className="w-full py-5 rounded-2xl text-base font-bold bg-blue-600 text-white hover:bg-blue-700 shadow-lg flex items-center justify-center gap-3 transition-all"
                                        >
                                            <img src="https://www.svgrepo.com/show/331345/coinbase-v2.svg" className="w-6 h-6" alt="" />
                                            Open in Coinbase Wallet
                                        </a>
                                        <p className="text-[10px] text-slate-400 text-center">
                                            These links will open the page inside your wallet app where you can complete the purchase.
                                        </p>
                                    </div>
                                )}

                                {(status === 'CONNECTING' || status === 'SWITCHING_CHAIN' || status === 'TX_PENDING') && (
                                    <button
                                        disabled
                                        className="w-full py-6 rounded-2xl text-lg font-bold bg-slate-100 text-slate-400 cursor-wait flex items-center justify-center gap-2"
                                    >
                                        <div className="w-5 h-5 border-2 border-slate-400 border-t-transparent rounded-full animate-spin"></div>
                                        {status === 'CONNECTING' && 'Connecting Wallet...'}
                                        {status === 'SWITCHING_CHAIN' && 'Switching to Base...'}
                                        {status === 'TX_PENDING' && 'Confirming Transaction...'}
                                    </button>
                                )}

                                <div className="flex flex-col gap-3">
                                    <div className="flex justify-between items-center text-[11px] font-bold">
                                        <span className="text-slate-400 flex items-center gap-1.5 uppercase tracking-wider">
                                            <ShieldCheck className="w-3.5 h-3.5" />
                                            Contract
                                        </span>
                                        <a
                                            href={`https://basescan.org/address/${TOKEN_ADDRESS}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-teal-600 hover:underline flex items-center gap-1"
                                        >
                                            Verified on Basescan <ExternalLink className="w-3 h-3" />
                                        </a>
                                    </div>
                                    <div className="flex justify-between items-center text-[11px] font-bold">
                                        <span className="text-slate-400 flex items-center gap-1.5 uppercase tracking-wider">
                                            <Globe className="w-3.5 h-3.5" />
                                            Network
                                        </span>
                                        <span className="text-slate-600">Base Mainnet (8453)</span>
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* TOKEN ALLOCATION BENTO */}
                        <div className="bento-card-luxe !p-6">
                            <div className="flex items-center gap-5 mb-4">
                                <div className="w-16 h-16 shrink-0">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <PieChart>
                                            <Pie
                                                data={[
                                                    { name: 'Dev', value: 80 },
                                                    { name: 'Public', value: 20 }
                                                ]}
                                                cx="50%" cy="50%" innerRadius={20} outerRadius={28} paddingAngle={5} dataKey="value"
                                            >
                                                <Cell fill="#0F172A" />
                                                <Cell fill="#14B8A6" />
                                            </Pie>
                                        </PieChart>
                                    </ResponsiveContainer>
                                </div>
                                <div>
                                    <h4 className="text-sm font-bold uppercase tracking-wider">Token Allocation</h4>
                                    <p className="text-[10px] text-slate-400 mt-0.5">1 Billion $CRYPTO Total Supply</p>
                                </div>
                            </div>
                            <div className="space-y-2 text-xs text-slate-600 font-medium">
                                <div className="flex justify-between items-center">
                                    <span><span className="inline-block w-2 h-2 rounded-full bg-slate-900 mr-2"></span>Developer Treasury</span>
                                    <span className="font-bold text-slate-900">80% (800M)</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span><span className="inline-block w-2 h-2 rounded-full bg-teal-500 mr-2"></span>Public Bonding Curve</span>
                                    <span className="font-bold text-teal-600">20% (200M)</span>
                                </div>
                            </div>
                            <p className="text-[10px] text-slate-400 mt-4 leading-relaxed">The Developer Treasury funds ongoing AI development, marketing, and ecosystem growth. It is not controlled by any individual.</p>
                        </div>

                        {/* CONTRACT ADDRESS SHORTHAND */}
                        <div className="text-center">
                            <p className="text-[10px] font-bold text-slate-300 uppercase tracking-[0.2em] mb-3">Contract Identity</p>
                            <code className="text-[10px] bg-slate-50 text-slate-400 px-4 py-2 rounded-full border border-slate-100 font-mono">
                                {TOKEN_ADDRESS.slice(0, 10)}...{TOKEN_ADDRESS.slice(-10)}
                            </code>
                        </div>
                    </div>
                </div>
            </div>

            <footer className="mt-24 pt-12 border-t border-slate-100 text-center">
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest px-6">
                    Autonomous Launch Interface v5.0.1 // Fully Verifiable On Base Mainnet
                </p>
            </footer>
        </main>
    );
}
