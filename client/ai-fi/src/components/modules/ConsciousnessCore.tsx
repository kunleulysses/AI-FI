'use client';

import React, { useState, useEffect, useRef } from 'react';
import { GlassPanel } from '@/components/ui/GlassPanel';
import { Mic, MicOff, Brain, Sparkles, Volume2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const ConsciousnessCore: React.FC = () => {
    const [isListening, setIsListening] = useState(false);
    const [isSpeaking, setIsSpeaking] = useState(false);
    const [voiceActivity, setVoiceActivity] = useState<number[]>(new Array(20).fill(10));
    const [lastResponse, setLastResponse] = useState<string>("");

    const mediaRecorderRef = useRef<MediaRecorder | null>(null);
    const audioChunksRef = useRef<Blob[]>([]);
    const audioRef = useRef<HTMLAudioElement | null>(null);

    // Simulate idle visualizer
    useEffect(() => {
        if (!isListening && !isSpeaking) {
            const interval = setInterval(() => {
                setVoiceActivity(prev => prev.map(() => Math.random() * 15 + 5));
            }, 200);
            return () => clearInterval(interval);
        }
    }, [isListening, isSpeaking]);

    const startRecording = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            const mediaRecorder = new MediaRecorder(stream);
            mediaRecorderRef.current = mediaRecorder;
            audioChunksRef.current = [];

            mediaRecorder.ondataavailable = (event) => {
                audioChunksRef.current.push(event.data);
            };

            mediaRecorder.onstop = async () => {
                const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/wav' });
                await sendVoiceRequest(audioBlob);
                stream.getTracks().forEach(track => track.stop());
            };

            mediaRecorder.start();
            setIsListening(true);

            // Visualizer pulse for listening
            const vInterval = setInterval(() => {
                setVoiceActivity(prev => prev.map(() => Math.random() * 60 + 20));
            }, 80);
            return () => clearInterval(vInterval);
        } catch (err) {
            console.error('Microphone access denied:', err);
        }
    };

    const stopRecording = () => {
        if (mediaRecorderRef.current && isListening) {
            mediaRecorderRef.current.stop();
            setIsListening(false);
        }
    };

    const sendVoiceRequest = async (blob: Blob) => {
        const formData = new FormData();
        formData.append('audio', blob, 'request.wav');

        try {
            const res = await fetch('/api/consciousness/voice', {
                method: 'POST',
                body: formData
            });
            const data = await res.json();

            if (data.response) {
                setLastResponse(data.response);
                if (data.audio) {
                    playAudioResponse(data.audio);
                }
            }
        } catch (err) {
            console.error('Voice loop failed:', err);
        }
    };

    const playAudioResponse = (base64Audio: string) => {
        if (audioRef.current) {
            audioRef.current.src = base64Audio;
            audioRef.current.play();
            setIsSpeaking(true);

            audioRef.current.onended = () => {
                setIsSpeaking(false);
            };

            // Speaking visualizer
            const speakInterval = setInterval(() => {
                if (audioRef.current && !audioRef.current.paused) {
                    setVoiceActivity(prev => prev.map(() => Math.random() * 90 + 10));
                } else {
                    clearInterval(speakInterval);
                }
            }, 60);
        }
    };

    return (
        <GlassPanel variant="prism" className="h-full flex flex-col items-center justify-center p-8 relative overflow-hidden group">
            <audio ref={audioRef} className="hidden" />

            {/* Background Aesthetic Glow */}
            <div className={`absolute inset-0 bg-teal-500/5 transition-opacity duration-1000 ${isSpeaking ? 'opacity-100' : 'opacity-0'}`} />

            <div className="relative z-10 flex flex-col items-center gap-10 w-full">

                {/* THE CORE */}
                <div className="relative">
                    <div className={`w-56 h-56 rounded-full border border-teal-500/10 flex items-center justify-center transition-all duration-1000 ${isListening || isSpeaking ? 'scale-110 border-teal-500/30 shadow-[0_0_50px_rgba(20,184,166,0.1)]' : 'scale-100'}`}>
                        <div className={`w-44 h-44 rounded-full bg-white/40 backdrop-blur-3xl border border-white shadow-premium flex items-center justify-center overflow-hidden relative`}>

                            {/* Waveform Visualization */}
                            <div className="flex items-center gap-1.5 h-20">
                                {voiceActivity.map((height, i) => (
                                    <motion.div
                                        key={i}
                                        className={`w-1.5 rounded-full transition-colors duration-500 ${isListening ? 'bg-red-500' : isSpeaking ? 'bg-teal-500' : 'bg-slate-300'}`}
                                        animate={{ height: `${height}%` }}
                                        transition={{ duration: 0.1 }}
                                    />
                                ))}
                            </div>

                            <div className="absolute inset-0 pointer-events-none">
                                <Sparkles className="absolute top-10 right-10 w-4 h-4 text-teal-400/20 animate-pulse" />
                            </div>
                        </div>
                    </div>

                    <div className="absolute inset-0 rounded-full border border-slate-200/40 animate-[spin_20s_linear_infinite]" />
                    <div className="absolute -inset-4 rounded-full border border-teal-500/5 animate-[spin_30s_linear_infinite_reverse]" />
                </div>

                {/* Subtitle / Response display */}
                <AnimatePresence>
                    {lastResponse && (
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            className="max-w-md text-center py-2 px-6 bg-slate-100/50 backdrop-blur-sm rounded-2xl border border-slate-200 text-[11px] font-bold text-slate-800 tracking-tight"
                        >
                            {lastResponse}
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Controls */}
                <div className="flex flex-col items-center gap-4">
                    <button
                        onMouseDown={startRecording}
                        onMouseUp={stopRecording}
                        onTouchStart={startRecording}
                        onTouchEnd={stopRecording}
                        className={`group relative px-10 py-5 rounded-full text-xs font-black tracking-[0.2em] transition-all duration-500 ${isListening
                                ? 'bg-red-600 text-white shadow-[0_0_30px_rgba(239,68,68,0.4)] scale-95'
                                : 'bg-slate-900 text-white hover:bg-black hover:shadow-2xl shadow-xl'
                            }`}
                    >
                        <span className="relative z-10 flex items-center gap-3">
                            {isListening ? (
                                <>
                                    <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                                    TRANSCRIBING...
                                </>
                            ) : (
                                <>
                                    <Mic className="w-4 h-4 text-teal-400 transition-transform group-hover:scale-110" />
                                    HOLD_TO_COMMUNICATE
                                </>
                            )}
                        </span>
                    </button>

                    <div className="flex items-center gap-2 text-[10px] text-slate-400 font-bold uppercase tracking-widest">
                        <span className={`w-1.5 h-1.5 rounded-full ${isSpeaking ? 'bg-teal-500 shadow-[0_0_8px_rgba(20,184,166,0.5)]' : 'bg-slate-200'}`} />
                        {isSpeaking ? 'Synthesizing Output' : isListening ? 'Capturing Neural Input' : 'Neural Stream Ready'}
                    </div>
                </div>

            </div>
        </GlassPanel>
    );
};
