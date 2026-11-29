import React, { useState } from 'react';
import { Search, ShieldAlert, ShieldCheck, Plus } from 'lucide-react';

const HARAM_KEYWORDS = [
  'porc',
  'pork',
  'gélatine',
  'gelatin',
  'lard',
  'jambon',
  'saindoux',
  'alcool',
  'alcohol',
  'vin',
  'bière',
  'rhum',
  'e120',
  'cochenille',
  'e471'
];

export default function LeclercScanner({ onAddToInventory }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const searchOpenFoodFacts = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    setLoading(true);
    try {
      const url = `https://world.openfoodfacts.org/cgi/search.pl?search_terms=${encodeURIComponent(
        query
      )}&search_simple=1&action=process&json=1&page_size=6&cc=fr&lc=fr`;
      const res = await fetch(url);
      const data = await res.json();

      const parsed = (data.products || []).map((p) => {
        const ingText = (p.ingredients_text_fr || p.ingredients_text || '').toLowerCase();
        const nameText = (p.product_name_fr || p.product_name || 'Produit inconnu').toLowerCase();
        const foundHaram = HARAM_KEYWORDS.filter(
          (kw) => ingText.includes(kw) || nameText.includes(kw)
        );

        return {
          id: p.code || Math.random().toString(),
          name: p.product_name_fr || p.product_name || 'Produit Leclerc',
          brand: p.brands || 'Marque Repère / Leclerc',
          kcal: Math.round(p.nutriments?.['energy-kcal_100g'] || 0),
          protein: Math.round(p.nutriments?.proteins_100g || 0),
          carbs: Math.round(p.nutriments?.carbohydrates_100g || 0),
          fat: Math.round(p.nutriments?.fat_100g || 0),
          isHalalSafe: foundHaram.length === 0,
          alerts: foundHaram
        };
      });
      setResults(parsed);
    } catch (err) {
      console.error('Erreur OpenFoodFacts:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-4 space-y-3">
      <h3 className="font-bold text-sm">Scanner Produit E.Leclerc & Filtre Halal</h3>
      <form onSubmit={searchOpenFoodFacts} className="flex gap-2">
        <input
          type="text"
          placeholder="Ex: Skyr Marque Repère, Blanc poulet..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="flex-1 bg-black border border-zinc-800 rounded-xl px-3.5 py-2.5 text-sm outline-none focus:border-emerald-500"
        />
        <button
          type="submit"
          disabled={loading}
          className="px-4 py-2.5 bg-emerald-500 text-black font-bold rounded-xl text-sm flex items-center gap-1"
        >
          <Search className="w-4 h-4" /> {loading ? '...' : 'Vérifier'}
        </button>
      </form>

      <div className="space-y-2">
        {results.map((item) => (
          <div
            key={item.id}
            className={`p-3 rounded-2xl border ${
              item.isHalalSafe
                ? 'bg-black border-zinc-800'
                : 'bg-red-950/30 border-red-500/40'
            }`}
          >
            <div className="flex justify-between items-start gap-2">
              <div>
                <div className="flex items-center gap-1.5">
                  {item.isHalalSafe ? (
                    <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                  ) : (
                    <ShieldAlert className="w-4 h-4 text-red-400 shrink-0" />
                  )}
                  <span className="font-bold text-sm">{item.name}</span>
                </div>
                <p className="text-[11px] text-zinc-400 mt-0.5">
                  {item.brand} • {item.kcal} kcal | {item.protein}g Prot / 100g
                </p>
                {!item.isHalalSafe && (
                  <p className="text-xs text-red-400 font-semibold mt-1">
                    ALERTE INGRÉDIENTS : {item.alerts.join(', ').toUpperCase()}
                  </p>
                )}
              </div>

              {item.isHalalSafe && (
                <button
                  onClick={() => onAddToInventory(item)}
                  className="p-2 bg-emerald-500/15 text-emerald-400 rounded-xl"
                >
                  <Plus className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
