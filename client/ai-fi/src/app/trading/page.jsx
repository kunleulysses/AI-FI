"use client";

import React, { useEffect, useState, useRef } from 'react';
import {
    ComposedChart, Bar, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine
} from 'recharts';

// --- TITAN v6.0: THE LIVING ENGINE ---

// 1. HYDRAULIC CELLS (PULSE ENGINE)
const MetricCell = ({ label, value, delta = null, unit = "" }) => {
    const [flash, setFlash] = useState('');
    const prevValue = useRef(value);

    useEffect(() => {
        if (value > prevValue.current) setFlash('animate-flash-up');
        else if (value < prevValue.current) setFlash('animate-flash-down');

        const t = setTimeout(() => setFlash(''), 500);
        prevValue.current = value;
        return () => clearTimeout(t);
    }, [value]);

    return (
        <div className={`relative flex flex-col justify-between h-full p-2 border-r border-b border-titan-hairline last:border-r-0 hover:bg-titan-surface2/50 transition-colors cursor-crosshair overflow-hidden ${flash}`}>
            <span className="text-[9px] font-sans text-titan-label uppercase tracking-tight font-semibold z-10 relative">{label}</span>
            <div className="flex items-baseline gap-2 mt-1 z-10 relative">
                <span className="text-xl font-mono text-titan-text tracking-tighter tabular-nums">{value}<span className="text-[10px] text-titan-label ml-0.5">{unit}</span></span>
                {delta && (
                    <span className={`text-[10px] font-mono tabular-nums ${delta > 0 ? 'text-signal-up' : delta < 0 ? 'text-signal-down' : 'text-titan-label'}`}>
                        {delta > 0 ? '+' : ''}{delta}%
                    </span>
                )}
            </div>
        </div>
    );
};

// 2. DEPTH LADDER (REAL MARKET QUOTES)
// Replaced "Mock DOM" with "Market Watch" showing real symbols until we get L2 data access
const MarketWatchWidget = ({ items = [] }) => {
    return (
        <div className="flex flex-col h-full text-[9px] font-mono">
            <div className="bg-titan-surface border-b border-titan-hairline px-2 py-1 font-bold text-titan-text uppercase tracking-wider">MARKET PULSE</div>
            <div className="flex-1 overflow-y-auto">
                {items.map(item => (
                    <div key={item.symbol} className="flex justify-between px-2 py-1 border-b border-titan-hairline/50 hover:bg-titan-surface2">
                        <span className="font-bold text-signal-active">{item.symbol}</span>
                        <div className="flex gap-2">
                            <span className="text-titan-text">{parseFloat(item.price).toFixed(2)}</span>
                            <span className={item.change > 0 ? 'text-signal-up' : 'text-signal-down'}>{item.change}%</span>
                        </div>
                    </div>
                ))}
                {items.length === 0 && <div className="p-2 text-titan-label italic">Connecting to feed...</div>}
            </div>
        </div>
    );
};

// 3. LIVING CHART (REAL ACCUMULATOR)
// Fetches real quote every 2s and appends to chart. NO MOCK DATA.
const ActiveChart = ({ symbol = "BTC" }) => {
    const [data, setData] = useState([]);
    const [currentPrice, setCurrentPrice] = useState(0);

    useEffect(() => {
        const fetchTick = async () => {
            try {
                const res = await fetch(`/api/ai-fi/portfolio/chart/${symbol}`);
                if (res.ok) {
                    const json = await res.json();
                    if (json.tick) {
                        setCurrentPrice(json.currentPrice);
                        setData(prev => {
                            const newData = [...prev, {
                                time: new Date(json.tick.time).toLocaleTimeString(),
                                price: json.tick.price,
                                volume: json.tick.volume
                            }];
                            return newData.slice(-60); // Keep last 60 ticks (~2 mins)
                        });
                    }
                }
            } catch (e) { console.error("Chart tick failed", e); }
        };

        fetchTick();
        const interval = setInterval(fetchTick, 2000); // 2s Resolution
        return () => clearInterval(interval);
    }, [symbol]);

    return (
        <div className="w-full h-full relative">
            <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={data} margin={{ top: 5, right: 35, bottom: 5, left: 5 }}>
                    <CartesianGrid strokeDasharray="1 1" stroke="hsl(var(--substrate-grid))" vertical={false} />
                    <YAxis
                        domain={['auto', 'auto']}
                        orientation="right"
                        tick={{ fontSize: 9, fill: 'hsl(var(--text-secondary))' }}
                        axisLine={false}
                        tickLine={false}
                        width={30}
                    />
                    <Tooltip
                        contentStyle={{ backgroundColor: '#111', borderColor: '#333' }}
                        itemStyle={{ fontSize: '10px', fontFamily: 'monospace' }}
                        labelStyle={{ display: 'none' }}
                    />
                    <Area type="monotone" dataKey="price" stroke="hsl(var(--signal-active))" fill="hsl(var(--signal-active)/0.05)" strokeWidth={1.5} dot={false} isAnimationActive={false} />
                    {currentPrice > 0 && (
                        <ReferenceLine y={currentPrice} stroke="hsl(var(--signal-active))" strokeDasharray="3 3" />
                    )}
                </ComposedChart>
            </ResponsiveContainer>

            <div className="absolute top-2 left-2 bg-titan-surface/90 border border-titan-hairline px-2 py-1 shadow-sm backdrop-blur-sm z-10 pointer-events-none">
                <span className="text-[9px] font-bold text-titan-text">{symbol}-USD [REAL]</span>
                <div className="text-xl font-mono text-signal-active">
                    ${currentPrice ? currentPrice.toLocaleString('en-US', { minimumFractionDigits: 2 }) : '---'}
                </div>
            </div>
        </div>
    );
};

// --- MAIN LAYOUT ---
export default function TitanDashboard() {
    const [command, setCommand] = useState('');
    const commandInputRef = useRef(null);
    const [logs, setLogs] = useState([]);
    const [portfolio, setPortfolio] = useState({ totalValue: '---', buyingPower: '---', positions: [] });
    const [marketData, setMarketData] = useState([]);

    // Poll Data Hub
    useEffect(() => {
        const syncData = async () => {
            // 1. Portfolio
            try {
                const res = await fetch('/api/ai-fi/portfolio');
                if (res.ok) {
                    const data = await res.json();
                    setPortfolio({
                        totalValue: parseFloat(data.totalValue).toLocaleString('en-US', { minimumFractionDigits: 2 }),
                        buyingPower: parseFloat(data.buyingPower).toLocaleString('en-US', { minimumFractionDigits: 2 }),
                        positions: data.positions || []
                    });
                }
            } catch (e) { }

            // 2. Market Scan
            try {
                const res = await fetch('/api/ai-fi/portfolio/market');
                if (res.ok) setMarketData(await res.json());
            } catch (e) { }

            // 3. Real Logs (Trading Engine)
            try {
                const res = await fetch('/api/ai-fi/portfolio/logs');
                if (res.ok) {
                    const realLogs = await res.json();
                    setLogs(realLogs.reverse().slice(0, 50));
                }
            } catch (e) { }
        };

        syncData();
        const interval = setInterval(syncData, 5000); // 5s Sync
        return () => clearInterval(interval);
    }, []);

    const handleCommand = (e) => {
        e.preventDefault();
        setCommand('');
        // Logic to send command to backend would go here
    };

    return (
        <main className="h-screen w-screen bg-titan-substrate text-titan-text font-sans overflow-hidden flex flex-col cursor-default">
            {/* HEADER */}
            <header className="h-8 shrink-0 bg-titan-surface border-b border-titan-hairline flex items-center justify-between px-2">
                <div className="flex items-center gap-4">
                    <span className="text-[10px] font-bold tracking-tight uppercase">AI-FI <span className="text-titan-label font-normal">/ TITAN v8.0</span></span>
                    <span className="text-[10px] font-mono text-signal-up flex items-center gap-1 animate-pulse">
                        <span className="w-1.5 h-1.5 bg-signal-up rounded-sm" /> LIVE FEED
                    </span>
                </div>
                {/* Real Ticker (from Market Data) */}
                <div className="flex-1 overflow-hidden mx-8 relative mask-linear">
                    <div className="flex gap-8 whitespace-nowrap text-[9px] font-mono animate-marquee">
                        {marketData.length > 0 ? marketData.map(m => (
                            <span key={m.symbol}>{m.symbol} <span className={m.change > 0 ? 'text-signal-up' : 'text-signal-down'}>{m.price} ({m.change || 0}%)</span></span>
                        )) : <span>CONNECTING TO EXCHANGE...</span>}
                    </div>
                </div>
            </header>

            {/* MAIN GRID */}
            <div className="flex-1 grid grid-cols-12 grid-rows-12">

                {/* LEFT: SCANNER (Cols 1-2) */}
                <div className="col-span-2 row-span-12 border-r border-titan-hairline bg-titan-surface flex flex-col">
                    <div className="px-2 py-1 bg-titan-surface2 border-b border-titan-hairline h-6 shrink-0 flex items-center justify-between">
                        <span className="text-[9px] font-bold text-titan-text">POSITIONS (REAL)</span>
                    </div>
                    {portfolio.positions.length > 0 ? portfolio.positions.map(p => (
                        <div key={p.instrument.symbol} className="flex justify-between p-1.5 border-b border-titan-hairline hover:bg-titan-surface2/50 cursor-pointer group text-[9px] font-mono">
                            <span className="font-bold text-signal-active group-hover:underline">{p.instrument.symbol}</span>
                            <div className="flex gap-2 text-right">
                                <span>{parseFloat(p.quantity).toFixed(2)}</span>
                                <span className={parseFloat(p.unrealizedProfitLoss) >= 0 ? 'text-signal-up' : 'text-signal-down'}>
                                    {parseFloat(p.unrealizedProfitLoss) >= 0 ? '+' : ''}{parseFloat(p.unrealizedProfitLoss).toFixed(2)}
                                </span>
                            </div>
                        </div>
                    )) : (
                        <div className="p-2 text-[9px] text-titan-label italic">No positions found.</div>
                    )}

                    <div className="mt-auto">
                        {/* Using MarketWidget for Scanner */}
                        <MarketWatchWidget items={marketData.slice(0, 5)} />
                    </div>
                </div>

                {/* CENTER: CHART (Cols 3-10, Rows 1-8) */}
                <div className="col-span-8 row-span-8 border-b border-r border-titan-hairline bg-white relative">
                    <ActiveChart symbol="BTC" />
                </div>

                {/* RIGHT: DOM (Cols 11-12, Rows 1-8) */}
                <div className="col-span-2 row-span-8 border-b border-titan-hairline bg-titan-surface">
                    {/* Using Market Data for Right Panel too */}
                    <MarketWatchWidget items={marketData.slice(5)} />
                </div>

                {/* BOTTOM: TELEMETRY & LOGS (Cols 3-12, Rows 9-12) */}
                <div className="col-span-10 row-span-4 bg-titan-surface flex">
                    {/* Telemetry Grid */}
                    <div className="w-64 border-r border-titan-hairline grid grid-cols-2 grid-rows-2">
                        <MetricCell label="TOTAL EQUITY" value={portfolio.totalValue} unit="$" />
                        <MetricCell label="BUYING POWER" value={portfolio.buyingPower} unit="$" />
                        <MetricCell label="Active Agents" value="4" unit="RUNNING" />
                        <MetricCell label="Threshold" value="40" unit="%" />
                    </div>

                    {/* Console (Real Logs) */}
                    <div className="flex-1 flex flex-col font-mono text-[9px] bg-titan-surface">
                        <div className="flex-1 overflow-y-auto p-1 scrollbar-hide">
                            {logs.length > 0 ? logs.map((log, i) => (
                                <div key={i} className="flex gap-2 py-0.5 hover:bg-titan-surface2/50">
                                    <span className="text-titan-label opacity-50">{log.timestamp ? log.timestamp.split('T')[1].split('.')[0] : ''}</span>
                                    <span className={`font-bold w-12 text-center text-titan-text`}>{log.type}</span>
                                    <span className="text-titan-text truncate">{log.symbol} {log.side} {log.size} {JSON.stringify(log.result)}</span>
                                </div>
                            )) : <div className="p-2 italic text-titan-label">Waiting for Trade Engine execution...</div>}
                        </div>
                        <div className="h-8 border-t border-titan-hairline flex items-center px-2 bg-titan-surface2/20">
                            <span className="text-titan-label mr-2">{'>'}</span>
                            <form onSubmit={handleCommand} className="flex-1">
                                <input
                                    ref={commandInputRef}
                                    type="text"
                                    className="w-full bg-transparent outline-none uppercase text-titan-text placeholder:text-titan-label/30"
                                    placeholder="COMMAND ACCESS RESTRICTED TO AUTONOMOUS ENGINE"
                                    value={command}
                                    onChange={e => setCommand(e.target.value)}
                                    disabled
                                />
                            </form>
                        </div>
                    </div>
                </div>

            </div>
        </main>
    );
}
