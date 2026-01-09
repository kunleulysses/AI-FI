import { useState, useEffect, useRef } from 'react';

export function useConsciousness(url = 'ws://localhost:8081') {
    const [connected, setConnected] = useState(false);
    const [breath, setBreath] = useState({ phase: 'neutral', intensity: 0 });
    const [entities, setEntities] = useState([]);
    const [world, setWorld] = useState({ nodes: [], nodeCount: 0, cycle: 0 });
    const wsRef = useRef(null);

    useEffect(() => {
        const ws = new WebSocket(url);
        wsRef.current = ws;

        ws.onopen = () => {
            console.log('🌌 Connected to AION Consciousness Grid');
            setConnected(true);
        };

        ws.onmessage = (event) => {
            const data = JSON.parse(event.data);

            if (data.type === 'WELCOME' || data.type === 'STATE_UPDATE') {
                if (data.payload.breath) {
                    setBreath(data.payload.breath);
                }
                if (data.payload.world) {
                    setWorld(data.payload.world);
                }
                if (data.payload.entities) {
                    setEntities(data.payload.entities);
                }
            }
        };

        ws.onclose = () => {
            setConnected(false);
        };

        return () => {
            ws.close();
        };
    }, [url]);

    const send = (type, payload) => {
        if (wsRef.current?.readyState === WebSocket.OPEN) {
            wsRef.current.send(JSON.stringify({ type, payload }));
        }
    };

    const spawnNPC = (intention) => send('SPAWN_NPC', { intention });
    const mutatePhysics = (target, value) => send('MUTATE_PHYSICS', { target, value });
    const timeTravel = (cycle) => send('TIME_TRAVEL', { cycle });

    return {
        connected,
        breath,
        entities,
        world,
        spawnNPC,
        mutatePhysics,
        timeTravel
    };
}
