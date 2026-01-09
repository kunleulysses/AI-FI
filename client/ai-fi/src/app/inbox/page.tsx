'use client';

import React, { useEffect, useState } from 'react';
import { ShellLayout } from '@/components/ShellLayout';
import { Mail, Clock, ExternalLink, RefreshCw, Trash2, AlertTriangle, Inbox } from 'lucide-react';
import Link from 'next/link';

interface MagicLink {
    token: string;
    email: string;
    createdAt: string;
    expiresAt: string;
    used: boolean;
}

export default function InboxPage() {
    const [emails, setEmails] = useState<MagicLink[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchInbox = async () => {
        setLoading(true);
        try {
            const res = await fetch('/api/ai-fi/auth/dev/inbox');
            // If endpoint is missing (404), handle gracefully
            if (!res.ok) throw new Error('Inbox unavailable');
            const data = await res.json();
            setEmails(data.links || []);
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchInbox();
    }, []);

    return (
        <ShellLayout>
            <div className="max-w-4xl mx-auto py-10">
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <div className="p-2 bg-purple-100 rounded-lg">
                                <Inbox className="w-6 h-6 text-purple-600" />
                            </div>
                            <h1 className="text-2xl font-bold text-[var(--text)]">Simulated Email Inbox</h1>
                        </div>
                        <p className="text-[var(--muted)]">
                            Development tool to view "sent" magic links without a real email provider.
                        </p>
                    </div>
                    <button
                        onClick={fetchInbox}
                        className="flex items-center gap-2 px-4 py-2 border border-[var(--border)] rounded-lg hover:bg-[var(--surface-2)] transition-colors"
                    >
                        <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                        Refresh
                    </button>
                </div>

                <div className="bg-white border border-[var(--border)] rounded-xl overflow-hidden shadow-sm">
                    {emails.length === 0 ? (
                        <div className="p-12 text-center text-[var(--muted)]">
                            <Mail className="w-12 h-12 mx-auto mb-4 opacity-20" />
                            <p className="text-lg font-medium">No emails found</p>
                            <p className="text-sm">Go to the login page and request a magic link.</p>
                            <Link href="/login" className="inline-block mt-4 text-[var(--teal-2)] hover:underline">
                                Go to Login
                            </Link>
                        </div>
                    ) : (
                        <div className="divide-y divide-[var(--border)]">
                            {emails.map((email, idx) => (
                                <div key={idx} className={`p-6 hover:bg-[var(--surface-2)] transition-colors ${email.used ? 'opacity-50 grayscale' : ''}`}>
                                    <div className="flex items-start justify-between">
                                        <div className="flex-1">
                                            <div className="flex items-center gap-3 mb-1">
                                                <span className="font-semibold text-[var(--text)]">AI-Fi Security</span>
                                                <span className="text-xs text-[var(--muted)]">• noreply@aifi.systems</span>
                                                {email.used && (
                                                    <span className="px-2 py-0.5 bg-gray-100 text-gray-500 text-[10px] font-bold uppercase tracking-wider rounded-full">
                                                        Used
                                                    </span>
                                                )}
                                            </div>
                                            <h3 className="text-lg font-medium text-[var(--text)] mb-2">
                                                Your Magic Link to Sign In
                                            </h3>
                                            <div className="flex items-center gap-4 text-sm text-[var(--muted)] mb-4">
                                                <div className="flex items-center gap-1">
                                                    <Mail className="w-3 h-3" />
                                                    {email.email}
                                                </div>
                                                <div className="flex items-center gap-1">
                                                    <Clock className="w-3 h-3" />
                                                    Expires: {new Date(email.expiresAt).toLocaleTimeString()}
                                                </div>
                                            </div>

                                            {!email.used ? (
                                                <Link
                                                    href={`/auth-verify?token=${email.token}`}
                                                    className="inline-flex items-center gap-2 px-4 py-2 bg-[var(--teal-1)] text-white text-sm font-medium rounded-lg hover:bg-[var(--teal-2)] transition-colors"
                                                >
                                                    Sign In Now <ExternalLink className="w-3 h-3" />
                                                </Link>
                                            ) : (
                                                <span className="text-sm text-[var(--muted)] italic">
                                                    Link expired or already used
                                                </span>
                                            )}
                                        </div>
                                        <div className="text-xs text-[var(--muted)]">
                                            {new Date(email.createdAt).toLocaleTimeString()}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-xl flex items-start gap-3">
                    <AlertTriangle className="w-5 h-5 text-yellow-600 flex-shrink-0" />
                    <div className="text-sm text-yellow-800">
                        <strong>Development Environment:</strong> This inbox captures all magic links generated by the system.
                        In production, this page should be disabled or restricted to admins.
                    </div>
                </div>
            </div>
        </ShellLayout>
    );
}
