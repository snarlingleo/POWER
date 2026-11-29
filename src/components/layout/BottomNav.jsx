import { Home, Dumbbell, Utensils, ShoppingCart, User } from 'lucide-react';

const TABS = [
  { id: 'today', label: 'Aujourd\'hui', Icon: Home },
  { id: 'gym', label: 'Salle', Icon: Dumbbell },
  { id: 'meals', label: 'Repas', Icon: Utensils },
  { id: 'shop', label: 'Courses', Icon: ShoppingCart },
  { id: 'profile', label: 'Profil', Icon: User }
];

export default function BottomNav({ tab, setTab }) {
  return (
    <nav className="fixed bottom-0 inset-x-0 bg-black border-t border-line pb-safe z-40">
      <ul className="grid grid-cols-5">
        {TABS.map(({ id, label, Icon }) => (
          <li key={id}>
            <button onClick={() => { setTab(id); navigator.vibrate?.(10); }}
              className={`w-full py-3 flex flex-col items-center gap-1 text-[11px] ${tab === id ? 'text-apex' : 'text-zinc-500'}`}>
              <Icon size={22} /> {label}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
