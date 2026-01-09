'use client';

import React, { useEffect, useState, useRef } from 'react';

export const VoiceCore = () => {
    const [isListening, setIsListening] = useState(false);
    const [isSpeaking, setIsSpeaking] = useState(false);
    const [toast, setToast] = useState<string | null>(null);
    const recognitionRef = useRef<any>(null);

    useEffect(() => {
        if (typeof window !== 'undefined') {
            const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
            if (SpeechRecognition) {
                const recognition = new SpeechRecognition();
                recognition.continuous = false; // Capture one command at a time
                recognition.interimResults = false;
                recognition.lang = 'en-US';

                recognition.onstart = () => setIsListening(true);

                recognition.onresult = async (event: any) => {
                    const transcript = event.results[0][0].transcript;
                    console.log('🎤 Voice Input:', transcript);

                    setIsListening(false);
                    setIsSpeaking(true); // Indicate processing
                    setToast(`COMMAND RECOGNIZED: "${transcript}"`); // Show Toast

                    // Send to AI
                    try {
                        const res = await fetch('/api/voice/interact', {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({ text: transcript })
                        });
                        const data = await res.json();

                        // Play Audio Response
                        if (data.audio) {
                            const audio = new Audio(`data:audio/mp3;base64,${data.audio}`);
                            audio.onended = () => { setIsSpeaking(false); setToast(null); }; // Clear toast after speech
                            audio.play();
                        } else {
                            setIsSpeaking(false);
                            setTimeout(() => setToast(null), 3000);
                        }
                    } catch (e) {
                        console.error('Core Interaction Failed', e);
                        setIsSpeaking(false);
                        setToast('ERROR: CONNECTION FAILED');
                        setTimeout(() => setToast(null), 3000);
                    }
                };

                recognition.onerror = (event: any) => {
                    console.error('Speech Recognition Error', event.error);
                    setIsListening(false);
                };

                recognition.onend = () => {
                    if (isListening) setIsListening(false);
                };

                recognitionRef.current = recognition;
            } else {
                console.warn('Voice API not supported in this browser.');
            }
        }
    }, []);

    const toggleListen = () => {
        if (!recognitionRef.current) return;

        if (isListening) {
            recognitionRef.current.stop();
            setIsListening(false);
        } else {
            try {
                recognitionRef.current.start();
            } catch (e) {
                // Usually means already started
            }
        }
    };

    return (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 flex flex-col items-center gap-4">

            {/* TOAST NOTIFICATION - Floating above */}
            {toast && (
                <div className="absolute bottom-24 px-4 py-2 bg-cyan-900/80 border border-cyan-500/50 rounded-full text-cyan-200 text-xs font-mono tracking-wider shadow-[0_0_20px_rgba(6,182,212,0.3)] animate-in fade-in slide-in-from-bottom-2 whitespace-nowrap">
                    {toast}
                </div>
            )}

            {/* CORE VISUALIZER */}
            <button
                onClick={toggleListen}
                className={`relative w-20 h-20 rounded-full flex items-center justify-center transition-all duration-700 ease-[var(--ease-magnetic)]
                    ${isListening ? 'scale-110 shadow-[0_0_60px_var(--signal-cyan)]' : 'hover:scale-105 hover:shadow-[0_0_30px_rgba(6,182,212,0.4)]'}
                    ${isSpeaking ? 'animate-pulse-fast shadow-[0_0_80px_var(--signal-green)]' : ''}
                `}
            >
                {/* Glass Shell */}
                <div className="absolute inset-0 rounded-full bg-cyan-500/10 backdrop-blur-md border border-cyan-400/30" />

                {/* Inner Core */}
                <div className={`w-8 h-8 rounded-full bg-cyan-400 shadow-[0_0_20px_cyan] transition-all duration-300
                    ${isListening ? 'animate-ping opacity-75' : 'opacity-100'}
                `} />

                {/* Rotating Ring */}
                <div className={`absolute inset-0 rounded-full border-t border-cyan-200/50 animate-spin-slow transition-opacity duration-500 ${isListening ? 'opacity-100' : 'opacity-30'}`} />
            </button>

            {/* STATUS TEXT */}
            <div className={`text-[10px] font-mono tracking-[0.3em] text-cyan-400 transition-opacity duration-500 ${isListening || isSpeaking ? 'opacity-100' : 'opacity-0'}`}>
                {isSpeaking ? 'PROCESSING...' : isListening ? 'LISTENING (WEB API)' : ''}
            </div>

        </div>
    );
};
