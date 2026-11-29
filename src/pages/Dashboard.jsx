import { useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { Play, Activity } from 'lucide-react';
import { db, todayStr } from '../db/database';
import { adaptSession, readinessScore } from '../utils/coachEngine';
import { saveReadinessRow } from '../utils/zeppParser';

export default function Dashboard({ profile, startSession }) {
  const today = todayStr();
  const readiness = useLiveQuery(() => db.readiness.where('profileId').equals(profile.id).filter((r) => r.date === today).first(), [profile.id]);
  const done = useLiveQuery(() => db.workouts.where('profileId').equals(profile.id).count(), [profile.id]) ?? 0;
  const [form, setForm] = useState({ sleepH: 7, soreness: 2, stress: 2 });

  const score = readiness?.score;
  const session = profile.program?.[done % profile.program.length];
  const adapted = score != null ? adaptSession(session, score) : { ...session, mode: 'Normal', loadFactor: 1, setDelta: 0 };

  const save = async () => {
    const r = { ...readiness, ...form, date: today };
    const sc = readinessScore({ ...r, baseRhr: profile.baseRhr, baseHrv: profile.baseHrv });
    await saveReadinessRow(profile.id, { ...r, score: sc });
  };

  const Slider = ({ k, label, min, max, step = 1 }) => (
    <label className="block text-sm">{label} : <b>{form[k]}</b>
      <input type="range" className="w-full accent-apex" min={min} max={max} step={step} value={form[k]} onChange={(e) => setForm({ ...form, [k]: Number(e.target.value) })} />
    </label>
  );

  return (
    <div className="space-y-4 py-4">
      <h1 className="text-2xl font-black">Salut {profile.name}</h1>

      <div className="card space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-bold flex items-center gap-2"><Activity className="text-apex" size={18} /> Score de forme</h3>
          <span className={`text-4xl font-black ${score >= 75 ? 'text-green-400' : score >= 50 ? 'text-amber-400' : score != null ? 'text-red-400' : 'text-zinc-600'}`}>{score ?? '--'}</span>
        </div>
        {readiness?.rhr && <p className="text-xs text-zinc-400">Montre : FC repos {readiness.rhr} • HRV {readiness.hrv ?? '?'} • Pas {readiness.steps ?? '?'}</p>}
        <Slider k="sleepH" label="Sommeil (h)" min={3} max={10} step={0.5} />
        <Slider k="soreness" label="Courbatures (1-5)" min={1} max={5} />
        <Slider k="stress" label="Stress (1-5)" min={1} max={5} />
        <button className="btn btn-ghost w-full" onClick={save}>Calculer mon score</button>
      </div>

      {session && (
        <div className="card space-y-2">
          <p className="text-xs text-zinc-400">Séance du jour • {adapted.mode}</p>
          <h3 className="text-xl font-black">{session.name}</h3>
          {adapted.tip && <p className="text-sm text-apex">{adapted.tip}</p>}
          <ul className="text-sm text-zinc-300 space-y-1">{session.exercises.map((e) => <li key={e.id}>• {e.name} — {Math.max(1, e.sets + (adapted.setDelta || 0))}×{e.reps}-{e.reps}</li>)}</ul>
          <button className="btn btn-primary w-full flex items-center justify-center gap-2" onClick={() => startSession(adapted)}><Play size={18} /> Démarrer la séance</button>
        </div>
      )}

      <div className="card text-sm space-y-1">
        <h3 className="font-bold">Routines</h3>
        <p>• Objectif protéines : {profile.macros.prot} g</p>
        <p>• Eau : {profile.macros.water} L</p>
        <p>• 10 min de mobilité avant la séance</p>
      </div>
    </div>
  );
}
