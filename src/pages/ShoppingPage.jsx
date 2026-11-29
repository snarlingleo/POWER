import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db/database';
import LeclercList from '../components/shopping/LeclercList';

export default function ShoppingPage({ profile }) {
  const items = useLiveQuery(() => db.shoppingList.where('profileId').equals(profile.id).toArray(), [profile.id]) ?? [];
  return (
    <div className="space-y-4 py-4">
      <h1 className="text-2xl font-black">Courses E.Leclerc</h1>
      <LeclercList profile={profile} items={items} />
    </div>
  );
}
