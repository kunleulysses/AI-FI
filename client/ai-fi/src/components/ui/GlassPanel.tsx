'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { motion, HTMLMotionProps } from 'framer-motion';

interface GlassPanelProps extends HTMLMotionProps<"div"> {
    children: React.ReactNode;
    className?: string;
    variant?: 'default' | 'ultra' | 'prism' | 'steel' | 'ghost';
    hoverEffect?: boolean;
    glowColor?: 'teal' | 'violet' | 'rose' | 'none';
}

export const GlassPanel: React.FC<GlassPanelProps> = ({
    children,
    className,
    variant = 'ultra',
    hoverEffect = true,
    glowColor = 'teal',
    ...props
}) => {
    const glowStyles = {
        teal: 'hover:shadow-[0_16px_60px_rgba(13,148,136,0.25)]',
        violet: 'hover:shadow-[0_16px_60px_rgba(139,92,246,0.25)]',
        rose: 'hover:shadow-[0_16px_60px_rgba(236,72,153,0.25)]',
        none: ''
    };

    const variantStyles = {
        default: 'bg-white/60 backdrop-blur-xl border border-white/40',
        ultra: 'glass-ultra-panel',
        prism: 'glass-prism',
        steel: 'glass-steel',
        ghost: 'bg-white/10 backdrop-blur-md border border-white/10'
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            whileHover={hoverEffect ? {
                y: -6,
                scale: 1.01,
                transition: { duration: 0.4, ease: [0.23, 1, 0.32, 1] }
            } : undefined}
            transition={{
                duration: 0.6,
                ease: [0.23, 1, 0.32, 1],
                opacity: { duration: 0.4 },
                scale: { duration: 0.5 }
            }}
            className={cn(
                "relative group overflow-hidden rounded-[28px]",
                variantStyles[variant],
                glowStyles[glowColor],
                "transition-all duration-500",
                className
            )}
            {...props}
        >
            {/* Iridescent Top Sheen */}
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent" />

            {/* Prism Corner Glow (Top Left) */}
            <div className={cn(
                "absolute -top-20 -left-20 w-40 h-40 rounded-full blur-[60px] opacity-30 transition-all duration-700 pointer-events-none",
                glowColor === 'teal' && "bg-teal-400 group-hover:bg-teal-300 group-hover:opacity-50",
                glowColor === 'violet' && "bg-violet-400 group-hover:bg-violet-300 group-hover:opacity-50",
                glowColor === 'rose' && "bg-rose-400 group-hover:bg-rose-300 group-hover:opacity-50"
            )} />

            {/* Prism Corner Glow (Bottom Right) */}
            <div className={cn(
                "absolute -bottom-20 -right-20 w-40 h-40 rounded-full blur-[60px] opacity-20 transition-all duration-700 pointer-events-none",
                glowColor === 'teal' && "bg-cyan-400 group-hover:bg-cyan-300 group-hover:opacity-40",
                glowColor === 'violet' && "bg-fuchsia-400 group-hover:bg-fuchsia-300 group-hover:opacity-40",
                glowColor === 'rose' && "bg-pink-400 group-hover:bg-pink-300 group-hover:opacity-40"
            )} />

            {/* Content Layer */}
            <div className="relative z-10 h-full w-full">
                {children}
            </div>

            {/* Iridescent Bottom Edge */}
            <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-teal-400/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

            {/* Subtle Inner Border Highlight */}
            <div className="absolute inset-0 rounded-[28px] border border-white/20 pointer-events-none" />
        </motion.div>
    );
};
