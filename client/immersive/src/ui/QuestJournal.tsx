import { useEffect, useMemo, useState } from 'react';
import { eventBus } from '../core/events/EventBus';
import type { PlayerQuestProgressRow } from '../network/types';
import './QuestJournal.css';

type JournalEntry = PlayerQuestProgressRow & { title?: string };

export const QuestJournal = () => {
  const [quests, setQuests] = useState<JournalEntry[]>([]);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const unsub = eventBus.on('player:quests', ({ quests }) => {
      setQuests(
        quests.map((quest) => ({
          ...quest,
          title: quest.questId.replace(/_/g, ' ')
        }))
      );
    });
    return () => {
      unsub();
    };
  }, []);

  const visibleQuests = useMemo(() => {
    const prioritized = [...quests].sort((a, b) => {
      const statusPriority = (status: string) => {
        switch (status) {
          case 'completed':
            return 2;
          case 'active':
          case 'unlocked':
            return 0;
          default:
            return 3;
        }
      };
      return statusPriority(a.status) - statusPriority(b.status);
    });
    return expanded ? prioritized : prioritized.slice(0, 2);
  }, [quests, expanded]);

  if (quests.length === 0) return null;

  return (
    <div className={`quest-journal ${expanded ? 'quest-journal--expanded' : ''}`}>
      <div className="quest-journal__header">
        <div>
          <div className="quest-journal__eyebrow">SANCTUARY LOG</div>
          <strong>Personal Mandates</strong>
        </div>
        <button
          className="quest-journal__toggle"
          onClick={(event) => {
            event.preventDefault();
            event.stopPropagation();
            setExpanded((prev) => !prev);
          }}
        >
          {expanded ? 'Collapse' : 'Expand'}
        </button>
      </div>

      <div className="quest-journal__list">
        {visibleQuests.map((quest) => (
          <article key={quest.questId} className="quest-journal__card">
            <div className="quest-journal__card-head">
              <div className={`quest-journal__status quest-journal__status--${quest.status}`}>
                {quest.status.toUpperCase()}
              </div>
              <h4>{quest.title ?? quest.questId}</h4>
            </div>
            <ul>
              {(quest.objectives ?? []).map((objective) => (
                <li key={`${quest.questId}_${objective.id}`}>
                  <div>
                    <span>{objective.description ?? objective.id}</span>
                    {objective.target && <small>{objective.target}</small>}
                  </div>
                  <strong>
                    {objective.current ?? 0}/{objective.required ?? 0}
                  </strong>
                </li>
              ))}
            </ul>
            {quest.completedAt && (
              <div className="quest-journal__stamp">
                Completed {new Date(quest.completedAt).toLocaleTimeString()}
              </div>
            )}
          </article>
        ))}
      </div>
    </div>
  );
};

export default QuestJournal;
