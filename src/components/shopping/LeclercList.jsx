import React from 'react';
import { CheckSquare, Square, Trash2, Sparkles } from 'lucide-react';

export default function LeclercList({ items, onToggle, onDelete, onGenerateSmartList }) {
  // Grouper par rayon E.Leclerc
  const grouped = items.reduce((acc, item) => {
    const r = item.rayon || 'Autres Rayons';
    if (!acc[r]) acc[r] = [];
    acc[r].push(item);
    return acc;
  }, {});

  const totalBudget = items.reduce((sum, i) => sum + (i.price || 0), 0);

  return (
    <div className="space-y-4">
      <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-4 flex items-center justify-between">
        <div>
          <span className="text-xs text-zinc-400 uppercase">Budget Estimé E.Leclerc</span>
          <p className="text-2xl font-black text-emerald-400">{totalBudget.toFixed(2)} €</p>
        </div>
        <button
          onClick={onGenerateSmartList}
          className="px-3.5 py-2.5 bg-emerald-500 text-black font-bold rounded-xl text-xs flex items-center gap-1.5"
        >
          <Sparkles className="w-4 h-4" /> Auto-Générer (Top Prot/€)
        </button>
      </div>

      {Object.keys(grouped).length === 0 ? (
        <div className="text-center py-10 text-zinc-500 text-sm">
          Ta liste E.Leclerc est vide. Clique sur "Auto-Générer" pour remplir ton panier étudiant Halal optimal.
        </div>
      ) : (
        Object.entries(grouped).map(([rayon, rayonItems]) => (
          <div key={rayon} className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 space-y-2.5">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-emerald-400">
              {rayon}
            </h4>
            {rayonItems.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between py-2 border-b border-zinc-800/70 last:border-0"
              >
                <button
                  onClick={() => onToggle(item.id, !item.checked)}
                  className="flex items-center gap-3 text-left flex-1"
                >
                  {item.checked ? (
                    <CheckSquare className="w-5 h-5 text-emerald-400 shrink-0" />
                  ) : (
                    <Square className="w-5 h-5 text-zinc-500 shrink-0" />
                  )}
                  <div>
                    <p
                      className={`text-sm font-semibold ${
                        item.checked ? 'line-through text-zinc-500' : 'text-white'
                      }`}
                    >
                      {item.name}
                    </p>
                    <p className="text-[11px] text-zinc-400">
                      {item.price?.toFixed(2)} € • {item.proteinScore} €/100g prot
                    </p>
                  </div>
                </button>
                <button
                  onClick={() => onDelete(item.id)}
                  className="p-2 text-zinc-500 hover:text-red-400"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        ))
      )}
    </div>
  );
}
