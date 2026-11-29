import { useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { Trophy } from 'lucide-react';
import { db } from '../db/database';
import { epley1RM } from '../utils/coachEngine';
import { generateProgram } from '../utils/coachEngine';

export default function GymPage({ profile, startSession }) {
  const logs = useLiveQuery(() => db.logs.where('profileId').equals(profile.id).toArray(), [profile.id]) ?? [];
  const workouts = useLiveQuery(() => db.workouts.where('profileId').equals(profile.id).reverse().sortBy('date'), [profile.id]) ?? [];
  const names = [...new Set(logs.map((l) => l.name))];
  const [sel, setSel] = useState('');
  const current = sel || names[0];

  const series = logs.filter((l) => l.name === current).sort((a, b) => a.ts - b.ts)
    .map((l) => ({ date: l.date.slice(5), rm: Math.max(...l.sets.map((s) => epley1RM(s.weight, s.reps))) }));

  const records = names.map((n) => {
    const best = Math.max(...logs.filter((l) => l.name === n).flatMap((l) => l.sets.map((s) => epley1RM(s.weight, s.reps))));
    return { n, best };
  }).sort((a, b) => b.best - a.best).slice(0, 5);

  const regenerate = () => db.profiles.update(profile.id, { program: generateProgram(profile) });

  return (
    <div className="space-y-4 py-4">
      <h1 className="text-2xl font-black">Salle</h1>
      <section className="space-y-2">
        <div className="flex justify-between items-center"><h3 className="font-bold">Programme</h3><button className="text-xs text-apex" onClick={regenerate}>Régénérer</button></div>
        {profile.program.map((s) => (
          <div key={s.name} className="card flex items-center justify-between">
            <div><b>{s.name}</b><p className="text-xs text-zinc-400">{s.exercises.length} exercices</p></div>
            <button className="btn btn-primary !py-2" onClick={() => startSession({ ...s, mode: 'Normal', loadFactor: 1, setDelta: 0 })}>Lancer</button>
          </div>
        ))}
      </section>

      <section className="card space-y-2">
        <h3 className="font-bold">Courbe 1RM estimé</h3>
        {names.length ? (<>
          <select className="input" value={current} onChange={(e) => setSel(e.target.value)}>{names.map((n) => <option key={n}>{n}</option>)}</select>
          <div className="h-48"><ResponsiveContainer>
            <LineChart data={series}><CartesianGrid stroke="#1f1f1f" /><XAxis dataKey="date" stroke="#666" fontSize={11} /><YAxis stroke="#666" fontSize={11} domain={['auto', 'auto']} />
              <Tooltip contentStyle={{ background: '#0d0d0d', border: '1px solid #1f1f1f' }} /><Line type="monotone" dataKey="rm" stroke="#c6ff00" strokeWidth={2} dot /></LineChart>
          </ResponsiveContainer></div>
        </>) : <p className="text-sm text-zinc-400">Aucune donnée : terminez une première séance.</p>}
      </section>

      <section className="card space-y-1">
        <h3 className="font-bold flex items-center gap-2"><Trophy size={18} className="text-apex" /> Records (1RM estimé)</h3>
        {records.map((r) => <p key={r.n} className="text-sm flex justify-between"><span>{r.n}</span><b>{r.best} kg</b></p>)}
      </section>

      <section className="space-y-2">
        <h3 className="font-bold">Historique</h3>
        {workouts.slice(0, 20).map((w) => <div key={w.id} className="card text-sm flex justify-between"><span>{w.date} • {w.name}</span><span className="text-zinc-400">{w.durationMin} min • {Math.round(w.volume)} kg</span></div>)}
      </section>
    </div>
  );
}
