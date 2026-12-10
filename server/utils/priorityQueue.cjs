const FPQ = require('fastpriorityqueue');

module.exports.createQueue = (comparator) => {
  const q = new FPQ(comparator);
  q.updatePriority = (item, newScore) => {
    item.__score = newScore;
    if ('score' in Object(item)) item.score = newScore;
    // poll() may leave stale entries past size in the backing array.
    q.heapify(q.array.slice(0, q.size));
  };
  q.pop = q.poll.bind(q);
  q.push = q.add.bind(q);
  return q;
};
