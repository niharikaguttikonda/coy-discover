import { useState } from 'react';
import Discover from './components/Discover.jsx';
import Matches from './components/Matches.jsx';

const TABS = [
  { id: 'home', label: 'Home', icon: '🏠' },
  { id: 'discover', label: 'Discover', icon: '🔥' },
  { id: 'matches', label: 'Matches', icon: '💞' }
];

export default function App() {
  const [tab, setTab] = useState('discover');
  return (
    <div className="app">
      <main className="content">
        {tab === 'home' && null /* Home tab stays blank, as the assignment asks */}
        {tab === 'discover' && <Discover />}
        {tab === 'matches' && <Matches />}
      </main>
      <nav className="tabbar">
        {TABS.map((t) => (
          <button key={t.id} className={tab === t.id ? 'active' : ''} onClick={() => setTab(t.id)}>
            <span>{t.icon}</span>
            {t.label}
          </button>
        ))}
      </nav>
    </div>
  );
}
