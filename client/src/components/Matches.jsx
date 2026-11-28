import { useEffect, useState } from 'react';
import { getMatches } from '../api.js';

export default function Matches() {
  const [matches, setMatches] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    getMatches().then(setMatches).catch((e) => setError(e.message));
  }, []);

  if (error) return <p className="center">{error}</p>;
  if (!matches) return <p className="center">Loading…</p>;
  if (matches.length === 0)
    return (
      <div className="center">
        <h2>No matches yet</h2>
        <p>Keep swiping – a match appears only when you both like each other.</p>
      </div>
    );

  return (
    <div className="matches">
      <h2>Your matches</h2>
      {matches.map((m) => (
        <div className="match-row" key={m.id}>
          <img src={m.photo} alt={m.name} />
          <div>
            <strong>
              {m.name}, {m.age}
            </strong>
            <span>{m.place}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
