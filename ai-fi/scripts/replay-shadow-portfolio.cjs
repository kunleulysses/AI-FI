#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');

const DEFAULT_INPUT = path.join(__dirname, '../logs/shadow_portfolio.json');

const args = process.argv.slice(2);
const inputArg = args.find(arg => !arg.startsWith('--'));
const inputPath = path.isAbsolute(inputArg || DEFAULT_INPUT)
    ? (inputArg || DEFAULT_INPUT)
    : path.resolve(process.cwd(), inputArg || DEFAULT_INPUT);

const write = args.includes('--write');
const outputIndex = args.indexOf('--output');
const outputArg = outputIndex !== -1 ? args[outputIndex + 1] : null;

let outputPath = outputArg
    ? (path.isAbsolute(outputArg) ? outputArg : path.resolve(process.cwd(), outputArg))
    : null;

if (!outputPath) {
    if (write) {
        outputPath = inputPath;
    } else if (inputPath.endsWith('.json')) {
        outputPath = inputPath.replace(/\.json$/, '.replayed.json');
    } else {
        outputPath = `${inputPath}.replayed.json`;
    }
}

const firstNumber = (...values) => {
    for (const value of values) {
        if (value === null || value === undefined) continue;
        const num = Number(value);
        if (Number.isFinite(num)) return num;
    }
    return undefined;
};

const toTimestamp = (value, fallback) => {
    const parsed = Date.parse(value);
    return Number.isFinite(parsed) ? parsed : fallback;
};

const data = JSON.parse(fs.readFileSync(inputPath, 'utf8'));
const trades = Array.isArray(data.trades)
    ? data.trades
    : (Array.isArray(data.tradeHistory) ? data.tradeHistory : []);

const startingCapital = firstNumber(data?.portfolio?.startingCapital, 2000) || 2000;
let cash = startingCapital;
let peakValue = startingCapital;
let currentValue = startingCapital;

const positions = new Map();
const wins = [];
const losses = [];
const symbolStats = new Map();
const metrics = {
    totalTrades: 0,
    winningTrades: 0,
    losingTrades: 0,
    totalProfit: 0,
    totalFees: 0,
    totalSlippage: 0,
    maxDrawdown: 0,
    sharpeRatio: firstNumber(data?.metrics?.sharpeRatio, 0) || 0,
    startDate: data?.metrics?.startDate
        ? new Date(data.metrics.startDate)
        : new Date()
};

const replayedTrades = trades
    .map((trade, index) => ({ trade: { ...trade }, index }))
    .sort((a, b) => toTimestamp(a.trade.timestamp, a.index) - toTimestamp(b.trade.timestamp, b.index))
    .map(({ trade }) => trade);

for (const trade of replayedTrades) {
    const action = (trade.action || '').toUpperCase();
    const symbol = trade.symbol;

    if (action !== 'BUY' && action !== 'SELL') {
        continue;
    }

    const slippage = firstNumber(trade.slippage, 0) || 0;
    const commission = firstNumber(trade.commission, 0) || 0;
    const price = firstNumber(trade.price, 0) || 0;
    if (symbol && price > 0) {
        const stats = symbolStats.get(symbol) || {
            symbol,
            trades: 0,
            firstPrice: price,
            lastPrice: price,
            firstTimestamp: trade.timestamp,
            lastTimestamp: trade.timestamp
        };
        stats.trades += 1;
        stats.lastPrice = price;
        stats.lastTimestamp = trade.timestamp || stats.lastTimestamp;
        if (!stats.firstTimestamp && trade.timestamp) stats.firstTimestamp = trade.timestamp;
        symbolStats.set(symbol, stats);
    }

    let grossAmount = firstNumber(trade.grossAmount);
    let netAmount = firstNumber(trade.netAmount);

    if (action === 'BUY') {
        if (grossAmount === undefined) grossAmount = firstNumber(trade.amount, 0) || 0;
        if (netAmount === undefined) netAmount = grossAmount - slippage - commission;
    } else {
        if (grossAmount === undefined) {
            const amount = firstNumber(trade.amount);
            if (amount !== undefined) {
                grossAmount = amount + slippage + commission;
            } else if (price > 0 && trade.shares) {
                grossAmount = Number(trade.shares) * price;
            } else {
                grossAmount = 0;
            }
        }
        if (netAmount === undefined) netAmount = firstNumber(trade.amount, grossAmount - slippage - commission) || 0;
    }

    let shares = firstNumber(trade.shares);
    if (shares === undefined && price > 0) {
        const baseAmount = action === 'SELL' ? grossAmount : netAmount;
        shares = baseAmount / price;
    }
    if (!Number.isFinite(shares)) shares = 0;

    metrics.totalFees += commission;
    metrics.totalSlippage += slippage;
    metrics.totalTrades += 1;

    if (action === 'BUY') {
        cash -= grossAmount;
        const existing = positions.get(symbol) || { shares: 0, avgPrice: 0, peakPrice: 0, costBasis: 0, clustersSold: [] };
        const newShares = existing.shares + shares;
        const newCostBasis = (existing.costBasis || 0) + grossAmount;

        existing.shares = newShares;
        existing.costBasis = newCostBasis;
        existing.avgPrice = newShares > 0 ? newCostBasis / newShares : 0;
        existing.peakPrice = Math.max(existing.peakPrice || 0, price || 0);
        positions.set(symbol, existing);

        trade.grossAmount = grossAmount;
        trade.netAmount = netAmount;
        trade.cashDelta = -grossAmount;
        trade.costBasisDelta = grossAmount;
        trade.costBasisAfter = newCostBasis;
        trade.shares = shares;
    } else {
        const position = positions.get(symbol);
        if (!position || position.shares <= 0 || shares <= 0) {
            trade.replayError = 'NO_POSITION';
            continue;
        }

        const actualShares = Math.min(shares, position.shares);
        const costBasisDelta = actualShares * position.avgPrice;
        const profit = netAmount - costBasisDelta;

        cash += netAmount;
        position.shares -= actualShares;
        position.costBasis = Math.max(0, (position.costBasis || 0) - costBasisDelta);

        if (position.shares <= 0) {
            positions.delete(symbol);
        } else {
            position.avgPrice = position.costBasis / position.shares;
            positions.set(symbol, position);
        }

        trade.grossAmount = grossAmount;
        trade.netAmount = netAmount;
        trade.cashDelta = netAmount;
        trade.costBasisDelta = costBasisDelta;
        trade.costBasisAfter = position.shares > 0 ? position.costBasis : 0;
        trade.shares = actualShares;
        trade.profit = profit;
        trade.profitPercent = costBasisDelta > 0 ? (profit / costBasisDelta) * 100 : 0;

        if (profit > 0) metrics.winningTrades += 1;
        else metrics.losingTrades += 1;
        metrics.totalProfit += profit;
        if (profit > 0) wins.push(profit);
        else if (profit < 0) losses.push(profit);
    }

    const positionsValue = Array.from(positions.values())
        .reduce((sum, pos) => sum + (pos.shares * pos.avgPrice), 0);
    currentValue = (typeof trade.equity === 'number') ? trade.equity : (cash + positionsValue);
    peakValue = Math.max(peakValue, currentValue);
    const drawdown = peakValue > 0 ? (peakValue - currentValue) / peakValue : 0;
    metrics.maxDrawdown = Math.max(metrics.maxDrawdown, drawdown);

    if (trade.equity === undefined) {
        trade.equity = currentValue;
    }
}

const firstTradeTime = replayedTrades.length > 0 ? replayedTrades[0].timestamp : null;
const lastTradeTime = replayedTrades.length > 0 ? replayedTrades[replayedTrades.length - 1].timestamp : null;
const startTimestamp = toTimestamp(metrics.startDate || firstTradeTime, Date.now());
const endTimestamp = toTimestamp(lastTradeTime, startTimestamp);
const durationDays = startTimestamp ? ((endTimestamp - startTimestamp) / (1000 * 60 * 60 * 24)) : 0;

const totalReturnPct = startingCapital > 0 ? ((currentValue - startingCapital) / startingCapital) * 100 : 0;
const winRate = (metrics.winningTrades + metrics.losingTrades) > 0
    ? (metrics.winningTrades / (metrics.winningTrades + metrics.losingTrades)) * 100
    : 0;
const avgWin = wins.length > 0 ? (wins.reduce((sum, v) => sum + v, 0) / wins.length) : 0;
const avgLoss = losses.length > 0 ? (losses.reduce((sum, v) => sum + v, 0) / losses.length) : 0;
const grossProfit = wins.reduce((sum, v) => sum + v, 0);
const grossLoss = losses.reduce((sum, v) => sum + Math.abs(v), 0);
const profitFactor = grossLoss > 0 ? (grossProfit / grossLoss) : null;
const expectancy = (winRate / 100) * avgWin + (1 - (winRate / 100)) * avgLoss;
const cagr = durationDays > 0
    ? ((Math.pow(1 + (totalReturnPct / 100), 365 / durationDays) - 1) * 100)
    : 0;

let benchmarkSymbol = null;
let benchmarkReturnPct = null;
let benchmarkFirstPrice = null;
let benchmarkLastPrice = null;
const sortedSymbols = Array.from(symbolStats.values()).sort((a, b) => b.trades - a.trades);
if (sortedSymbols.length > 0) {
    const top = sortedSymbols[0];
    benchmarkSymbol = top.symbol;
    benchmarkFirstPrice = top.firstPrice;
    benchmarkLastPrice = top.lastPrice;
    if (benchmarkFirstPrice > 0 && benchmarkLastPrice > 0) {
        benchmarkReturnPct = ((benchmarkLastPrice - benchmarkFirstPrice) / benchmarkFirstPrice) * 100;
    }
}

const report = {
    asOf: new Date().toISOString(),
    durationDays: Number.isFinite(durationDays) ? Number(durationDays.toFixed(2)) : 0,
    totalReturnPct: Number.isFinite(totalReturnPct) ? Number(totalReturnPct.toFixed(2)) : 0,
    realizedPL: Number(metrics.totalProfit.toFixed(2)),
    winRatePct: Number(winRate.toFixed(2)),
    avgWin: Number(avgWin.toFixed(2)),
    avgLoss: Number(avgLoss.toFixed(2)),
    profitFactor: profitFactor === null ? null : Number(profitFactor.toFixed(2)),
    expectancy: Number(expectancy.toFixed(2)),
    maxDrawdownPct: Number((metrics.maxDrawdown * 100).toFixed(2)),
    cagrPct: Number.isFinite(cagr) ? Number(cagr.toFixed(2)) : 0,
    benchmarks: {
        cashHoldReturnPct: 0,
        proxySymbol: benchmarkSymbol,
        proxySymbolFirstPrice: benchmarkFirstPrice,
        proxySymbolLastPrice: benchmarkLastPrice,
        proxySymbolReturnPct: benchmarkReturnPct === null ? null : Number(benchmarkReturnPct.toFixed(2)),
        alphaVsProxyPct: benchmarkReturnPct === null ? null : Number((totalReturnPct - benchmarkReturnPct).toFixed(2)),
        note: 'Proxy benchmark uses first/last trade prices for the most-traded symbol.'
    }
};

const output = {
    ...data,
    portfolio: {
        startingCapital,
        currentValue,
        cash,
        positions: Array.from(positions.entries()),
        peakValue
    },
    metrics: {
        ...metrics,
        startDate: metrics.startDate instanceof Date ? metrics.startDate.toISOString() : metrics.startDate
    },
    trades: replayedTrades,
    report,
    replayedAt: new Date().toISOString()
};

fs.writeFileSync(outputPath, JSON.stringify(output, null, 2));

console.log(`Replayed ${replayedTrades.length} trades`);
console.log(`Input:  ${inputPath}`);
console.log(`Output: ${outputPath}`);
console.log(`Realized P&L: ${metrics.totalProfit.toFixed(2)} | Trades: ${metrics.totalTrades}`);
console.log(`Report: Return ${report.totalReturnPct.toFixed(2)}% | WinRate ${report.winRatePct.toFixed(2)}% | Proxy ${report.benchmarks.proxySymbol || 'N/A'}`);
