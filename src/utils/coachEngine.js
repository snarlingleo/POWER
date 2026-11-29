import { EXERCISES } from '../db/seedData';

const ACTIVITY = { low: 1.375, mid: 1.55, high: 1.725 };

export function computeMacros({ sex, weight, height, age, activity = 'mid', goal = 'maintain', ramadan = false }) {
  const bmr = 10 * weight + 6.25 * height - 5 * age + (sex === 'F' ? -161 : 5);
  const tdee = bmr * (ACTIVITY[activity] || 1.55);
  const kcal = Math.round(goal === 'cut' ? tdee - 400 : goal === 'bulk' ? tdee + 300 : tdee);
  const prot = Math.round(weight * (goal === 'cut' ? 2.2 : 1.9));
  const fat = Math.round((kcal * 0.27) / 9);
  const carb = Math.max(0, Math.round((kcal - prot * 4 - fat * 9) / 4));
  const water = ramadan ? 2.5 : Math.round((weight * 0.035) * 10) / 10;
  const meals = ramadan
    ? [{ name: 'Iftar', pct: 0.4 }, { name: 'Collation nocturne', pct: 0.25 }, { name: 'Suhoor', pct: 0.35 }]
    : [{ name: 'Petit-déj', pct: 0.25 }, { name: 'Déjeuner', pct: 0.35 }, { name: 'Collation', pct: 0.1 }, { name: 'Dîner', pct: 0.3 }];
  return { kcal, prot, carb, fat, water, meals };
}

const pick = (ids, level, constraints = []) => ids.map((id) => {
  const ex = EXERCISES.find((e) => e.id === id);
  const variant = constraints.find((c) => ex.variants[c]) ? ex.variants[constraints.find((c) => ex.variants[c])] : ex.variants[level] || ex.variants.beginner;
  return { id: ex.id, name: variant, base: ex.name, sets: level === 'beginner' ? 3 : 4, reps: ex.reps, rest: ex.rest, inc: ex.inc };
});

export function generateProgram({ level = 'beginner', daysPerWeek = 3, constraints = [] }) {
  const fb = (ids) => pick(ids, level, constraints);
  if (daysPerWeek <= 3) {
    return [
      { name: 'Full Body A', exercises: fb(['squat_goblet', 'bench_db', 'row_cable', 'lateral', 'plank']) },
      { name: 'Full Body B', exercises: fb(['rdl', 'ohp_db', 'lat_pull', 'curl', 'plank']) },
      { name: 'Full Body C', exercises: fb(['squat_goblet', 'pushup', 'row_cable', 'leg_curl', 'triceps_push']) }
    ];
  }
  return [
    { name: 'Haut A', exercises: fb(['bench_db', 'row_cable', 'ohp_db', 'curl', 'triceps_push']) },
    { name: 'Bas A', exercises: fb(['squat_goblet', 'rdl', 'leg_curl', 'plank']) },
    { name: 'Haut B', exercises: fb(['ohp_db', 'lat_pull', 'pushup', 'lateral', 'curl']) },
    { name: 'Bas B', exercises: fb(['rdl', 'squat_goblet', 'leg_curl', 'plank']) }
  ];
}

// Double progression : atteindre le haut de la fourchette sur toutes les séries, puis augmenter la charge.
export function nextTarget(lastSets, [minR, maxR], inc) {
  if (!lastSets?.length) return { weight: 0, reps: minR, note: 'Première fois : choisissez une charge facile.' };
  const w = Math.max(...lastSets.map((s) => s.weight));
  const top = lastSets.filter((s) => s.weight === w);
  if (top.every((s) => s.reps >= maxR)) return { weight: w + inc, reps: minR, note: `Palier atteint : +${inc} kg` };
  const minDone = Math.min(...top.map((s) => s.reps));
  return { weight: w, reps: Math.min(maxR, minDone + 1), note: 'Même charge, +1 rep' };
}

export const epley1RM = (w, r) => (r <= 1 ? w : Math.round(w * (1 + r / 30) * 10) / 10);

// Score de forme 0-100
export function readinessScore({ sleepH = 7, rhr, baseRhr, hrv, baseHrv, steps, soreness = 2, stress = 2 }) {
  let s = 100;
  s -= Math.max(0, 8 - sleepH) * 9;
  if (rhr && baseRhr) s -= Math.max(0, rhr - baseRhr) * 2.5;
  if (hrv && baseHrv) s -= Math.max(0, (baseHrv - hrv) / baseHrv) * 60;
  s -= (soreness - 1) * 6 + (stress - 1) * 5; // échelles 1-5
  if (steps && steps > 18000) s -= 5;
  return Math.max(0, Math.min(100, Math.round(s)));
}

export function adaptSession(session, score) {
  if (!session) return null;
  if (score >= 75) return { ...session, mode: 'Normal', loadFactor: 1, setDelta: 0, tip: 'Forme optimale : visez la progression.' };
  if (score >= 50) return { ...session, mode: 'Allégé', loadFactor: 0.9, setDelta: -1, tip: 'Charge -10 %, 1 série en moins.' };
  return { ...session, mode: 'Récupération', loadFactor: 0.7, setDelta: -1, tip: 'Séance technique légère ou marche + mobilité.' };
}
