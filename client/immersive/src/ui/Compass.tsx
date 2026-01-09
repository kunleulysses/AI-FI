import React, { useEffect, useState } from 'react';
import { eventBus } from '../core/events/EventBus';

export const Compass: React.FC = () => {
    const [yaw, setYaw] = useState(0);

    useEffect(() => {
        const onUpdate = (data: { yaw: number }) => {
            // Throttle updates to avoid React render thrashing if needed
            // For now, direct update
            setYaw(data.yaw);
        };

        eventBus.on('camera:update', onUpdate);
        return () => eventBus.off('camera:update', onUpdate);
    }, []);

    // Convert yaw to degrees and invert for display
    const degrees = (yaw * 180) / Math.PI;
    const transform = `translateX(-50%) rotate(${degrees}deg)`;

    return (
        <div style={{
            position: 'absolute',
            top: '20px',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '200px',
            height: '40px',
            overflow: 'hidden',
            background: 'rgba(0, 0, 0, 0.3)',
            borderRadius: '20px',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            backdropFilter: 'blur(4px)',
            pointerEvents: 'none'
        }}>
            <div style={{
                position: 'absolute',
                top: '0',
                left: '50%',
                width: '100%',
                height: '100%',
                transform: `translateX(-50%)`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
            }}>
                {/* Compass Strip */}
                <div style={{
                    position: 'relative',
                    width: '100%',
                    height: '100%',
                    transform: transform,
                    transition: 'transform 0.1s linear'
                }}>
                    {['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'].map((dir, i) => (
                        <div key={dir} style={{
                            position: 'absolute',
                            left: '50%',
                            top: '50%',
                            transform: `translate(-50%, -50%) rotate(${i * 45}deg) translateY(-12px)`,
                            color: dir === 'N' ? '#ff4444' : 'white',
                            fontWeight: 'bold',
                            fontSize: '12px'
                        }}>
                            {dir}
                        </div>
                    ))}
                </div>
            </div>
            {/* Center Marker */}
            <div style={{
                position: 'absolute',
                top: '0',
                left: '50%',
                transform: 'translateX(-50%)',
                width: '2px',
                height: '100%',
                background: 'rgba(255, 255, 255, 0.8)'
            }} />
        </div>
    );
};
