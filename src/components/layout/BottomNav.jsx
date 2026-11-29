import React from 'react';
import { Flame, Dumbbell, Utensils, ShoppingCart, User } from 'lucide-react';
import { triggerHaptic } from '../../utils/audioTimer';

const TABS = [
  { id: 'today', label: "Aujourd'hui", icon: Flame },
  { id: 'gym', label: 'Salle', icon: Dumbbell },
  { id: 'nutrition', label: 'Repas', icon: Utensils },
  { id: 'shopping', label: 'Courses', icon: ShoppingCart },
  { id: 'profile', label: 'Profil', icon: User }
];

export default function BottomNav({ activeTab, setActiveTab }) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-black/95 backdrop-blur-lg border-t border-zinc-800 pb-safe-bottom">
      <div className="flex justify-around items-center h-16 max-w-lg mx-auto px-2">
        {TABS.map(({ id, label, icon: Icon }) => {
          const isActive = activeTab === id;
          return (
            <button
              key={id}
              onClick={() => {
                triggerHaptic(20);
                setActiveTab(id);
              }}
              className={`flex flex-col items-center justify-center w-full h-full space-y-1 transition-colors ${
                isActive ? 'text-emerald-400' : 'text-zinc-500 hover:text-zinc-300'
              }`}
            >
              <Icon className={`w-6 h-6 ${isActive ? 'stroke-[2.5px]' : 'stroke-[1.8px]'}`} />
              <span className="text-[11px] font-medium tracking-tight">{label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
