const { test } = require('node:test');
const assert = require('node:assert/strict');
const { createQueue } = require('../../server/utils/priorityQueue.cjs');

function drain(queue) {
  const output = [];
  while (!queue.isEmpty()) output.push(queue.pop());
  return output;
}

test('demotes and promotes by the comparator-visible score, preserving identity', () => {
  const queue = createQueue((a, b) => a.score < b.score);
  const [first, second, third] = [5, 10, 15].map(score => ({ score }));
  for (const item of [second, first, third]) queue.add(item);
  queue.updatePriority(second, 20);
  assert.equal(queue.peek(), first);
  queue.updatePriority(third, 1);
  assert.equal(queue.poll(), third);
  assert.equal(queue.poll(), first);
  assert.equal(queue.poll(), second);
  assert.equal(second.score, 20);
  assert.equal(queue.size, 0);
});

test('rebuilds only the surviving entries after poll, including duplicate references', () => {
  const queue = createQueue((a, b) => a.score < b.score);
  const removed = { score: -1 };
  const shared = { score: 4 };
  const peer = { score: 4 };
  for (const item of [removed, shared, peer, shared]) queue.push(item);
  assert.equal(queue.pop(), removed);
  queue.updatePriority(shared, 10);
  assert.equal(queue.size, 3);
  assert.equal(queue.pop(), peer);
  assert.equal(queue.pop(), shared);
  assert.equal(queue.pop(), shared);
  assert.equal(queue.isEmpty(), true);
});

test('supports the original __score field and descending comparators', () => {
  const queue = createQueue((a, b) => a.__score > b.__score);
  const left = { __score: 2 };
  const right = { __score: 8 };
  queue.push(left);
  queue.push(right);
  queue.updatePriority(left, 12);
  assert.equal(left.__score, 12);
  assert.equal('score' in left, false);
  assert.deepEqual(drain(queue), [left, right]);
});

test('keeps both score fields in sync across repeated changes', () => {
  const queue = createQueue((a, b) => a.score < b.score);
  const item = { score: 2, __score: 2 };
  queue.push(item);
  queue.updatePriority(item, 0);
  queue.updatePriority(item, -8);
  assert.equal(item.score, -8);
  assert.equal(item.__score, -8);
  assert.equal(queue.pop(), item);
  assert.equal(queue.pop(), undefined);
});
