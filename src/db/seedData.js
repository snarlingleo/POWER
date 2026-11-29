// Les prix sont des ESTIMATIONS indicatives (€/kg) à ajuster selon votre magasin E.Leclerc.
export const EXERCISES = [
  { id: 'squat_goblet', name: 'Goblet Squat', muscles: ['Quadriceps', 'Fessiers'], level: 'beginner', machine: 'Presse à cuisses',
    variants: { beginner: 'Goblet Squat haltère', intermediate: 'Squat barre', knee: 'Presse à cuisses amplitude réduite', back: 'Presse à cuisses' },
    rules: ['Dos neutre, poitrine haute', 'Genoux dans l\'axe des pieds', 'Descendre contrôlé 2 s, pousser avec les talons'], rest: 90, inc: 2, reps: [8, 12] },
  { id: 'bench_db', name: 'Développé couché haltères', muscles: ['Pectoraux', 'Triceps'], level: 'beginner', machine: 'Chest Press machine',
    variants: { beginner: 'Chest Press machine', intermediate: 'Développé couché barre', shoulder: 'Pompes inclinées' },
    rules: ['Omoplates serrées', 'Coudes à 45° du buste', 'Poussée explosive, retour 2 s'], rest: 90, inc: 2, reps: [8, 12] },
  { id: 'row_cable', name: 'Rowing poulie basse', muscles: ['Dorsaux', 'Biceps'], level: 'beginner', machine: 'Rowing machine assis',
    variants: { beginner: 'Rowing machine assis', intermediate: 'Rowing barre', back: 'Rowing buste appuyé' },
    rules: ['Poitrine sortie', 'Tirer avec les coudes', 'Pause 1 s contraction'], rest: 90, inc: 2.5, reps: [8, 12] },
  { id: 'ohp_db', name: 'Développé épaules haltères', muscles: ['Deltoïdes', 'Triceps'], level: 'beginner', machine: 'Shoulder Press machine',
    variants: { beginner: 'Shoulder Press machine', intermediate: 'Développé militaire barre', shoulder: 'Élévations latérales légères' },
    rules: ['Abdos gainés', 'Ne pas cambrer', 'Verrouiller sans claquer les coudes'], rest: 90, inc: 1, reps: [8, 12] },
  { id: 'rdl', name: 'Soulevé de terre roumain', muscles: ['Ischios', 'Fessiers'], level: 'intermediate', machine: 'Leg Curl assis',
    variants: { beginner: 'RDL haltères léger', intermediate: 'RDL barre', back: 'Leg Curl assis' },
    rules: ['Hanches vers l\'arrière', 'Barre près des jambes', 'Dos plat tout le long'], rest: 120, inc: 2.5, reps: [6, 10] },
  { id: 'lat_pull', name: 'Tirage vertical', muscles: ['Grand dorsal', 'Biceps'], level: 'beginner', machine: 'Lat Pulldown',
    variants: { beginner: 'Tirage vertical prise large', intermediate: 'Tractions lestées' },
    rules: ['Épaules basses', 'Tirer vers le haut de la poitrine', 'Ne pas se balancer'], rest: 90, inc: 2.5, reps: [8, 12] },
  { id: 'leg_curl', name: 'Leg Curl', muscles: ['Ischios'], level: 'beginner', machine: 'Leg Curl',
    variants: { beginner: 'Leg Curl machine', intermediate: 'Nordic curl assisté' },
    rules: ['Bassin collé', 'Contrôle à la descente', 'Amplitude complète'], rest: 60, inc: 2.5, reps: [10, 15] },
  { id: 'lateral', name: 'Élévations latérales', muscles: ['Deltoïdes latéraux'], level: 'beginner', machine: 'Lateral Raise machine',
    variants: { beginner: 'Haltères légers', intermediate: 'Poulie unilatérale' },
    rules: ['Coudes légèrement fléchis', 'Monter à hauteur d\'épaules', 'Pas d\'élan'], rest: 60, inc: 1, reps: [12, 15] },
  { id: 'triceps_push', name: 'Extension triceps poulie', muscles: ['Triceps'], level: 'beginner', machine: 'Dips machine',
    variants: { beginner: 'Poulie corde', intermediate: 'Dips lestés' },
    rules: ['Coudes fixes', 'Extension complète', 'Retour contrôlé'], rest: 60, inc: 2.5, reps: [10, 15] },
  { id: 'curl', name: 'Curl biceps haltères', muscles: ['Biceps'], level: 'beginner', machine: 'Curl machine',
    variants: { beginner: 'Curl machine', intermediate: 'Curl barre EZ' },
    rules: ['Coudes le long du corps', 'Pas d\'élan', 'Supination complète'], rest: 60, inc: 1, reps: [10, 15] },
  { id: 'plank', name: 'Gainage planche', muscles: ['Abdos', 'Lombaires'], level: 'beginner', machine: 'Au sol',
    variants: { beginner: 'Planche sur genoux', intermediate: 'Planche + élévation bras' },
    rules: ['Corps aligné', 'Fessiers serrés', 'Respiration continue'], rest: 45, inc: 0, reps: [30, 60] },
  { id: 'pushup', name: 'Pompes', muscles: ['Pectoraux', 'Triceps'], level: 'beginner', machine: 'Chest Press machine',
    variants: { beginner: 'Pompes inclinées (mains surélevées)', intermediate: 'Pompes classiques' },
    rules: ['Corps gainé', 'Coudes à 45°', 'Poitrine près du sol'], rest: 60, inc: 0, reps: [6, 15] }
];

export const FOODS = [
  { name: 'Blanc de poulet halal', aisle: 'Boucherie / Volaille', prot: 23, carb: 0, fat: 2, kcal: 110, priceKg: 9.9 },
  { name: 'Haché de bœuf halal 5 %', aisle: 'Boucherie / Volaille', prot: 21, carb: 0, fat: 5, kcal: 130, priceKg: 12.5 },
  { name: 'Œufs (x12)', aisle: 'Crèmerie', prot: 13, carb: 1, fat: 11, kcal: 155, priceKg: 4.2 },
  { name: 'Thon au naturel (boîte)', aisle: 'Épicerie', prot: 25, carb: 0, fat: 1, kcal: 110, priceKg: 12 },
  { name: 'Skyr nature', aisle: 'Crèmerie', prot: 11, carb: 4, fat: 0.2, kcal: 62, priceKg: 3.6 },
  { name: 'Fromage blanc 0 %', aisle: 'Crèmerie', prot: 8, carb: 4, fat: 0.2, kcal: 48, priceKg: 2.2 },
  { name: 'Riz basmati', aisle: 'Épicerie', prot: 8, carb: 78, fat: 1, kcal: 350, priceKg: 2.6 },
  { name: 'Flocons d\'avoine', aisle: 'Épicerie', prot: 13, carb: 60, fat: 7, kcal: 370, priceKg: 1.9 },
  { name: 'Pâtes complètes', aisle: 'Épicerie', prot: 12, carb: 68, fat: 2.5, kcal: 350, priceKg: 1.8 },
  { name: 'Lentilles (sèches)', aisle: 'Épicerie', prot: 24, carb: 50, fat: 1.5, kcal: 330, priceKg: 2.8 },
  { name: 'Pois chiches (boîte)', aisle: 'Épicerie', prot: 7, carb: 17, fat: 3, kcal: 120, priceKg: 1.9 },
  { name: 'Banane', aisle: 'Fruits & Légumes', prot: 1, carb: 23, fat: 0.3, kcal: 90, priceKg: 1.7 },
  { name: 'Brocoli surgelé', aisle: 'Surgelés', prot: 3, carb: 4, fat: 0.4, kcal: 33, priceKg: 2.5 },
  { name: 'Beurre de cacahuète', aisle: 'Épicerie', prot: 25, carb: 15, fat: 50, kcal: 600, priceKg: 6 },
  { name: 'Lait demi-écrémé', aisle: 'Crèmerie', prot: 3.3, carb: 4.8, fat: 1.6, kcal: 46, priceKg: 1.0 },
  { name: 'Dattes', aisle: 'Épicerie', prot: 2, carb: 70, fat: 0.4, kcal: 280, priceKg: 6 }
];

export const RECIPES = [
  { id: 'r1', name: 'Bowl poulet-riz express', time: 9, needs: ['Blanc de poulet halal', 'Riz basmati', 'Brocoli surgelé'], kcal: 560, prot: 48,
    steps: ['Riz micro-ondes 2 min (ou sachet précuit)', 'Poulet en dés, poêle 6 min', 'Brocoli 3 min micro-ondes, assembler'] },
  { id: 'r2', name: 'Omelette thon-oignon', time: 8, needs: ['Œufs (x12)', 'Thon au naturel (boîte)'], kcal: 420, prot: 42,
    steps: ['Battre 3 œufs', 'Ajouter thon égoutté', 'Cuire 4 min à feu moyen'] },
  { id: 'r3', name: 'Porridge protéiné', time: 5, needs: ['Flocons d\'avoine', 'Lait demi-écrémé', 'Banane', 'Skyr nature'], kcal: 480, prot: 30,
    steps: ['Flocons + lait 2 min micro-ondes', 'Ajouter banane écrasée', 'Finir avec une cuillère de skyr'] },
  { id: 'r4', name: 'Pâtes thon-pois chiches', time: 10, needs: ['Pâtes complètes', 'Thon au naturel (boîte)', 'Pois chiches (boîte)'], kcal: 620, prot: 45,
    steps: ['Pâtes 8 min', 'Mélanger thon et pois chiches', 'Assaisonner citron, huile d\'olive, cumin'] },
  { id: 'r5', name: 'Skyr-dattes (Iftar/collation)', time: 2, needs: ['Skyr nature', 'Dattes'], kcal: 240, prot: 15,
    steps: ['Skyr dans un bol', 'Ajouter 3 dattes coupées'] }
];

// Mots-clés non-halal (détection indicative, à vérifier sur l'emballage)
export const HARAM_KEYWORDS = ['porc', 'pork', 'lard', 'jambon', 'bacon', 'saindoux', 'alcool', 'alcohol', 'vin ', 'wine', 'bière', 'beer', 'rhum', 'rum', 'whisky', 'e120', 'carmin', 'e441', 'e542'];
export const DOUBT_KEYWORDS = ['gélatine', 'gelatine', 'gelatin', 'présure', 'e471', 'e472', 'arôme naturel'];
