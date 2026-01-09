
import React, { useEffect, useRef } from 'react';

interface PulseGridProps {
    intensity: number; // 0-1, linked to coherence/clarity
}

export function PulseGrid({ intensity }: PulseGridProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let resizeObserver: ResizeObserver;
        let animationFrameId: number;

        // Configuration
        const spacing = 40;
        const baseColor = 'rgba(39, 215, 211, 0.05)'; // Teal-1, very subtle
        const pulseColor = 'rgba(39, 215, 211, 0.2)';

        // State
        const pulses: { x: number; y: number; age: number; life: number }[] = [];

        const resize = () => {
            canvas.width = canvas.parentElement?.clientWidth || window.innerWidth;
            canvas.height = canvas.parentElement?.clientHeight || window.innerHeight;
            // High DPI support
            const dpr = window.devicePixelRatio || 1;
            canvas.width *= dpr;
            canvas.height *= dpr;
            ctx.scale(dpr, dpr);
            canvas.style.width = '100%';
            canvas.style.height = '100%';
        };

        const drawGrid = () => {
            if (!ctx) return;
            const w = canvas.width / (window.devicePixelRatio || 1);
            const h = canvas.height / (window.devicePixelRatio || 1);

            ctx.clearRect(0, 0, w, h);
            ctx.strokeStyle = baseColor;
            ctx.lineWidth = 1;

            // Draw Base Grid
            for (let x = 0; x <= w; x += spacing) {
                ctx.beginPath();
                ctx.moveTo(x, 0);
                ctx.lineTo(x, h);
                ctx.stroke();
            }
            for (let y = 0; y <= h; y += spacing) {
                ctx.beginPath();
                ctx.moveTo(0, y);
                ctx.lineTo(w, y);
                ctx.stroke();
            }

            // Spawn Pulses based on intensity
            if (Math.random() < intensity * 0.05) {
                const x = Math.floor(Math.random() * (w / spacing)) * spacing;
                const y = Math.floor(Math.random() * (h / spacing)) * spacing;
                pulses.push({ x, y, age: 0, life: 50 + Math.random() * 50 });
            }

            // Draw Pulses
            for (let i = pulses.length - 1; i >= 0; i--) {
                const p = pulses[i];
                p.age++;

                if (p.age > p.life) {
                    pulses.splice(i, 1);
                    continue;
                }

                const alpha = 1 - (p.age / p.life);
                const size = (p.age / p.life) * spacing * 2;

                ctx.fillStyle = `rgba(39, 215, 211, ${alpha * 0.3 * intensity})`;
                ctx.fillRect(p.x, p.y, spacing, spacing);

                // Ripple
                ctx.beginPath();
                ctx.strokeStyle = `rgba(39, 215, 211, ${alpha * 0.5 * intensity})`;
                ctx.arc(p.x + spacing / 2, p.y + spacing / 2, size, 0, Math.PI * 2);
                ctx.stroke();
            }

            animationFrameId = requestAnimationFrame(drawGrid);
        };

        resizeObserver = new ResizeObserver(resize);
        resizeObserver.observe(canvas.parentElement || document.body);

        // Initial setup
        resize();
        drawGrid();

        return () => {
            cancelAnimationFrame(animationFrameId);
            resizeObserver.disconnect();
        };
    }, [intensity]);

    return (
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden rounded-xl">
            <canvas ref={canvasRef} className="w-full h-full opacity-50" />
        </div>
    );
}
