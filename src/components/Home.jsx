import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { teamMembers } from '../data/team';

const CTF_URL = 'https://ctftime.org/team/415603';
const DOCTRINE = 'We do not seek fame. We do not seek recognition. We seek only the truth hidden within the code. Expect us.';

const Plus = () => <span className="row__plus" aria-hidden="true"><i /><i /></span>;

// A row that expands on click. Only one row is open at a time.
const Row = ({ id, n, title, meta, open, onToggle, children }) => (
  <li className={`row${open ? ' is-open' : ''}`}>
    <button className="row__bar" aria-expanded={open} aria-controls={`panel-${id}`} onClick={onToggle}>
      <span className="row__n">{n}</span>
      <span className="row__t">{title}</span>
      <span className="row__m">{meta}</span>
      <Plus />
    </button>
    <div className="row__panel" id={`panel-${id}`} inert={!open}>
      <div>{children}</div>
    </div>
  </li>
);

const Home = () => {
  const [openId, setOpenId] = useState(null);
  const doctrineRef = useRef(null);

  const toggle = (id) => setOpenId((cur) => (cur === id ? null : id));

  // doctrine words light up as you scroll
  useEffect(() => {
    const el = doctrineRef.current;
    const words = [...el.querySelectorAll('span')];
    let raf = 0;
    const update = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        // fully lit once the whole block is on screen
        const p = Math.min(1, Math.max(0, (window.innerHeight * 0.92 - r.top) / r.height));
        const n = Math.round(p * words.length);
        words.forEach((w, i) => w.classList.toggle('lit', i < n));
      });
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <main className="home">
      <section className="intro">
        <p className="intro__meta">
          <span>Independent CTF collective</span>
          <span>Est. 2025</span>
        </p>
        <h1 className="intro__line">
          <span className="sr-only">ZeroBlink — </span>
          We operate in the silence between <em className="fx-blink">blinks.</em>
        </h1>
      </section>

      <ol className="index">
        {teamMembers.map((m, i) => (
          <Row key={m.id} id={m.id} n={String(i + 1).padStart(2, '0')} title={m.name} meta={m.role}
            open={openId === m.id} onToggle={() => toggle(m.id)}>
            <dl className="panel panel--meta">
              <div><dt>Callsign</dt><dd>{m.name}</dd></div>
              <div><dt>File</dt><dd>{m.id}</dd></div>
              <div><dt>Role</dt><dd>{m.role}</dd></div>
              <div><dt>Status</dt><dd className="on">Active</dd></div>
            </dl>
          </Row>
        ))}

        <li className="row">
          <Link to="/archives" className="row__bar">
            <span className="row__n">03</span>
            <span className="row__t">Archives</span>
            <span className="row__m"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="10" width="16" height="11" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></svg> Sealed</span>
            <span className="row__go" aria-hidden="true">↗</span>
          </Link>
        </li>

        <Row id="contact" n="04" title="Contact" meta="Handshake"
          open={openId === 'contact'} onToggle={() => toggle('contact')}>
          <div className="panel panel--contact">
            <ol className="handshake" aria-label="Initiating 3-way handshake">
              {['SYN', 'SYN-ACK', 'ACK'].map((s, i) => <li key={s} style={{ '--i': i }}>{s}</li>)}
            </ol>
            <div className="panel__cta">
              <p>[ Team leader ] <b>SanSYN</b></p>
              <a className="btn" href={CTF_URL} target="_blank" rel="noopener noreferrer">CTFtime profile ↗</a>
              <p className="wait"><span className="blink">_</span> Waiting for ACK</p>
            </div>
          </div>
        </Row>
      </ol>

      <section className="doctrine" ref={doctrineRef}>
        <p className="doctrine__label">/ Doctrine</p>
        <p className="doctrine__text" aria-label={DOCTRINE}>
          {DOCTRINE.split(' ').map((w, i, a) => (
            <span key={i} className={i >= a.length - 2 ? 'hot' : undefined} aria-hidden="true">{w} </span>
          ))}
        </p>
      </section>
    </main>
  );
};

export default Home;
