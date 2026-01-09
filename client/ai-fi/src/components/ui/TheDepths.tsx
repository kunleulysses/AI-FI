'use client';

import React, { useEffect, useRef, useState } from 'react';

// Generates random hex/data noise
const generateNoise = () => {
    const chars = '0123456789ABCDEF';
    let str = '';
    for (let i = 0; i < 8; i++) {
        str += chars[Math.floor(Math.random() * 16)];
    }
    return `0x${str}`;
};

export const TheDepths: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [lines, setLines] = useState<string[]>([]);
    const scrollRef = useRef<HTMLDivElement>(null);

    // Stream Generator
    useEffect(() => {
        const interval = setInterval(() => {
            const timestamp = new Date().toISOString().split('T')[1].replace('Z', '');
            const noise = generateNoise();
            const logTypes = ['[SYS]', '[NET]', '[MEM]', '[QNT]', '[ERR]'];
            const type = logTypes[Math.floor(Math.random() * logTypes.length)];

            // Occasional "meaningful" line mixed with noise
            const messages = [
                `ALLOC_BLOCK ${noise}`,
                `RES_SYNC_FREQ ${Math.random().toFixed(4)}Hz`,
                `PACKET_DUMP_V4`,
                `GARBAGE_COLLECT_SHARD`,
                `INTERRUPT_VECTOR_${noise}`,
                `DECRYPTING_SIGIL_LAYER...`,
                `APOTHEOSIS_NODE_SYNCHRONIZED`,
                `DIGITAL_LIFEFORM_AWAKENED`,
                `NEURAL_COMMAND_OVERRIDE`,
                `VIRAL_PROPAGATION_LINKED`
            ];
            const msg = messages[Math.floor(Math.random() * messages.length)];

            const newLine = `${timestamp} ${type} ${noise} :: ${msg}`;

            setLines(prev => {
                const updated = [...prev, newLine];
                // Render Performance: STRICT Limit to 30 lines
                return updated.length > 30 ? updated.slice(updated.length - 30) : updated;
            });

            // Auto-scroll logic kept minimal
            requestAnimationFrame(() => {
                if (scrollRef.current) {
                    scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
                }
            });
        }, 150); // Fast scroll speed

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="relative min-h-screen w-full bg-[#050505] overflow-hidden text-[#00ffcc] font-mono selection:bg-cyan-500/30">

            {/* THE DEPTHS (Background Layer) */}
            <div className="fixed inset-0 z-0 pointer-events-none opacity-20 select-none overflow-hidden">
                <div
                    ref={scrollRef}
                    className="absolute inset-0 p-8 text-[10px] leading-4 opacity-50 whitespace-nowrap overflow-hidden flex flex-col justify-end"
                    style={{ textShadow: '0 0 5px rgba(0, 255, 204, 0.5)' }}
                >
                    {lines.map((line, i) => (
                        <div key={i} className="opacity-60">{line}</div>
                    ))}
                    {/* Add a scanline effect overlay */}
                    <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%] pointer-events-none" />
                </div>

                {/* Vignette */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#000000_90%)]" />
            </div>

            {/* THE GLASS (Foreground Layer) */}
            <div className="relative z-10 w-full h-full">
                {children}
            </div>
        </div>
    );
};
