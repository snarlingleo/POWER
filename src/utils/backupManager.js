import { db } from '../db/database';

export async function exportFullBackup() {
  const backupData = {
    version: 1,
    exportedAt: new Date().toISOString(),
    tables: {}
  };

  for (const table of db.tables) {
    backupData.tables[table.name] = await table.toArray();
  }

  const blob = new Blob([JSON.stringify(backupData, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `APEX_COACH_BACKUP_${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

export async function importFullBackup(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = async (e) => {
      try {
        const parsed = JSON.parse(e.target.result);
        if (!parsed.tables) throw new Error('Format de sauvegarde invalide.');

        await db.transaction('rw', db.tables, async () => {
          for (const table of db.tables) {
            if (parsed.tables[table.name]) {
              await table.clear();
              await table.bulkAdd(parsed.tables[table.name]);
            }
          }
        });
        resolve(true);
      } catch (err) {
        reject(err);
      }
    };
    reader.readAsText(file);
  });
}
