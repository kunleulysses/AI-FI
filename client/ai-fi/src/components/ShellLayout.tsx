'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Menu, X, User, LogIn } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

export function ShellLayout({ children }: { children: React.ReactNode }) {
    const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
    const pathname = usePathname();
    const { isAuthenticated, isLoading, user } = useAuth();

    const navItems = [
        { href: '/', label: 'Home' },

        { href: '/capabilities', label: 'Capabilities' },
        { href: '/activity-log', label: 'Activity Log' },
        { href: '/about', label: 'About' },
    ];

    return (
        <div className="min-h-screen bg-[var(--bg)] text-[var(--text)] font-sans">
            {/* Top Navigation */}
            <nav className="fixed top-0 left-0 right-0 h-16 bg-white/80 backdrop-blur-md border-b border-[var(--border)] z-50 flex items-center justify-between px-6 lg:px-12">
                <Link href="/" className="flex items-center gap-2 group">
                    <img
                        src="/logo.png"
                        alt="AI-Fi Logo"
                        className="h-10 w-auto transition-transform group-hover:scale-105"
                        style={{ mixBlendMode: 'multiply' }}
                    />
                    <span className="font-bold text-lg tracking-tight">AI-Fi</span>
                </Link>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-8">
                    {navItems.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "text-sm font-medium transition-colors hover:text-[var(--teal-2)]",
                                pathname === item.href ? "text-[var(--text)]" : "text-[var(--muted)]"
                            )}
                        >
                            {item.label}
                        </Link>
                    ))}

                    {/* Auth-aware buttons */}
                    {!isLoading && (
                        isAuthenticated ? (
                            <Link
                                href="/dashboard"
                                className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[var(--teal-1)] to-[var(--teal-2)] text-white text-sm font-medium rounded-lg hover:opacity-90 transition-all shadow-lg shadow-teal-500/10"
                            >
                                <User className="w-4 h-4" />
                                Dashboard
                            </Link>
                        ) : (
                            <Link
                                href="/login"
                                className="flex items-center gap-2 px-4 py-2 bg-[var(--text)] text-white text-sm font-medium rounded-lg hover:bg-[var(--graphite)] transition-colors shadow-lg shadow-black/5"
                            >
                                <LogIn className="w-4 h-4" />
                                Sign In
                            </Link>
                        )
                    )}
                </div>

                {/* Mobile Menu Toggle */}
                <button
                    className="md:hidden p-2 text-[var(--text)]"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                    {mobileMenuOpen ? <X /> : <Menu />}
                </button>
            </nav>

            {/* Mobile Menu Drawer */}
            {mobileMenuOpen && (
                <div className="fixed inset-0 z-50 bg-white pt-20 px-6 md:hidden animate-in slide-in-from-top-10 fade-in duration-200">
                    <div className="flex flex-col gap-6">
                        {navItems.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                onClick={() => setMobileMenuOpen(false)}
                                className="text-xl font-medium text-[var(--text)]"
                            >
                                {item.label}
                            </Link>
                        ))}
                        <Link
                            href="/interact"
                            onClick={() => setMobileMenuOpen(false)}
                            className="px-6 py-3 bg-[var(--text)] text-white text-center font-medium rounded-lg"
                        >
                            Open Console
                        </Link>
                    </div>
                </div>
            )}

            {/* Main Content */}
            <main className="pt-24 pb-12 px-6 lg:px-12 max-w-7xl mx-auto">
                {children}
            </main>
        </div>
    );
}
