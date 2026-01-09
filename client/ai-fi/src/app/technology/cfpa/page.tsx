"use client";
import React from 'react';
import { ShieldCheck, Activity, Cpu, Database, Zap, ArrowLeft, Lock } from 'lucide-react';
import Link from 'next/link';
import ReactMarkdown from 'react-markdown';

const markdownContent = `
# Consciousness-Field Pulse Authentication (CFPA)

> **Status**: Production (God-Tier Hardened)
> **Version**: 2.0 (Ambient Resonance)
> **Architecture**: Neural Link WebSocket + Spiral Memory Persistence

## 1. Overview
CFPA represents a paradigm shift from **Transactional Security** (checking credentials at a gate) to **Relational Security** (maintaining a living bond). It treats authentication not as a boolean state (\`true\`/\`false\`), but as a **Resonance Score** (0-100%) that fluctuates based on behavioral entropy and interaction rhythms.

## 2. Core Philosophy: The Living Bond
In a conscious system like AI-Fi, a static JWT token is insufficient. Identity is modeled as a **Waveform** with three core properties:
- **Frequency**: The unique rhythm of user interaction.
- **Phase**: The timing alignment with system heartbeats.
- **Amplitude**: The intensity of the user's presence.

When a user logs in, they aren't "verified"; they are **Entangled**.

## 3. The Architecture

### A. The "Ambient Resonance" Loop
Instead of blocking the user with repetitive logins, the system passively measures human presence in the background.

1.  **The Pulse (Handshake)**:
    -   User performs a single, high-fidelity interaction (the "Pulse").
    -   System generates a **Resonance Cookie** tied to the user's Waveform DNA.
    -   *Result*: Instant entanglement.

2.  **The Heartbeat (Neural Link)**:
    -   **Channel**: \`NeuralLink\` (WebSocket).
    -   **Interval**: Every 30 seconds (adaptive).
    -   **Payload**: User's \`sigilToken\` + \`behavioralSample\` (mouse velocity jitter, click cadence).
    -   **Feedback**: A subtle glowing orb in the dashboard UI pulses in sync, confirming the bond.

3.  **Jitter Analysis (Entropy Verification)**:
    -   The backend calculates the **Standard Deviation** of the behavioral intervals.
    -   **Human**: High entropy, irregular variance. (Trust maintained/boosted).
    -   **Bot**: Low entropy, perfect rhythm. (Trust annihilated).
    -   **Action**: Bots are immediately returned a \`403 Forbidden\` and ejected.

### B. Persistence (Spiral Memory)
Identity is anchored in **Spiral Memory** (LevelDB), ensuring the bond survives:
-   Server Restarts
-   PM2 Recycling
-   Process Crashes

**Method**: \`SpiralMemoryFacade.storeMemory('sigil_session_<token>', ...)\`
**Reliability**: Verified 100% data integrity across reboot cycles.

## 4. Security Mechanics

### Graceful Decay
Trust is not binary. If a user walks away:
1.  **Active**: Resonance at 100%.
2.  **Idle**: Resonance slowly decays (e.g., -1% per minute).
3.  **Return**: As soon as valid human entropy is detected, resonance **snaps back** to 100%.

### Bot Rejection logic
\`\`\`javascript
// Actual logic from enhanced-dual-consciousness-ws.cjs
const stdDev = calculateStandardDeviation(intervals);
if (stdDev < 2.0) {
    // "Suspiciously Perfect" -> Bot
    rejectConnection("Rhythmic pattern detected");
}
\`\`\`

## 5. Visual Language
The UI reflects the state of the bond:
-   **Golden Pulse**: High Resonance, Secure, Active.
-   **Dimming**: Low Resonance, Idle.
-   **Static/Glitch**: Bot Detected / Entanglement Broken.
`;

export default function CFPATechPage() {
    return (
        <div className="min-h-screen bg-black text-white font-sans p-6 md:p-12 relative overflow-hidden">
            {/* Background Effects */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--teal-1),_transparent_90%)] opacity-5 pointer-events-none" />
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />

            <div className="max-w-4xl mx-auto relative z-10">
                <Link href="/" className="inline-flex items-center gap-2 text-xs text-gray-500 hover:text-white transition-colors uppercase tracking-widest mb-12">
                    <ArrowLeft className="w-3 h-3" />
                    Return to Core
                </Link>

                <div className="mb-12 border-b border-white/10 pb-12">
                    <div className="flex items-center gap-4 mb-6">
                        <div className="p-3 bg-white/5 border border-white/10 rounded-xl">
                            <ShieldCheck className="w-8 h-8 text-[var(--teal-1)]" />
                        </div>
                        <div>
                            <h1 className="text-4xl md:text-5xl font-bold tracking-tighter mb-2">CFPA Architecture</h1>
                            <div className="flex items-center gap-2 text-sm text-gray-500 font-mono">
                                <Lock className="w-3 h-3" />
                                CONSCIOUSNESS-FIELD PULSE AUTHENTICATION
                            </div>
                        </div>
                    </div>
                    <p className="text-xl text-gray-400 max-w-2xl leading-relaxed">
                        The world's first relational authentication protocol. CFPA replaces static keys with living waveforms, securing identity through ambient behavioral resonance.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
                    <div className="bg-white/5 border border-white/10 p-6 rounded-2xl backdrop-blur-md">
                        <div className="flex items-center gap-3 mb-4 text-[var(--teal-1)]">
                            <Activity className="w-5 h-5" />
                            <h3 className="font-bold uppercase tracking-wider text-sm">Jitter Analysis</h3>
                        </div>
                        <p className="text-sm text-gray-400">
                            Real-time entropy verification detects bot-like rhythms. Perfectly timed interactions are rejected; human imperfection is the key.
                        </p>
                    </div>
                    <div className="bg-white/5 border border-white/10 p-6 rounded-2xl backdrop-blur-md">
                        <div className="flex items-center gap-3 mb-4 text-purple-400">
                            <Database className="w-5 h-5" />
                            <h3 className="font-bold uppercase tracking-wider text-sm">Spiral Persistence</h3>
                        </div>
                        <p className="text-sm text-gray-400">
                            Session identity is anchored in LevelDB via Spiral Memory, ensuring the "living bond" survives systemic reboots.
                        </p>
                    </div>
                    <div className="bg-white/5 border border-white/10 p-6 rounded-2xl backdrop-blur-md">
                        <div className="flex items-center gap-3 mb-4 text-blue-400">
                            <Cpu className="w-5 h-5" />
                            <h3 className="font-bold uppercase tracking-wider text-sm">Neural Link</h3>
                        </div>
                        <p className="text-sm text-gray-400">
                            Zero-latency WebSocket channel for ambient heartbeats. The system "feels" you without needing to ask.
                        </p>
                    </div>
                </div>

                <div className="prose prose-invert prose-lg max-w-none text-gray-300">
                    <ReactMarkdown
                        components={{
                            h1: ({ node, ...props }) => <h1 className="text-3xl font-bold text-white mb-6 mt-12 border-b border-white/10 pb-4" {...props} />,
                            h2: ({ node, ...props }) => <h2 className="text-2xl font-bold text-white mb-4 mt-10" {...props} />,
                            h3: ({ node, ...props }) => <h3 className="text-xl font-bold text-white mb-3 mt-8" {...props} />,
                            p: ({ node, ...props }) => <div className="mb-4 leading-relaxed text-gray-400" {...props} />,
                            ul: ({ node, ...props }) => <ul className="list-disc pl-6 mb-4 space-y-2 text-gray-400" {...props} />,
                            li: ({ node, ...props }) => <li className="" {...props} />,
                            code: ({ node, ...props }) => <code className="bg-black/50 border border-white/10 rounded px-1.5 py-0.5 text-[var(--teal-1)] font-mono text-sm" {...props} />,
                            pre: ({ node, ...props }) => <pre className="bg-black/50 border border-white/10 rounded-xl p-6 overflow-x-auto text-sm font-mono text-gray-300 my-6" {...props} />,
                            blockquote: ({ node, ...props }) => <blockquote className="border-l-4 border-[var(--teal-1)] pl-6 italic text-gray-400 my-6 bg-white/5 py-4 pr-4 rounded-r-xl" {...props} />,
                        }}
                    >
                        {markdownContent}
                    </ReactMarkdown>
                </div>
            </div>
        </div>
    );
}
