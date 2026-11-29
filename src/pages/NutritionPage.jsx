import React from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db/database';
import { calculateMacros } from '../utils/coachEngine';
import MacroDashboard from '../components/nutrition/MacroDashboard';
import QuickRecipes from '../components/nutrition/QuickRecipes';
import LeclercScanner from '../components/nutrition/LeclercScanner';
import { Trash2 } from 'lucide-react';

export default function NutritionPage({ profile }) {
  const today = new Date().toISOString().slice(0, 10);
  const targets = calculateMacros(profile);

  const todayNut = useLiveQuery(
    () => db.nutrition.where({ profileId: profile.id, date: today }).first(),
    [profile.id, today]
  );

  const recipes = useLiveQuery(() => db.recipes.toArray(), []);
  const inventory = useLiveQuery(
    () => db.inventory.where({ profileId: profile.id }).toArray(),
    [profile.id]
  );

  const consumed = {
    kcal: todayNut?.kcal || 0,
    protein: todayNut?.protein || 0,
    carbs: todayNut?.carbs || 0,
    fat: todayNut?.fat || 0,
    water: todayNut?.water || 0
  };

  const updateNutrition = async (delta) => {
    if (todayNut) {
      await db.nutrition.update(todayNut.id, {
        kcal: consumed.kcal + (delta.kcal || 0),
        protein: consumed.protein + (delta.protein || 0),
        carbs: consumed.carbs + (delta.carbs || 0),
        fat: consumed.fat + (delta.fat || 0),
        water: consumed.water + (delta.water || 0)
      });
    } else {
      await db.nutrition.add({
        profileId: profile.id,
        date: today,
        kcal: delta.kcal || 0,
        protein: delta.protein || 0,
        carbs: delta.carbs || 0,
        fat: delta.fat || 0,
        water: delta.water || 0
      });
    }
  };

  const handleToggleRamadan = async () => {
    await db.profiles.update(profile.id, { ramadanMode: !profile.ramadanMode });
  };

  const handleAddToInventory = async (item) => {
    await db.inventory.add({
      profileId: profile.id,
      name: item.name,
      quantity: 1,
      unit: 'unité',
      rayon: 'Leclerc Scan'
    });
  };

  return (
    <div className="space-y-5 pb-24">
      <h1 className="text-2xl font-black">Nutrition Halal & Frigo</h1>

      <MacroDashboard
        targets={targets}
        consumed={consumed}
        ramadanMode={profile.ramadanMode}
        onToggleRamadan={handleToggleRamadan}
        onAddWater={(liters) => updateNutrition({ water: liters })}
        onQuickLog={() => updateNutrition({ kcal: 450, protein: 35, carbs: 45, fat: 12 })}
      />

      <LeclercScanner onAddToInventory={handleAddToInventory} />

      <QuickRecipes
        recipes={recipes || []}
        inventory={inventory || []}
        onLogRecipe={(rec) =>
          updateNutrition({
            kcal: rec.kcal,
            protein: rec.protein,
            carbs: rec.carbs,
            fat: rec.fat
          })
        }
      />

      {/* INVENTAIRE FRIGO */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-4 space-y-2">
        <h3 className="font-bold text-sm">Mon Frigo & Placard ({inventory?.length || 0})</h3>
        {(inventory || []).length === 0 ? (
          <p className="text-xs text-zinc-500">
            Scanne des produits Leclerc ou transfère tes courses pour activer le mode Vide-Frigo.
          </p>
        ) : (
          inventory.map((inv) => (
            <div
              key={inv.id}
              className="flex justify-between items-center py-2 border-b border-zinc-800 last:border-0 text-sm"
            >
              <span>{inv.name}</span>
              <button
                onClick={() => db.inventory.delete(inv.id)}
                className="text-zinc-500 hover:text-red-400"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
