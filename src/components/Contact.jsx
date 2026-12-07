const steps = ['SYN', 'SYN-ACK', 'ACK'];

const Contact = () => (
  <section id="contact" className="contact">
    <p className="eyebrow">04 / Handshake</p>
    <h2 className="contact__title">Establish<br />connection</h2>

    <ol className="handshake" aria-label="Initiating 3-way handshake">
      {steps.map((s, i) => (
        <li key={s} style={{ '--i': i }}>{s}</li>
      ))}
    </ol>

    <div className="contact__row">
      <div>
        <p className="contact__role">[ Team leader ]</p>
        <p className="contact__who">San<span>SYN</span></p>
        <p className="contact__wait"><span className="blink">_</span> Waiting for ACK</p>
      </div>
      <a className="btn btn--light" href="https://ctftime.org/team/415603" target="_blank" rel="noopener noreferrer">
        CTFtime profile <span aria-hidden="true">↗</span>
      </a>
    </div>
  </section>
);

export default Contact;
