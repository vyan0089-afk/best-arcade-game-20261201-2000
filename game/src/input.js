// WARNA! v3 — input: keyboard, mouse, touch. One job: raw input state.
// The game reads this object; this file never decides game rules.
export function makeInput() {
  return {
    left: false, right: false, up: false, down: false,
    pointerActive: false, pointerX: 0, pointerY: 0,
    pressed: [], // one-shot keys consumed by the game loop
    clicks: [], // one-shot pointer clicks (game coords), consumed by the loop
  };
}

export function attachInput(input, canvas, toGameCoords) {
  const keyMap = {
    ArrowLeft: 'left', a: 'left', A: 'left',
    ArrowRight: 'right', d: 'right', D: 'right',
    ArrowUp: 'up', w: 'up', W: 'up',
    ArrowDown: 'down', s: 'down', S: 'down',
  };
  window.addEventListener('keydown', (e) => {
    const dir = keyMap[e.key];
    if (dir) { input[dir] = true; e.preventDefault(); return; }
    if (['1', '2', '3', 'j', 'J', 'k', 'K', 'l', 'L', ' ', 'p', 'P', 'm', 'M', 'r', 'R', 'Enter'].includes(e.key)) {
      if (!e.repeat) input.pressed.push(e.key);
      e.preventDefault();
    }
  });
  window.addEventListener('keyup', (e) => {
    const dir = keyMap[e.key];
    if (dir) input[dir] = false;
  });
  function setPointer(e) {
    const rect = canvas.getBoundingClientRect();
    const pos = toGameCoords(e.clientX - rect.left, e.clientY - rect.top, rect.width, rect.height);
    input.pointerX = pos.x;
    input.pointerY = pos.y;
  }
  canvas.addEventListener('pointerdown', (e) => {
    input.pointerActive = true;
    setPointer(e);
    // Record the click itself: a fast click can start and end between two
    // frames, so polling pointerActive would miss it entirely.
    input.clicks.push({ x: input.pointerX, y: input.pointerY });
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener('pointermove', (e) => {
    if (input.pointerActive) setPointer(e);
  });
  const release = () => { input.pointerActive = false; };
  canvas.addEventListener('pointerup', release);
  canvas.addEventListener('pointercancel', release);
  window.addEventListener('blur', () => {
    input.left = input.right = input.up = input.down = false;
    input.pointerActive = false;
    input.pressed.push('__blur');
  });
}

export function consumePressed(input) {
  const out = input.pressed;
  input.pressed = [];
  return out;
}

export function consumeClicks(input) {
  const out = input.clicks;
  input.clicks = [];
  return out;
}
