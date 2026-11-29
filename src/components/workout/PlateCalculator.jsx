import { useState } from 'react';

const PLATES = [25, 20, 15, 10, 5, 2.5, 1.25];

export function platesPerSide(target, bar = 20) {
  let rest = (target - bar) / 2;
  if (rest < 0) return { plates: [], rest: 0, ok: false };
  const out = [];
  for (const p of PLATES) { while (rest + 1e-9 >= p) { out.push(p); rest -= p; } }
  return { plates: out, rest: Math.round(rest * 100) / 100, ok: true };
}

export default function PlateCalculator({ initial = 40 }) {
  const [target, setTarget] = useState(initial);
  const [bar, setBar] = useState(20);
  const r = platesPerSide(target, bar);
  return (
    <div className="card space-y-3">
      <div className="grid grid-cols-2 gap-2">
        <label className="text-xs text-zinc-400">Charge totale (kg)
          <input className="input mt-1" type="number" inputMode="decimal" value={target} onChange={(e) => setTarget(Number(e.target.value))} /></label>
        <label className="text-xs text-zinc-400">Barre (kg)
          <input className="input mt-1" type="number" inputMode="decimal" value={bar} onChange={(e) => setBar(Number(e.target.value))} /></label>
      </div>
      <p className="text-sm text-zinc-400">Par côté :</p>
      <div className="flex flex-wrap gap-2 min-h-10">
        {r.ok ? (r.plates.length ? r.plates.map((p, i) => <span key={i} className="px-3 py-2 rounded-lg bg-apex text-black font-bold">{p}</span>) : <span>Barre seule</span>) : <span className="text-red-400">Charge inférieure à la barre</span>}
      </div>
      {r.rest > 0 && <p className="text-xs text-amber-400">Reste non réalisable : {r.rest} kg par côté.</p>}
    </div>
  );
}
