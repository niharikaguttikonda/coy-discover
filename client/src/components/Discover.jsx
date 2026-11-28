import { useEffect, useRef, useState } from 'react';
import { getFeed, swipe } from '../api.js';

const THRESHOLD = 100; // px you must drag before a swipe counts
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function ProfileCard({ profile, style, handlers, dx = 0 }) {
  const likeOpacity = Math.min(Math.max(dx / THRESHOLD, 0), 1);
  const nopeOpacity = Math.min(Math.max(-dx / THRESHOLD, 0), 1);
  return (
    <div className="card" style={style} {...handlers}>
      <img src={profile.photo} alt={profile.name} draggable={false} />
      <div className="stamp like" style={{ opacity: likeOpacity }}>LIKE</div>
      <div className="stamp nope" style={{ opacity: nopeOpacity }}>NOPE</div>
      <div className="info">
        <h2>
          {profile.name}, {profile.age}
        </h2>
        <p className="place">📍 {profile.place}</p>
        <p>{profile.bio}</p>
        <div className="chips">
          {profile.interests.map((i) => (
            <span key={i}>{i}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Discover() {
  const [queue, setQueue] = useState(null); // null = loading
  const [dx, setDx] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [leaving, setLeaving] = useState(null); // 'left' | 'right' | null
  const [match, setMatch] = useState(null);
  const [error, setError] = useState('');
  const startX = useRef(0);

  useEffect(() => {
    getFeed().then(setQueue).catch((e) => setError(e.message));
  }, []);

  async function decide(action) {
    if (leaving || !queue?.length) return;
    const profile = queue[0];
    setLeaving(action === 'like' ? 'right' : 'left'); // start the fly-away animation
    const request = swipe(profile.id, action).catch((e) => ({ error: e.message }));
    await sleep(250); // let the animation finish
    const result = await request;
    if (result.error) {
      setError(result.error);
      setLeaving(null);
      setDx(0);
      return;
    }
    setQueue((q) => q.slice(1)); // this profile can never come back: server saved the swipe
    setLeaving(null);
    setDx(0);
    if (result.match) setMatch(profile);
  }

  const handlers = {
    onPointerDown: (e) => {
      if (leaving) return;
      e.currentTarget.setPointerCapture(e.pointerId);
      startX.current = e.clientX;
      setDragging(true);
    },
    onPointerMove: (e) => {
      if (dragging) setDx(e.clientX - startX.current);
    },
    onPointerUp: () => {
      if (!dragging) return;
      setDragging(false);
      if (dx > THRESHOLD) decide('like');
      else if (dx < -THRESHOLD) decide('pass');
      else setDx(0); // not far enough: snap back
    }
  };

  if (error && !queue) return <p className="center">{error}</p>;
  if (!queue) return <p className="center">Loading…</p>;

  if (queue.length === 0)
    return (
      <div className="center">
        <h2>You're all caught up 🎉</h2>
        <p>No more profiles right now. Check your Matches tab!</p>
      </div>
    );

  const [top, next] = queue;
  const x = leaving === 'right' ? 600 : leaving === 'left' ? -600 : dx;
  const topStyle = {
    transform: `translateX(${x}px) rotate(${x / 20}deg)`,
    transition: dragging ? 'none' : 'transform 0.25s ease'
  };

  return (
    <div className="discover">
      {error && (
        <p className="error" onClick={() => setError('')}>
          {error} (tap to dismiss)
        </p>
      )}
      <div className="stack">
        {next && <ProfileCard key={next.id} profile={next} style={{ transform: 'scale(0.95)' }} />}
        <ProfileCard key={top.id} profile={top} style={topStyle} handlers={handlers} dx={x} />
      </div>
      <div className="buttons">
        <button className="pass" aria-label="Pass" onClick={() => decide('pass')}>✕</button>
        <button className="like" aria-label="Like" onClick={() => decide('like')}>♥</button>
      </div>

      {match && (
        <div className="match-overlay">
          <h1>It's a match! 🎉</h1>
          <img src={match.photo} alt={match.name} />
          <p>You and {match.name} liked each other.</p>
          <button onClick={() => setMatch(null)}>Keep swiping</button>
        </div>
      )}
    </div>
  );
}
