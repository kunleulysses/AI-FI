'use client';

import React from 'react';
import { motion } from 'framer-motion';

export const HolographicOverlay: React.FC = () => {
    return (
        <div className="fixed inset-0 pointer-events-none z-[5] overflow-hidden">
            {/* 1. Subtle Scanlines */}
            <div
                className="absolute inset-0 opacity-[0.02]"
                style={{
                    backgroundImage: 'linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%), linear-gradient(90deg, rgba(255, 0, 0, 0.06), rgba(0, 255, 0, 0.02), rgba(0, 0, 255, 0.06))',
                    backgroundSize: '100% 2px, 3px 100%'
                }}
            />

            {/* 2. Vignette */}
            <div
                className="absolute inset-0"
                style={{
                    background: 'radial-gradient(circle at center, transparent 50%, rgba(0,0,0,0.1) 100%)'
                }}
            />

            {/* 3. Ambient Dust/Noise */}
            <div
                className="absolute inset-0 opacity-[0.15] mix-blend-overlay"
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
                }}
            />

            {/* 4. Occasional Glitch Line (Rare) */}
            <motion.div
                className="absolute w-full h-[1px] bg-teal-400/20"
                initial={{ top: '-10%' }}
                animate={{ top: '110%' }}
                transition={{
                    duration: 8,
                    repeat: Infinity,
                    repeatDelay: Math.random() * 10,
                    ease: "linear"
                }}
            />
        </div>
    );
};
