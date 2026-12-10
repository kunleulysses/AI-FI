import { randomUUID } from 'node:crypto';
import { DatabaseSync } from 'node:sqlite';

export function openDatasets(file) {
  const db = new DatabaseSync(file);
  db.exec(`PRAGMA busy_timeout=5000; PRAGMA journal_mode=WAL;
    CREATE TABLE IF NOT EXISTS datasets(id TEXT PRIMARY KEY, owner TEXT NOT NULL, name TEXT NOT NULL,
      status TEXT NOT NULL, source TEXT, summary TEXT, created INTEGER NOT NULL);
    CREATE INDEX IF NOT EXISTS dataset_owner ON datasets(owner,created);`);
  const save = db.prepare(
    'INSERT INTO datasets VALUES (?, ?, ?, ?, ?, NULL, ?)',
  );
  const active = db.prepare(
    "SELECT id,source FROM datasets WHERE status='processing' ORDER BY created LIMIT 1",
  );
  const finish = db.prepare(
    "UPDATE datasets SET status=?, summary=?, source=NULL WHERE id=? AND status='processing'",
  );
  const lookup = db.prepare(
    'SELECT id,name,status,summary FROM datasets WHERE id=? AND owner=?',
  );
  const all = db.prepare(
    'SELECT id,name,status FROM datasets WHERE owner=? ORDER BY created DESC,id',
  );
  return {
    add(owner, input) {
      const entries = input?.data?.entries;
      if (
        input?.type !== 'journal_entries' ||
        typeof input.name !== 'string' ||
        !input.name.trim() ||
        input.name.length > 200 ||
        !Array.isArray(entries) ||
        !entries.length ||
        entries.length > 5000 ||
        !entries.every(
          (e) =>
            e &&
            typeof e.content === 'string' &&
            e.content.trim() &&
            e.content.length <= 20000 &&
            (e.mood === undefined ||
              (typeof e.mood === 'string' && e.mood.length <= 100)) &&
            (e.tags === undefined ||
              (Array.isArray(e.tags) &&
                e.tags.length <= 50 &&
                e.tags.every((t) => typeof t === 'string' && t.length <= 100))),
        )
      ) {
        throw new TypeError(
          'Expected a named journal_entries dataset with 1–5,000 text entries.',
        );
      }
      const id = randomUUID();
      save.run(
        id,
        owner,
        input.name.trim(),
        'processing',
        JSON.stringify(entries),
        Date.now(),
      );
      return id;
    },
    processOne() {
      const row = active.get();
      if (!row) return false;
      try {
        const entries = JSON.parse(row.source);
        const counts = (items) =>
          [
            ...items.reduce(
              (map, item) => map.set(item, (map.get(item) || 0) + 1),
              new Map(),
            ),
          ]
            .sort(([a, n], [b, m]) => m - n || a.localeCompare(b))
            .slice(0, 10);
        const summary = {
          entries: entries.length,
          words: entries.reduce(
            (n, e) => n + e.content.trim().split(/\s+/u).length,
            0,
          ),
          moods: counts(
            entries.map((e) => e.mood?.trim().toLowerCase()).filter(Boolean),
          ),
          tags: counts(
            entries
              .flatMap((e) => e.tags || [])
              .map((t) => t.trim().toLowerCase())
              .filter(Boolean),
          ),
        };
        finish.run('completed', JSON.stringify(summary), row.id);
      } catch {
        finish.run('failed', null, row.id);
      }
      return true;
    },
    get(owner, id) {
      const row = lookup.get(id, owner);
      return row
        ? { ...row, summary: row.summary ? JSON.parse(row.summary) : null }
        : null;
    },
    list: (owner) => all.all(owner),
    close: () => db.close(),
  };
}

export function describe(dataset, question) {
  const { entries, words, moods, tags } = dataset.summary;
  const pairs = (items) =>
    items.map(([name, n]) => name + ' (' + n + ')').join(', ') ||
    'none recorded';
  const sections = [`Local journal analysis · ${dataset.name}. `];
  if (/mood|emotion/i.test(question))
    sections.push('Moods: ' + pairs(moods) + '. ');
  else if (/tag|topic/i.test(question))
    sections.push('Tags: ' + pairs(tags) + '. ');
  else
    sections.push(
      `${entries} entries, ${words} words. `,
      'Moods: ' + pairs(moods) + '. ',
      'Tags: ' + pairs(tags) + '. ',
    );
  return sections;
}
