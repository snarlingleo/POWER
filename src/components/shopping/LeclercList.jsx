import { db } from '../../db/database';
import { FOODS } from '../../db/seedData';

const AISLE_ORDER = ['Fruits & Légumes', 'Boucherie / Volaille', 'Crèmerie', 'Épicerie', 'Surgelés', 'À classer'];
export const costPer100gProt = (f) => (f.priceKg / 10) * (100 / f.prot);

export async function generateList(profile) {
  const budget = profile.budget || 40;
  const ranked = [...FOODS].sort((a, b) => costPer100gProt(a) - costPer100gProt(b));
  const existing = new Set((await db.shoppingList.where('profileId').equals(profile.id).toArray()).map((i) => i.name));
  let spent = 0;
  for (const f of ranked) {
    const cost = f.priceKg * 0.5; // ~500 g/unité de base
    if (existing.has(f.name) || spent + cost > budget) continue;
    spent += cost;
    await db.shoppingList.add({ profileId: profile.id, name: f.name, aisle: f.aisle, est: Math.round(cost * 100) / 100, checked: false, cp: Math.round(costPer100gProt(f) * 100) / 100 });
  }
}

export default function LeclercList({ profile, items }) {
  const total = items.reduce((a, i) => a + (i.est || 0), 0);
  const grouped = AISLE_ORDER.map((a) => [a, items.filter((i) => i.aisle === a)]).filter(([, l]) => l.length);
  return (
    <div className="space-y-3">
      <div className="card flex justify-between">
        <span>Total estimé</span>
        <b className={total > (profile.budget || 40) ? 'text-red-400' : 'text-apex'}>{total.toFixed(2)} € / {profile.budget || 40} €</b>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <button className="btn btn-primary !py-3" onClick={() => generateList(profile)}>Générer auto</button>
        <button className="btn btn-ghost !py-3" onClick={() => db.shoppingList.where('profileId').equals(profile.id).delete()}>Vider</button>
      </div>
      {grouped.map(([aisle, list]) => (
        <section key={aisle}>
          <h4 className="text-xs uppercase tracking-wider text-zinc-500 mb-1">{aisle}</h4>
          {list.map((i) => (
            <label key={i.id} className="card mb-2 flex items-center gap-3">
              <input type="checkbox" className="w-6 h-6" checked={i.checked} onChange={() => db.shoppingList.update(i.id, { checked: !i.checked })} />
              <span className={`flex-1 ${i.checked ? 'line-through text-zinc-600' : ''}`}>{i.name}</span>
              <span className="text-xs text-zinc-400 text-right">{i.est ? `${i.est} €` : ''}{i.cp ? <><br />{i.cp} €/100 g prot</> : null}</span>
            </label>
          ))}
        </section>
      ))}
      <p className="text-[11px] text-zinc-500">Prix indicatifs modifiables dans seedData.js : ils varient selon le magasin E.Leclerc.</p>
    </div>
  );
}
