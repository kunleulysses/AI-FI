'use client';

import React, { Suspense, useEffect, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { ShellLayout } from '@/components/ShellLayout';
import { Loader2, CheckCircle, XCircle } from 'lucide-react';
import Link from 'next/link';

function AuthVerifyContent() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
    const [message, setMessage] = useState('');
    const [needsOnboarding, setNeedsOnboarding] = useState(false);

    useEffect(() => {
        const token = searchParams.get('token');

        if (!token) {
            setStatus('error');
            setMessage('No verification token provided');
            return;
        }

        verifyToken(token);
    }, [searchParams]);

    const verifyToken = async (token: string) => {
        try {
            const response = await fetch(`/api/ai-fi/auth/sigil/verify/${token}`);
            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Verification failed');
            }

            // Save session to localStorage
            localStorage.setItem('sigilToken', data.sigilToken);
            localStorage.setItem('userEmail', data.email);

            setStatus('success');
            setMessage('Authentication successful!');
            setNeedsOnboarding(data.needsOnboarding);

            // Redirect after a moment
            setTimeout(() => {
                if (data.needsOnboarding) {
                    router.push('/signup?step=company');
                } else {
                    router.push('/dashboard');
                }
            }, 1500);
        } catch (err: any) {
            setStatus('error');
            setMessage(err.message || 'Verification failed');
        }
    };

    return (
        <div className="min-h-[60vh] flex items-center justify-center">
            <div className="w-full max-w-md text-center">
                {status === 'loading' && (
                    <div className="animate-fade-in">
                        <Loader2 className="w-16 h-16 text-[var(--teal-1)] mx-auto mb-6 animate-spin" />
                        <h1 className="text-2xl font-bold text-[var(--text)] mb-3">Verifying Your Sigil</h1>
                        <p className="text-[var(--muted)]">Please wait while we authenticate you...</p>
                    </div>
                )}

                {status === 'success' && (
                    <div className="animate-fade-in">
                        <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-r from-green-400 to-teal-400 rounded-full flex items-center justify-center">
                            <CheckCircle className="w-10 h-10 text-white" />
                        </div>
                        <h1 className="text-2xl font-bold text-[var(--text)] mb-3">{message}</h1>
                        <p className="text-[var(--muted)]">
                            {needsOnboarding
                                ? 'Redirecting to complete your profile...'
                                : 'Redirecting to your dashboard...'
                            }
                        </p>
                    </div>
                )}

                {status === 'error' && (
                    <div className="animate-fade-in">
                        <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-r from-red-400 to-orange-400 rounded-full flex items-center justify-center">
                            <XCircle className="w-10 h-10 text-white" />
                        </div>
                        <h1 className="text-2xl font-bold text-[var(--text)] mb-3">Verification Failed</h1>
                        <p className="text-[var(--muted)] mb-6">{message}</p>
                        <Link
                            href="/login"
                            className="inline-flex items-center gap-2 px-6 py-3 bg-[var(--text)] text-white font-medium rounded-xl hover:opacity-90 transition-all"
                        >
                            Try Again
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
}

export default function AuthVerifyPage() {
    return (
        <ShellLayout>
            <Suspense fallback={
                <div className="min-h-[60vh] flex items-center justify-center">
                    <Loader2 className="w-16 h-16 text-[var(--teal-1)] animate-spin" />
                </div>
            }>
                <AuthVerifyContent />
            </Suspense>
        </ShellLayout>
    );
}
