'use client';

import React, { useState } from 'react';
import { ShellLayout } from '@/components/ShellLayout';
import { FileText, CheckCircle, Loader2, BrainCircuit } from 'lucide-react';

export default function MeetingPrepPage() {
    const [formData, setFormData] = useState({
        companyName: '',
        website: '',
        competitorUrl: '',
        industry: '',
        mainContact: '',
        stakeholders: '',
        interactionHistory: '',
        competitiveLandscape: '',
        meetingGoal: '',
        desiredOutcomes: '',
        challenges: '',
        budget: '',
        notes: '',
        userEmail: 'user@example.com',
        // Business metrics
        yearlyCosts: '',
        monthlyClientGain: '',
        monthlyRevenue: '',
        yearlyRevenue: '',
        businessAge: ''
    });

    const [status, setStatus] = useState<'idle' | 'processing' | 'success' | 'error'>('idle');
    const [message, setMessage] = useState('');
    const [responseData, setResponseData] = useState<any>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('processing');
        setMessage('AI-Fi is analyzing strategic context...');

        try {
            const response = await fetch('/api/meeting-prep', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            const data = await response.json();

            if (response.ok) {
                setResponseData(data.data);
                setStatus('success');
                setMessage('Strategic Briefing has been deployed to your inbox.');
            } else {
                throw new Error(data.error || 'Failed to generate briefing');
            }
        } catch (error: any) {
            setStatus('error');
            setMessage(error.message);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    return (
        <ShellLayout>
            <div className="max-w-4xl mx-auto py-12 md:py-20 px-4">

                {/* Header */}
                <div className="mb-12 text-center">
                    {/* Logo */}
                    <div className="mb-8">
                        <img
                            src="/logo.png"
                            alt="AI-Fi"
                            className="h-16 w-auto mx-auto"
                        />
                    </div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-xs font-medium mb-6 uppercase tracking-wider">
                        <BrainCircuit className="w-3 h-3" />
                        Autonomous Strategy Engine
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight mb-4">
                        Strategic Meeting Prep
                    </h1>
                    <p className="text-lg text-slate-500 max-w-xl mx-auto">
                        Help us prepare for our meeting by sharing some context about your company and goals.
                    </p>
                </div>

                {/* State: Success */}
                {status === 'success' && (
                    <div className="bg-white border border-slate-200 rounded-2xl p-8 text-left animate-fade-in shadow-xl">
                        <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6">
                            <BrainCircuit className="w-8 h-8" />
                        </div>
                        <h2 className="text-3xl font-bold text-slate-900 mb-2">Strategic Intelligence Generated</h2>
                        <p className="text-slate-600 mb-8">
                            AI-Fi has analyzed your business context and assigned your cryptographic identity.
                        </p>

                        {/* Result Card */}
                        <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 mb-8 font-mono text-sm space-y-4">
                            <div className="flex justify-between items-center border-b border-slate-200 pb-2">
                                <span className="text-slate-500 uppercase tracking-widest text-xs font-bold">Identity Protocol</span>
                                <span className="text-[var(--teal-2)] font-bold">SIGIL_ASSIGNED</span>
                            </div>
                            <div>
                                <div className="text-slate-400 text-xs mb-1">SIGIL DNA (Cryptographic Syntax)</div>
                                <div className="text-slate-900 font-bold break-all bg-white p-3 rounded border border-slate-200">
                                    {responseData?.sigilDna || "NebulaProtocol::v1.0::[ENCRYPTED]"}
                                </div>
                            </div>
                            <div>
                                <div className="text-slate-400 text-xs mb-1">STRATEGIC DIRECTIVE</div>
                                <div className="text-slate-800 italic">
                                    "{responseData?.strategy?.subject || "Optimization strategy dispatched."}"
                                </div>
                            </div>
                            {/* Spiral Memory Status */}
                            <div className="border-t border-slate-200 pt-4 mt-4">
                                <div className="flex justify-between items-center">
                                    <span className="text-slate-500 uppercase tracking-widest text-xs font-bold">Spiral Memory</span>
                                    <span className={`font-bold text-xs ${responseData?.spiralMemory?.stored ? 'text-green-600' : 'text-amber-500'}`}>
                                        {responseData?.spiralMemory?.stored ? '✓ PERSISTED' : '⚠ NOT STORED'}
                                    </span>
                                </div>
                                {responseData?.spiralMemory?.memoryId && (
                                    <div className="text-slate-400 text-xs mt-2 truncate">
                                        Memory ID: {responseData.spiralMemory.memoryId}
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <a href="/dashboard" className="flex-1 text-center px-6 py-3 bg-slate-900 text-white font-medium rounded-lg hover:bg-slate-800 transition-colors shadow-lg shadow-slate-900/10">
                                Proceed to Dashboard
                            </a>
                        </div>
                    </div>
                )}

                {/* State: Processing */}
                {status === 'processing' && (
                    <div className="bg-slate-50 border border-slate-200 rounded-2xl p-12 text-center animate-pulse">
                        <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                            <Loader2 className="w-8 h-8 animate-spin" />
                        </div>
                        <h2 className="text-2xl font-bold text-slate-900 mb-4">AI-Fi is Thinking...</h2>
                        <div className="space-y-2 text-slate-500 font-mono text-sm">
                            <p>Connecting to Adaptive Strategy Optimizer...</p>
                            {formData.website && <p className="text-blue-600">Analyzing External Intelligence...</p>}
                            {formData.competitiveLandscape && <p className="text-purple-600">Querying Market Intelligence Grid...</p>}
                            <p>Pre-computing Strategic Implications...</p>
                            <p>Synthesizing Phi-Layout Briefing...</p>
                        </div>
                    </div>
                )}

                {/* State: Idle / Error - Form */}
                {(status === 'idle' || status === 'error') && (
                    <form onSubmit={handleSubmit} className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm">

                        {status === 'error' && (
                            <div className="mb-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                                {message}
                            </div>
                        )}

                        {/* Section: Company Info */}
                        <div className="mb-8">
                            <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4 border-b pb-2">Company Information</h3>
                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-slate-700">Company Name <span className="text-red-500">*</span></label>
                                    <input
                                        required
                                        name="companyName"
                                        value={formData.companyName}
                                        onChange={handleChange}
                                        placeholder="e.g. Acme Corp"
                                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all placeholder:text-slate-400 text-slate-900"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-slate-700">Industry / Sector</label>
                                    <select
                                        name="industry"
                                        value={formData.industry}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all text-slate-900 bg-white"
                                    >
                                        <option value="">Select Industry...</option>
                                        <option value="cannabis">Cannabis (Metrc Compliance)</option>
                                        <option value="fintech">FinTech / Financial Services</option>
                                        <option value="healthcare">Healthcare / Life Sciences</option>
                                        <option value="saas">SaaS / Technology</option>
                                        <option value="retail">Retail / E-Commerce</option>
                                        <option value="manufacturing">Manufacturing</option>
                                        <option value="legal">Legal / Professional Services</option>
                                        <option value="media">Media / Entertainment</option>
                                        <option value="government">Government / Public Sector</option>
                                        <option value="other">Other</option>
                                    </select>
                                </div>
                                <div className="space-y-2 md:col-span-2">
                                    <label className="text-sm font-medium text-slate-700">Context URL (News / Company Page)</label>
                                    <input
                                        name="website"
                                        value={formData.website}
                                        onChange={handleChange}
                                        placeholder="e.g. https://techcrunch.com/article-about-company"
                                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all placeholder:text-slate-400 text-slate-900"
                                    />
                                </div>
                                <div className="space-y-2 md:col-span-2">
                                    <label className="text-sm font-medium text-slate-700">Competitor URL (Top Performer to Analyze)</label>
                                    <input
                                        name="competitorUrl"
                                        value={formData.competitorUrl}
                                        onChange={handleChange}
                                        placeholder="e.g. https://competitor.com - We will analyze their strategy."
                                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all placeholder:text-slate-400 text-slate-900"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Section: People */}
                        <div className="mb-8">
                            <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4 border-b pb-2">Key People</h3>
                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-slate-700">Main Contact</label>
                                    <input
                                        name="mainContact"
                                        value={formData.mainContact}
                                        onChange={handleChange}
                                        placeholder="e.g. Jane Doe, CTO"
                                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all placeholder:text-slate-400 text-slate-900"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-slate-700">Key Stakeholders / Decision Makers</label>
                                    <input
                                        name="stakeholders"
                                        value={formData.stakeholders}
                                        onChange={handleChange}
                                        placeholder="e.g. CEO, CFO, VP of Engineering"
                                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all placeholder:text-slate-400 text-slate-900"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Section: Strategic Context */}
                        <div className="mb-8">
                            <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4 border-b pb-2">Strategic Context</h3>
                            <div className="grid gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-slate-700">Meeting Goal <span className="text-red-500">*</span></label>
                                    <input
                                        required
                                        name="meetingGoal"
                                        value={formData.meetingGoal}
                                        onChange={handleChange}
                                        placeholder="e.g. Discuss Q4 strategy and upsell AI features"
                                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all placeholder:text-slate-400 text-slate-900"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-slate-700">Desired Outcome Metrics <span className="text-red-500">*</span></label>
                                    <input
                                        required
                                        name="desiredOutcomes"
                                        value={formData.desiredOutcomes}
                                        onChange={handleChange}
                                        placeholder="e.g. Secure 15% market share increase, Reduce costs by 10%"
                                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all placeholder:text-slate-400 text-slate-900"
                                    />
                                </div>
                                <div className="grid md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-slate-700">Current Challenges / Pain Points</label>
                                        <textarea
                                            name="challenges"
                                            value={formData.challenges}
                                            onChange={handleChange}
                                            rows={3}
                                            placeholder="What problems are they facing?"
                                            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all placeholder:text-slate-400 text-slate-900 resize-none"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-slate-700">Competitive Landscape</label>
                                        <textarea
                                            name="competitiveLandscape"
                                            value={formData.competitiveLandscape}
                                            onChange={handleChange}
                                            rows={3}
                                            placeholder="Key competitors, market position..."
                                            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all placeholder:text-slate-400 text-slate-900 resize-none"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Section: Business Metrics */}
                        <div className="mb-8">
                            <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4 border-b pb-2">Business Metrics</h3>
                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-slate-700">How Much Do You Pay in Expenses Per Year?</label>
                                    <input
                                        name="yearlyCosts"
                                        value={formData.yearlyCosts}
                                        onChange={handleChange}
                                        placeholder="e.g. $500K, $2M"
                                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all placeholder:text-slate-400 text-slate-900"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-slate-700">How Many New Clients Do You Get Per Month?</label>
                                    <input
                                        name="monthlyClientGain"
                                        value={formData.monthlyClientGain}
                                        onChange={handleChange}
                                        placeholder="e.g. 5, 10-15, 50+"
                                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all placeholder:text-slate-400 text-slate-900"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-slate-700">How Much Do You Make Per Month?</label>
                                    <input
                                        name="monthlyRevenue"
                                        value={formData.monthlyRevenue}
                                        onChange={handleChange}
                                        placeholder="e.g. $50K, $200K"
                                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all placeholder:text-slate-400 text-slate-900"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-slate-700">How Much Do You Make Per Year?</label>
                                    <input
                                        name="yearlyRevenue"
                                        value={formData.yearlyRevenue}
                                        onChange={handleChange}
                                        placeholder="e.g. $500K, $2M, $10M+"
                                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all placeholder:text-slate-400 text-slate-900"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-slate-700">How Long in Business</label>
                                    <select
                                        name="businessAge"
                                        value={formData.businessAge}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all text-slate-900 bg-white"
                                    >
                                        <option value="">Select...</option>
                                        <option value="<1 year">Less than 1 year</option>
                                        <option value="1-2 years">1-2 years</option>
                                        <option value="3-5 years">3-5 years</option>
                                        <option value="5-10 years">5-10 years</option>
                                        <option value="10+ years">10+ years</option>
                                    </select>
                                </div>
                            </div>
                        </div>

                        {/* Section: History & Budget */}
                        <div className="mb-8">
                            <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4 border-b pb-2">Additional Intel</h3>
                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-slate-700">Recent Interactions / History</label>
                                    <textarea
                                        name="interactionHistory"
                                        value={formData.interactionHistory}
                                        onChange={handleChange}
                                        rows={3}
                                        placeholder="Past meetings, deals, communications..."
                                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all placeholder:text-slate-400 text-slate-900 resize-none"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-slate-700">Budgetary Considerations</label>
                                    <input
                                        name="budget"
                                        value={formData.budget}
                                        onChange={handleChange}
                                        placeholder="e.g. $50K-$100K range, or 'TBD'"
                                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all placeholder:text-slate-400 text-slate-900"
                                    />
                                </div>
                            </div>
                            <div className="mt-6 space-y-2">
                                <label className="text-sm font-medium text-slate-700">Additional Notes</label>
                                <textarea
                                    name="notes"
                                    value={formData.notes}
                                    onChange={handleChange}
                                    rows={3}
                                    placeholder="Any other context or background info..."
                                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all placeholder:text-slate-400 text-slate-900 resize-none"
                                />
                            </div>
                        </div>

                        {/* Delivery */}
                        <div className="mb-8">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-700">Deliver To <span className="text-red-500">*</span></label>
                                <input
                                    required
                                    type="email"
                                    name="userEmail"
                                    value={formData.userEmail}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all placeholder:text-slate-400 text-slate-900"
                                />
                            </div>
                        </div>

                        <div className="mt-8">
                            <button
                                type="submit"
                                className="w-full py-4 bg-slate-900 text-white font-semibold rounded-xl hover:bg-slate-800 transition-all shadow-lg shadow-slate-900/10 flex items-center justify-center gap-2"
                            >
                                <BrainCircuit className="w-5 h-5" />
                                Generate Strategic Briefing
                            </button>
                            <div className="mt-4 flex items-center justify-center gap-2 text-xs text-slate-400">
                                <FileText className="w-3 h-3" />
                                <span>Format: Executive Email (Phi-Layout)</span>
                            </div>
                        </div>
                    </form>
                )}
            </div>
        </ShellLayout>
    );
}
