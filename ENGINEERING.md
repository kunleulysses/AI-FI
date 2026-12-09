# Engineering walkthrough

The [mutable-priority queue](server/utils/priorityQueue.cjs) is a small example of adapting a dependency while preserving the caller's contract. The repository's [original specification](__tests__/utils/priorityQueue.spec.ts) requires changing a queued object's score to change its later removal order. The focused tests can be run separately from the application.

## Reproduce the contract

From the repository root with dependencies already installed, run the following command.

```sh
node --test test/queue/reprioritize.test.cjs
```

For a focused review with Node.js 20 or later, the same check needs only the queue dependency. This installs it in a temporary directory.

```sh
queue_deps=$(mktemp -d)
npm install --prefix "$queue_deps" --ignore-scripts --no-audit --no-fund fastpriorityqueue@0.7.5
NODE_PATH="$queue_deps/node_modules" node --test test/queue/reprioritize.test.cjs
```

## What the tests exercise

Start with three objects scored 5, 10 and 15 in a minimum-priority queue. Demote the object scored 10 to 20, then promote the object scored 15 to 1. The original object references must come out with scores 1, 5 and 20. Another case queues the same object twice and removes an unrelated object before updating its peer. The queue must retain both active references and leave the removed item out.

`createQueue` accepts the dependency's comparator and retains its `add` and `poll` methods as well as the project's `push` and `pop` aliases. `updatePriority` writes the original `__score` field and also updates `score` when that property exists. Either ordering direction is supported. Rebuilding from the active prefix bounds the heap to its logical size after removals. The update takes linear time and temporary space in the number of active entries. Future optimization would need to track all positions of a duplicated object as elements move.
