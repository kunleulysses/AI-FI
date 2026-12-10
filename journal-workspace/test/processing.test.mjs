import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { openDatasets, describe } from '../processing.mjs';

test('pending work survives a restart and processed results belong to their uploader', async (t) => {
  const dir = await mkdtemp(path.join(tmpdir(), 'journal-processing-'));
  t.after(() => rm(dir, { recursive: true, force: true }));
  const file = path.join(dir, 'data.sqlite');
  let store = openDatasets(file);
  const input = {
    name: 'January',
    type: 'journal_entries',
    data: {
      entries: [
        { content: 'Early morning run', mood: 'Happy', tags: ['running'] },
        { content: 'Early night', mood: 'happy', tags: ['running', 'sleep'] },
      ],
    },
  };
  assert.throws(
    () => store.add('test-user', { ...input, data: { entries: [] } }),
    TypeError,
  );
  const id = store.add('test-user', input);
  assert.equal(store.get('test-user', id).status, 'processing');
  store.close();
  store = openDatasets(file);
  t.after(() => store.close());
  assert.equal(store.processOne(), true);
  assert.equal(store.processOne(), false);
  assert.equal(store.get('another-user', id), null);
  assert.equal(store.list('another-user').length, 0);
  const data = store.get('test-user', id);
  assert.deepEqual(data.summary, {
    entries: 2,
    words: 5,
    moods: [['happy', 2]],
    tags: [
      ['running', 2],
      ['sleep', 1],
    ],
  });
  assert.match(
    describe(data, 'which tags?').join(''),
    /running \(2\), sleep \(1\)/,
  );
});
