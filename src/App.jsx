import React, { useState, useEffect } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from './db/database';
import { initializeDatabase } from './db/seedData';
import { parseIOSShortcutParams } from './utils/zeppParser';

import OnboardingWizard from './components/onboarding/OnboardingWizard';
import BottomNav from './components/layout/BottomNav';
import ActiveSession from './components/workout/ActiveSession';

import Dashboard from './pages/Dashboard';
import GymPage from './pages/GymPage';
import NutritionPage from './pages/NutritionPage';
import ShoppingPage from './pages/ShoppingPage';
import ProfilePage from './pages/ProfilePage';

export default function App() {
  const [ready, setReady] = useState(false);
  const [activeTab, setActiveTab] = useState('today');
  const [activeWorkout, setActiveWorkout] = useState(null);
  const [forceOnboarding, setForceOnboarding] = useState(false);

  const activeProfile = useLiveQuery(
    () => db.profiles.filter((p) => p.isActive === true).first(),
    []
  );

  useEffect(() => {
    async function boot() {
      await initializeDatabase();
      const shortcutData = parseIOSShortcutParams();
      if (shortcutData) {
        const prof = await db.profiles.filter((p) => p.isActive === true).first();
        if (prof) {
          const today = new Date().toISOString().slice(0, 10);
          await db.readiness.add({
            profileId: prof.id,
            date: today,
            ...shortcutData
          });
        }
      }
      setReady(true);
    }
    boot();
  }, []);

  if (!ready) {
    return (
      <div className="min-h-screen bg-black text-emerald-400 flex items-center justify-center font-black tracking-widest">
        APEX OS...
      </div>
    );
  }

  if (!activeProfile || forceOnboarding) {
    return <OnboardingWizard onComplete={() => setForceOnboarding(false)} />;
  }

  if (activeWorkout) {
    return (
      <ActiveSession
        profile={activeProfile}
        workout={activeWorkout}
        onFinish={() => setActiveWorkout(null)}
      />
    );
  }

  return (
    <div className="min-h-screen bg-black text-white max-w-lg mx-auto px-4 pt-4">
      {activeTab === 'today' && (
        <Dashboard profile={activeProfile} onStartSession={(w) => setActiveWorkout(w)} />
      )}
      {activeTab === 'gym' && <GymPage profile={activeProfile} />}
      {activeTab === 'nutrition' && <NutritionPage profile={activeProfile} />}
      {activeTab === 'shopping' && <ShoppingPage profile={activeProfile} />}
      {activeTab === 'profile' && (
        <ProfilePage profile={activeProfile} onNewProfile={() => setForceOnboarding(true)} />
      )}

      <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
}
