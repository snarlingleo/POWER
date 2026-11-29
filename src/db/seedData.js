import { db } from './database';

export const SEED_EXERCISES = [
  {
    id: 'ex_bench_db',
    name: 'Développé Couché Haltères',
    muscleGroup: 'Pectoraux',
    equipment: 'Haltères',
    level: 'Débutant',
    altMachine: 'Presse à Pectoraux Convergente',
    altHome: 'Pompes Surélevées / Classiques',
    rules: [
      'Resserre les omoplates dans le banc avant de décrocher.',
      'Descends les coudes à 45° du buste (jamais en croix à 90°).',
      'Pousse en expirant sans verrouiller violemment les coudes.'
    ],
    defaultSets: 3,
    repRange: [8, 12],
    restSec: 90
  },
  {
    id: 'ex_row_cable',
    name: 'Tirage Horizontal Poulie Basse',
    muscleGroup: 'Dos',
    equipment: 'Poulie',
    level: 'Débutant',
    altMachine: 'Rowing Machine Assise',
    altHome: 'Rowing Haltère Unilatéral sur Chaise',
    rules: [
      'Garde le buste droit et la poitrine sortie durant tout le mouvement.',
      'Tire avec les coudes vers les hanches, pas avec les biceps.',
      'Contrôle le retour sur 2 secondes sans arrondir le bas du dos.'
    ],
    defaultSets: 3,
    repRange: [10, 12],
    restSec: 90
  },
  {
    id: 'ex_goblet_squat',
    name: 'Goblet Squat Haltère',
    muscleGroup: 'Jambes',
    equipment: 'Haltères',
    level: 'Débutant',
    altMachine: 'Presse à Cuisses (Leg Press)',
    altHome: 'Squat au Poids du Corps Tempo Lent',
    rules: [
      'Colle l’haltère contre le sternum, coudes pointés vers le sol.',
      'Écarte les genoux dans l’axe des orteils à la descente.',
      'Garde les talons ancrés au sol et pousse fort pour remonter.'
    ],
    defaultSets: 3,
    repRange: [10, 15],
    restSec: 120
  },
  {
    id: 'ex_lat_pulldown',
    name: 'Tirage Vertical Poulie Haute',
    muscleGroup: 'Dos',
    equipment: 'Poulie',
    level: 'Débutant',
    altMachine: 'Tractions Assistées Machine',
    altHome: 'Pull-over Haltère au Sol',
    rules: [
      'Prise légèrement plus large que les épaules.',
      'Abaisse les épaules avant de fléchir les bras.',
      'Amène la barre au niveau du haut des pectoraux sans te balancer.'
    ],
    defaultSets: 3,
    repRange: [8, 12],
    restSec: 90
  },
  {
    id: 'ex_ohp_db',
    name: 'Développé Militaire Assis Haltères',
    muscleGroup: 'Épaules',
    equipment: 'Haltères',
    level: 'Débutant',
    altMachine: 'Machine Développé Épaules',
    altHome: 'Pompes Piquées (Pike Push-ups)',
    rules: [
      'Contracte les abdos pour éviter de cambrer le bas du dos.',
      'Garde les coudes légèrement en avant du plan des épaules.',
      'Arrête la descente quand les haltères frôlent les oreilles.'
    ],
    defaultSets: 3,
    repRange: [8, 12],
    restSec: 90
  },
  {
    id: 'ex_rdl_db',
    name: 'Soulevé de Terre Roumain Haltères',
    muscleGroup: 'Ischios / Fessiers',
    equipment: 'Haltères',
    level: 'Intermédiaire',
    altMachine: 'Leg Curl Assis',
    altHome: 'Pont Fessier Unilatéral (Hip Thrust)',
    rules: [
      'Déverrouille légèrement les genoux et fixe cet angle.',
      'Pousse les fesses loin en arrière comme pour fermer une porte.',
      'Stoppe dès que ton dos menace de s’arrondir (étirement max ischios).'
    ],
    defaultSets: 3,
    repRange: [8, 12],
    restSec: 120
  },
  {
    id: 'ex_plank',
    name: 'Gainage Planche RKC',
    muscleGroup: 'Abdos',
    equipment: 'Poids du corps',
    level: 'Débutant',
    altMachine: 'Crunch Poulie Haute',
    altHome: 'Dead Bug Lent',
    rules: [
      'Coudes sous les épaules, poings serrés.',
      'Rétroverse le bassin (serre fort fessiers et abdos).',
      'Respire par petites inspirations abdominales sans relâcher.'
    ],
    defaultSets: 3,
    repRange: [30, 60], // secondes
    restSec: 60
  }
];

export const SEED_LECLERC_FOODS = [
  {
    id: 'food_poulet_halal',
    name: 'Filets de Poulet Halal (1kg)',
    rayon: 'Boucherie Halal',
    halal: true,
    pricePerUnit: 8.95,
    weightGrams: 1000,
    kcalPer100g: 110,
    proteinPer100g: 23,
    carbsPer100g: 0,
    fatPer100g: 1.5
  },
  {
    id: 'food_oeufs_30',
    name: 'Plateau 30 Œufs Frais Eco+',
    rayon: 'Crémerie & Œufs',
    halal: true,
    pricePerUnit: 5.45,
    weightGrams: 1800,
    kcalPer100g: 145,
    proteinPer100g: 12.6,
    carbsPer100g: 0.7,
    fatPer100g: 10
  },
  {
    id: 'food_skyr',
    name: 'Skyr Nature 0% (Lot 4x100g)',
    rayon: 'Crémerie & Œufs',
    halal: true,
    pricePerUnit: 2.15,
    weightGrams: 400,
    kcalPer100g: 57,
    proteinPer100g: 10,
    carbsPer100g: 4,
    fatPer100g: 0.2
  },
  {
    id: 'food_fromage_blanc',
    name: 'Fromage Blanc 3% Pot 1kg Eco+',
    rayon: 'Crémerie & Œufs',
    halal: true,
    pricePerUnit: 2.09,
    weightGrams: 1000,
    kcalPer100g: 73,
    proteinPer100g: 7.5,
    carbsPer100g: 4.1,
    fatPer100g: 3
  },
  {
    id: 'food_thon',
    name: 'Thon Entier au Naturel (Lot 3x140g)',
    rayon: 'Épicerie Salée',
    halal: true,
    pricePerUnit: 3.85,
    weightGrams: 420,
    kcalPer100g: 108,
    proteinPer100g: 25,
    carbsPer100g: 0,
    fatPer100g: 0.8
  },
  {
    id: 'food_riz_basmati',
    name: 'Riz Basmati 1kg Marque Repère',
    rayon: 'Épicerie Salée',
    halal: true,
    pricePerUnit: 2.25,
    weightGrams: 1000,
    kcalPer100g: 350,
    proteinPer100g: 8.5,
    carbsPer100g: 77,
    fatPer100g: 0.8
  },
  {
    id: 'food_flocons_avoine',
    name: 'Flocons d’Avoine 500g Bio Village',
    rayon: 'Petit-Déjeuner',
    halal: true,
    pricePerUnit: 1.39,
    weightGrams: 500,
    kcalPer100g: 365,
    proteinPer100g: 13,
    carbsPer100g: 60,
    fatPer100g: 7
  },
  {
    id: 'food_lentilles_corail',
    name: 'Lentilles Corail 500g',
    rayon: 'Épicerie Salée',
    halal: true,
    pricePerUnit: 1.85,
    weightGrams: 500,
    kcalPer100g: 340,
    proteinPer100g: 24,
    carbsPer100g: 52,
    fatPer100g: 1.5
  },
  {
    id: 'food_haricots_verts',
    name: 'Haricots Verts Surgelés 1kg',
    rayon: 'Surgelés',
    halal: true,
    pricePerUnit: 1.65,
    weightGrams: 1000,
    kcalPer100g: 31,
    proteinPer100g: 1.8,
    carbsPer100g: 4.5,
    fatPer100g: 0.2
  },
  {
    id: 'food_bananes',
    name: 'Bananes Vrac (1kg)',
    rayon: 'Fruits & Légumes',
    halal: true,
    pricePerUnit: 1.49,
    weightGrams: 1000,
    kcalPer100g: 89,
    proteinPer100g: 1.1,
    carbsPer100g: 22.8,
    fatPer100g: 0.3
  }
];

export const SEED_RECIPES = [
  {
    id: 'rec_bowl_express',
    name: 'Bowl Express Thon, Riz & Avocat/Œuf',
    prepTime: 6,
    kcal: 640,
    protein: 48,
    carbs: 72,
    fat: 16,
    ingredients: ['Riz Basmati', 'Thon', 'Œufs', 'Haricots Verts'],
    steps: [
      'Utilise un sachet de riz basmati micro-ondable (2 min) ou reste de riz cuit.',
      'Égoutte 1 boîte de thon au naturel et ajoute 2 œufs durs (ou au plat en 3 min).',
      'Assaisonne avec sauce soja sucrée/salée, citron et filet d’huile d’olive.'
    ],
    tags: ['Post-Training', 'Suhoor', 'Budget']
  },
  {
    id: 'rec_omelette_avoine',
    name: 'Galette Protéinée Avoine-Œufs & Banane',
    prepTime: 8,
    kcal: 550,
    protein: 32,
    carbs: 65,
    fat: 17,
    ingredients: ['Flocons d’Avoine', 'Œufs', 'Bananes', 'Skyr'],
    steps: [
      'Bats 3 œufs entiers avec 60g de flocons d’avoine et 1/2 banane écrasée.',
      'Cuis à la poêle antiadhésive 3 min par face à feu moyen.',
      'Sers avec 1 pot de Skyr nature et le reste de la banane en rondelles.'
    ],
    tags: ['Petit-Déj', 'Suhoor', 'Énergie']
  },
  {
    id: 'rec_poelee_poulet',
    name: 'Poêlée Express Poulet Halal & Légumes Croquants',
    prepTime: 9,
    kcal: 580,
    protein: 52,
    carbs: 55,
    fat: 14,
    ingredients: ['Filets de Poulet Halal', 'Haricots Verts', 'Riz Basmati'],
    steps: [
      'Coupe 200g de blanc de poulet Halal en petits dés pour une cuisson en 5 min.',
      'Saisis à feu vif avec épices (paprika, ail en poudre, cumin) et haricots verts.',
      'Ajoute 150g de riz cuit directement dans la poêle en fin de cuisson.'
    ],
    tags: ['Iftar', 'Prise de Muscle', 'Sèche']
  }
];

export async function initializeDatabase() {
  const exCount = await db.exercises.count();
  if (exCount === 0) {
    await db.exercises.bulkAdd(SEED_EXERCISES);
  }
  const foodCount = await db.foodCatalog.count();
  if (foodCount === 0) {
    await db.foodCatalog.bulkAdd(SEED_LECLERC_FOODS);
  }
  const recCount = await db.recipes.count();
  if (recCount === 0) {
    await db.recipes.bulkAdd(SEED_RECIPES);
  }
}
