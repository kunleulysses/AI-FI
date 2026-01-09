'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Zap, Lock, Unlock, Cpu, Activity, Globe, Wifi } from 'lucide-react';
import { neuralLink } from '../../lib/neural-link';
import { getBehavioralSignature } from '../../lib/behavioralBiometrics';
import { useAuth } from '@/context/AuthContext';

interface ResonancePulseProps {
    onSuccess: (resonance: number, token?: string) => void;
    sigilToken?: string;
    mode?: 'interactive' | 'ambient';
}

export const ResonancePulse: React.FC<ResonancePulseProps> = ({ onSuccess, sigilToken: initialToken, mode = 'interactive' }) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [pulseData, setPulseData] = useState<{ frequency: number; depth: number; pulseId: string } | null>(null);

    // Simple state for the challenge
    const [activeToken, setActiveToken] = useState<string | undefined>(initialToken);
    const [isResonating, setIsResonating] = useState(false);
    const [progress, setProgress] = useState(0);

    // Helper to get theme colors
    const getThemeColors = () => {
        return {
            primary: '#0891B2', // Deep Cyan
            secondary: '#7C3AED', // Deep Violet
            text: '#1A1A1A',
            shadow: 'rgba(8, 145, 178, 0.2)'
        };
    };

    const colors = getThemeColors();

    useEffect(() => {
        const fetchChallenge = async () => {
            try {
                // If we don't have a token, we might request a bootstrap one
                let token = initialToken;
                if (!token) {
                    token = 'bootstrap_' + Math.random().toString(36).substring(7);
                    setActiveToken(token);
                }

                const res = await fetch(`/api/ai-fi/auth/sigil/pulse-challenge?sigilToken=${token}`);
                if (res.ok) {
                    const data = await res.json();
                    setPulseData(data.challenge);
                    // Update active token if server returned a normalized one
                    if (data.sigilToken) setActiveToken(data.sigilToken);
                }
            } catch (err) {
                console.error("Failed to fetch resonance challenge", err);
            }
        };

        if (mode === 'interactive') {
            fetchChallenge();
        }
    }, [initialToken, mode]);

    // Animation Loop (Visuals only, no logic changes needed here, keeping logic separate)
    useEffect(() => {
        if (!canvasRef.current || !pulseData) return;

        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let animationFrameId: number;
        let time = 0;

        const render = () => {
            time += 0.05;
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            const centerX = canvas.width / 2;
            const centerY = canvas.height / 2;
            const baseRadius = 60 + Math.sin(time) * 5;

            // Draw Fractal Pulse
            ctx.beginPath();
            ctx.strokeStyle = colors.primary;
            ctx.lineWidth = 2;
            ctx.shadowBlur = 10;
            ctx.shadowColor = colors.shadow;

            for (let i = 0; i < 360; i++) {
                const rad = (i * Math.PI) / 180;
                const offset = Math.sin(rad * pulseData.frequency * 0.01 + time) * (20 * pulseData.depth);
                const x = centerX + (baseRadius + offset) * Math.cos(rad);
                const y = centerY + (baseRadius + offset) * Math.sin(rad);

                if (i === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }
            ctx.closePath();
            ctx.stroke();

            // Harmonics
            if (isResonating) {
                ctx.beginPath();
                ctx.strokeStyle = colors.secondary;
                ctx.lineWidth = 1;
                for (let i = 0; i < 360; i += 5) {
                    const rad = (i * Math.PI) / 180;
                    const x1 = centerX + (baseRadius - 10) * Math.cos(rad);
                    const y1 = centerY + (baseRadius - 10) * Math.sin(rad);
                    const x2 = centerX + (baseRadius + 30) * Math.cos(rad);
                    const y2 = centerY + (baseRadius + 30) * Math.sin(rad);
                    ctx.moveTo(x1, y1);
                    ctx.lineTo(x2, y2);
                }
                ctx.stroke();
            }

            animationFrameId = requestAnimationFrame(render);
        };

        render();
        return () => cancelAnimationFrame(animationFrameId);
    }, [pulseData, isResonating]);

    // Auto-trigger resonance if we have a valid token (Zero Friction)
    useEffect(() => {
        if (activeToken && pulseData && !isResonating) {
            handleResonanceAttempt();
        }
    }, [activeToken, pulseData]);

    const handleResonanceAttempt = () => {
        if (!pulseData || !activeToken) return;
        setIsResonating(true);

        // Accelerated "Digital Handshake" (Previously 1.5s -> Now ~0.2s)
        let curProgress = 0;
        const interval = setInterval(() => {
            curProgress += 10; // 5x Speed boost
            setProgress(curProgress);
            if (curProgress >= 100) {
                clearInterval(interval);
                executeHandshake();
            }
        }, 10); // Faster tick
    };

    const executeHandshake = async () => {
        if (!pulseData || !activeToken) return;

        try {
            const fingerprint = `browser_${navigator.userAgent.length}_${screen.width}`; // Simple client fingerprint

            const res = await fetch('/api/ai-fi/auth/sigil/resonate', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    sigilToken: activeToken,
                    deviceFingerprint: fingerprint,
                    resonancePulse: {
                        frequency: pulseData.frequency, // Echo back the frequency (perfect match for now)
                        timestamp: Date.now()
                    }
                })
            });

            if (res.ok) {
                const data = await res.json();
                onSuccess(data.resonance, activeToken);
            } else {
                console.warn("Resonance failed");
                onSuccess(0, activeToken);
            }
        } catch (err) {
            console.error("Resonance error", err);
            onSuccess(0, activeToken);
        }
    };

    if (mode === 'ambient') {
        return null; // Simplified for now
    }

    return (
        <div className="flex flex-col items-center justify-center p-8 rounded-[2rem] surface-immaculate glass-prism-edge">
            <h3 className="text-xl font-bold text-[var(--text-primary)] mb-2 tracking-tight uppercase">Resonance Handshake</h3>
            <p className="text-[var(--text-secondary)] text-xs mb-8 tracking-widest opacity-60">ALIGN FREQUENCY // SYSTEM CORE</p>

            <div className="relative group cursor-pointer" onClick={!isResonating ? handleResonanceAttempt : undefined}>
                <canvas
                    ref={canvasRef}
                    width={300}
                    height={300}
                    className="rounded-full transition-transform duration-500 group-hover:scale-105"
                />

                {!isResonating && (
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <motion.div
                            animate={{ opacity: [0.4, 0.8, 0.4] }}
                            transition={{ repeat: Infinity, duration: 2 }}
                            className="text-[var(--text-primary)] text-sm font-bold tracking-widest bg-white/50 backdrop-blur-sm px-4 py-1 rounded-full border border-white/60"
                        >
                            TAP TO SYNC
                        </motion.div>
                    </div>
                )}
            </div>

            <AnimatePresence>
                {isResonating && (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="w-full mt-8 px-4"
                    >
                        <div className="flex justify-between text-[10px] text-[var(--signal-cyan)] font-mono mb-2 tracking-widest">
                            <span>COHERENCE SYNC</span>
                            <span>{progress}%</span>
                        </div>
                        <div className="h-1 w-full bg-[var(--text-mono)]/10 rounded-full overflow-hidden">
                            <motion.div
                                className="h-full bg-[var(--signal-cyan)]"
                                initial={{ width: 0 }}
                                animate={{ width: `${progress}%` }}
                            />
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};
