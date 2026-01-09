import { useEffect, useState } from 'react';
import { eventBus } from '../core/events/EventBus';
import { DIALOGUE_DATA, type DialogueNode } from '../gameplay/dialogue/DialogueData';
import './DialoguePanel.css';

type ScriptState = {
    npcName: string;
    mood?: string;
    lines: string[];
    index: number;
};

const DialoguePanel = () => {
    const [currentNode, setCurrentNode] = useState<DialogueNode | null>(null);
    const [script, setScript] = useState<ScriptState | null>(null);
    const [displayedText, setDisplayedText] = useState('');
    const [isTyping, setIsTyping] = useState(false);

    useEffect(() => {
        const startDialogue = (payload: { dialogueId?: string; npcName?: string; lines?: string[]; mood?: string }) => {
            if (payload.lines && payload.lines.length) {
                setScript({
                    npcName: payload.npcName ?? 'Sanctuary Voice',
                    mood: payload.mood,
                    lines: payload.lines,
                    index: 0
                });
                setCurrentNode(null);
                setDisplayedText('');
                setIsTyping(true);
                return;
            }

            if (payload.dialogueId) {
                const node = DIALOGUE_DATA[payload.dialogueId];
                if (node) {
                    setCurrentNode(node);
                    setScript(null);
                    setDisplayedText('');
                    setIsTyping(true);
                }
            }
        };

        const unsubStart = eventBus.on('dialogue:start', startDialogue);
        return () => { unsubStart(); };
    }, []);

    useEffect(() => {
        const activeText = script ? script.lines[script.index] : currentNode?.text;
        if (!activeText || !isTyping) return;

        let index = 0;
        const timer = setInterval(() => {
            setDisplayedText(activeText.slice(0, index + 1));
            index++;
            if (index >= activeText.length) {
                clearInterval(timer);
                setIsTyping(false);
            }
        }, 30);

        return () => clearInterval(timer);
    }, [currentNode, script, isTyping]);

    const closeDialogue = () => {
        setCurrentNode(null);
        setScript(null);
        eventBus.emit('dialogue:end', undefined);
    };

    const handleResponse = (nextId?: string, action?: string) => {
        if (action) {
            console.log('Action triggered:', action);
            eventBus.emit('dialogue:action', action);
        }

        if (nextId && DIALOGUE_DATA[nextId]) {
            setCurrentNode(DIALOGUE_DATA[nextId]);
            setDisplayedText('');
            setIsTyping(true);
        } else {
            closeDialogue();
        }
    };

    const handleAdvance = () => {
        if (!script) return;
        if (script.index < script.lines.length - 1) {
            setScript({ ...script, index: script.index + 1 });
            setDisplayedText('');
            setIsTyping(true);
        } else {
            closeDialogue();
        }
    };

    if (!currentNode && !script) return null;

    const npcName = script?.npcName ?? 'Ion Keeper';
    const mood = script?.mood;

    return (
        <div className="dialogue-panel">
            <div className="dialogue-panel__content">
                <div className="dialogue-panel__name">
                    {npcName}
                    {mood && <span className="dialogue-panel__mood">— {mood}</span>}
                </div>
                <div className="dialogue-panel__text">{displayedText}</div>
            </div>
            {!isTyping && (
                <div className="dialogue-panel__responses">
                    {script ? (
                        <button className="dialogue-panel__button" onClick={handleAdvance}>
                            {script.index === script.lines.length - 1 ? 'Close' : 'Continue'}
                        </button>
                    ) : (
                        currentNode?.responses.map((response, idx) => (
                            <button
                                key={idx}
                                className="dialogue-panel__button"
                                onClick={() => handleResponse(response.nextId, response.action)}
                            >
                                {response.text}
                            </button>
                        ))
                    )}
                </div>
            )}
        </div>
    );
};

export default DialoguePanel;
