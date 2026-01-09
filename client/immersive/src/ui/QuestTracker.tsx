import { useEffect, useState } from 'react';
import { eventBus } from '../core/events/EventBus';
import type { QuestState } from '../gameplay/quests/types';
import './QuestTracker.css';

export const QuestTracker = () => {
    const [quest, setQuest] = useState<QuestState | null>(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const updateQuest = (newQuest: QuestState) => {
            setQuest(newQuest);
            setIsVisible(true);
        };

        const unsub = eventBus.on('quest:update', updateQuest);

        // Check if there's already an active quest in the system
        // This would require the QuestSystem to emit or we need a getter. 
        // For now, we rely on the update event or initial load.

        return () => { unsub(); };
    }, []);

    if (!quest || !isVisible) return null;

    return (
        <div className="quest-tracker">
            <div className="quest-tracker__header">
                <div className="quest-tracker__icon">◇</div>
                <h3 className="quest-tracker__title">{quest.title}</h3>
            </div>
            <ul className="quest-tracker__objectives">
                {quest.objectives.map((obj) => (
                    <div key={obj.id} className={`quest-tracker__objective ${obj.current === obj.required ? 'complete' : ''}`}>
                        {obj.consciousnessGoal ? (
                            // Consciousness-driven objective
                            <>
                                <span>{obj.description}</span>
                                <strong>
                                    {Math.round((obj.consciousnessGoal.currentValue ?? 0) * 100)}%
                                    {' / '}
                                    {Math.round(obj.consciousnessGoal.threshold * 100)}%
                                </strong>
                            </>
                        ) : (
                            // Static objective
                            <>
                                <span>{obj.description}</span>
                                <strong>{obj.current ?? 0} / {obj.required ?? 0}</strong>
                            </>
                        )}
                    </div>
                ))}
            </ul>
        </div>
    );
};
