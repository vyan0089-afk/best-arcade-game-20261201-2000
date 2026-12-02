// BENTUK! v2 — input: keyboard + mouse + touch (pointer events).
// Keys are edge-triggered (a press fires once). Movement keys are held.
// Pointer: drag to steer the player toward the pointer; tap the on-screen
// morph buttons to morph; tap upgrade cards to choose them.

export class Input {
  constructor(canvas, onAction) {
    this.canvas = canvas;
    this.onAction = onAction; // (action, data) => void; action: 'start','morph','dash','pause','mute','restart','upgrade','move'
    this.keys = new Set();
    this.pressed = new Set(); // edge-triggered keys, consumed once per frame
    this.pointer = { active: false, x: 0, y: 0, down: false };
    this._bind();
  }

  _bind() {
    const keyMap = {
      ArrowUp: 'up', KeyW: 'up',
      ArrowDown: 'down', KeyS: 'down',
      ArrowLeft: 'left', KeyA: 'left',
      ArrowRight: 'right', KeyD: 'right',
      Digit1: 'morph0', KeyJ: 'morph0',
      Digit2: 'morph1', KeyK: 'morph1',
      Digit3: 'morph2', KeyL: 'morph2',
      Space: 'dash', ShiftLeft: 'dash', ShiftRight: 'dash',
      KeyP: 'pause', Escape: 'pause',
      KeyM: 'mute',
      KeyR: 'restart',
      Enter: 'start',
    };
    window.addEventListener('keydown', (e) => {
      const a = keyMap[e.code];
      if (!a) return;
      e.preventDefault();
      if (!e.repeat) this.pressed.add(a);
      this.keys.add(a);
    });
    window.addEventListener('keyup', (e) => {
      const a = keyMap[e.code];
      if (a) this.keys.delete(a);
    });
    window.addEventListener('blur', () => {
      this.keys.clear();
      this.pointer.active = false;
      this.onAction('autopause');
    });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) this.onAction('autopause');
    });

    const toGame = (clientX, clientY) => {
      const r = this.canvas.getBoundingClientRect();
      return {
        x: ((clientX - r.left) / r.width) * 1280,
        y: ((clientY - r.top) / r.height) * 720,
      };
    };
    this.canvas.addEventListener('pointerdown', (e) => {
      const p = toGame(e.clientX, e.clientY);
      this.pointer.active = true;
      this.pointer.down = true;
      this.pointer.x = p.x;
      this.pointer.y = p.y;
      this.onAction('pointerdown', p);
    });
    this.canvas.addEventListener('pointermove', (e) => {
      if (!this.pointer.down) return;
      const p = toGame(e.clientX, e.clientY);
      this.pointer.x = p.x;
      this.pointer.y = p.y;
    });
    const endPointer = () => {
      this.pointer.down = false;
      this.pointer.active = false;
    };
    this.canvas.addEventListener('pointerup', endPointer);
    this.canvas.addEventListener('pointercancel', endPointer);
    this.canvas.addEventListener('pointerleave', endPointer);
  }

  // Movement vector from held keys (-1..1 each axis), normalized.
  moveVector() {
    let x = 0;
    let y = 0;
    if (this.keys.has('left')) x -= 1;
    if (this.keys.has('right')) x += 1;
    if (this.keys.has('up')) y -= 1;
    if (this.keys.has('down')) y += 1;
    if (x !== 0 && y !== 0) {
      const inv = 1 / Math.hypot(x, y);
      x *= inv;
      y *= inv;
    }
    return { x, y };
  }

  // Take and clear all edge-triggered presses since the last frame.
  takePressed() {
    const out = new Set(this.pressed);
    this.pressed.clear();
    return out;
  }
}
