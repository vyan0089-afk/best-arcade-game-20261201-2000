// BENTUK! v2 — best score in localStorage, guarded so a blocked storage
// never crashes the game.

const KEY = 'bentuk-best-v2';

export function loadBest() {
  try {
    const v = Number(window.localStorage.getItem(KEY));
    return Number.isFinite(v) && v > 0 ? Math.floor(v) : 0;
  } catch {
    return 0;
  }
}

export function saveBest(score) {
  try {
    const prev = loadBest();
    if (score > prev) {
      window.localStorage.setItem(KEY, String(Math.floor(score)));
      return true;
    }
    return false;
  } catch {
    return false;
  }
}
