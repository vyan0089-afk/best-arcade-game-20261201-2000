// WARNA! v3 — graze (NEKAT): risk pays. Skim a WRONG-color enemy closely
// without touching it and the score multiplier climbs. One job: the NEKAT meter.
export function makeGraze() {
  return {
    mult: 1,
    timer: 0,
    grazeRadius: 62,
    bestMult: 1,
  };
}

// Call every frame with the nearest wrong-color enemy distance.
export function grazeTick(g, nearestWrongDist, dt) {
  if (nearestWrongDist !== null && nearestWrongDist < g.grazeRadius + 26) {
    g.timer += dt;
    if (g.timer >= 0.45) {
      g.timer = 0;
      g.mult = Math.min(5, g.mult + 0.5);
      g.bestMult = Math.max(g.bestMult, g.mult);
      return true;
    }
    return false;
  }
  // No graze nearby: the multiplier slowly decays.
  g.timer = 0;
  g.mult = Math.max(1, g.mult - dt * 0.35);
  return false;
}

export function grazeOnEat(g) {
  // Eating locks in the current multiplier as part of the score.
  return g.mult;
}

export function resetGrazeOnDeath(g) {
  g.mult = 1;
  g.timer = 0;
}
