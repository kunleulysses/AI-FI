'use client';

import React, { useRef, useState, useEffect } from 'react';

interface HolographicTiltProps {
    children: React.ReactNode;
    className?: string;
    intensity?: number;
}

/**
 * HolographicTilt
 * 
 * Adds a physics-based 3D tilt effect to its children.
 * Simulates refractive glass with a dynamic "glare" gradient.
 */
export default function HolographicTilt({
    children,
    className = '',
    intensity = 15
}: HolographicTiltProps) {
    const ref = useRef<HTMLDivElement>(null);
    const [rotation, setRotation] = useState({ x: 0, y: 0 });
    const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!ref.current) return;

        const rect = ref.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        // Calculate percentage position (0-100)
        const xPct = (x / rect.width) * 100;
        const yPct = (y / rect.height) * 100;

        // Calculate rotation (center is 0,0)
        // Y rotation is driven by X position (left/right tilt)
        // X rotation is driven by Y position (up/down tilt) - inverted for natural feel
        const yRot = ((x / rect.width) - 0.5) * intensity;
        const xRot = ((y / rect.height) - 0.5) * -intensity;

        setRotation({ x: xRot, y: yRot });
        setGlare({ x: xPct, y: yPct, opacity: 1 });
    };

    const handleMouseLeave = () => {
        // Reset to flat
        setRotation({ x: 0, y: 0 });
        setGlare(prev => ({ ...prev, opacity: 0 }));
    };

    return (
        <div
            ref={ref}
            className={`relative preserve-3d perspective-1000 ${className}`}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
                transformStyle: 'preserve-3d',
                transform: `perspective(1000px) rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
                transition: 'transform 0.1s ease-out'
            }}
        >
            <div className="relative z-10 h-full">
                {children}
            </div>

            {/* Caustic Glare Overlay (Hyper-Real Polish) */}
            <div
                className="absolute inset-0 pointer-events-none z-20 rounded-[inherit]"
                style={{
                    // Sharp, high-contrast sheen for cut crystal look
                    background: `linear-gradient(135deg, transparent 40%, rgba(255,255,255,0.8) 45%, rgba(0, 212, 170, 0.6) 50%, transparent 60%)`,
                    opacity: glare.opacity,
                    transform: `translateX(${glare.x}% translateY(${glare.y}%) scale(2)`, // Move the sheen across
                    mixBlendMode: 'overlay',
                    transition: 'opacity 0.2s ease',
                }}
            />

            {/* Soft Ambient Glow */}
            <div
                className="absolute inset-0 pointer-events-none z-10 rounded-[inherit]"
                style={{
                    background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(255,255,255,0.4) 0%, transparent 70%)`,
                    opacity: glare.opacity * 0.5,
                    transition: 'opacity 0.3s ease',
                    mixBlendMode: 'soft-light'
                }}
            />
        </div>
    );
}
