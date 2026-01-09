'use client';

import React from 'react';
import { ShellLayout } from '@/components/ShellLayout';
import { capabilities } from '@/lib/data';
import Link from 'next/link';
import { ArrowRight, Cpu } from 'lucide-react';

export default function CapabilitiesPage() {
    return (
        <ShellLayout>
            <div className="max-w-4xl mx-auto">
                <div className="mb-16">
                    <h1 className="text-4xl font-bold mb-4">System Capabilities</h1>
                    <p className="text-[var(--muted)] text-lg">
                        AI-Fi is composed of five specialized bridges that connect autonomous intelligence to your business infrastructure.
                    </p>
                </div>

                <div className="grid gap-6">
                    {capabilities.map((cap) => (
                        <Link
                            key={cap.slug}
                            href={`/capabilities/${cap.slug}`}
                            className="group block p-8 bg-white rounded-2xl border border-[var(--border)] hover:border-[var(--teal-1)] transition-all hover:shadow-lg"
                        >
                            <div className="flex items-start justify-between mb-4">
                                <div className="w-12 h-12 bg-[var(--surface-2)] rounded-xl flex items-center justify-center text-[var(--text)] group-hover:bg-[var(--teal-1)] group-hover:text-white transition-colors">
                                    <Cpu className="w-6 h-6" />
                                </div>
                                <ArrowRight className="w-5 h-5 text-[var(--muted)] group-hover:text-[var(--teal-1)] group-hover:translate-x-1 transition-all" />
                            </div>

                            <h2 className="text-2xl font-bold mb-2 group-hover:text-[var(--teal-2)] transition-colors">{cap.name}</h2>
                            <p className="text-[var(--text)] font-medium mb-2">{cap.tagline}</p>
                            <p className="text-[var(--muted)]">{cap.description}</p>
                        </Link>
                    ))}
                </div>
            </div>
        </ShellLayout>
    );
}
