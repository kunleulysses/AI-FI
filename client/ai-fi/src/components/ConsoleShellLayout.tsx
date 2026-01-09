'use client';

import React from 'react';
import { GlobalStatusHeader } from './GlobalStatusHeader';
import { ErrorBoundary } from './ErrorBoundary';

export function ConsoleShellLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="min-h-screen bg-[#070a0f] text-white/90 font-sans console-mode overflow-hidden flex flex-col">
            <GlobalStatusHeader />
            <main className="flex-1 flex pt-12 h-screen overflow-hidden">
                <ErrorBoundary>
                    {children}
                </ErrorBoundary>
            </main>
        </div>
    );
}
