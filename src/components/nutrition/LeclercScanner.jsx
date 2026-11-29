import { useState } from 'react';
import { Search, ShieldAlert, ShieldCheck } from 'lucide-react';
import { HARAM_KEYWORDS, DOUBT_KEYWORDS } from '../../db/seedData';
import { db, todayStr } from '../../db/database';

export function halalCheck(p) {
  const text = `${p.ingredients_text || ''} ${(p.ingredients_analysis_tags || []).join(' ')}`.toLowerCase();
  if ((p.labels_tags || []).some((l) => l.includes('halal'))) return { level: 'ok', msg: 'Label halal détecté' };
  const bad = HARAM_KEYWORDS.filter((k) => text.includes(k));
  if (bad.length) return { level: 'bad', msg: `Non halal : ${bad.join(', ')}` };
  const doubt = DOUBT_KEYWORDS.filter((k) => text.includes(k));
  if (doubt.length) return { level: 'doubt', msg: `À vérifier (origine) : ${doubt.join(', ')}` };
  if (!p.ingredients_text) return { level: 'doubt', msg: 'Ingrédients non renseignés' };
  return { level: 'ok', msg: 'Aucun ingrédient problématique détecté' };
}

export default function LeclercScanner({ profile }) {
  const [q, setQ] = useState('');
  const [res, setRes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState('');

  const search = async () => {
    if (!q.trim()) return;
    setLoading(true); setErr('');
    try {
      const url = `https://world.openfoodfacts.org/cgi/search.pl?search_terms=${encodeURIComponent(q)}&tagtype_0=stores&tag_contains_0=contains&tag_0=leclerc&search_simple=1&action=process&json=1&page_size=15&fields=code,product_name,brands,nutriments,ingredients_text,labels_tags,ingredients_analysis_tags`;
      const r = await fetch(url);
      const j = await r.json();
      setRes((j.products || []).filter((p) => p.product_name));
    } catch (e) { setErr('Connexion indisponible : la recherche nécessite Internet.'); }
    setLoading(false);
  };

  const log = (p) => {
    const n = p.nutriments || {};
    db.nutrition.add({ profileId: profile.id, date: todayStr(), name: p.product_name, kcal: Math.round(n['energy-kcal_100g'] || 0), prot: n.proteins_100g || 0, carb: n.carbohydrates_100g || 0, fat: n.fat_100g || 0, note: 'valeurs /100 g' });
  };

  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        <input className="input" placeholder="Rechercher un produit E.Leclerc" value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && search()} />
        <button className="btn btn-primary !px-4" onClick={search} aria-label="Rechercher"><Search /></button>
      </div>
      {loading && <p className="text-sm text-zinc-400">Recherche...</p>}
      {err && <p className="text-sm text-red-400">{err}</p>}
      {res.map((p) => {
        const h = halalCheck(p);
        const color = { ok: 'text-green-400', doubt: 'text-amber-400', bad: 'text-red-400' }[h.level];
        return (
          <div key={p.code} className={`card space-y-1 ${h.level === 'bad' ? 'border-red-500' : ''}`}>
            <b>{p.product_name}</b> <span className="text-xs text-zinc-400">{p.brands}</span>
            <p className={`text-xs flex items-center gap-1 ${color}`}>{h.level === 'ok' ? <ShieldCheck size={14} /> : <ShieldAlert size={14} />}{h.msg}</p>
            <p className="text-xs text-zinc-400">/100 g : {Math.round(p.nutriments?.['energy-kcal_100g'] || 0)} kcal • P {p.nutriments?.proteins_100g ?? '?'} • G {p.nutriments?.carbohydrates_100g ?? '?'} • L {p.nutriments?.fat_100g ?? '?'}</p>
            {h.level !== 'bad' && <button className="btn btn-ghost !py-2 text-sm w-full" onClick={() => log(p)}>Ajouter au journal</button>}
          </div>
        );
      })}
      <p className="text-[11px] text-zinc-500">Détection indicative basée sur les données OpenFoodFacts : vérifiez toujours l'emballage.</p>
    </div>
  );
}
