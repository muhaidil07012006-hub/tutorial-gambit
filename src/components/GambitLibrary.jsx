import React, { useState, useMemo } from 'react';
import { Play, Swords, BookOpen, Shield, Search } from 'lucide-react';
import { GAMBITS } from '../data/gambits.js';

export function GambitLibrary({
  selectedGambitId,
  onStartDemo,
  onStartPractice,
}) {
  const [sideFilter, setSideFilter] = useState('all'); // 'all' | 'w' | 'b'
  const [diffFilter, setDiffFilter] = useState('all'); // 'all' | 'Pemula' | 'Menengah' | 'Master'
  const [query, setQuery] = useState('');

  const whiteCount = useMemo(() => GAMBITS.filter((g) => g.side === 'w').length, []);
  const blackCount = useMemo(() => GAMBITS.filter((g) => g.side === 'b').length, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GAMBITS.filter((g) => {
      if (sideFilter !== 'all' && g.side !== sideFilter) return false;
      if (diffFilter !== 'all' && g.difficulty !== diffFilter) return false;
      if (q) {
        const aliasStr = Array.isArray(g.aliases) ? g.aliases.join(' ') : '';
        const hay = `${g.name} ${g.indonesianName} ${aliasStr} ${g.style} ${g.triggerMoves.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [sideFilter, diffFilter, query]);

  return (
    <div className="panel-card">
      <div className="panel-heading">
        <h2>
          <BookOpen size={17} color="#f59e0b" />
          Katalog {GAMBITS.length} Gambit ({filtered.length})
        </h2>
      </div>

      <div className="gambit-search-wrap">
        <Search size={14} className="gambit-search-icon" />
        <input
          type="text"
          className="gambit-search-input"
          placeholder="Cari: Alien, Engeland, ICBM, Magnus, Trap..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <div className="filter-pills">
        {[
          { id: 'all', label: `Semua (${GAMBITS.length})` },
          { id: 'w', label: `Putih (${whiteCount})` },
          { id: 'b', label: `Hitam (${blackCount})` },
        ].map((f) => (
          <button
            key={f.id}
            type="button"
            className={`filter-pill ${sideFilter === f.id ? 'active' : ''}`}
            onClick={() => setSideFilter(f.id)}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="filter-pills">
        {[
          { id: 'all', label: 'Semua Level' },
          { id: 'Pemula', label: 'Pemula' },
          { id: 'Menengah', label: 'Menengah' },
          { id: 'Master', label: 'Master' },
        ].map((d) => (
          <button
            key={d.id}
            type="button"
            className={`filter-pill ${diffFilter === d.id ? 'active' : ''}`}
            onClick={() => setDiffFilter(d.id)}
          >
            {d.label}
          </button>
        ))}
      </div>

      <div className="gambit-list-scroll">
        {filtered.length === 0 ? (
          <div style={{ fontSize: '0.8rem', color: '#94a3b8', padding: '12px 4px' }}>
            Gambit tidak ditemukan. Coba kata kunci lain!
          </div>
        ) : (
          filtered.map((g) => {
            const isSelected = selectedGambitId === g.id;
            return (
              <div
                key={g.id}
                className={`gambit-item-card ${isSelected ? 'selected' : ''}`}
              >
                <div className="gambit-card-top">
                  <div className="gambit-card-name">{g.name}</div>
                  <span className={`side-tag ${g.side === 'w' ? 'white' : 'black'}`}>
                    {g.side === 'w' ? 'Gambit Putih' : 'Gambit Hitam'}
                  </span>
                </div>
                <div className="gambit-moves-mono">{g.triggerMoves.join(' ')}</div>
                <div className="gambit-card-meta">
                  <span>{g.indonesianName}</span>
                  <span>• {g.difficulty}</span>
                </div>
                <div className="gambit-card-actions">
                  <button
                    type="button"
                    className="mini-action-btn"
                    onClick={() => onStartDemo(g.id)}
                    title="Lihat peragaan langkah demi langkah beserta penjelasan suara GM"
                  >
                    <Play size={12} /> Peragakan
                  </button>
                  <button
                    type="button"
                    className="mini-action-btn practice"
                    onClick={() => onStartPractice(g.id, g.side)}
                    title="Latih langsung memainkan gambit ini melawan GM"
                  >
                    <Swords size={12} /> Latih
                  </button>
                  <button
                    type="button"
                    className="mini-action-btn practice"
                    onClick={() => onStartPractice(g.id, g.side === 'w' ? 'b' : 'w')}
                    title="Latih mengkonter gambit ini saat GM memainkannya"
                  >
                    <Shield size={12} /> Konter
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
