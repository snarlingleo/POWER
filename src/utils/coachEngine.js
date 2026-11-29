/**
 * Calcule les besoins caloriques et macronutriments personnalisés
 */
export function calculateMacros(profile) {
  if (!profile) return { kcal: 2200, protein: 150, carbs: 240, fat: 70, waterLiters: 2.5 };

  const { weight = 75, height = 175, age = 24, sex = 'M', activity = 1.55, goal = 'recomp' } = profile;

  // Équation Mifflin-St Jeor
  let bmr = 10 * weight + 6.25 * height - 5 * age + (sex === 'M' ? 5 : -161);
  let tdee = Math.round(bmr * activity);

  if (goal === 'cut') tdee -= 400;
  if (goal === 'bulk') tdee += 300;

  const protein = Math.round(weight * 2.0); // 2g/kg optimal
  const fat = Math.round(weight * 0.9); // 0.9g/kg hormonal
  const remainingKcal = Math.max(400, tdee - (protein * 4 + fat * 9));
  const carbs = Math.round(remainingKcal / 4);
  const waterLiters = Number((weight * 0.035).toFixed(1));

  return { kcal: tdee, protein, carbs, fat, waterLiters };
}

/**
 * Génère automatiquement un programme Full Body ou Upper/Lower selon le profil
 */
export function generateProgramForProfile(profile, allExercises) {
  const days = profile.daysPerWeek || 3;
  const isHome = profile.location === 'home';

  const mapExercise = (ex) => ({
    ...ex,
    displayName: isHome && ex.altHome ? ex.altHome : ex.name
  });

  if (days <= 3) {
    // Programme Full Body A / B alterné
    const sessionA = ['ex_goblet_squat', 'ex_bench_db', 'ex_row_cable', 'ex_ohp_db', 'ex_plank']
      .map((id) => allExercises.find((e) => e.id === id))
      .filter(Boolean)
      .map(mapExercise);

    const sessionB = ['ex_rdl_db', 'ex_bench_db', 'ex_lat_pulldown', 'ex_ohp_db', 'ex_plank']
      .map((id) => allExercises.find((e) => e.id === id))
      .filter(Boolean)
      .map(mapExercise);

    return [
      { dayIndex: 1, name: 'Full Body A — Force & Base', exercises: sessionA },
      { dayIndex: 2, name: 'Full Body B — Chaîne Postérieure', exercises: sessionB }
    ];
  } else {
    // Split Haut / Bas (Upper / Lower)
    const upper = ['ex_bench_db', 'ex_row_cable', 'ex_ohp_db', 'ex_lat_pulldown']
      .map((id) => allExercises.find((e) => e.id === id))
      .filter(Boolean)
      .map(mapExercise);

    const lower = ['ex_goblet_squat', 'ex_rdl_db', 'ex_plank']
      .map((id) => allExercises.find((e) => e.id === id))
      .filter(Boolean)
      .map(mapExercise);

    return [
      { dayIndex: 1, name: 'Haut du Corps (Push / Pull)', exercises: upper },
      { dayIndex: 2, name: 'Bas du Corps & Gainage', exercises: lower }
    ];
  }
}

/**
 * Algorithme de Double Progression :
 * Si l'utilisateur atteint le haut de la fourchette de reps sur toutes les séries, suggère +2 kg.
 */
export function getNextTarget(exercise, pastLogs) {
  if (!pastLogs || pastLogs.length === 0) {
    return {
      suggestedWeight: exercise.equipment === 'Poids du corps' ? 0 : 10,
      suggestedReps: exercise.repRange[0],
      tip: 'Première séance : trouve une charge confortable avec 2 reps en réserve.'
    };
  }

  // Récupère la dernière session
  const lastDate = pastLogs[pastLogs.length - 1].date;
  const lastSessionSets = pastLogs.filter((l) => l.date === lastDate);
  const maxRepsReached = lastSessionSets.every((s) => s.reps >= exercise.repRange[1]);
  const lastWeight = lastSessionSets[0]?.weight || 0;

  if (maxRepsReached && exercise.equipment !== 'Poids du corps') {
    return {
      suggestedWeight: lastWeight + 2,
      suggestedReps: exercise.repRange[0],
      tip: `Objectif atteint (${exercise.repRange[1]} reps) ! Monte à ${lastWeight + 2} kg.`
    };
  }

  const avgReps = Math.round(
    lastSessionSets.reduce((acc, s) => acc + s.reps, 0) / lastSessionSets.length
  );

  return {
    suggestedWeight: lastWeight,
    suggestedReps: Math.min(exercise.repRange[1], avgReps + 1),
    tip: `Vise ${Math.min(exercise.repRange[1], avgReps + 1)} reps à ${lastWeight} kg.`
  };
}

/**
 * Adapte la séance en temps réel selon le score de forme (Readiness 0-100)
 */
export function adaptWorkoutToReadiness(workout, readinessScore = 80) {
  if (!workout) return null;

  if (readinessScore >= 75) {
    return {
      ...workout,
      statusBadge: 'FORME OPTIMALE — 100 % INTENSITÉ',
      statusColor: 'text-emerald-400',
      exercises: workout.exercises
    };
  }

  if (readinessScore >= 50) {
    return {
      ...workout,
      statusBadge: 'FATIGUE MODÉRÉE — VOLUME AJUSTÉ (-1 SÉRIE)',
      statusColor: 'text-amber-400',
      exercises: workout.exercises.map((ex) => ({
        ...ex,
        defaultSets: Math.max(2, ex.defaultSets - 1)
      }))
    };
  }

  return {
    ...workout,
    statusBadge: 'RÉCUPÉRATION CRITIQUE — MODE DÉCHARGE (-20% CHARGE)',
    statusColor: 'text-red-400',
    exercises: workout.exercises.map((ex) => ({
      ...ex,
      defaultSets: 2
    }))
  };
}
