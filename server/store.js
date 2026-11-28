// All business logic lives here, with NO Express code, so it is easy to test.
const fs = require('fs');
const path = require('path');
const seed = require('./seed');

const FILE = process.env.DB_FILE || path.join(__dirname, 'db.json');

function load() {
  if (!fs.existsSync(FILE)) save(seed());
  return JSON.parse(fs.readFileSync(FILE, 'utf8'));
}
function save(db) {
  fs.writeFileSync(FILE, JSON.stringify(db, null, 2));
}
function reset() {
  save(seed());
}

// Profiles the user has not swiped on yet. Profiles contain no "likedMe" info.
function getFeed() {
  const db = load();
  const swiped = new Set(db.swipes.map((s) => s.profileId));
  return db.profiles.filter((p) => !swiped.has(p.id));
}

class SwipeError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

function swipe(profileId, action) {
  if (!['like', 'pass'].includes(action)) throw new SwipeError(400, 'action must be "like" or "pass"');
  const db = load();
  const profile = db.profiles.find((p) => p.id === profileId);
  if (!profile) throw new SwipeError(404, 'Profile not found');
  if (db.swipes.some((s) => s.profileId === profileId)) throw new SwipeError(409, 'Already swiped on this profile');

  db.swipes.push({ profileId, action, at: new Date().toISOString() });

  // Match only if WE like them AND they already liked us.
  let match = false;
  if (action === 'like' && db.likedMe.includes(profileId)) {
    match = true;
    db.matches.push({ profileId, at: new Date().toISOString() });
  }
  save(db);
  return { match, profile: match ? profile : undefined };
}

function getMatches() {
  const db = load();
  return db.matches.map((m) => ({ ...db.profiles.find((p) => p.id === m.profileId), matchedAt: m.at }));
}

module.exports = { getFeed, swipe, getMatches, reset, SwipeError };
