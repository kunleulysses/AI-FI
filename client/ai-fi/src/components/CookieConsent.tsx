"use client";

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';

export default function CookieConsent() {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const consent = localStorage.getItem('aifi_consent');
        if (!consent) {
            // Slight delay for user to settle
            const timer = setTimeout(() => setVisible(true), 1500);
            return () => clearTimeout(timer);
        }
    }, []);

    const accept = () => {
        localStorage.setItem('aifi_consent', 'true');
        setVisible(false);
    };

    return (
        <AnimatePresence>
            {visible && (
                <motion.div
                    initial={{ y: 100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 100, opacity: 0 }}
                    className="fixed bottom-6 right-6 max-w-sm w-full bg-[#0a0a0a]/90 backdrop-blur-xl border border-white/10 p-6 rounded-2xl z-50 shadow-2xl"
                >
                    <h4 className="text-white font-bold mb-2">Consciousness Tracking</h4>
                    <p className="text-sm text-gray-400 mb-4 leading-relaxed">
                        We use biological data streams to optimize your experience. This is not invasive; it is symbiotic.
                    </p>
                    <div className="flex gap-4 items-center">
                        <button onClick={accept} className="px-5 py-2 bg-[var(--teal-1)] text-black text-sm font-bold rounded-full hover:bg-[var(--teal-2)] transition-colors">
                            Accept Symbiosis
                        </button>
                        <Link href="/privacy" className="text-xs text-gray-500 hover:text-white transition-colors">
                            Read Protocol
                        </Link>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
