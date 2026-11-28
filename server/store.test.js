const assert = require('assert');
const os = require('os');
const path = require('path');
process.env.DB_FILE = path.join(os.tmpdir(), `coy-test-${Date.now()}.json`);
const store = require('./store');

store.reset();
assert.ok(store.getFeed().length >= 30, 'seeds at least 30 profiles');
assert.ok(store.getFeed().every((p) => !('likedMe' in p)), 'feed never reveals likes');

// Profile 3 liked us -> match. Profile 1 did not -> no match.
assert.strictEqual(store.swipe(1, 'like').match, false);
assert.strictEqual(store.swipe(3, 'like').match, true);
// Passing on someone who liked us is never a match.
assert.strictEqual(store.swipe(6, 'pass').match, false);

// Swiped profiles disappear from feed.
const ids = store.getFeed().map((p) => p.id);
assert.ok(![1, 3, 6].some((id) => ids.includes(id)));

// Matches contain only mutual ones.
assert.deepStrictEqual(store.getMatches().map((m) => m.id), [3]);

// Double swipe / bad input rejected.
assert.throws(() => store.swipe(3, 'like'), /Already swiped/);
assert.throws(() => store.swipe(999, 'like'), /not found/);
assert.throws(() => store.swipe(2, 'maybe'), /action must be/);

console.log('All tests passed');
