import { useState } from 'react';

// The site blinks: two blue shutters close over the page and reopen.
const Shutters = () => {
  const [blinks, setBlinks] = useState(0);
  return (
    <>
      <div className="shutter shutter--top" aria-hidden="true" onAnimationIteration={() => setBlinks((b) => b + 1)} />
      <div className="shutter shutter--bottom" aria-hidden="true" />
      <p className="blink-count" aria-hidden="true">Blinks <b>{String(blinks).padStart(3, '0')}</b></p>
    </>
  );
};

export default Shutters;
