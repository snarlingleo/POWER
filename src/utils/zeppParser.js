import { db, todayStr } from '../db/database';

const num = (v) => (v === undefined || v === '' || v === null ? undefined : Number(String(v).replace(',', '.')));

// CSV attendu (en-têtes flexibles) : date,sleep,rhr,hrv,steps
export function parseZeppCSV(text) {
  const lines = text.trim().split(/\r?\n/);
  const sep = lines[0].includes(';') ? ';' : ',';
  const head = lines[0].split(sep).map((h) => h.trim().toLowerCase());
  const idx = (names) => head.findIndex((h) => names.some((n) => h.includes(n)));
  const iD = idx(['date']), iS = idx(['sleep', 'sommeil']), iR = idx(['rhr', 'rest', 'repos']), iH = idx(['hrv']), iSt = idx(['step', 'pas']);
  return lines.slice(1).map((l) => {
    const c = l.split(sep);
    return { date: c[iD]?.trim().slice(0, 10), sleepH: num(c[iS]), rhr: num(c[iR]), hrv: num(c[iH]), steps: num(c[iSt]) };
  }).filter((r) => r.date);
}

export function parseZeppJSON(text) {
  const data = JSON.parse(text);
  const arr = Array.isArray(data) ? data : data.days || [data];
  return arr.map((d) => ({
    date: (d.date || todayStr()).slice(0, 10),
    sleepH: num(d.sleepH ?? d.sleep), rhr: num(d.rhr ?? d.restingHR), hrv: num(d.hrv), steps: num(d.steps)
  }));
}

export async function importZeppFile(file, profileId) {
  const text = await file.text();
  const rows = file.name.toLowerCase().endsWith('.json') ? parseZeppJSON(text) : parseZeppCSV(text);
  for (const r of rows) await saveReadinessRow(profileId, r);
  return rows.length;
}

export async function saveReadinessRow(profileId, r) {
  const existing = await db.readiness.where({ profileId, date: r.date }).first().catch(() => null)
    || (await db.readiness.where('profileId').equals(profileId).filter((x) => x.date === r.date).first());
  if (existing) await db.readiness.update(existing.id, { ...existing, ...r });
  else await db.readiness.add({ profileId, ...r });
}

// Raccourcis iOS : https://<user>.github.io/apex/?sleep=7.2&rhr=58&hrv=45&steps=8000
export async function readShortcutParams(profileId) {
  const p = new URLSearchParams(window.location.search);
  if (!p.has('sleep') && !p.has('rhr') && !p.has('hrv') && !p.has('steps')) return false;
  await saveReadinessRow(profileId, {
    date: p.get('date') || todayStr(), sleepH: num(p.get('sleep')), rhr: num(p.get('rhr')), hrv: num(p.get('hrv')), steps: num(p.get('steps'))
  });
  window.history.replaceState({}, '', window.location.pathname);
  return true;
}
