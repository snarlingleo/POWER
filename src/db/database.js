import Dexie from 'dexie';

export const db = new Dexie('ApexCoachOS');

db.version(1).stores({
  profiles: '++id, name',
  workouts: '++id, profileId, date',
  logs: '++id, profileId, exerciseId, date',
  nutrition: '++id, profileId, date',
  inventory: '++id, profileId, name',
  shoppingList: '++id, profileId, aisle',
  readiness: '++id, profileId, date'
});

export const TABLES = ['profiles', 'workouts', 'logs', 'nutrition', 'inventory', 'shoppingList', 'readiness'];

export const todayStr = (d = new Date()) => {
  const z = new Date(d.getTime() - d.getTimezoneOffset() * 60000);
  return z.toISOString().slice(0, 10);
};

export const getActiveProfileId = () => Number(localStorage.getItem('apex.profileId')) || null;
export const setActiveProfileId = (id) => localStorage.setItem('apex.profileId', String(id));
