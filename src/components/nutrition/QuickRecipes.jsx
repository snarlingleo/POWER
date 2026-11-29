import { useState } from 'react';
import { RECIPES } from '../../db/seedData';
import { db, todayStr } from '../../db/database';

export default function QuickRecipes({ profile, inventory }) {
  const [fridge, setFridge] = useState(false);
  const have = new Set(inventory.map((i) => i.name));
  const list = RECIPES.map((r) => ({ ...r, missing: r.needs.filter((n) => !have.has(n)) }))
    .filter((r) => !fridge || r.missing.length === 0);

  const eat = (r) => db.nutrition.add({ profileId: profile.id, date: todayStr(), name: r.name, kcal: r.kcal, prot: r.prot, carb: 0, fat: 0 });
  const addMissing = (r) => r.missing.forEach((n) => db.shoppingList.add({ profileId: profile.id, name: n, aisle: 'À classer', checked: false }));

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="font-bold">Recettes &lt; 10 min</h3>
        <button onClick={() => setFridge(!fridge)} className={`text-xs px-3 py-1 rounded-full border ${fridge ? 'bg-apex text-black border-apex' : 'border-line text-zinc-400'}`}>Vide-Frigo</button>
      </div>
      {list.length === 0 && <p className="text-sm text-zinc-400">Aucune recette réalisable avec votre inventaire. Ajoutez des produits ci-dessous.</p>}
      {list.map((r) => (
        <div key={r.id} className="card space-y-2">
          <div className="flex justify-between"><b>{r.name}</b><span className="text-xs text-zinc-400">{r.time} min • {r.kcal} kcal • {r.prot} g prot</span></div>
          <ol className="list-decimal ml-5 text-sm text-zinc-300">{r.steps.map((s) => <li key={s}>{s}</li>)}</ol>
          {r.missing.length > 0 && <p className="text-xs text-amber-400">Manque : {r.missing.join(', ')}</p>}
          <div className="grid grid-cols-2 gap-2">
            <button className="btn btn-primary !py-2 text-sm" onClick={() => eat(r)}>Je l'ai mangé</button>
            <button className="btn btn-ghost !py-2 text-sm" disabled={!r.missing.length} onClick={() => addMissing(r)}>Ajouter aux courses</button>
          </div>
        </div>
      ))}
    </div>
  );
}
