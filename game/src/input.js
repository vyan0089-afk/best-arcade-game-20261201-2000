// BENTUK! — input keyboard + mouse. Satu tugas: keadaan tombol saat ini
// dan tepi tekan (pressed) yang dikonsumsi sekali per frame.
export class Input {
  constructor(canvas) {
    this.down = new Set();
    this.pressed = new Set();
    this.mouse = { x: 0, y: 0, clicked: false, clickX: 0, clickY: 0 };
    this.canvas = canvas;
    window.addEventListener('keydown', (e) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) {
        e.preventDefault();
      }
      if (!e.repeat) this.pressed.add(e.code);
      this.down.add(e.code);
    });
    window.addEventListener('keyup', (e) => {
      this.down.delete(e.code);
    });
    window.addEventListener('blur', () => {
      this.down.clear();
    });
    canvas.addEventListener('mousemove', (e) => {
      const p = this.toGame(e.clientX, e.clientY);
      this.mouse.x = p.x;
      this.mouse.y = p.y;
    });
    canvas.addEventListener('mousedown', (e) => {
      const p = this.toGame(e.clientX, e.clientY);
      this.mouse.x = p.x;
      this.mouse.y = p.y;
      this.mouse.clicked = true;
      this.mouse.clickX = p.x;
      this.mouse.clickY = p.y;
    });
  }

  // Koordinat layar (CSS) -> koordinat game 960x540.
  toGame(clientX, clientY) {
    const r = this.canvas.getBoundingClientRect();
    return {
      x: ((clientX - r.left) / r.width) * 960,
      y: ((clientY - r.top) / r.height) * 540,
    };
  }

  isDown(code) {
    return this.down.has(code);
  }

  wasPressed(code) {
    return this.pressed.has(code);
  }

  // Dipanggil sekali di akhir tiap frame: tepi tekan hanya hidup satu frame.
  endFrame() {
    this.pressed.clear();
    this.mouse.clicked = false;
  }
}
