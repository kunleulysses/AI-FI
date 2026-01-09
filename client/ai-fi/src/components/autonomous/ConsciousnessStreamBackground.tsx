'use client';

import React, { useEffect, useRef } from 'react';

/**
 * ConsciousnessStreamBackground (The Respiration System)
 * 
 * Replaces the "Data Rain" with a "Living Nebula" fluid simulation.
 * It simulates large, diffuse masses of color that react to cursor velocity (drag/wake).
 * 
 * Concept: "The air in the room."
 */
export default function ConsciousnessStreamBackground() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let width = canvas.width = window.innerWidth;
        let height = canvas.height = window.innerHeight;

        // Mouse Physics
        let mouse = { x: width / 2, y: height / 2 };
        let prevMouse = { x: width / 2, y: height / 2 };
        let velocity = { x: 0, y: 0 };

        // Nebula Blobs
        const BLOBS = [
            { x: width * 0.3, y: height * 0.4, r: 400, color: 'rgba(139, 92, 246, 0.08)', vx: 0.2, vy: 0.1 }, // Desaturated Violet
            { x: width * 0.7, y: height * 0.6, r: 500, color: 'rgba(20, 184, 166, 0.06)', vx: -0.1, vy: 0.2 }, // Mint-Teal
            { x: width * 0.5, y: height * 0.5, r: 600, color: 'rgba(255, 255, 255, 0.8)', vx: 0, vy: 0, isVoid: true } // The "Void" light
        ];

        const animate = () => {
            ctx.clearRect(0, 0, width, height);

            // Calculate Mouse Velocity for "Drag" effect
            velocity.x = (mouse.x - prevMouse.x) * 0.1;
            velocity.y = (mouse.y - prevMouse.y) * 0.1;
            prevMouse.x = mouse.x;
            prevMouse.y = mouse.y;

            BLOBS.forEach(blob => {
                // Natural Drift
                if (!blob.isVoid) {
                    blob.x += blob.vx;
                    blob.y += blob.vy;

                    // Wall Bounce
                    if (blob.x < -blob.r || blob.x > width + blob.r) blob.vx *= -1;
                    if (blob.y < -blob.r || blob.y > height + blob.r) blob.vy *= -1;

                    // Mouse Drag Influence (Gravity)
                    const dx = mouse.x - blob.x;
                    const dy = mouse.y - blob.y;
                    const dist = Math.sqrt(dx * dx + dy * dy);

                    // The "Wake" - pull blobs slightly towards cursor movement path
                    if (dist < 800) {
                        blob.x += velocity.x * (1 - dist / 800) * 2;
                        blob.y += velocity.y * (1 - dist / 800) * 2;
                    }
                }

                // Draw Blob
                const gradient = ctx.createRadialGradient(blob.x, blob.y, 0, blob.x, blob.y, blob.r);
                if (blob.isVoid) {
                    // Subtle white glow in center
                    gradient.addColorStop(0, 'rgba(255, 255, 255, 0.0)');
                    gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
                } else {
                    gradient.addColorStop(0, blob.color);
                    gradient.addColorStop(1, 'transparent');
                }

                ctx.fillStyle = gradient;
                ctx.fillRect(0, 0, width, height);
            });

            requestAnimationFrame(animate);
        };

        const handleResize = () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        };

        const handleMouseMove = (e: MouseEvent) => {
            mouse.x = e.clientX;
            mouse.y = e.clientY;
        };

        window.addEventListener('resize', handleResize);
        window.addEventListener('mousemove', handleMouseMove);

        animate();

        return () => {
            window.removeEventListener('resize', handleResize);
            window.removeEventListener('mousemove', handleMouseMove);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="fixed inset-0 z-0 pointer-events-none"
            style={{ filter: 'blur(60px)' }} // Mega blur for diffusion
        />
    );
}
