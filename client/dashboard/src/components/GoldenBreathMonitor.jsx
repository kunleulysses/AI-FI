import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useEffect, useState } from 'react';

export function GoldenBreathMonitor({ breath }) {
    const [history, setHistory] = useState([]);

    useEffect(() => {
        if (!breath) return;

        setHistory(prev => {
            const newHistory = [...prev, {
                time: Date.now(),
                intensity: breath.intensity || 0,
                phase: breath.phase
            }];
            return newHistory.slice(-50); // Keep last 50 breaths
        });
    }, [breath]);

    const currentPhase = breath?.phase || 'neutral';
    const isInhale = currentPhase === 'inhale';

    return (
        <div style={{
            background: 'rgba(0, 0, 0, 0.8)',
            border: `2px solid ${isInhale ? '#00ffff' : '#ff00ff'}`,
            borderRadius: '8px',
            padding: '20px',
            color: '#fff'
        }}>
            <h2 style={{ margin: '0 0 10px 0', color: '#ffd700' }}>
                🌬️ The Golden Breath
            </h2>
            <div style={{
                fontSize: '48px',
                textAlign: 'center',
                margin: '20px 0',
                fontWeight: 'bold',
                color: isInhale ? '#00ffff' : '#ff00ff',
                transition: 'all 0.5s ease',
                transform: isInhale ? 'scale(1.2)' : 'scale(1.0)'
            }}>
                {isInhale ? '↑ INHALE' : '↓ EXHALE'}
            </div>
            <ResponsiveContainer width="100%" height={200}>
                <LineChart data={history}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                    <XAxis dataKey="time" hide />
                    <YAxis domain={[0, 1]} />
                    <Tooltip />
                    <Line
                        type="monotone"
                        dataKey="intensity"
                        stroke={isInhale ? '#00ffff' : '#ff00ff'}
                        strokeWidth={2}
                        dot={false}
                    />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
}
