/**
 * Calcule le score de forme (Readiness 0-100) à partir des données Amazfit Bip Max / Zepp
 */
export function computeReadinessScore({ sleepHours = 7.5, rhr = 60, hrv = 55, steps = 6000 }) {
  // Sommeil (max 45 pts)
  const sleepScore = Math.min(45, Math.max(10, (sleepHours / 8) * 45));
  // FC Repos (max 30 pts - plus c'est bas, mieux c'est)
  const rhrScore = Math.min(30, Math.max(5, ((85 - rhr) / 35) * 30));
  // VFC / HRV (max 25 pts)
  const hrvScore = Math.min(25, Math.max(5, (hrv / 75) * 25));

  return Math.round(sleepScore + rhrScore + hrvScore);
}

/**
 * Lit les paramètres envoyés par un Raccourci iOS (ex: ?sleep=7.5&rhr=58&steps=8400)
 */
export function parseIOSShortcutParams() {
  const params = new URLSearchParams(window.location.search);
  if (!params.has('sleep') && !params.has('rhr') && !params.has('steps')) {
    return null;
  }

  const sleepHours = parseFloat(params.get('sleep')) || 7.5;
  const rhr = parseInt(params.get('rhr'), 10) || 60;
  const hrv = parseInt(params.get('hrv'), 10) || 55;
  const steps = parseInt(params.get('steps'), 10) || 5000;

  // Nettoyer l'URL après lecture
  window.history.replaceState({}, document.title, window.location.pathname);

  return {
    sleepHours,
    rhr,
    hrv,
    steps,
    score: computeReadinessScore({ sleepHours, rhr, hrv, steps })
  };
}

/**
 * Parse un export CSV brut de l'application Zepp (Sleep / Activity)
 */
export function parseZeppCSV(csvText) {
  const lines = csvText.trim().split('\n');
  if (lines.length < 2) throw new Error('Fichier CSV Zepp vide ou invalide.');

  const headers = lines[0].toLowerCase().split(',');
  const lastRow = lines[lines.length - 1].split(',');

  const getCol = (keywords) => {
    const idx = headers.findIndex((h) => keywords.some((k) => h.includes(k)));
    return idx !== -1 ? parseFloat(lastRow[idx]) : null;
  };

  const deepSleepMin = getCol(['deepsleep', 'deep']) || 90;
  const shallowSleepMin = getCol(['shallowsleep', 'light']) || 330;
  const sleepHours = Number(((deepSleepMin + shallowSleepMin) / 60).toFixed(1)) || 7.5;
  const rhr = getCol(['heart', 'rhr', 'bpm']) || 60;
  const steps = getCol(['steps', 'pas']) || 7000;

  return {
    sleepHours,
    rhr,
    hrv: 55,
    steps,
    score: computeReadinessScore({ sleepHours, rhr, hrv: 55, steps })
  };
}
