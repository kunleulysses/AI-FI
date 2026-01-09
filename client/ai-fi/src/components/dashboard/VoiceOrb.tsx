'use client';

import React, { useRef, useEffect, useState } from 'react';
import { Mic, MicOff, Activity } from 'lucide-react';

interface VoiceOrbProps {
    isActive: boolean;
    isListening: boolean;
    isSpeaking: boolean;
    onToggle: () => void;
}

export function VoiceOrb({ isActive, isListening, isSpeaking, onToggle }: VoiceOrbProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [amplitude, setAmplitude] = useState(0);

    // Animation Loop
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let animationFrameId: number;
        let time = 0;

        const resize = () => {
            canvas.width = canvas.parentElement?.clientWidth || 300;
            canvas.height = canvas.parentElement?.clientHeight || 300;
        };
        window.addEventListener('resize', resize);
        resize();

        const render = () => {
            time += 0.05;

            // Target amplitude based on state
            let targetAmp = 0.2; // Idle breathing
            if (isListening) targetAmp = 0.8 + Math.sin(time * 2) * 0.2; // Active listening
            if (isSpeaking) targetAmp = 0.6 + Math.random() * 0.4; // Speaking chaos

            // Smooth modulation
            setAmplitude(prev => prev + (targetAmp - prev) * 0.1);

            ctx.clearRect(0, 0, canvas.width, canvas.height);
            const centerX = canvas.width / 2;
            const centerY = canvas.height / 2;
            const baseRadius = 60;

            // Draw Orb Core
            const gradient = ctx.createRadialGradient(centerX, centerY, 10, centerX, centerY, baseRadius * 1.5);
            gradient.addColorStop(0, isListening ? 'rgba(34, 211, 238, 0.8)' : isSpeaking ? 'rgba(168, 85, 247, 0.8)' : 'rgba(94, 234, 212, 0.5)'); // Cyan / Purple / Teal
            gradient.addColorStop(1, 'rgba(0,0,0,0)');

            ctx.fillStyle = gradient;
            ctx.beginPath();
            ctx.arc(centerX, centerY, baseRadius + Math.sin(time) * 5, 0, Math.PI * 2);
            ctx.fill();

            // Draw Waveforms (Holographic Rings)
            ctx.strokeStyle = isListening ? '#22d3ee' : isSpeaking ? '#a855f7' : '#5eead4';
            ctx.lineWidth = 2;

            for (let i = 0; i < 3; i++) {
                ctx.beginPath();
                for (let angle = 0; angle < Math.PI * 2; angle += 0.1) {
                    const noise = Math.sin(angle * 5 + time * (i + 1)) * (amplitude * (isListening ? 15 : 5));
                    const r = baseRadius + 20 + (i * 15) + noise;
                    const x = centerX + Math.cos(angle + time * 0.2) * r;
                    const y = centerY + Math.sin(angle + time * 0.2) * r;
                    if (angle === 0) ctx.moveTo(x, y);
                    else ctx.lineTo(x, y);
                }
                ctx.closePath();
                ctx.stroke();
            }

            animationFrameId = requestAnimationFrame(render);
        };

        render();

        return () => {
            window.removeEventListener('resize', resize);
            cancelAnimationFrame(animationFrameId);
        };
    }, [isListening, isSpeaking, amplitude]);

    return (
        <div className="relative w-full h-64 flex items-center justify-center overflow-hidden bg-[var(--surface-1)] rounded-2xl border border-[var(--border)] group">
            {/* Holographic Canvas */}
            <canvas ref={canvasRef} className="absolute inset-0 w-full h-full opacity-80" />

            {/* Status Text (Overlay) */}
            <div className="absolute bottom-4 left-0 right-0 text-center pointer-events-none">
                <span className={`text-xs font-mono tracking-widest uppercase transition-colors duration-500 ${isListening ? 'text-cyan-400' : isSpeaking ? 'text-purple-400' : 'text-[var(--muted)]'
                    }`}>
                    {isListening ? 'LISTENING...' : isSpeaking ? 'DATA TRANSMISSION' : 'VOICE INTERFACE ONLINE'}
                </span>
            </div>

            {/* Interaction Layer */}
            <button
                onClick={onToggle}
                className="absolute inset-0 w-full h-full cursor-pointer z-10 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity bg-black/10 backdrop-blur-[1px]"
            >
                <div className="p-3 bg-white/10 rounded-full border border-white/20 backdrop-blur-md shadow-[0_0_15px_rgba(255,255,255,0.2)]">
                    {isActive ? <MicOff className="w-6 h-6 text-white" /> : <Mic className="w-6 h-6 text-white" />}
                </div>
            </button>
        </div>
    );
}
