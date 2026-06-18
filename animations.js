// Registry mapping animation names (used in config.js) to their functions.
// Each function is defined in animations/<name>.js
// duration: how long the animation runs in ms (used by the queue in script.js)
const ANIMATIONS = {
  matrix:   { fn: animMatrix,   duration: 5000 },
  glitch:   { fn: animGlitch,   duration: 2000 },
  cat:      { fn: animCat,      duration: 8000 },
  confetti: { fn: animConfetti, duration: 3500 },
  stars:    { fn: animStars,    duration: 3500 },
  access:   { fn: animAccess,   duration: 2500 },
  nametag:  { fn: animNametag,  duration: 3000 },
};
