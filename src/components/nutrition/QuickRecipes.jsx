import React, { useState } from 'react';
import { Clock, Flame, Sparkles, Check } from 'lucide-react';

export default function QuickRecipes({ recipes, inventory, onLogRecipe }) {
  const [fridgeMode, setFridgeMode] = useState(false);

  const inventoryNames = inventory.map((i) => i.name.toLowerCase());

  const filteredRecipes = fridgeMode
    ? recipes.filter((rec) =>
        rec.ingredients.some((ing) =>
          inventoryNames.some((inv) => inv.includes(ing.toLowerCase()) || ing.toLowerCase().includes(inv))
        )
      )
    : recipes;

  return (
    <div className="space-y-3">
      <div className="flex justify-between items-center">
        <h3 className="font-bold text-base">Recettes Express (&lt; 10 min)</h3>
        <button
          onClick={() => setFridgeMode(!fridgeMode)}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 border ${
            fridgeMode
              ? 'bg-emerald-500 text-black border-emerald-500'
              : 'bg-zinc-900 text-zinc-300 border-zinc-800'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" /> Mode Vide-Frigo
        </button>
      </div>

      {filteredRecipes.length === 0 ? (
        <p className="text-xs text-zinc-500 bg-zinc-900 p-4 rounded-2xl">
          Aucune recette ne correspond exactement à ton frigo actuel. Désactive le filtre ou ajoute des aliments !
        </p>
      ) : (
        filteredRecipes.map((rec) => (
          <div key={rec.id} className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 space-y-2">
            <div className="flex justify-between items-start">
              <div>
                <h4 className="font-bold text-sm">{rec.name}</h4>
                <div className="flex items-center gap-3 text-xs text-zinc-400 mt-1">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-emerald-400" /> {rec.prepTime} min
                  </span>
                  <span className="flex items-center gap-1">
                    <Flame className="w-3.5 h-3.5 text-amber-400" /> {rec.kcal} kcal • {rec.protein}g prot
                  </span>
                </div>
              </div>
              <button
                onClick={() => onLogRecipe(rec)}
                className="px-3 py-1.5 bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 rounded-xl text-xs font-bold flex items-center gap-1"
              >
                <Check className="w-3.5 h-3.5" /> Manger
              </button>
            </div>
            <p className="text-xs text-zinc-400">
              <strong className="text-zinc-300">Ingrédients :</strong> {rec.ingredients.join(', ')}
            </p>
          </div>
        ))
      )}
    </div>
  );
}
