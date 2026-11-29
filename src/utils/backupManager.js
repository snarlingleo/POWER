import { db, TABLES } from '../db/database';

export async function exportAll() {
  const dump = { app: 'APEX COACH OS', version: 1, exportedAt: new Date().toISOString(), data: {} };
  for (const t of TABLES) dump.data[t] = await db.table(t).toArray();
  const blob = new Blob([JSON.stringify(dump)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `apex-backup-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}

export async function importAll(file) {
  const dump = JSON.parse(await file.text());
  if (dump.app !== 'APEX COACH OS') throw new Error('Fichier invalide');
  await db.transaction('rw', TABLES.map((t) => db.table(t)), async () => {
    for (const t of TABLES) {
      await db.table(t).clear();
      if (dump.data[t]?.length) await db.table(t).bulkPut(dump.data[t]);
    }
  });
}

// Les photos sont stockées en dataURL dans profile.photos, donc incluses dans l'export.
export const fileToDataURL = (file) => new Promise((res, rej) => {
  const r = new FileReader();
  r.onload = () => res(r.result);
  r.onerror = rej;
  r.readAsDataURL(file);
});
