// WARNA! v3 — highscore: best score in localStorage, failure-proof.
// One job: load/save the best score. Never throws.
const KEY = 'warna-arcade-v3-highscore';

export function loadHighScore() {
  try {
    const v = window.localStorage.getItem(KEY);
    const n = Number(v);
    return Number.isFinite(n) && n > 0 ? Math.floor(n) : 0;
  } catch {
    return 0;
  }
}

export function saveHighScore(score) {
  try {
    const best = loadHighScore();
    if (score > best) {
      window.localStorage.setItem(KEY, String(Math.floor(score)));
      return true;
    }
    return false;
  } catch {
    return false;
  }
}
