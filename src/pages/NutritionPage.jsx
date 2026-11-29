import { useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { Trash2 } from 'lucide-react';
import { db, todayStr } from '../db/database';
import { FOODS } from '../db/seedData';
import MacroDashboard from '../components/nutrition/MacroDashboard';
import QuickRecipes from '../components/nutrition/QuickRecipes';
import LeclercScanner from '../components/nutrition/LeclercScanner';

export default function NutritionPage({ profile }) {
  const [view, setView] = useState('journal');
  const entries = useLiveQuery(() => db.nutrition.where('profileId').equals(profile.id).filter((e) => e.date === todayStr()).toArray(), [profile.id]) ?? [];
  const inventory = useLiveQuery(() => db.inventory.where('profileId').equals(profile.id).toArray(), [profile.id]) ?? [];
  const [item, setItem] = useState('');

  const tabs = [['journal', 'Journal'], ['recipes', 'Recettes'], ['scan', 'Leclerc'], ['fridge', 'Frigo']];
  return (
    <div className="space-y-4 py-4">
      <h1 className="text-2xl font-black">Repas</h1>
      <div className="grid grid-cols-4 gap-1">
        {tabs.map(([k, l]) => <button key={k} onClick={() => setView(k)} className={`py-2 rounded-xl text-xs font-bold ${view === k ? 'bg-apex text-black' : 'bg-card border border-line'}`}>{l}</button>)}
      </div>
      {view === 'journal' && (<>
        <MacroDashboard profile={profile} entries={entries} />
        <div className="space-y-2">
          {entries.filter((e) => e.name !== 'Eau').map((e) => (
            <div key={e.id} className="card flex justify-between items-center text-sm">
              <span>{e.name}<br /><span className="text-xs text-zinc-400">{e.kcal} kcal • P {Math.round(e.prot)}</span></span>
              <button onClick={() => db.nutrition.delete(e.id)} aria-label="Supprimer"><Trash2 size={18} className="text-zinc-500" /></button>
            </div>
          ))}
        </div>
      </>)}
      {view === 'recipes' && <QuickRecipes profile={profile} inventory={inventory} />}
      {view === 'scan' && <LeclercScanner profile={profile} />}
      {view === 'fridge' && (
        <div className="space-y-3">
          <div className="flex gap-2">
            <input list="foods" className="input" placeholder="Ajouter un produit" value={item} onChange={(e) => setItem(e.target.value)} />
            <datalist id="foods">{FOODS.map((f) => <option key={f.name} value={f.name} />)}</datalist>
            <button className="btn btn-primary" onClick={() => { if (item.trim()) { db.inventory.add({ profileId: profile.id, name: item.trim() }); setItem(''); } }}>+</button>
          </div>
          {inventory.map((i) => <div key={i.id} className="card flex justify-between"><span>{i.name}</span><button onClick={() => db.inventory.delete(i.id)}><Trash2 size={18} className="text-zinc-500" /></button></div>)}
        </div>
      )}
    </div>
  );
}
