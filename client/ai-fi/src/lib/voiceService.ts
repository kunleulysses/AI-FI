/**
 * Voice Service - ElevenLabs TTS + Web Speech API
 * 
 * Features:
 * - Text-to-speech with ElevenLabs
 * - Speech-to-text with Web Speech API
 * - Hands-free conversation mode
 */

// ElevenLabs voice ID for AI-Fi (Rachel - clear, professional)
const ELEVENLABS_VOICE_ID = '21m00Tcm4TlvDq8ikWAM';

interface VoiceServiceOptions {
    apiKey?: string;
    voiceId?: string;
    onSpeechStart?: () => void;
    onSpeechEnd?: () => void;
    onTranscript?: (text: string, isFinal: boolean) => void;
    onError?: (error: string) => void;
}

class VoiceService {
    private apiKey: string | null = null;
    private voiceId: string;
    private isSpeaking: boolean = false;
    private isListening: boolean = false;
    private recognition: any = null;
    private audioQueue: HTMLAudioElement[] = [];
    private currentAudio: HTMLAudioElement | null = null;
    private callbacks: VoiceServiceOptions = {};

    constructor(options: VoiceServiceOptions = {}) {
        this.apiKey = options.apiKey || (typeof window !== 'undefined' ? (window as any).__ELEVENLABS_API_KEY : null);
        this.voiceId = options.voiceId || ELEVENLABS_VOICE_ID;
        this.callbacks = options;

        // Initialize speech recognition if available
        if (typeof window !== 'undefined') {
            const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
            if (SpeechRecognition) {
                this.recognition = new SpeechRecognition();
                this.recognition.continuous = true;
                this.recognition.interimResults = true;
                this.recognition.lang = 'en-US';

                this.recognition.onresult = (event: any) => {
                    const lastResult = event.results[event.results.length - 1];
                    const transcript = lastResult?.[0]?.transcript || '';
                    const isFinal = lastResult?.isFinal;
                    this.callbacks.onTranscript?.(transcript, Boolean(isFinal));
                };

                this.recognition.onerror = (event: any) => {
                    console.error('Speech recognition error:', event.error);
                    this.callbacks.onError?.(event.error);
                };

                this.recognition.onend = () => {
                    this.isListening = false;
                };
            }
        }
    }

    updateCallbacks(options: VoiceServiceOptions) {
        this.callbacks = { ...this.callbacks, ...options };
    }

    setApiKey(key: string) {
        this.apiKey = key;
    }

    async speak(text: string): Promise<void> {
        if (!text.trim()) return;

        // Strip markdown for cleaner speech
        const cleanText = text
            .replace(/\*\*(.*?)\*\*/g, '$1') // bold
            .replace(/\*(.*?)\*/g, '$1') // italic
            .replace(/`(.*?)`/g, '$1') // code
            .replace(/#{1,6}\s/g, '') // headers
            .replace(/\[(.*?)\]\(.*?\)/g, '$1') // links
            .replace(/- /g, '') // list items
            .trim();

        if (!cleanText) return;

        // Try ElevenLabs first, fall back to browser TTS
        if (this.apiKey) {
            try {
                await this.speakWithElevenLabs(cleanText);
                return;
            } catch (e) {
                console.warn('ElevenLabs failed, falling back to browser TTS:', e);
            }
        }

        // Browser TTS fallback
        this.speakWithBrowser(cleanText);
    }

    private async speakWithElevenLabs(text: string): Promise<void> {
        this.callbacks.onSpeechStart?.();
        this.isSpeaking = true;

        try {
            const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${this.voiceId}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'xi-api-key': this.apiKey!,
                },
                body: JSON.stringify({
                    text,
                    model_id: 'eleven_monolingual_v1',
                    voice_settings: {
                        stability: 0.5,
                        similarity_boost: 0.75,
                    },
                }),
            });

            if (!response.ok) {
                throw new Error(`ElevenLabs API error: ${response.status}`);
            }

            const audioBlob = await response.blob();
            const audioUrl = URL.createObjectURL(audioBlob);
            const audio = new Audio(audioUrl);

            this.currentAudio = audio;

            return new Promise((resolve, reject) => {
                audio.onended = () => {
                    this.isSpeaking = false;
                    this.currentAudio = null;
                    URL.revokeObjectURL(audioUrl);
                    this.callbacks.onSpeechEnd?.();
                    resolve();
                };
                audio.onerror = (e) => {
                    this.isSpeaking = false;
                    this.currentAudio = null;
                    reject(e);
                };
                audio.play();
            });
        } catch (error) {
            this.isSpeaking = false;
            throw error;
        }
    }

    private speakWithBrowser(text: string): void {
        if ('speechSynthesis' in window) {
            this.callbacks.onSpeechStart?.();
            this.isSpeaking = true;

            const utterance = new SpeechSynthesisUtterance(text);
            utterance.rate = 1.0;
            utterance.pitch = 1.0;

            utterance.onend = () => {
                this.isSpeaking = false;
                this.callbacks.onSpeechEnd?.();
            };

            window.speechSynthesis.speak(utterance);
        }
    }

    startListening(): void {
        if (this.recognition && !this.isListening) {
            this.isListening = true;
            this.recognition.start();
        }
    }

    stopListening(): void {
        if (this.recognition && this.isListening) {
            this.isListening = false;
            this.recognition.stop();
        }
    }

    stopSpeaking(): void {
        if (this.currentAudio) {
            this.currentAudio.pause();
            this.currentAudio = null;
        }
        if ('speechSynthesis' in window) {
            window.speechSynthesis.cancel();
        }
        this.isSpeaking = false;
        this.callbacks.onSpeechEnd?.();
    }

    get speaking(): boolean {
        return this.isSpeaking;
    }

    get listening(): boolean {
        return this.isListening;
    }

    hasElevenLabsKey(): boolean {
        return !!this.apiKey;
    }

    hasSpeechRecognition(): boolean {
        return !!this.recognition;
    }
}

// Singleton for global use
let voiceServiceInstance: VoiceService | null = null;

export function getVoiceService(options?: VoiceServiceOptions): VoiceService {
    if (!voiceServiceInstance) {
        voiceServiceInstance = new VoiceService(options);
    } else if (options) {
        // Update callbacks on existing instance to avoid stale closures
        voiceServiceInstance.updateCallbacks(options);
    }
    return voiceServiceInstance;
}

export { VoiceService };
export default VoiceService;
