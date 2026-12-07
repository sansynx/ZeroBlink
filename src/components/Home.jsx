import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { teamMembers } from '../data/team';

const CTF_URL = 'https://ctftime.org/team/415603';
const DOCTRINE = 'We do not seek fame. We do not seek recognition. We seek only the truth hidden within the code. Expect us.';

const Plus = () => <span className="row__plus" aria-hidden="true"><i /><i /></span>;

const Operator = ({ member, n, open, onToggle, onPeek }) => (
  <li className={`row${open ? ' is-open' : ''}`} onPointerEnter={(e) => e.pointerType === 'mouse' && !open && onPeek(member)} onPointerLeave={() => onPeek(null)}>
    <button className="row__bar" aria-expanded={open} onClick={onToggle}>
      <span className="row__n">{n}</span>
      <span className="row__t">{member.name}</span>
      <span className="row__m">{member.role}</span>
      <Plus />
    </button>
    <div className="row__panel" inert={!open}>
      <div>
        <div className="panel">
          <dl className="panel__meta">
            <div><dt>Callsign</dt><dd>{member.name}</dd></div>
            <div><dt>File</dt><dd>{member.id}</dd></div>
            <div><dt>Role</dt><dd>{member.role}</dd></div>
            <div><dt>Status</dt><dd className="on">Active</dd></div>
          </dl>
          <figure className="panel__shot">
            <img src={member.image} alt={member.name} loading="lazy" decoding="async" width="560" height="560" />
            <span className="panel__scan" aria-hidden="true" />
          </figure>
        </div>
      </div>
    </div>
  </li>
);

const Home = () => {
  const [openId, setOpenId] = useState(null);
  const [peek, setPeek] = useState(null);
  const peekRef = useRef(null);
  const doctrineRef = useRef(null);

  const toggle = (id) => setOpenId((cur) => (cur === id ? null : id));

  // image follows the cursor over an operator row
  const onMove = (e) => {
    const el = peekRef.current;
    if (!el || e.pointerType !== 'mouse') return;
    const x = Math.min(e.clientX + 28, window.innerWidth - 270);
    const y = Math.min(Math.max(e.clientY - 150, 70), window.innerHeight - 330);
    el.style.transform = `translate(${x}px, ${y}px)`;
  };

  // doctrine words light up as you scroll
  useEffect(() => {
    const el = doctrineRef.current;
    const words = [...el.querySelectorAll('span')];
    let raf = 0;
    const update = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, (window.innerHeight * 0.9 - r.top) / (r.height + window.innerHeight * 0.3)));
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
          We operate in the <em className="fx-silence">silence</em> between <em className="fx-blink">blinks.</em>
        </h1>
      </section>

      <ol className="index" onPointerMove={onMove}>
        {teamMembers.map((m, i) => (
          <Operator key={m.id} member={m} n={String(i + 1).padStart(2, '0')} open={openId === m.id}
            onToggle={() => toggle(m.id)} onPeek={setPeek} />
        ))}

        <li className="row">
          <Link to="/archives" className="row__bar">
            <span className="row__n">03</span>
            <span className="row__t">Archives</span>
            <span className="row__m"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="10" width="16" height="11" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></svg> Sealed</span>
            <span className="row__go" aria-hidden="true">↗</span>
          </Link>
        </li>

        <li className={`row${openId === 'contact' ? ' is-open' : ''}`}>
          <button className="row__bar" aria-expanded={openId === 'contact'} onClick={() => toggle('contact')}>
            <span className="row__n">04</span>
            <span className="row__t">Contact</span>
            <span className="row__m">Handshake</span>
            <Plus />
          </button>
          <div className="row__panel" inert={openId !== 'contact'}>
            <div>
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
            </div>
          </div>
        </li>
      </ol>

      <div className={`peek${peek ? ' is-on' : ''}`} ref={peekRef} aria-hidden="true">
        {peek && <img src={peek.image} alt="" />}
        <span>{peek?.id}</span>
      </div>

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
