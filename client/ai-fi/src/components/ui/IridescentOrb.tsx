'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface IridescentOrbProps {
    size?: 'sm' | 'md' | 'lg' | 'xl';
    intensity?: number; // 0-1, affects glow strength
    pulseSpeed?: 'slow' | 'normal' | 'fast';
    className?: string;
}

export const IridescentOrb: React.FC<IridescentOrbProps> = ({
    size = 'lg',
    intensity = 0.8,
    pulseSpeed = 'normal',
    className
}) => {
    const sizeMap = {
        sm: 'w-24 h-24',
        md: 'w-40 h-40',
        lg: 'w-56 h-56',
        xl: 'w-80 h-80'
    };

    const pulseMap = {
        slow: 6,
        normal: 4,
        fast: 2
    };

    return (
        <div className={cn("relative flex items-center justify-center", className)}>
            {/* Outer Glow Ring */}
            <motion.div
                className="absolute rounded-full"
                style={{
                    width: '150%',
                    height: '150%',
                    background: `radial-gradient(circle, rgba(13,148,136,${intensity * 0.3}) 0%, transparent 70%)`,
                    filter: 'blur(40px)'
                }}
                animate={{
                    scale: [1, 1.1, 1],
                    opacity: [0.5, 0.8, 0.5]
                }}
                transition={{
                    duration: pulseMap[pulseSpeed],
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
            />

            {/* Secondary Violet Glow */}
            <motion.div
                className="absolute rounded-full"
                style={{
                    width: '130%',
                    height: '130%',
                    background: `radial-gradient(circle, rgba(139,92,246,${intensity * 0.2}) 0%, transparent 60%)`,
                    filter: 'blur(30px)'
                }}
                animate={{
                    scale: [1.1, 1, 1.1],
                    rotate: [0, 180, 360]
                }}
                transition={{
                    duration: pulseMap[pulseSpeed] * 2,
                    repeat: Infinity,
                    ease: "linear"
                }}
            />

            {/* Main Orb */}
            <motion.div
                className={cn(
                    sizeMap[size],
                    "rounded-full relative overflow-hidden"
                )}
                style={{
                    background: `
                        radial-gradient(circle at 30% 30%, 
                            rgba(255,255,255,0.95) 0%,
                            rgba(180,240,255,0.7) 20%,
                            rgba(139,92,246,0.5) 50%,
                            rgba(13,148,136,0.4) 80%,
                            rgba(13,148,136,0.2) 100%
                        )
                    `,
                    boxShadow: `
                        0 0 ${60 * intensity}px rgba(13,148,136,0.4),
                        0 0 ${120 * intensity}px rgba(139,92,246,0.2),
                        inset 0 0 40px rgba(255,255,255,0.5),
                        inset -20px -20px 60px rgba(13,148,136,0.3)
                    `
                }}
                animate={{
                    scale: [1, 1.05, 1],
                }}
                transition={{
                    duration: pulseMap[pulseSpeed],
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
            >
                {/* Inner Highlight */}
                <div
                    className="absolute top-[15%] left-[20%] w-[30%] h-[30%] rounded-full"
                    style={{
                        background: 'radial-gradient(circle, rgba(255,255,255,0.9) 0%, transparent 70%)',
                        filter: 'blur(8px)'
                    }}
                />

                {/* Secondary Highlight */}
                <div
                    className="absolute bottom-[25%] right-[15%] w-[15%] h-[15%] rounded-full"
                    style={{
                        background: 'radial-gradient(circle, rgba(255,255,255,0.6) 0%, transparent 70%)',
                        filter: 'blur(4px)'
                    }}
                />

                {/* Animated Ring */}
                <motion.div
                    className="absolute inset-4 rounded-full border border-white/30"
                    animate={{
                        rotate: [0, 360]
                    }}
                    transition={{
                        duration: 20,
                        repeat: Infinity,
                        ease: "linear"
                    }}
                    style={{
                        borderStyle: 'dashed',
                        borderWidth: '1px'
                    }}
                />
            </motion.div>

            {/* Floating Particles */}
            {[...Array(6)].map((_, i) => (
                <motion.div
                    key={i}
                    className="absolute w-1 h-1 rounded-full bg-white/60"
                    style={{
                        left: `${30 + Math.random() * 40}%`,
                        top: `${30 + Math.random() * 40}%`,
                    }}
                    animate={{
                        y: [0, -20, 0],
                        x: [0, Math.random() * 10 - 5, 0],
                        opacity: [0.3, 0.8, 0.3],
                        scale: [1, 1.5, 1]
                    }}
                    transition={{
                        duration: 3 + Math.random() * 2,
                        repeat: Infinity,
                        delay: i * 0.5,
                        ease: "easeInOut"
                    }}
                />
            ))}
        </div>
    );
};
