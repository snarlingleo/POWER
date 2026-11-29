import { useEffect, useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db, getActiveProfileId, setActiveProfileId } from './db/database';
import { readShortcutParams } from './utils/zeppParser';
import BottomNav from './components/layout/BottomNav';
import MusicBar from './components/layout/MusicBar';
import OnboardingWizard from './components/onboarding/OnboardingWizard';
import ActiveSession from './components/workout/ActiveSession';
import Dashboard from './pages/Dashboard';
import GymPage from './pages/GymPage';
import NutritionPage from './pages/NutritionPage';
import ShoppingPage from './pages/ShoppingPage';
import ProfilePage from './pages/ProfilePage';

export default function App() {
  const [tab, setTab] = useState('today');
  const [profileId, setPid] = useState(getActiveProfileId());
  const [session, setSession] = useState(null);
  const [creating, setCreating] = useState(false);

  const profiles = useLiveQuery(() => db.profiles.toArray(), []);
  const profile = useLiveQuery(() => (profileId ? db.profiles.get(profileId) : undefined), [profileId]);

  const switchProfile = (id) => { setActiveProfileId(id); setPid(id); };

  useEffect(() => { if (profileId) readShortcutParams(profileId); }, [profileId]);

  if (profiles === undefined) return null;
  if (!profiles.length || creating || (profileId && profile === null)) {
    return <OnboardingWizard onDone={(id) => { switchProfile(id); setCreating(false); }} onCancel={profiles.length ? () => setCreating(false) : null} />;
  }
  if (!profile) { if (profiles[0]) switchProfile(profiles[0].id); return null; }

  if (session) return <ActiveSession profile={profile} session={session} onExit={() => setSession(null)} />;

  const props = { profile, setTab, startSession: setSession };
  return (
    <div className="h-full flex flex-col pt-safe">
      <main className="flex-1 overflow-y-auto px-4 pb-40">
        {tab === 'today' && <Dashboard {...props} />}
        {tab === 'gym' && <GymPage {...props} />}
        {tab === 'meals' && <NutritionPage {...props} />}
        {tab === 'shop' && <ShoppingPage {...props} />}
        {tab === 'profile' && <ProfilePage {...props} profiles={profiles} switchProfile={switchProfile} addProfile={() => setCreating(true)} />}
      </main>
      <MusicBar />
      <BottomNav tab={tab} setTab={setTab} />
    </div>
  );
}
