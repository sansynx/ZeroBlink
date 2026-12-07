const phrases = [
  'We do not seek fame',
  'We do not seek recognition',
  'We seek only the truth hidden within the code',
  'Expect us',
];

const Marquee = () => (
  <div className="marquee" aria-hidden="true">
    <div className="marquee__track">
      {[0, 1].map((n) => (
        <div className="marquee__set" key={n}>
          {phrases.map((p) => (
            <span key={p}>{p} <i>✶</i></span>
          ))}
        </div>
      ))}
    </div>
  </div>
);

export default Marquee;
