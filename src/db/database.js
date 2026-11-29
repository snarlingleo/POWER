import Dexie from 'dexie';

export const db = new Dexie('ApexCoachOS_DB');

db.version(1).stores({
  profiles: '++id, name, isActive',
  exercises: 'id, name, muscleGroup, equipment, level',
  workouts: '++id, profileId, dayIndex, name',
  logs: '++id, profileId, exerciseId, date, weight, reps, rpe',
  nutrition: '++id, profileId, date',
  foodCatalog: 'id, name, rayon, halal, pricePerUnit, proteinPer100g',
  recipes: 'id, name, prepTime, tags',
  inventory: '++id, profileId, name, quantity, unit, rayon',
  shoppingList: '++id, profileId, name, rayon, price, proteinScore, checked',
  readiness: '++id, profileId, date, score, sleepHours, rhr, hrv, steps'
});
