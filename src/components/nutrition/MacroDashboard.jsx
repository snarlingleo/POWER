import React from 'react';
import { Droplets, Moon, Plus } from 'lucide-react';

export default function MacroDashboard({ targets, consumed, ramadanMode, onToggleRamadan, onAddWater, onQuickLog }) {
  const pct = (val, max) => Math.min(100, Math.round((val / Math.max(1, max)) * 100));

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-5 space-y-4">
      <div className="flex justify-between items-center">
        <div>
          <span className="text-xs text-zinc-400 uppercase font-semibold">Objectif Journalier</span>
          <h2 className="text-2xl font-black">
            {consumed.kcal} <span className="text-sm font-normal text-zinc-400">/ {targets.kcal} kcal</span>
          </h2>
        </div>

        <button
          onClick={onToggleRamadan}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 border transition-colors ${
            ramadanMode
              ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
              : 'bg-zinc-800 text-zinc-400 border-zinc-700'
          }`}
        >
          <Moon className="w-3.5 h-3.5" /> {ramadanMode ? 'Ramadan ON' : 'Mode Ramadan'}
        </button>
      </div>

      {ramadanMode && (
        <div className="p-3 bg-amber-500/10 border border-amber-500/25 rounded-2xl text-xs text-amber-200">
          <strong>Répartition Ramadan :</strong> 60 % à l'Iftar (protéines + glucides rapides), 40 % au Suhoor (caséine/Skyr + avoine + 1.5L d'eau).
        </div>
      )}

      {/* JAUGES MACROS */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: 'Protéines', val: consumed.protein, max: targets.protein, color: 'bg-emerald-500' },
          { label: 'Glucides', val: consumed.carbs, max: targets.carbs, color: 'bg-sky-500' },
          { label: 'Lipides', val: consumed.fat, max: targets.fat, color: 'bg-amber-500' }
        ].map((m) => (
          <div key={m.label} className="bg-black border border-zinc-800 rounded-2xl p-3">
            <p className="text-[11px] text-zinc-400">{m.label}</p>
            <p className="text-base font-extrabold mt-0.5">
              {m.val}g <span className="text-[11px] text-zinc-500">/ {m.max}g</span>
            </p>
            <div className="w-full h-1.5 bg-zinc-800 rounded-full mt-2 overflow-hidden">
              <div className={`h-full ${m.color}`} style={{ width: `${pct(m.val, m.max)}%` }} />
            </div>
          </div>
        ))}
      </div>

      {/* HYDRATATION & AJOUT RAPIDE */}
      <div className="flex items-center justify-between pt-2 border-t border-zinc-800">
        <div className="flex items-center gap-2">
          <Droplets className="w-5 h-5 text-sky-400" />
          <span className="text-sm font-bold">
            {consumed.water.toFixed(2)}L <span className="text-zinc-500 font-normal">/ {targets.waterLiters}L</span>
          </span>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => onAddWater(0.25)}
            className="px-3 py-1.5 bg-sky-500/15 text-sky-400 border border-sky-500/30 rounded-xl text-xs font-bold"
          >
            +250ml Eau
          </button>
          <button
            onClick={onQuickLog}
            className="px-3 py-1.5 bg-emerald-500 text-black rounded-xl text-xs font-bold flex items-center gap-1"
          >
            <Plus className="w-3.5 h-3.5" /> Repas
          </button>
        </div>
      </div>
    </div>
  );
}
