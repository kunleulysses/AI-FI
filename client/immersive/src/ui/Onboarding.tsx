import React, { useState } from 'react';

export const Onboarding: React.FC = () => {
    const [visible, setVisible] = useState(true);

    if (!visible) return null;

    const handleEnter = () => {
        setVisible(false);
        const canvas = document.querySelector('#game-canvas') as HTMLCanvasElement;
        if (canvas) canvas.requestPointerLock();
    };

    return (
        <div style={{
            position: 'absolute',
            top: '0',
            left: '0',
            width: '100%',
            height: '100%',
            background: 'rgba(0, 0, 0, 0.8)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            backdropFilter: 'blur(8px)'
        }}>
            <div style={{
                background: 'rgba(20, 20, 30, 0.9)',
                padding: '40px',
                borderRadius: '16px',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                maxWidth: '500px',
                textAlign: 'center',
                color: 'white',
                boxShadow: '0 0 40px rgba(0, 0, 0, 0.5)'
            }}>
                <h1 style={{ margin: '0 0 20px 0', fontSize: '32px', background: 'linear-gradient(45deg, #00ffcc, #0088ff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                    AION: The Spiral Architect
                </h1>
                <p style={{ color: '#aaa', marginBottom: '30px', lineHeight: '1.6' }}>
                    Welcome to the immersive client prototype. Explore the procedural valley, interact with relics, and uncover the secrets of the Spiral.
                </p>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', textAlign: 'left', marginBottom: '30px' }}>
                    <ControlRow keyKey="W,A,S,D" action="Move" />
                    <ControlRow keyKey="Shift" action="Run" />
                    <ControlRow keyKey="Space" action="Jump" />
                    <ControlRow keyKey="E" action="Interact" />
                </div>

                <button
                    onClick={handleEnter}
                    style={{
                        background: 'white',
                        color: 'black',
                        border: 'none',
                        padding: '12px 32px',
                        fontSize: '16px',
                        fontWeight: 'bold',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        transition: 'transform 0.2s'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                    onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                >
                    Enter World
                </button>
            </div>
        </div>
    );
};

const ControlRow: React.FC<{ keyKey: string; action: string }> = ({ keyKey, action }) => (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '4px' }}>
        <span style={{ fontFamily: 'monospace', color: '#00ffcc' }}>{keyKey}</span>
        <span style={{ color: '#ddd' }}>{action}</span>
    </div>
);
