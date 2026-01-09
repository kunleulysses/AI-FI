'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

export const TheDepthsV2: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            setMousePos({
                x: e.clientX / window.innerWidth,
                y: e.clientY / window.innerHeight
            });
        };
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    return (
        <div className="relative min-h-screen w-full overflow-hidden text-slate-900 font-sans selection:bg-teal-500/30">

            {/* === LAYER 0: IRIDESCENT PRISM BASE === */}
            <div className="fixed inset-0 z-0">
                {/* Animated Prism Gradient */}
                <motion.div
                    className="absolute inset-0 prism-bg-iridescent"
                    animate={{
                        backgroundPosition: ['0% 50%', '100% 50%', '0% 50%']
                    }}
                    transition={{
                        duration: 20,
                        repeat: Infinity,
                        ease: "linear"
                    }}
                />

                {/* Mouse-Following Glow */}
                <div
                    className="absolute inset-0 transition-all duration-1000"
                    style={{
                        background: `radial-gradient(
                            600px circle at ${mousePos.x * 100}% ${mousePos.y * 100}%,
                            rgba(13, 148, 136, 0.15) 0%,
                            rgba(139, 92, 246, 0.08) 30%,
                            transparent 70%
                        )`
                    }}
                />
            </div>

            {/* === LAYER 1: ORGANIC WAVE PATTERNS === */}
            <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
                {/* Top Wave */}
                <motion.div
                    className="absolute -top-20 left-0 right-0 h-60"
                    style={{
                        background: 'linear-gradient(180deg, rgba(180,240,255,0.3) 0%, transparent 100%)',
                        borderRadius: '0 0 50% 50%',
                    }}
                    animate={{
                        y: [0, 10, 0],
                        scaleX: [1, 1.02, 1]
                    }}
                    transition={{
                        duration: 8,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                />

                {/* Bottom Wave */}
                <motion.div
                    className="absolute -bottom-20 left-0 right-0 h-60"
                    style={{
                        background: 'linear-gradient(0deg, rgba(200,180,255,0.25) 0%, transparent 100%)',
                        borderRadius: '50% 50% 0 0',
                    }}
                    animate={{
                        y: [0, -10, 0],
                        scaleX: [1, 1.03, 1]
                    }}
                    transition={{
                        duration: 10,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                />
            </div>

            {/* === LAYER 2: FLOATING ORB ACCENTS === */}
            <div className="fixed inset-0 z-0 pointer-events-none">
                {/* Teal Orb - Top Left */}
                <motion.div
                    className="absolute w-96 h-96 rounded-full blur-[120px]"
                    style={{
                        background: 'radial-gradient(circle, rgba(13,148,136,0.25) 0%, transparent 70%)',
                        top: '5%',
                        left: '10%'
                    }}
                    animate={{
                        x: [0, 30, 0],
                        y: [0, -20, 0],
                        scale: [1, 1.1, 1]
                    }}
                    transition={{
                        duration: 15,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                />

                {/* Violet Orb - Center Right */}
                <motion.div
                    className="absolute w-80 h-80 rounded-full blur-[100px]"
                    style={{
                        background: 'radial-gradient(circle, rgba(139,92,246,0.2) 0%, transparent 70%)',
                        top: '30%',
                        right: '5%'
                    }}
                    animate={{
                        x: [0, -20, 0],
                        y: [0, 30, 0],
                        scale: [1, 0.9, 1]
                    }}
                    transition={{
                        duration: 12,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                />

                {/* Rose Orb - Bottom Left */}
                <motion.div
                    className="absolute w-72 h-72 rounded-full blur-[110px]"
                    style={{
                        background: 'radial-gradient(circle, rgba(236,72,153,0.15) 0%, transparent 70%)',
                        bottom: '10%',
                        left: '20%'
                    }}
                    animate={{
                        x: [0, 40, 0],
                        y: [0, -15, 0],
                        scale: [1, 1.15, 1]
                    }}
                    transition={{
                        duration: 18,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                />
            </div>

            {/* === LAYER 3: DATA RAIN (Subtle) === */}
            <DataRain />

            {/* === LAYER 4: CONTENT === */}
            <div className="relative z-10 w-full h-full">
                {children}
            </div>

            {/* === LAYER 5: GLASS OVERLAY === */}
            <div className="fixed inset-0 pointer-events-none z-0">
                <div
                    className="absolute inset-0"
                    style={{
                        backdropFilter: 'blur(0.5px)',
                        WebkitBackdropFilter: 'blur(0.5px)'
                    }}
                />
            </div>

            {/* === LAYER 6: SUBTLE GRAIN TEXTURE === */}
            <div
                className="fixed inset-0 pointer-events-none z-50 opacity-[0.03]"
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
                    mixBlendMode: 'overlay'
                }}
            />
        </div>
    );
};

const DataRain = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let width = canvas.width = window.innerWidth;
        let height = canvas.height = window.innerHeight;
        let frame = 0;

        const cols = Math.floor(width / 30);
        const drops: number[] = new Array(cols).fill(1).map(() => Math.random() * height / 30);
        const chars = '01●◆◇';

        const draw = () => {
            frame++;
            ctx.fillStyle = 'rgba(255, 255, 255, 0.03)';
            ctx.fillRect(0, 0, width, height);

            ctx.font = '10px Inter, system-ui, sans-serif';

            for (let i = 0; i < drops.length; i++) {
                const text = chars[Math.floor(Math.random() * chars.length)];
                const opacity = Math.sin(frame * 0.03 + i) * 0.03 + 0.05;
                ctx.fillStyle = `rgba(13, 148, 136, ${opacity})`;
                ctx.fillText(text, i * 30, drops[i] * 30);

                if (drops[i] * 30 > height && Math.random() > 0.99) {
                    drops[i] = 0;
                }
                drops[i] += 0.3;
            }

            requestAnimationFrame(draw);
        };

        const handleResize = () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        };

        window.addEventListener('resize', handleResize);
        const animationHandle = requestAnimationFrame(draw);

        return () => {
            cancelAnimationFrame(animationHandle);
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    return <canvas ref={canvasRef} className="fixed inset-0 opacity-[0.25] pointer-events-none z-0" />;
};
