import React, { useState } from 'react';
import { Disc, X } from 'lucide-react';

const PLATES = [20, 15, 10, 5, 2.5, 1.25];

export default function PlateCalculator({ initialWeight = 40, onClose }) {
  const [targetWeight, setTargetWeight] = useState(initialWeight);
  const [barWeight, setBarWeight] = useState(20);

  const perSide = Math.max(0, (targetWeight - barWeight) / 2);
  let remaining = perSide;
  const breakdown = [];

  for (const plate of PLATES) {
    const count = Math.floor(remaining / plate);
    if (count > 0) {
      breakdown.push({ plate, count });
      remaining = Number((remaining - count * plate).toFixed(2));
    }
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-end justify-center p-4">
      <div className="bg-zinc-900 border border-zinc-800 rounded-3xl w-full max-w-lg p-5 pb-8">
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center gap-2">
            <Disc className="w-5 h-5 text-emerald-400" />
            <h3 className="font-bold text-lg">Calculateur de Disques</h3>
          </div>
          <button onClick={onClose} className="p-2 bg-zinc-800 rounded-full">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-4">
          <div>
            <label className="text-xs text-zinc-400">Charge Totale (kg)</label>
            <input
              type="number"
              value={targetWeight}
              onChange={(e) => setTargetWeight(Number(e.target.value))}
              className="w-full mt-1 bg-black border border-zinc-700 rounded-xl px-4 py-3 text-xl font-bold text-emerald-400"
            />
          </div>
          <div>
            <label className="text-xs text-zinc-400">Poids de la Barre</label>
            <select
              value={barWeight}
              onChange={(e) => setBarWeight(Number(e.target.value))}
              className="w-full mt-1 bg-black border border-zinc-700 rounded-xl px-4 py-3 text-lg font-semibold"
            >
              <option value={20}>20 kg (Olympique)</option>
              <option value={10}>10 kg (Courte / EZ)</option>
              <option value={0}>0 kg (Machine / Haltère)</option>
            </select>
          </div>
        </div>

        <div className="bg-black border border-zinc-800 rounded-2xl p-4">
          <p className="text-xs text-zinc-400 uppercase mb-2">
            À charger par côté : <span className="text-white font-bold">{perSide} kg</span>
          </p>
          {breakdown.length === 0 ? (
            <p className="text-sm text-zinc-500">Barre à vide uniquement.</p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {breakdown.map(({ plate, count }) => (
                <div
                  key={plate}
                  className="px-3 py-2 bg-emerald-500/15 border border-emerald-500/40 rounded-xl text-emerald-300 font-bold text-sm"
                >
                  {count} × {plate} kg
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
