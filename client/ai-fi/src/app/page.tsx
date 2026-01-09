import React from 'react';
import { Nav } from '@/components/landing/Nav';
import { Hero } from '@/components/landing/Hero';
import { Features } from '@/components/landing/Features';
import { Contact } from '@/components/landing/Contact';
import { Footer } from '@/components/landing/Footer';

export const metadata = {
    title: 'AI-Fi — The Autonomous Business Operating System',
    description: 'AI-Fi runs your business operations autonomously. Marketing, finance, and engineering — all handled by one intelligent system.',
};

export default function Home() {
    return (
        <main className="bg-white dot-grid min-h-screen text-landing-text-main font-sans">
            <Nav />
            <Hero />
            <Features />
            <Contact />
            <Footer />
        </main>
    );
}
