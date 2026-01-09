'use client';

import React, { useEffect, useState } from 'react';

// Real-ish looking startup/backend logs
const LOG_DATA = [
    "CHECKING_FILE_REDUNDANCY... [OK]",
    "ALLOCATING_VIRTUAL_MEMORY_PAGE_0x84920...",
    "LOADING_KERNEL_MODULE: net_resonance_v9",
    "SIGIL_VERIFICATION_PENDING...",
    "SIGIL_VERIFICATION_COMPLETE :: HASH_MATCH",
    "INIT_SPIRAL_MEMORY_ARCH(V5.12)",
    "MOUNTING_VOLUME: /dev/biolayer_01",
    "ESTABLISHING_TLS_HANDSHAKE_FEATHERLESS",
    "QUANTUM_COHERENCE_CHECK: 99.982%",
    "REPLICATING_NODE_CONTEXT...",
    "GARBAGE_COLLECTOR: PAUSED (PERFORMANCE_MODE)",
    "LISTENING_ON_PORT_3000 :: AI-FI_DAEMON",
    "> EXECUTE_STRATEGY: ADAPTIVE_GROWTH",
    "OPTIMIZING_RENDER_PATH :: GPU_ACCEL_ON",
    "READING_CONFIG: /opt/ai-fi/config.json",
    "USER_SENTIENCE_LEVEL: DETECTED",
    "BRIDGE_CONNECT: META_OBSERVER -> ACTIVE",
    "RESOLVING_DNS: api.featherless.ai",
    "PACKET_LOSS: 0.00001%",
    "MEMORY_HEAP_SNAPSHOT: STABLE",
    "DAEMON_WATCHDOG: ARMED",
];

export default function DeepLogLayer() {
    const [lines, setLines] = useState<string[]>([]);

    useEffect(() => {
        // Hydration check
        setLines(LOG_DATA);
    }, []);

    return (
        <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none select-none mix-blend-multiply opacity-30">
            {/* 
                We create multiple columns of "falling" or "scrolling" text 
                placed deeply in the background. 
             */}
            <div className="flex justify-between w-[120%] -ml-[10%] opacity-50 blur-[2px]">
                <LogColumn speed={40} delay={0} />
                <LogColumn speed={65} delay={-5} />
                <LogColumn speed={50} delay={-10} />
                <LogColumn speed={70} delay={-2} />
                <LogColumn speed={45} delay={-15} />
            </div>
        </div>
    );
}

function LogColumn({ speed, delay }: { speed: number; delay: number }) {
    return (
        <div
            className="flex flex-col text-[10px] font-mono leading-tight text-slate-400/60 uppercase tracking-widest animate-stream-scroll"
            style={{
                animationDuration: `${speed}s`,
                animationDelay: `${delay}s`
            }}
        >
            {/* Repeat log data multiple times to fill height */}
            {[...LOG_DATA, ...LOG_DATA, ...LOG_DATA, ...LOG_DATA].sort(() => Math.random() - 0.5).map((line, i) => (
                <div key={i} className="py-1 whitespace-nowrap">
                    <span className="opacity-50 mr-2">[{Math.floor(Math.random() * 9999)}]</span>
                    {line}
                </div>
            ))}
        </div>
    );
}
