/**
 * neural-link.ts
 * 
 * Manages the WebSocket connection to the AI-Fi Neural Cortex.
 * Handles "thought streaming", voice I/O, and agent state synchronization.
 */

type NeuralEvent =
    | { type: 'agent_thought'; text: string }
    | { type: 'agent_response'; text: string; agent: string; role: string; switchedTo?: string }
    | { type: 'swarm_state'; activeAgent: string }
    | { type: 'connection_established';[key: string]: any };

class NeuralLink {
    private ws: WebSocket | null = null;
    private listeners: Map<string, ((data: any) => void)[]> = new Map();
    private reconnectTimer: any = null;
    private url: string = 'ws://localhost:3000'; // Default, should effectively be window.location

    constructor() {
        if (typeof window !== 'undefined') {
            this.connect();
        }
    }

    connect() {
        if (this.ws?.readyState === WebSocket.OPEN) return;

        // Determine correct WS URL
        const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
        const host = window.location.hostname === 'localhost' ? 'localhost:3000' : window.location.host;
        this.url = `${protocol}//${host}`;

        console.log(`🔗 [NeuralLink] Connecting to ${this.url}...`);
        this.ws = new WebSocket(this.url);

        this.ws.onopen = () => {
            console.log('✅ [NeuralLink] Connected.');
            this.emit('connected', {});
        };

        this.ws.onmessage = (event) => {
            try {
                const data = JSON.parse(event.data);
                this.emit(data.type, data);

                // Also emit generic 'message'
                this.emit('message', data);
            } catch (e) {
                console.warn('[NeuralLink] Failed to parse message:', event.data);
            }
        };

        this.ws.onclose = () => {
            console.log('❌ [NeuralLink] Disconnected. Reconnecting in 3s...');
            this.emit('disconnected', {});
            this.reconnectTimer = setTimeout(() => this.connect(), 3000);
        };

        this.ws.onerror = (err) => {
            console.error('[NeuralLink] Error:', err);
        };
    }

    send(type: string, payload: any) {
        if (this.ws?.readyState !== WebSocket.OPEN) {
            console.warn('[NeuralLink] Cannot send: Socket not open.');
            return;
        }
        this.ws.send(JSON.stringify({ type, ...payload }));
    }

    // Event System
    on(event: string, callback: (data: any) => void) {
        if (!this.listeners.has(event)) {
            this.listeners.set(event, []);
        }
        this.listeners.get(event)?.push(callback);
    }

    off(event: string, callback: (data: any) => void) {
        const cbs = this.listeners.get(event);
        if (cbs) {
            this.listeners.set(event, cbs.filter(cb => cb !== callback));
        }
    }

    private emit(event: string, data: any) {
        const cbs = this.listeners.get(event);
        if (cbs) {
            cbs.forEach(cb => cb(data));
        }
    }
}

export const neuralLink = new NeuralLink();
