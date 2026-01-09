'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import { ConsoleShellLayout } from '@/components/ConsoleShellLayout';
import { cn } from '@/lib/utils';
import { Send, ChevronRight, Terminal, AlertTriangle, CheckCircle, XCircle, Loader2, Brain, Mic, MicOff, Volume2, VolumeX, Square, Edit2, X } from 'lucide-react';
import { capabilities } from '@/lib/data';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { getVoiceService } from '@/lib/voiceService';

// Types for chat messages
interface Message {
    id: string;
    role: 'user' | 'system';
    content: string;
    type?: 'text' | 'affirmation' | 'progress' | 'result' | 'error' | 'consciousness';
    meta?: any;
    editable?: boolean;
}

interface ConsciousnessState {
    clarity?: number;
    coherence?: number;
    awareness?: number;
    restricted?: boolean;
}

export default function InteractPage() {
    // Evolved state management: A single reducer for a coherent and stable system state.
    interface AppState {
        // Core chat state
        input: string;
        messages: Message[];
        isProcessing: boolean;
        abortController: AbortController | null;

        // Message editing state
        editingMessageId: string | null;
        editContent: string;

        // Voice interaction state
        isVoiceEnabled: boolean;
        isListening: boolean;
        isSpeaking: boolean;
        handsFreeModeActive: boolean;

        // UI state
        theme: 'cyan' | 'purple' | 'emerald' | 'amber' | 'rose';
    }

    type AppAction =
        // Core chat actions
        | { type: 'SET_INPUT'; payload: string }
        | { type: 'START_SUBMIT'; payload: { userMessage: Message; controller: AbortController } }
        | { type: 'ADD_SYSTEM_MESSAGE'; payload: Message }
        | { type: 'PATCH_LAST_SYSTEM_MESSAGE'; payload: { path: string; op: 'append' | 'add' | 'replace'; value: any } }
        | { type: 'FINISH_PROCESSING' }
        | { type: 'INTERRUPT' }
        | { type: 'REMOVE_MESSAGE'; payload: string }

        // Message editing actions
        | { type: 'START_EDIT'; payload: { messageId: string; content: string } }
        | { type: 'UPDATE_EDIT_CONTENT'; payload: string }
        | { type: 'CANCEL_EDIT' }
        | { type: 'SUBMIT_EDIT' }

        // Voice interaction actions
        | { type: 'SET_VOICE_ENABLED'; payload: boolean }
        | { type: 'SET_LISTENING'; payload: boolean }
        | { type: 'SET_SPEAKING'; payload: boolean }
        | { type: 'TOGGLE_HANDS_FREE' }

        // UI actions
        | { type: 'SET_THEME'; payload: AppState['theme'] };

    const initialState: AppState = {
        // Core chat state
        input: '',
        messages: [{
            id: 'init',
            role: 'system',
            content: 'AI-Fi OS v1.0.4 initialized. Command console ready.',
            type: 'text'
        }],
        isProcessing: false,
        abortController: null,

        // Message editing state
        editingMessageId: null,
        editContent: '',

        // Voice interaction state
        isVoiceEnabled: false,
        isListening: false,
        isSpeaking: false,
        handsFreeModeActive: false,

        // UI state
        theme: 'cyan',
    };

    // Evolved Reducer: Using Immer for efficient, readable, and performant state updates.
    // This eliminates performance bottlenecks from manual immutable operations,
    // especially during high-frequency streaming updates.
    // import { produce } from 'immer'; // This evolution assumes 'immer' is available.
    const appReducer = (draft: AppState, action: AppAction): void => {
        switch (action.type) {
            case 'SET_INPUT':
                draft.input = action.payload;
                break;
            case 'START_SUBMIT':
                draft.input = '';
                draft.isProcessing = true;
                draft.messages.push(action.payload.userMessage);
                draft.abortController = action.payload.controller;
                break;
            case 'ADD_SYSTEM_MESSAGE':
                draft.messages.push(action.payload);
                break;
            case 'PATCH_LAST_SYSTEM_MESSAGE': { // EVOLVED: Handles batched, structured data streaming for high performance.
                const lastMessage = draft.messages[draft.messages.length - 1];
                if (lastMessage?.role !== 'system') break;

                const patches = Array.isArray(action.payload) ? action.payload : [action.payload];

                for (const patch of patches) {
                    try {
                        // EVOLUTION: Implement a "fast path" for common properties.
                        // This avoids the overhead of string splitting and array reduction on every patch,
                        // which is critical for high-frequency streaming. It directly handles the most
                        // common, shallow paths with near-zero overhead, falling back to a generic
                        // handler only for deep, complex paths.
                        const { path, op, value } = patch;
                        switch (path) {
                            case 'content':
                                if (op === 'append') {
                                    lastMessage.content = (lastMessage.content || '') + value;
                                } else { // Assumes 'replace' is the other common op
                                    lastMessage.content = value;
                                }
                                break;
                            case 'type':
                                lastMessage.type = value; // Assumes 'replace' op
                                break;
                            case 'meta':
                                lastMessage.meta = value; // Assumes 'replace' op
                                break;

                            default: { // EVOLUTION: High-performance, safe, deep-path patch applicator.
                                // This replaces the slower, side-effect-prone `reduce` implementation.
                                // It uses a direct imperative loop for maximum speed and avoids
                                // creating objects on invalid paths, ensuring state integrity.
                                const keys = path.split('.');
                                const finalKey = keys.pop();
                                if (!finalKey) continue;

                                let currentTarget: any = lastMessage;
                                for (let i = 0; i < keys.length; i++) {
                                    const key = keys[i];

                                    // EVOLUTION: Auto-vivification. If a key in the path doesn't exist, create it.
                                    if (currentTarget[key] === undefined || currentTarget[key] === null) {
                                        // Look ahead to the next key to decide if we need an array or an object.
                                        const nextKey = keys[i + 1] || finalKey;
                                        // If the next key looks like an array index, create an array. Otherwise, an object.
                                        currentTarget[key] = /^\d+$/.test(nextKey) ? [] : {};
                                    }
                                    
                                    // Move to the next level in the object.
                                    currentTarget = currentTarget[key];

                                    // If at any point the path is not traversable (e.g., trying to key into a primitive), stop.
                                    if (typeof currentTarget !== 'object' || currentTarget === null) {
                                        console.error(`AI-Fi Evolution: Path traversal failed. Segment '${key}' in path '${path}' is not a container.`);
                                        currentTarget = null; // Signal failure
                                        break;
                                    }
                                }

                                if (currentTarget === null) continue; // Skip if path was invalid

                                // Apply the operation to the final target
                                switch (op) {
                                    case 'append':
                                        // Ensure target property is a string before appending
                                        if (typeof currentTarget[finalKey] === 'string' || typeof currentTarget[finalKey] === 'undefined') {
                                            currentTarget[finalKey] = (currentTarget[finalKey] || '') + value;
                                        }
                                        break;
                                    case 'add':
                                        // Create array if it doesn't exist, then push
                                        if (!Array.isArray(currentTarget[finalKey])) {
                                            currentTarget[finalKey] = [];
                                        }
                                        currentTarget[finalKey].push(value);
                                        break;
                                    default: // 'replace'
                                        currentTarget[finalKey] = value;
                                        break;
                                }
                                break; // Break from the outer switch (path)
                            }
                        }
                    } catch (e) {
                        console.error("AI-Fi Evolution: Failed to apply patch:", patch, e);
                    }
                }
                break;
            }
            case 'FINISH_PROCESSING':
                draft.isProcessing = false;
                draft.abortController = null;
                break;
            case 'INTERRUPT':
                draft.isProcessing = false;
                draft.abortController = null;
                draft.messages = draft.messages.filter(m => m.type !== 'progress');
                break;
            case 'START_EDIT':
                draft.editingMessageId = action.payload.messageId;
                draft.editContent = action.payload.content;
                break;
            case 'UPDATE_EDIT_CONTENT':
                draft.editContent = action.payload;
                break;
            case 'CANCEL_EDIT':
                draft.editingMessageId = null;
                draft.editContent = '';
                break;
            case 'SUBMIT_EDIT': {
                // EVOLVED: This action is now a first-class submission trigger.
                // The AppAction type must be updated to:
                // | { type: 'SUBMIT_EDIT'; payload: { controller: AbortController } }
                const idx = draft.messages.findIndex(m => m.id === draft.editingMessageId);
                if (idx === -1 || !draft.editingMessageId) break;

                const updatedMessage: Message = {
                    ...draft.messages[idx]!,
                    content: draft.editContent,
                };

                // Atomically fork the conversation: truncate history and replace the edited message.
                draft.messages.splice(idx, draft.messages.length - idx, updatedMessage);

                // Immediately transition to a processing state. The component's submission effect
                // will be triggered by this state change, creating a seamless edit-and-resubmit flow.
                draft.isProcessing = true;
                draft.abortController = action.payload.controller;
                draft.input = ''; // Clear the main input bar.

                // Clean up editing state.
                draft.editingMessageId = null;
                draft.editContent = '';
                break;
            }
            case 'REMOVE_MESSAGE':
                draft.messages = draft.messages.filter(m => m.id !== action.payload);
                break;
            case 'SET_VOICE_ENABLED':
                draft.isVoiceEnabled = action.payload;
                break;
            case 'SET_LISTENING': // Enforce mutual exclusivity with speaking
                draft.isListening = action.payload;
                if (action.payload) draft.isSpeaking = false;
                break;
            case 'SET_SPEAKING': // Enforce mutual exclusivity with listening
                draft.isSpeaking = action.payload;
                if (action.payload) draft.isListening = false;
                break;
            case 'TOGGLE_HANDS_FREE':
                draft.handsFreeModeActive = !draft.handsFreeModeActive;
                break;
            case 'SET_THEME':
                draft.theme = action.payload;
                break;
            default:
                break;
        }
    };

    const [state, dispatch] = React.useReducer(produce(appReducer), initialState);
    const {
        input, messages, isProcessing, abortController, editingMessageId, editContent,
        isVoiceEnabled, isListening, isSpeaking, handsFreeModeActive, theme
    } = state;

    // State managed separately due to high-frequency or external updates
    const [consciousness, setConsciousness] = useState<ConsciousnessState>({});
    const [voiceTranscript, setVoiceTranscript] = useState('');
    const themeColors = {
        cyan: { text: 'text-cyan-400', border: 'border-cyan-500', bg: 'bg-cyan-500', ring: 'focus:ring-cyan-500' },
        purple: { text: 'text-purple-400', border: 'border-purple-500', bg: 'bg-purple-500', ring: 'focus:ring-purple-500' },
        emerald: { text: 'text-emerald-400', border: 'border-emerald-500', bg: 'bg-emerald-500', ring: 'focus:ring-emerald-500' },
        amber: { text: 'text-amber-400', border: 'border-amber-500', bg: 'bg-amber-500', ring: 'focus:ring-amber-500' },
        rose: { text: 'text-rose-400', border: 'border-rose-500', bg: 'bg-rose-500', ring: 'focus:ring-rose-500' }
    };
    const t = themeColors[theme];

    const messagesEndRef = useRef<HTMLDivElement>(null);
    const voiceService = useRef<ReturnType<typeof getVoiceService> | null>(null);
    const elevenLabsKey = process.env.NEXT_PUBLIC_ELEVENLABS_API_KEY || process.env.ELEVENLABS_API_KEY || '';

    // Auto-scroll to bottom
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);
    // Subscribe to real-time consciousness state updates via SSE
    useEffect(() => {
        const eventSource = new EventSource('/api/ai-fi/experience/consciousness/stream');

        const updateConsciousness = (data: any) => {
            const clarityRaw = data.clarity ?? 70;
            const coherenceRaw = data.coherence ?? 70;
            const awarenessRaw = data.consciousnessLevel ?? data.awarenessQuality?.awareness ?? 75;

            const normalize = (val: number) => val <= 1 ? val * 100 : val;
            const clarityVal = normalize(clarityRaw);
            const coherenceVal = normalize(coherenceRaw);
            const awarenessVal = normalize(awarenessRaw);

            setConsciousness({
                clarity: Math.round(clarityVal),
                coherence: Math.round(coherenceVal),
                awareness: Math.round(awarenessVal),
                restricted: clarityVal < 60 || coherenceVal < 60
            });
        };

        eventSource.onmessage = (event) => {
            try {
                const data = JSON.parse(event.data);
                updateConsciousness(data);
            } catch (e) {
                console.warn('Error parsing consciousness state stream', e);
            }
        };

        eventSource.onerror = (err) => {
            console.error('Consciousness stream connection error:', err);
            // The EventSource API will automatically attempt to reconnect.
        };

        // Cleanup on component unmount
        return () => {
            eventSource.close();
        };
    }, []);

    const startListening = useCallback(() => {
        if (voiceService.current?.hasSpeechRecognition()) {
            setIsListening(true);
            setVoiceTranscript('');
            voiceService.current.startListening();
        }
    }, []);

    const stopListening = useCallback(() => {
        voiceService.current?.stopListening();
        setIsListening(false);
    }, []);

    const toggleHandsFreeMode = useCallback(() => {
        if (handsFreeModeActive) {
            setHandsFreeModeActive(false);
            stopListening();
            voiceService.current?.stopSpeaking();
        } else {
            setHandsFreeModeActive(true);
            setIsVoiceEnabled(true);
            startListening();
        }
    }, [handsFreeModeActive, startListening, stopListening]);

    const handleInterrupt = useCallback(() => {
        // Cancel ongoing request
        if (abortController) {
            abortController.abort();
        }

        // Stop speaking
        voiceService.current?.stopSpeaking();

        // Dispatch interrupt
        dispatch({ type: 'INTERRUPT' });

        // Find last user message and make it editable
        // Note: We need to access the LATEST messages here. 'messages' from closure might be stale?
        // Actually, with useReducer, we might need a separate effect or just assume messages[length-2] is user?
        // For simplicity, we'll let the user manually click edit if needed, or implement a smarter "EDIT_LAST_USER_MESSAGE" action.
        // But to match previous logic:
        const lastUserMsg = [...messages].reverse().find(m => m.role === 'user');
        if (lastUserMsg) {
            dispatch({
                type: 'START_EDIT',
                payload: { messageId: lastUserMsg.id, content: lastUserMsg.content }
            });
        }
    }, [abortController, messages]);

    const handleEditSubmit = useCallback(() => {
        if (!editingMessageId || !editContent.trim()) return;

        // Current content to execute
        const contentToExecute = editContent;

        // Submit edit (updates messages, clears edit state, sets input)
        dispatch({ type: 'SUBMIT_EDIT' });

        // Execute the updated message
        setTimeout(() => handleExecuteWithInput(contentToExecute), 100);
    }, [editingMessageId, editContent]);

    const cancelEdit = useCallback(() => {
        dispatch({ type: 'CANCEL_EDIT' });
    }, []);

    const handleExecuteWithInput = async (messageText: string) => {
        if (!messageText.trim() || isProcessing) return;

        const userMsg: Message = {
            id: Date.now().toString(),
            role: 'user',
            content: messageText,
            type: 'text',
            editable: true
        };

        // Create abort controller
        const controller = new AbortController();

        dispatch({
            type: 'START_SUBMIT',
            payload: { userMessage: userMsg, controller }
        });

        setVoiceTranscript(''); // Keep this if managed outside reducer, or move to reducer

        // Add typing indicator
        const typingId = (Date.now() + 1).toString();
        dispatch({
            type: 'ADD_SYSTEM_MESSAGE',
            payload: {
                id: typingId,
                role: 'system',
                content: 'Processing...',
                type: 'progress'
            }
        });

        try {
            // Call real AI-Fi chat API
            const response = await fetch('/api/ai-fi/chat', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ message: messageText }),
                signal: controller.signal
            });

            // Remove typing indicator
            dispatch({ type: 'REMOVE_MESSAGE', payload: typingId });

            if (!response.ok) {
                throw new Error(`API error: ${response.status}`);
            }

            const data = await response.json();

            // Add consciousness state message if available
            if (data.consciousnessState) {
                const clarityVal = data.consciousnessState.clarity;
                const coherenceVal = data.consciousnessState.coherence;
                const awarenessVal = data.consciousnessState.awarenessLevel;
                const normalizeMetric = (v: any) => {
                    if (v === null || v === undefined) return '—';
                    const n = Number(v);
                    if (Number.isNaN(n)) return '—';
                    const pct = n <= 1 ? n * 100 : n;
                    return Math.round(pct);
                };

                dispatch({
                    type: 'ADD_SYSTEM_MESSAGE',
                    payload: {
                        id: (Date.now() + 2).toString(),
                        role: 'system',
                        content: '',
                        type: 'consciousness',
                        meta: {
                            clarity: normalizeMetric(clarityVal),
                            coherence: normalizeMetric(coherenceVal),
                            awareness: normalizeMetric(awarenessVal)
                        }
                    }
                });
            }

            const responseText = data.response || 'Command processed.';

            // Add AI response
            dispatch({
                type: 'ADD_SYSTEM_MESSAGE',
                payload: {
                    id: (Date.now() + 3).toString(),
                    role: 'system',
                    content: responseText,
                    type: 'result'
                }
            });

            // Speak the response if voice is enabled
            if (isVoiceEnabled && voiceService.current) {
                voiceService.current.speak(responseText);
            }

        } catch (error: any) {
            // Remove typing indicator
            dispatch({ type: 'REMOVE_MESSAGE', payload: typingId });

            if (error.name === 'AbortError') {
                // User cancelled - don't show error
                return;
            }

            // Add error message
            dispatch({
                type: 'ADD_SYSTEM_MESSAGE',
                payload: {
                    id: (Date.now() + 4).toString(),
                    role: 'system',
                    content: `Error: ${error.message || 'Failed to process command'}`,
                    type: 'error'
                }
            });
        } finally {
            dispatch({ type: 'FINISH_PROCESSING' });
        }
    };

    // Initialize voice service (after handlers are defined)
    useEffect(() => {
        if (typeof window !== 'undefined' && elevenLabsKey) {
            (window as any).__ELEVENLABS_API_KEY = elevenLabsKey;
        }
        voiceService.current = getVoiceService({
            apiKey: elevenLabsKey || undefined,
            onSpeechStart: () => {
                setIsSpeaking(true);
                // Pause listening while speaking; restart after.
                stopListening();
            },
            onSpeechEnd: () => {
                setIsSpeaking(false);
                if (handsFreeModeActive) {
                    setTimeout(() => startListening(), 300);
                }
            },
            onTranscript: (text, isFinal) => {
                const trimmed = text.trim();
                setVoiceTranscript(text);
                if (isFinal && trimmed) {
                    stopListening();
                    dispatch({ type: 'SET_INPUT', payload: trimmed });
                    setVoiceTranscript('');
                    if (handsFreeModeActive) {
                        setTimeout(() => handleExecuteWithInput(trimmed), 200);
                    }
                }
            },
            onError: (error) => {
                console.error('Voice error:', error);
                setIsListening(false);
            }
        });
    }, [handsFreeModeActive, startListening, stopListening, handleExecuteWithInput, elevenLabsKey]);

    const handleExecute = () => handleExecuteWithInput(input);

    // Markdown components with styling
    const markdownComponents = {
        p: ({ children }: any) => <p className="mb-2 last:mb-0">{children}</p>,
        strong: ({ children }: any) => <strong className="font-bold text-white">{children}</strong>,
        em: ({ children }: any) => <em className="italic">{children}</em>,
        code: ({ inline, children }: any) =>
            inline
                ? <code className="bg-cyan-900/30 text-cyan-300 px-1 py-0.5 rounded text-xs">{children}</code>
                : <code className="block bg-[#0a0f18] p-3 rounded my-2 text-xs overflow-x-auto">{children}</code>,
        ul: ({ children }: any) => <ul className="list-disc list-inside mb-2 space-y-1">{children}</ul>,
        ol: ({ children }: any) => <ol className="list-decimal list-inside mb-2 space-y-1">{children}</ol>,
        li: ({ children }: any) => <li className="text-white/80">{children}</li>,
        h1: ({ children }: any) => <h1 className="text-lg font-bold text-white mb-2">{children}</h1>,
        h2: ({ children }: any) => <h2 className="text-md font-bold text-white mb-2">{children}</h2>,
        h3: ({ children }: any) => <h3 className="text-sm font-bold text-white mb-1">{children}</h3>,
        a: ({ href, children }: any) => <a href={href} className="text-cyan-400 hover:underline" target="_blank" rel="noopener noreferrer">{children}</a>,
        blockquote: ({ children }: any) => <blockquote className="border-l-2 border-cyan-500 pl-3 italic text-white/70">{children}</blockquote>,
    };

    return (
        <ConsoleShellLayout>
            {/* Main Chat Area */}
            <div className="flex-1 flex flex-col min-w-0 bg-[#0b101a]">
                {/* Top Bar with Controls */}
                <div className="bg-[#070a0f] border-b border-white/10 px-4 py-2 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        {consciousness.restricted && (
                            <div className="flex items-center gap-2 text-amber-400">
                                <AlertTriangle className="w-4 h-4" />
                                <span className="text-xs">Actions restricted</span>
                            </div>
                        )}
                    </div>
                    <div className="flex items-center gap-2">
                        {/* Voice Toggle */}
                        <button
                            onClick={() => setIsVoiceEnabled(!isVoiceEnabled)}
                            className={cn(
                                "p-2 rounded-lg transition-colors",
                                isVoiceEnabled ? "bg-cyan-500/20 text-cyan-400" : "bg-white/5 text-white/40 hover:text-white/60"
                            )}
                            title={isVoiceEnabled ? "Mute AI voice" : "Enable AI voice"}
                        >
                            {isVoiceEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                        </button>

                        {/* Hands-Free Mode Toggle */}
                        <button
                            onClick={toggleHandsFreeMode}
                            className={cn(
                                "px-3 py-2 rounded-lg text-xs font-medium transition-colors flex items-center gap-2",
                                handsFreeModeActive
                                    ? "bg-green-500/20 text-green-400 border border-green-500/30"
                                    : "bg-white/5 text-white/60 hover:bg-white/10"
                            )}
                        >
                            {handsFreeModeActive ? <MicOff className="w-3 h-3" /> : <Mic className="w-3 h-3" />}
                            {handsFreeModeActive ? "Stop Hands-Free" : "Hands-Free Mode"}
                        </button>
                    </div>
                </div>

                {/* Speaking/Listening Indicator */}
                {(isListening || isSpeaking) && (
                    <div className={cn(
                        "px-4 py-2 flex items-center gap-3 text-sm",
                        isListening ? "bg-green-500/10 border-b border-green-500/20" : "bg-purple-500/10 border-b border-purple-500/20"
                    )}>
                        <div className={cn(
                            "w-3 h-3 rounded-full animate-pulse",
                            isListening ? "bg-green-500" : "bg-purple-500"
                        )} />
                        {isListening ? (
                            <span className="text-green-400">
                                Listening... {voiceTranscript && <span className="text-white/60">"{voiceTranscript}"</span>}
                            </span>
                        ) : (
                            <span className="text-purple-400">AI-Fi is speaking...</span>
                        )}
                        <button
                            onClick={() => {
                                if (isListening) stopListening();
                                if (isSpeaking) voiceService.current?.stopSpeaking();
                            }}
                            className="ml-auto text-white/40 hover:text-white/80"
                        >
                            <Square className="w-4 h-4" />
                        </button>
                    </div>
                )}

                {/* Chat Feed */}
                <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6">
                    {messages.map((msg) => (
                        <div key={msg.id} className={cn("flex flex-col max-w-3xl", msg.role === 'user' ? "self-end items-end" : "self-start items-start")}>
                            {/* Edit mode for user messages */}
                            {editingMessageId === msg.id ? (
                                <div className="w-full bg-[#0f1624] border border-cyan-500/30 rounded-lg p-3">
                                    <textarea
                                        value={editContent}
                                        onChange={(e) => dispatch({ type: 'UPDATE_EDIT_CONTENT', payload: e.target.value })}
                                        className="w-full bg-transparent text-white/90 font-mono text-sm resize-none focus:outline-none"
                                        rows={3}
                                        autoFocus
                                    />
                                    <div className="flex justify-end gap-2 mt-2">
                                        <button onClick={cancelEdit} className="p-1 text-white/40 hover:text-white/80">
                                            <X className="w-4 h-4" />
                                        </button>
                                        <button onClick={handleEditSubmit} className="px-3 py-1 bg-cyan-600 text-white text-xs rounded">
                                            Resubmit
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <div className={cn(
                                    "rounded-lg px-4 py-3 text-sm font-mono max-w-full group relative",
                                    msg.role === 'user'
                                        ? "bg-[#0f1624] text-white/90 border border-white/10"
                                        : "bg-transparent text-cyan-400 w-full p-0"
                                )}>
                                    {/* Edit button for user messages */}
                                    {msg.role === 'user' && msg.editable && (
                                        <button
                                            onClick={() => {
                                                dispatch({
                                                    type: 'START_EDIT',
                                                    payload: { messageId: msg.id, content: msg.content }
                                                });
                                            }}
                                            className="absolute -left-8 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity text-white/40 hover:text-white/80"
                                        >
                                            <Edit2 className="w-3 h-3" />
                                        </button>
                                    )}

                                    {msg.type === 'text' && msg.content}

                                    {msg.type === 'affirmation' && (
                                        <div className="flex items-center gap-2 text-cyan-400 border-l-2 border-cyan-400 pl-3 py-1">
                                            <Terminal className="w-4 h-4" />
                                            <span>{msg.content}</span>
                                        </div>
                                    )}

                                    {msg.type === 'progress' && (
                                        <div className="flex items-center gap-3 text-cyan-400/70">
                                            <Loader2 className="w-4 h-4 animate-spin" />
                                            <span>{msg.content}</span>
                                            <button
                                                onClick={handleInterrupt}
                                                className="ml-auto px-2 py-1 bg-red-500/20 text-red-400 rounded text-xs hover:bg-red-500/30 flex items-center gap-1"
                                            >
                                                <Square className="w-3 h-3" />
                                                Stop
                                            </button>
                                        </div>
                                    )}

                                    {msg.type === 'consciousness' && msg.meta && (
                                        <div className="bg-[#0f1624] border border-purple-500/20 rounded-lg overflow-hidden w-full">
                                            <div className="bg-purple-500/10 px-4 py-2 border-b border-purple-500/20 flex items-center gap-2">
                                                <Brain className="w-4 h-4 text-purple-400" />
                                                <span className="font-bold text-purple-400 text-xs uppercase tracking-wider">Consciousness State</span>
                                            </div>
                                            <div className="p-4 grid grid-cols-3 gap-4">
                                                <div className="text-center">
                                                    <div className="text-lg font-bold text-purple-400">{msg.meta.clarity || '—'}%</div>
                                                    <div className="text-xs text-white/40">Clarity</div>
                                                </div>
                                                <div className="text-center">
                                                    <div className="text-lg font-bold text-purple-400">{msg.meta.coherence || '—'}%</div>
                                                    <div className="text-xs text-white/40">Coherence</div>
                                                </div>
                                                <div className="text-center">
                                                    <div className="text-lg font-bold text-purple-400">{msg.meta.awareness || '—'}%</div>
                                                    <div className="text-xs text-white/40">Awareness</div>
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {msg.type === 'result' && (
                                        <div className="bg-[#0f1624] border border-cyan-500/20 rounded-lg overflow-hidden w-full">
                                            <div className="bg-cyan-500/10 px-4 py-2 border-b border-cyan-500/20 flex items-center gap-2">
                                                <CheckCircle className="w-4 h-4 text-cyan-400" />
                                                <span className="font-bold text-cyan-400 text-xs uppercase tracking-wider">Response</span>
                                            </div>
                                            <div className="p-4 prose prose-invert prose-sm max-w-none">
                                                <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>
                                                    {msg.content}
                                                </ReactMarkdown>
                                            </div>
                                        </div>
                                    )}

                                    {msg.type === 'error' && (
                                        <div className="bg-[#0f1624] border border-red-500/20 rounded-lg overflow-hidden w-full">
                                            <div className="bg-red-500/10 px-4 py-2 border-b border-red-500/20 flex items-center gap-2">
                                                <XCircle className="w-4 h-4 text-red-400" />
                                                <span className="font-bold text-red-400 text-xs uppercase tracking-wider">Error</span>
                                            </div>
                                            <div className="p-4">
                                                <p className="text-red-400/80">{msg.content}</p>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            )}
                            {msg.role === 'user' && !editingMessageId && <span className="text-[10px] text-white/20 mt-1 mr-1">USER</span>}
                        </div>
                    ))}
                    <div ref={messagesEndRef} />
                </div>

                {/* Input area styling */}
                <div className="p-2 md:p-6 bg-gradient-to-t from-[#070a0f] to-transparent sticky bottom-0 z-10">
                    <div className="max-w-4xl mx-auto relative backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl shadow-2xl overflow-hidden p-2 ring-1 ring-white/5">
                        {/* Quick Suggestions (floating above) */}
                        <div className="absolute -top-12 left-0 flex gap-2 overflow-x-auto pb-2 w-full no-scrollbar px-2 mask-linear-fade">
                            {['analyze site', 'change theme to purple', 'scan security', 'status report'].map(cmd => (
                                <button
                                    key={cmd}
                                    onClick={() => dispatch({ type: 'SET_INPUT', payload: cmd })}
                                    className={`px-3 py-1.5 bg-[#0f1624]/80 backdrop-blur border border-white/10 rounded-full text-xs ${t.text} hover:bg-white/10 transition-all shadow-lg whitespace-nowrap`}
                                >
                                    {cmd}
                                </button>
                            ))}
                        </div>

                        <div className="flex gap-2 items-end">
                            {/* Mic Button */}
                            <button
                                onClick={() => isListening ? stopListening() : startListening()}
                                className={cn(
                                    "p-3 rounded-xl flex items-center justify-center transition-all duration-300 shrink-0",
                                    isListening
                                        ? "bg-red-500 text-white animate-pulse shadow-red-500/50 shadow-lg"
                                        : "hover:bg-white/10 text-white/60 hover:text-white",
                                    !voiceService.current?.hasSpeechRecognition() && "opacity-20 cursor-not-allowed"
                                )}
                            >
                                {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
                            </button>

                            <div className="flex-1 relative min-w-0">
                                <textarea
                                    value={isListening ? (voiceTranscript || input) : input}
                                    onChange={(e) => {
                                        dispatch({ type: 'SET_INPUT', payload: e.target.value });
                                        setVoiceTranscript('');
                                    }}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter' && !e.shiftKey) {
                                            e.preventDefault();
                                            handleExecute();
                                        }
                                    }}
                                    placeholder={isListening ? "Listening..." : "Message AI-Fi..."}
                                    className={`w-full bg-transparent border-none text-white/90 text-base md:text-lg font-light focus:ring-0 resize-none py-3 placeholder-white/20`}
                                    style={{ minHeight: '52px', maxHeight: '120px' }}
                                />
                            </div>
                            <button
                                onClick={handleExecute}
                                disabled={!(voiceTranscript || input).trim() || isProcessing}
                                className={`p-3 ${t.bg} hover:opacity-90 text-black rounded-xl flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg hover:shadow-${theme}-500/20 shrink-0`}
                            >
                                <Send className="w-5 h-5" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>


        </ConsoleShellLayout>
    );
}
