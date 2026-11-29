import { Droplets } from 'lucide-react';
import { db } from '../../db/database';

const Gauge = ({ label, value, goal, unit = 'g' }) => {
  const pct = Math.min(100, Math.round((value / (goal || 1)) * 100));
  return (
    <div>
      <div className="flex justify-between text-xs mb-1"><span>{label}</span><span className="text-zinc-400">{Math.round(value)}/{goal} {unit}</span></div>
      <div className="h-2 rounded-full bg-line overflow-hidden"><div className="h-full bg-apex" style={{ width: `${pct}%` }} /></div>
    </div>
  );
};

export default function MacroDashboard({ profile, entries }) {
  const m = profile.macros;
  const sum = entries.reduce((a, e) => ({ kcal: a.kcal + (e.kcal || 0), prot: a.prot + (e.prot || 0), carb: a.carb + (e.carb || 0), fat: a.fat + (e.fat || 0), water: a.water + (e.water || 0) }), { kcal: 0, prot: 0, carb: 0, fat: 0, water: 0 });
  const toggleRamadan = async () => {
    const { computeMacros } = await import('../../utils/coachEngine');
    const ramadan = !profile.ramadan;
    await db.profiles.update(profile.id, { ramadan, macros: computeMacros({ ...profile, ramadan }) });
  };
  return (
    <div className="card space-y-3">
      <div className="flex justify-between items-center">
        <h3 className="font-bold">Macros du jour</h3>
        <button onClick={toggleRamadan} className={`text-xs px-3 py-1 rounded-full border ${profile.ramadan ? 'bg-apex text-black border-apex' : 'border-line text-zinc-400'}`}>Mode Ramadan</button>
      </div>
      <Gauge label="Calories" value={sum.kcal} goal={m.kcal} unit="kcal" />
      <Gauge label="Protéines" value={sum.prot} goal={m.prot} />
      <Gauge label="Glucides" value={sum.carb} goal={m.carb} />
      <Gauge label="Lipides" value={sum.fat} goal={m.fat} />
      <Gauge label="Eau" value={sum.water} goal={m.water} unit="L" />
      <div className="flex items-center gap-2">
        <Droplets className="text-apex" size={18} />
        {[0.25, 0.5].map((v) => (
          <button key={v} className="btn btn-ghost !py-2 flex-1 text-sm" onClick={() => db.nutrition.add({ profileId: profile.id, date: new Date().toISOString().slice(0, 10), name: 'Eau', water: v })}>+{v * 1000} ml</button>
        ))}
      </div>
      {profile.ramadan && <p className="text-xs text-zinc-400">Répartition : {m.meals.map((x) => `${x.name} ${Math.round(x.pct * m.kcal)} kcal`).join(' • ')}. Hydratation à répartir entre l'Iftar et le Suhoor.</p>}
    </div>
  );
}
