'use client';

import { useState, useEffect } from 'react';

interface FinancialSummary {
    totalRevenue: number;
    totalExpenses: number;
    netIncome: number;
    grossMargin: string;
}

interface TopProduct {
    name: string;
    quantity: number;
    revenue: number;
}

export default function ExecutiveDashboard() {
    const [financials, setFinancials] = useState<FinancialSummary | null>(null);
    const [topProducts, setTopProducts] = useState<TopProduct[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchExecutiveData();
        const interval = setInterval(fetchExecutiveData, 300000); // Refresh every 5 min
        return () => clearInterval(interval);
    }, []);

    async function fetchExecutiveData() {
        try {
            const response = await fetch('/api/ai-fi/executive/summary');
            if (response.ok) {
                const data = await response.json();
                setFinancials(data.financials);
                setTopProducts(data.topProducts);
            } else {
                // Mock data for demo
                setFinancials({
                    totalRevenue: 215000,
                    totalExpenses: 154500,
                    netIncome: 60500,
                    grossMargin: '55.8%'
                });
                setTopProducts([
                    { name: 'OG Kush - 1/8oz', quantity: 245, revenue: 11025 },
                    { name: 'Blue Dream Cart', quantity: 180, revenue: 7200 },
                    { name: 'Pre-Roll Pack (5ct)', quantity: 120, revenue: 4200 },
                    { name: 'Gummy Edibles', quantity: 95, revenue: 2850 },
                    { name: 'Wellness Tincture', quantity: 60, revenue: 2400 }
                ]);
            }
            setLoading(false);
        } catch (err) {
            setLoading(false);
        }
    }

    const formatCurrency = (value: number) =>
        new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);

    if (loading) {
        return (
            <div className="min-h-screen bg-black text-white flex items-center justify-center">
                <div className="animate-pulse text-xl">Loading Executive Dashboard...</div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white p-8">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                        📊 Executive Dashboard
                    </h1>
                    <p className="text-gray-400 mt-1">Business Performance Overview</p>
                </div>

                {/* KPI Cards */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                    <div className="bg-gradient-to-br from-green-500/20 to-green-600/10 rounded-xl border border-green-500/30 p-6">
                        <div className="text-sm text-gray-400 mb-1">Total Revenue</div>
                        <div className="text-3xl font-bold text-green-400">
                            {formatCurrency(financials?.totalRevenue || 0)}
                        </div>
                        <div className="text-xs text-green-400/60 mt-2">↑ 12% from last month</div>
                    </div>

                    <div className="bg-gradient-to-br from-red-500/20 to-red-600/10 rounded-xl border border-red-500/30 p-6">
                        <div className="text-sm text-gray-400 mb-1">Total Expenses</div>
                        <div className="text-3xl font-bold text-red-400">
                            {formatCurrency(financials?.totalExpenses || 0)}
                        </div>
                        <div className="text-xs text-red-400/60 mt-2">↓ 3% from last month</div>
                    </div>

                    <div className="bg-gradient-to-br from-blue-500/20 to-blue-600/10 rounded-xl border border-blue-500/30 p-6">
                        <div className="text-sm text-gray-400 mb-1">Net Income</div>
                        <div className="text-3xl font-bold text-blue-400">
                            {formatCurrency(financials?.netIncome || 0)}
                        </div>
                        <div className="text-xs text-blue-400/60 mt-2">↑ 28% from last month</div>
                    </div>

                    <div className="bg-gradient-to-br from-purple-500/20 to-purple-600/10 rounded-xl border border-purple-500/30 p-6">
                        <div className="text-sm text-gray-400 mb-1">Gross Margin</div>
                        <div className="text-3xl font-bold text-purple-400">
                            {financials?.grossMargin || '--'}
                        </div>
                        <div className="text-xs text-purple-400/60 mt-2">Industry avg: 48%</div>
                    </div>
                </div>

                {/* Charts Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                    {/* Revenue Trend */}
                    <div className="bg-gray-800/50 rounded-xl border border-gray-700 p-6">
                        <h2 className="text-lg font-semibold mb-4">Revenue Trend (30 Days)</h2>
                        <div className="h-48 flex items-end justify-between gap-1">
                            {[65, 72, 68, 85, 90, 78, 95, 88, 92, 100, 98, 105, 112, 108].map((value, i) => (
                                <div key={i} className="flex-1 flex flex-col items-center gap-1">
                                    <div
                                        className="w-full bg-gradient-to-t from-blue-600 to-blue-400 rounded-t"
                                        style={{ height: `${value}%` }}
                                    ></div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Category Breakdown */}
                    <div className="bg-gray-800/50 rounded-xl border border-gray-700 p-6">
                        <h2 className="text-lg font-semibold mb-4">Sales by Category</h2>
                        <div className="space-y-4">
                            {[
                                { name: 'Flower', percent: 58, color: 'bg-green-500' },
                                { name: 'Vape', percent: 21, color: 'bg-blue-500' },
                                { name: 'Edibles', percent: 13, color: 'bg-purple-500' },
                                { name: 'Pre-Rolls', percent: 5, color: 'bg-yellow-500' },
                                { name: 'Other', percent: 3, color: 'bg-gray-500' }
                            ].map((cat) => (
                                <div key={cat.name} className="space-y-1">
                                    <div className="flex justify-between text-sm">
                                        <span>{cat.name}</span>
                                        <span className="text-gray-400">{cat.percent}%</span>
                                    </div>
                                    <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                                        <div className={`h-full ${cat.color} rounded-full`} style={{ width: `${cat.percent}%` }}></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Top Products */}
                <div className="bg-gray-800/50 rounded-xl border border-gray-700 p-6">
                    <h2 className="text-lg font-semibold mb-4">Top Selling Products</h2>
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="text-left text-gray-400 text-sm border-b border-gray-700">
                                    <th className="pb-3">Rank</th>
                                    <th className="pb-3">Product</th>
                                    <th className="pb-3 text-right">Units Sold</th>
                                    <th className="pb-3 text-right">Revenue</th>
                                </tr>
                            </thead>
                            <tbody>
                                {topProducts.map((product, i) => (
                                    <tr key={product.name} className="border-b border-gray-700/50 last:border-0">
                                        <td className="py-3">
                                            <span className={`w-6 h-6 rounded-full inline-flex items-center justify-center text-sm ${i === 0 ? 'bg-yellow-500/20 text-yellow-400' :
                                                    i === 1 ? 'bg-gray-400/20 text-gray-300' :
                                                        i === 2 ? 'bg-orange-500/20 text-orange-400' :
                                                            'bg-gray-600/20 text-gray-400'
                                                }`}>
                                                {i + 1}
                                            </span>
                                        </td>
                                        <td className="py-3 font-medium">{product.name}</td>
                                        <td className="py-3 text-right text-gray-300">{product.quantity}</td>
                                        <td className="py-3 text-right text-green-400">{formatCurrency(product.revenue)}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}
