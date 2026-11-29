import React from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db/database';
import LeclercList from '../components/shopping/LeclercList';

export default function ShoppingPage({ profile }) {
  const shoppingItems = useLiveQuery(
    () => db.shoppingList.where({ profileId: profile.id }).toArray(),
    [profile.id]
  );

  const handleGenerateSmartList = async () => {
    const catalog = await db.foodCatalog.toArray();
    await db.shoppingList.where({ profileId: profile.id }).delete();

    const smartItems = catalog.map((food) => {
      const totalProtGrams = (food.weightGrams / 100) * food.proteinPer100g;
      const euroPer100gProt = totalProtGrams > 0 ? ((food.pricePerUnit / totalProtGrams) * 100).toFixed(2) : 'N/A';

      return {
        profileId: profile.id,
        name: food.name,
        rayon: food.rayon,
        price: food.pricePerUnit,
        proteinScore: euroPer100gProt,
        checked: false
      };
    });

    await db.shoppingList.bulkAdd(smartItems);
  };

  const handleToggle = async (id, checked) => {
    await db.shoppingList.update(id, { checked });
    if (checked) {
      const item = await db.shoppingList.get(id);
      if (item) {
        await db.inventory.add({
          profileId: profile.id,
          name: item.name,
          quantity: 1,
          unit: 'pack',
          rayon: item.rayon
        });
      }
    }
  };

  return (
    <div className="space-y-4 pb-24">
      <div>
        <h1 className="text-2xl font-black">Courses E.Leclerc</h1>
        <p className="text-xs text-zinc-400">
          Trié par rayons • Cocher un article l'ajoute automatiquement à ton frigo
        </p>
      </div>

      <LeclercList
        items={shoppingItems || []}
        onToggle={handleToggle}
        onDelete={(id) => db.shoppingList.delete(id)}
        onGenerateSmartList={handleGenerateSmartList}
      />
    </div>
  );
}
