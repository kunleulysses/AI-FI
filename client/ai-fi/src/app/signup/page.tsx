'use client';

import React, { useState } from 'react';
import { ShellLayout } from '@/components/ShellLayout';
import { Mail, Building, Globe, ArrowRight, ArrowLeft, Sparkles, Check, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';

type Step = 'email' | 'company' | 'confirm';

interface EnrichmentData {
    website: { url: string; title: string; description: string };
    classification: {
        industry: string;
        confidence: number;
        alternatives: { industry: string; score: number }[];
        allCategories: string[];
    };
    entities: { products: string[]; emails: string[]; phones: string[] };
}

export default function SignupPage() {
    const router = useRouter();
    const [step, setStep] = useState<Step>('email');
    const [email, setEmail] = useState('');
    const [companyName, setCompanyName] = useState('');
    const [website, setWebsite] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const [devToken, setDevToken] = useState<string | null>(null);
    const [enrichment, setEnrichment] = useState<EnrichmentData | null>(null);
    const [selectedIndustry, setSelectedIndustry] = useState('');

    // Step 1: Request magic link
    const handleEmailSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError('');

        try {
            const response = await fetch('/api/ai-fi/auth/sigil/request', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Failed to send magic link');
            }

            // For dev mode, save token for later
            if (data._dev?.token) {
                setDevToken(data._dev.token);
            }

            // Move to company step
            setStep('company');
        } catch (err: any) {
            setError(err.message);
        } finally {
            setIsLoading(false);
        }
    };

    // Step 2: Enrich profile from website
    const handleCompanySubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError('');

        try {
            // Enrich profile from website
            const enrichResponse = await fetch('/api/ai-fi/profile/enrich', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ website })
            });

            const enrichData = await enrichResponse.json();

            if (!enrichResponse.ok) {
                throw new Error(enrichData.error || 'Failed to analyze website');
            }

            setEnrichment(enrichData);
            setSelectedIndustry(enrichData.classification?.industry || 'Other');
            setStep('confirm');
        } catch (err: any) {
            setError(err.message);
        } finally {
            setIsLoading(false);
        }
    };


    const { login } = useAuth();

    const [isResonating, setIsResonating] = useState(false);

    // Step 3: Confirm and create profile
    const handleConfirm = async () => {
        setIsLoading(true);
        setIsResonating(true);
        setError('');

        try {
            // Artificial delay for resonance aesthetic if in dev token mode
            if (devToken) await new Promise(r => setTimeout(r, 1500));

            // First verify the magic link if we have a token
            if (devToken) {
                const verifyResponse = await fetch(`/api/ai-fi/auth/sigil/verify/${devToken}`);
                const verifyData = await verifyResponse.json();

                if (!verifyResponse.ok) {
                    throw new Error(verifyData.error || 'Authentication failed');
                }

                // Save sigil token to localStorage
                localStorage.setItem('sigilToken', verifyData.sigilToken);
                localStorage.setItem('userEmail', verifyData.email);
            }

            // Create profile
            const profileResponse = await fetch('/api/ai-fi/profile/create', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    email,
                    companyName,
                    website,
                    industry: selectedIndustry,
                    description: enrichment?.website?.description || ''
                })
            });

            const profileData = await profileResponse.json();

            if (!profileResponse.ok) {
                throw new Error(profileData.error || 'Failed to create profile');
            }

            // AUTO-LOGIN: Critical step to prevent redirect loop
            if (profileData.sigilToken) {
                login(profileData.sigilToken, email);
            } else if (devToken) {
                login(devToken, email);
            } else {
                login(`temp_${Date.now()}`, email);
            }

            // Success! Redirect to dashboard
            router.push('/dashboard');
        } catch (err: any) {
            setError(err.message);
            setIsResonating(false);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <ShellLayout>
            <div className="min-h-[70vh] flex items-center justify-center py-12">
                <div className="w-full max-w-lg">
                    {/* Progress Indicator */}
                    <div className="flex items-center justify-center gap-3 mb-10">
                        <StepIndicator step={1} current={step === 'email'} completed={step !== 'email'} label="Email" />
                        <div className="w-12 h-0.5 bg-[var(--border)]" />
                        <StepIndicator step={2} current={step === 'company'} completed={step === 'confirm'} label="Company" />
                        <div className="w-12 h-0.5 bg-[var(--border)]" />
                        <StepIndicator step={3} current={step === 'confirm'} completed={false} label="Confirm" />
                    </div>

                    {/* Step 1: Email */}
                    {step === 'email' && (
                        <div className="animate-fade-in">
                            <div className="text-center mb-8">
                                <h1 className="text-3xl font-bold text-[var(--text)] mb-3">
                                    Get Started with AI-Fi
                                </h1>
                                <p className="text-[var(--muted)]">
                                    Enter your email to begin your AI-powered journey
                                </p>
                            </div>

                            <form onSubmit={handleEmailSubmit} className="space-y-6">
                                <div className="relative">
                                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--muted)]" />
                                    <input
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="Your work email"
                                        required
                                        className="w-full pl-12 pr-4 py-4 bg-white border border-[var(--border)] rounded-xl text-[var(--text)] placeholder-[var(--muted)] focus:outline-none focus:ring-2 focus:ring-[var(--teal-1)] focus:border-transparent"
                                    />
                                </div>

                                {error && <ErrorMessage message={error} />}

                                <SubmitButton loading={isLoading} label="Continue" />

                                <p className="text-center text-[var(--muted)]">
                                    Already have an account?{' '}
                                    <Link href="/login" className="text-[var(--teal-2)] font-medium hover:underline">
                                        Sign in
                                    </Link>
                                </p>
                            </form>
                        </div>
                    )}

                    {/* Step 2: Company Info */}
                    {step === 'company' && (
                        <div className="animate-fade-in">
                            <div className="text-center mb-8">
                                <h1 className="text-3xl font-bold text-[var(--text)] mb-3">
                                    Tell Us About Your Business
                                </h1>
                                <p className="text-[var(--muted)]">
                                    Just 2 fields — AI-Fi will do the rest
                                </p>
                            </div>

                            <form onSubmit={handleCompanySubmit} className="space-y-6">
                                <div className="relative">
                                    <Building className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--muted)]" />
                                    <input
                                        type="text"
                                        value={companyName}
                                        onChange={(e) => setCompanyName(e.target.value)}
                                        placeholder="Company name"
                                        required
                                        className="w-full pl-12 pr-4 py-4 bg-white border border-[var(--border)] rounded-xl text-[var(--text)] placeholder-[var(--muted)] focus:outline-none focus:ring-2 focus:ring-[var(--teal-1)] focus:border-transparent"
                                    />
                                </div>

                                <div className="relative">
                                    <Globe className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--muted)]" />
                                    <input
                                        type="text"
                                        value={website}
                                        onChange={(e) => setWebsite(e.target.value)}
                                        placeholder="Company website (e.g. example.com)"
                                        required
                                        className="w-full pl-12 pr-4 py-4 bg-white border border-[var(--border)] rounded-xl text-[var(--text)] placeholder-[var(--muted)] focus:outline-none focus:ring-2 focus:ring-[var(--teal-1)] focus:border-transparent"
                                    />
                                </div>

                                {error && <ErrorMessage message={error} />}

                                <div className="flex gap-4">
                                    <button
                                        type="button"
                                        onClick={() => setStep('email')}
                                        className="flex-1 py-4 border border-[var(--border)] text-[var(--text)] font-medium rounded-xl hover:bg-[var(--surface-2)] transition-all flex items-center justify-center gap-2"
                                    >
                                        <ArrowLeft className="w-4 h-4" /> Back
                                    </button>
                                    <SubmitButton loading={isLoading} label="Analyze & Continue" className="flex-[2]" />
                                </div>
                            </form>

                            {/* AI Hint */}
                            <div className="mt-6 p-4 bg-gradient-to-r from-purple-50 to-teal-50 border border-purple-100 rounded-xl flex items-start gap-3">
                                <Sparkles className="w-5 h-5 text-purple-500 flex-shrink-0 mt-0.5" />
                                <div className="text-sm text-[var(--muted)]">
                                    <span className="font-medium text-purple-600">AI-Fi will analyze your website</span> to automatically detect your industry and suggest personalized integrations.
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Step 3: Confirm */}
                    {step === 'confirm' && enrichment && (
                        <div className="animate-fade-in">
                            <div className="text-center mb-8">
                                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-green-400 to-teal-400 rounded-full flex items-center justify-center">
                                    <Sparkles className="w-8 h-8 text-white" />
                                </div>
                                <h1 className="text-3xl font-bold text-[var(--text)] mb-3">
                                    AI-Fi Analyzed Your Business
                                </h1>
                                <p className="text-[var(--muted)]">
                                    Confirm the details and you're ready to go
                                </p>
                            </div>

                            <div className="space-y-4 mb-8">
                                {/* Company Info Card */}
                                <div className="p-5 bg-white border border-[var(--border)] rounded-xl">
                                    <h3 className="text-sm font-medium text-[var(--muted)] mb-3">Your Company</h3>
                                    <p className="text-lg font-semibold text-[var(--text)]">{companyName}</p>
                                    <p className="text-sm text-[var(--muted)]">{website}</p>
                                </div>

                                {/* Industry Detection Card */}
                                <div className="p-5 bg-gradient-to-r from-purple-50 to-teal-50 border border-purple-100 rounded-xl">
                                    <h3 className="text-sm font-medium text-purple-600 mb-3 flex items-center gap-2">
                                        <Sparkles className="w-4 h-4" />
                                        AI-Detected Industry ({Math.round(enrichment.classification.confidence * 100)}% confidence)
                                    </h3>
                                    <select
                                        value={selectedIndustry}
                                        onChange={(e) => setSelectedIndustry(e.target.value)}
                                        className="w-full p-3 bg-white border border-purple-200 rounded-lg text-[var(--text)] focus:outline-none focus:ring-2 focus:ring-purple-300"
                                    >
                                        {enrichment.classification.allCategories.map((industry) => (
                                            <option key={industry} value={industry}>
                                                {industry} {industry === enrichment.classification.industry ? '(Detected)' : ''}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                {/* Website Description */}
                                {enrichment.website?.description && (
                                    <div className="p-5 bg-white border border-[var(--border)] rounded-xl">
                                        <h3 className="text-sm font-medium text-[var(--muted)] mb-2">Website Description</h3>
                                        <p className="text-sm text-[var(--text)]">{enrichment.website.description}</p>
                                    </div>
                                )}
                            </div>

                            {error && <ErrorMessage message={error} />}

                            <div className="flex gap-4">
                                <button
                                    type="button"
                                    onClick={() => setStep('company')}
                                    className="flex-1 py-4 border border-[var(--border)] text-[var(--text)] font-medium rounded-xl hover:bg-[var(--surface-2)] transition-all flex items-center justify-center gap-2"
                                >
                                    <ArrowLeft className="w-4 h-4" /> Back
                                </button>
                                <button
                                    onClick={handleConfirm}
                                    disabled={isLoading}
                                    className="flex-[2] py-4 bg-gradient-to-r from-green-500 to-teal-500 text-white font-medium rounded-xl hover:opacity-90 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                                >
                                    {isLoading ? (
                                        <Loader2 className="w-5 h-5 animate-spin" />
                                    ) : (
                                        <>
                                            <Check className="w-5 h-5" />
                                            Create Account & Go to Dashboard
                                        </>
                                    )}
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </ShellLayout>
    );
}

function StepIndicator({ step, current, completed, label }: { step: number; current: boolean; completed: boolean; label: string }) {
    return (
        <div className="flex flex-col items-center gap-1">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold text-sm transition-all ${completed ? 'bg-green-500 text-white' :
                current ? 'bg-[var(--text)] text-white' :
                    'bg-[var(--surface-2)] text-[var(--muted)] border border-[var(--border)]'
                }`}>
                {completed ? <Check className="w-5 h-5" /> : step}
            </div>
            <span className={`text-xs font-medium ${current ? 'text-[var(--text)]' : 'text-[var(--muted)]'}`}>
                {label}
            </span>
        </div>
    );
}

function ErrorMessage({ message }: { message: string }) {
    return (
        <div className="p-4 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm">
            {message}
        </div>
    );
}

function SubmitButton({ loading, label, className = '' }: { loading: boolean; label: string; className?: string }) {
    return (
        <button
            type="submit"
            disabled={loading}
            className={`w-full py-4 bg-gradient-to-r from-[var(--graphite)] to-[var(--text)] text-white font-medium rounded-xl hover:opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3 group shadow-xl ${className}`}
        >
            {loading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
                <>
                    {label}
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </>
            )}
        </button>
    );
}
