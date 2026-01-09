/**
 * audio.ts
 * 
 * Handles browser-native speech recognition and synthesis.
 * Bridges the gap between the user's voice and the Agentic Mesh.
 */

// Interface for Web Speech API (Chrome/Safari mostly)
interface IWindow extends Window {
    webkitSpeechRecognition: any;
    SpeechRecognition: any;
}

export type VoiceState = 'idle' | 'listening' | 'processing' | 'speaking';

class AudioInterface {
    recognition: any;
    synthesis: SpeechSynthesis;
    isSupported: boolean = false;

    // Callbacks
    onResult: ((text: string) => void) | null = null;
    onEnd: (() => void) | null = null;
    onError: ((err: any) => void) | null = null;

    constructor() {
        if (typeof window !== 'undefined') {
            const win = window as unknown as IWindow;
            const SpeechRecognition = win.SpeechRecognition || win.webkitSpeechRecognition;

            if (SpeechRecognition) {
                this.recognition = new SpeechRecognition();
                this.recognition.continuous = false; // Interact turn-by-turn
                this.recognition.interimResults = false;
                this.recognition.lang = 'en-US';

                // Wire up event listeners
                this.recognition.onresult = (event: any) => {
                    const text = event.results[0][0].transcript;
                    console.log('[Audio] Heard:', text);
                    if (this.onResult) this.onResult(text);
                };

                this.recognition.onerror = (event: any) => {
                    console.error('[Audio] Recognition Error:', event.error);
                    if (this.onError) this.onError(event.error);
                };

                this.recognition.onend = () => {
                    if (this.onEnd) this.onEnd();
                };

                this.isSupported = true;
            }

            this.synthesis = window.speechSynthesis;
        } else {
            // Server-side safe
            this.synthesis = null as any;
        }
    }

    startListening() {
        if (!this.isSupported) return;
        try {
            this.recognition.start();
        } catch (e) {
            // Probably already started
        }
    }

    stopListening() {
        if (!this.isSupported) return;
        this.recognition.stop();
    }

    speak(text: string, voiceType: 'male' | 'female' = 'male') {
        if (!this.synthesis) return;

        // Cancel any existing speech
        this.synthesis.cancel();

        const utterance = new SpeechSynthesisUtterance(text);

        // Attempt to select a good voice
        const voices = this.synthesis.getVoices();

        // Simple heuristics for demo
        let selectedVoice = voiceType === 'male'
            ? voices.find(v => v.name.includes('Google US English') || v.name.includes('Daniel'))
            : voices.find(v => v.name.includes('Google US English') || v.name.includes('Samantha'));

        if (!selectedVoice) selectedVoice = voices[0]; // Fallback

        if (selectedVoice) utterance.voice = selectedVoice;

        utterance.rate = 1.0;
        utterance.pitch = voiceType === 'male' ? 0.9 : 1.1;

        console.log(`[Audio] Speaking: "${text}" with ${selectedVoice?.name}`);
        this.synthesis.speak(utterance);

        return new Promise<void>(resolve => {
            utterance.onend = () => resolve();
        });
    }
}

export const audioInterface = new AudioInterface();
