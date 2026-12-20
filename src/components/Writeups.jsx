import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

// SHA-256 hash of the access key
const CORRECT_HASH = 'e86c4a5223da3c91f73669d1f74427749cbf57f1b9ac96ca696b94f13df6d1ba';

const EVENTS = [
  { event: 'DecodeX', year: '2025', rank: '12th / 30' },
  { event: 'CyberTEA 3.0 CTF', year: '2025', rank: '8th / 100' },
  { event: 'CryoVault PES', year: '2025', rank: '46th / 300' },
  { event: 'Shaastra CTF - IIT Madras', year: '2025', rank: '27th / 367' },
  { event: 'University CTF 2025: Tinsel Trouble', year: '2025', rank: '100th (Top 3 India)' },
  { event: 'ISEA ISAP CTF - IIT Madras', year: '2025', rank: '59th / 500' },
  { event: 'ASIS CTF Finals', year: '2025', rank: '100th' },
  { event: 'BackdoorCTF', year: '2025', rank: '146th' },
  { event: 'CyKor CTF', year: '2025', rank: '79th' },
];

// "12th / 30" -> { place: '12th', pos: 12, total: 30, note: null }
const parseRank = (raw) => {
  const m = raw.match(/^(\d+)(?:st|nd|rd|th)(?:\s*\/\s*(\d+))?(?:\s*\((.+)\))?$/);
  if (!m) return { place: raw, pos: null, total: null, note: null };
  return {
    place: raw.split(/\s|\//)[0],
    pos: Number(m[1]),
    total: m[2] ? Number(m[2]) : null,
    note: m[3] || null,
  };
};

const sha256 = async (message) => {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(message));
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
};

const Vault = ({ onUnlock }) => {
  const [hintOpen, setHintOpen] = useState(false);
  const [flagInput, setFlagInput] = useState('');
  const [error, setError] = useState('');
  const [isChecking, setIsChecking] = useState(false);

  useEffect(() => {
    // Fake API call - flag hidden in Network tab!
    const fetchFakeData = async () => {
      try {
        await fetch('/api/v1/system/status', {
          method: 'GET',
          headers: {
            'X-API-Key': 'zeroblink_v1',
            'X-Request-ID': Math.random().toString(36).substring(7),
            Accept: 'application/json',
          },
        }).catch(() => {});
      } catch {
        // Silent fail
      }
    };
    const fetchTimer = setTimeout(fetchFakeData, 1200);

    return () => {
      clearTimeout(fetchTimer);
    };
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsChecking(true);
    setError('');

    await new Promise((resolve) => setTimeout(resolve, 800));

    if ((await sha256(flagInput)) === CORRECT_HASH) {
      localStorage.setItem('zb_unlocked', 'true');
      onUnlock();
      return;
    }
    setError('That key didn’t match. Try again.');
    setIsChecking(false);
    setFlagInput('');
  };

  return (
    <main className="vault">
      <div className="vault__inner">
        <p className="vault__meta">ZeroBlink / CTF results</p>
        <h1>Archives</h1>
        <p>Enter your team key to view results from {EVENTS.length} events.</p>
        <form onSubmit={handleSubmit}>
          <label htmlFor="access-key">Access key</label>
          <div className="vault__entry">
            <input
              id="access-key"
              value={flagInput}
              onChange={(e) => {
                setFlagInput(e.target.value);
                setError('');
              }}
              placeholder="ZB{...}"
              disabled={isChecking}
              autoComplete="off"
              autoCapitalize="off"
              spellCheck="false"
              aria-invalid={!!error}
            />
            <button type="submit" disabled={isChecking || !flagInput.trim()}>
              {isChecking ? 'Checking…' : 'Unlock'} <span aria-hidden="true">→</span>
            </button>
          </div>
          {error && (
            <p className="vault__error" role="alert">
              {error}
            </p>
          )}
        </form>
        <div className="hint">
          <button
            type="button"
            aria-controls="archive-hint"
            aria-expanded={hintOpen}
            onClick={() => setHintOpen(!hintOpen)}
          >
            Need a hint?
          </button>
          <div className="disclosure" id="archive-hint" inert={!hintOpen}>
            <div>
              <p>Check the network requests for a system status update.</p>
            </div>
          </div>
        </div>
        <Link to="/" className="vault__back">
          ← Back to team
        </Link>
      </div>
    </main>
  );
};

const Scoreboard = () => {
  const rows = EVENTS.map((e) => ({ ...e, ...parseRank(e.rank) }));
  const withField = rows.filter((r) => r.total);
  const best = withField.reduce((a, b) => (a.pos / a.total <= b.pos / b.total ? a : b));
  const bestPct = Math.ceil((best.pos / best.total) * 100);

  return (
    <section className="board">
      <div className="board__head">
        <h1>Archives</h1>

        <dl className="board__stats">
          <div>
            <dt>Events</dt>
            <dd>{rows.length}</dd>
          </div>
          <div>
            <dt>Season</dt>
            <dd>2025</dd>
          </div>
          <div>
            <dt>Best field finish</dt>
            <dd>Top {bestPct}%</dd>
          </div>
        </dl>
      </div>

      <h2 className="board__title">
        <span>/</span> Events
      </h2>
      <p className="board__legend">Marker shows finish position within the field — left is 1st.</p>
      <ol className="board__list">
        {rows.map((r, i) => (
          <li className="result" key={r.event}>
            <span className="result__idx">{String(i + 1).padStart(2, '0')}</span>
            <div className="result__main">
              <h3>{r.event}</h3>
              <p className="result__year">{r.year}</p>
              {r.total ? (
                <div className="result__track" aria-hidden="true">
                  <span style={{ left: `${Math.min(97, (r.pos / r.total) * 100)}%` }} />
                </div>
              ) : null}
            </div>
            <p className="result__rank" aria-label={r.rank}>
              <b>{r.place}</b>
              {r.total ? <small>/ {r.total}</small> : null}
              {r.note ? <em>{r.note}</em> : null}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
};

const Writeups = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);
  // Check unlock state immediately before any rendering
  const [isUnlocked, setIsUnlocked] = useState(() => localStorage.getItem('zb_unlocked') === 'true');
  return isUnlocked ? <Scoreboard /> : <Vault onUnlock={() => setIsUnlocked(true)} />;
};

export default Writeups;
