import React, { useEffect, useState } from 'react';
import { eventBus } from '../core/events/EventBus';
import type { MuseThought } from '../network/MuseService';
import type { AmbientEventPayload } from '../network/types';
import './WorldWhispers.css';

export const WorldWhispers: React.FC = () => {
    const [thought, setThought] = useState<MuseThought | null>(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const handleThought = (newThought: MuseThought) => {
            setThought(newThought);
            setVisible(true);

            // Fade out after 8 seconds
            setTimeout(() => {
                setVisible(false);
            }, 8000);
        };

        const handleAmbient = (payload: AmbientEventPayload) => {
            const suffix = payload.location?.zone
                ? ` [${payload.location.zone === 'outer_vale' ? 'Outer Vale' : 'Sanctuary'}]`
                : '';
            setThought({
                id: payload.id,
                content: payload.description + suffix,
                mood: payload.title
            } as MuseThought);
            setVisible(true);
            setTimeout(() => setVisible(false), 8000);
        };

        const handleReward = (payload: { instanceId: string; title: string; reward?: { description?: string } }) => {
            const description = payload.reward?.description ?? 'The Sanctuary acknowledges your act.';
            setThought({
                id: payload.instanceId,
                content: description,
                mood: payload.title
            } as MuseThought);
            setVisible(true);
            setTimeout(() => setVisible(false), 8000);
        };

        eventBus.on('muse:thought', handleThought);
        eventBus.on('ambient:event', handleAmbient);
        eventBus.on('ambient:reward', handleReward);
        return () => {
            eventBus.off('muse:thought', handleThought);
            eventBus.off('ambient:event', handleAmbient);
            eventBus.off('ambient:reward', handleReward);
        };
    }, []);

    if (!thought) return null;

    return (
        <div className={`world-whispers ${visible ? 'visible' : ''} ${thought.mood}`}>
            <div className="whisper-content">
                "{thought.content}"
            </div>
        </div>
    );
};
