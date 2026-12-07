// The site blinks: two blue shutters close over the page and reopen.
// Each completed cycle reports back so the nav can count the blinks.
const Shutters = ({ onBlink }) => (
  <>
    <div className="shutter shutter--top" aria-hidden="true" onAnimationIteration={onBlink} />
    <div className="shutter shutter--bottom" aria-hidden="true" />
  </>
);

export default Shutters;
