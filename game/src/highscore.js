// BENTUK! — skor tertinggi tersimpan (localStorage, gagal dengan aman).
const KEY = 'bentuk-best-v1';

export function loadBest() {
  try {
    const v = Number(window.localStorage.getItem(KEY));
    return Number.isFinite(v) && v > 0 ? Math.floor(v) : 0;
  } catch {
    return 0;
  }
}

export function saveBest(value) {
  try {
    window.localStorage.setItem(KEY, String(Math.floor(value)));
    return true;
  } catch {
    return false;
  }
}
