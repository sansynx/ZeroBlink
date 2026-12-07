import { Link } from 'react-router-dom';

const Manifesto = () => (
  <section className="manifesto">
    <p className="eyebrow">03 / Doctrine</p>
    <p className="manifesto__text">
      Our mission is to expose vulnerabilities before they can be exploited.
      We are the unseen guardians, the digital shadows. <mark>Expect us.</mark>
    </p>

    <Link to="/archives" className="vault-card">
      <svg className="vault-card__lock" viewBox="0 0 48 48" aria-hidden="true">
        <rect x="9" y="21" width="30" height="21" />
        <path d="M15 21v-6a9 9 0 0 1 18 0v6" />
        <rect x="22" y="28" width="4" height="8" className="fill" />
      </svg>
      <span className="vault-card__body">
        <span className="vault-card__label">Mission archives</span>
        <span className="vault-card__title">Sealed. Key required.</span>
      </span>
      <span className="vault-card__go" aria-hidden="true">↗</span>
    </Link>
  </section>
);

export default Manifesto;
