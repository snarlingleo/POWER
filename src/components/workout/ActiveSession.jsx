import { useEffect, useRef, useState } from 'react';
import { Check, X, Info, Timer, Calculator } from 'lucide-react';
import { db, todayStr } from '../../db/database';
import { nextTarget } from '../../utils/coachEngine';
import { acquireWakeLock, releaseWakeLock, restEndBeep, haptic, initAudio } from '../../utils/audioTimer';
import ExerciseModal from './ExerciseModal';
import PlateCalculator from './PlateCalculator';
import MusicBar from '../layout/MusicBar';

export default function ActiveSession({ profile, session, onExit }) {
  const [exIdx, setExIdx] = useState(0);
  const [setIdx, setSetIdx] = useState(0);
  const [weight, setWeight] = useState(0);
  const [reps, setReps] = useState(8);
  const [target, setTarget] = useState(null);
  const [rest, setRest] = useState(0);
  const [done, setDone] = useState([]);
  const [info, setInfo] = useState(false);
  const [plates, setPlates] = useState(false);
  const startedAt = useRef(Date.now());

  const ex = session.exercises[exIdx];
  const totalSets = Math.max(1, ex.sets + (session.setDelta || 0));
  const factor = session.loadFactor || 1;

  useEffect(() => {
    window.__apexSessionActive = true;
    acquireWakeLock();
    return () => { window.__apexSessionActive = false; releaseWakeLock(); };
  }, []);

  // Rappel de la dernière performance + cible de double progression
  useEffect(() => {
    let alive = true;
    (async () => {
      const last = await db.logs.where('exerciseId').equals(ex.id).filter((l) => l.profileId === profile.id).reverse().sortBy('date');
      const lastSets = last.length ? last[0].sets : null;
      const t = nextTarget(lastSets, ex.reps, ex.inc);
      if (!alive) return;
      setTarget({ ...t, last: lastSets });
      setWeight(Math.round(t.weight * factor * 2) / 2);
      setReps(t.reps);
    })();
    return () => { alive = false; };
  }, [exIdx]); // eslint-disable-line

  useEffect(() => {
    if (rest <= 0) return;
    const t = setTimeout(() => {
      if (rest === 1) restEndBeep();
      setRest((r) => r - 1);
    }, 1000);
    return () => clearTimeout(t);
  }, [rest]);

  const validate = () => {
    initAudio(); haptic(40);
    const sets = [...(done[exIdx] || []), { weight, reps }];
    const nd = [...done]; nd[exIdx] = sets; setDone(nd);
    if (setIdx + 1 < totalSets) { setSetIdx(setIdx + 1); setRest(ex.rest); }
    else finishExercise(nd);
  };

  const finishExercise = async (nd) => {
    await db.logs.add({ profileId: profile.id, exerciseId: ex.id, name: ex.name, date: todayStr(), ts: Date.now(), sets: nd[exIdx] });
    if (exIdx + 1 < session.exercises.length) { setExIdx(exIdx + 1); setSetIdx(0); setRest(ex.rest); }
    else endSession(nd);
  };

  const endSession = async (nd = done) => {
    await db.workouts.add({ profileId: profile.id, date: todayStr(), name: session.name, durationMin: Math.round((Date.now() - startedAt.current) / 60000),
      volume: nd.flat().filter(Boolean).reduce((a, s) => a + s.weight * s.reps, 0) });
    haptic([100, 50, 100, 50, 300]);
    onExit();
  };

  const Stepper = ({ value, set, step, label }) => (
    <div className="flex-1 card text-center">
      <p className="text-xs text-zinc-400">{label}</p>
      <div className="flex items-center justify-between mt-1">
        <button className="btn btn-ghost !px-5 text-2xl" onClick={() => { set(Math.max(0, +(value - step).toFixed(2))); haptic(10); }}>−</button>
        <span className="text-3xl font-black">{value}</span>
        <button className="btn btn-ghost !px-5 text-2xl" onClick={() => { set(+(value + step).toFixed(2)); haptic(10); }}>+</button>
      </div>
    </div>
  );

  return (
    <div className="h-full flex flex-col pt-safe px-4 pb-safe">
      <header className="flex items-center justify-between py-3">
        <button onClick={() => window.confirm('Quitter la séance ?') && onExit()} className="p-2" aria-label="Quitter"><X /></button>
        <div className="text-center">
          <p className="text-xs text-zinc-400">{session.name} • {session.mode || 'Normal'}</p>
          <p className="text-sm">Exercice {exIdx + 1}/{session.exercises.length}</p>
        </div>
        <button onClick={() => setInfo(true)} className="p-2" aria-label="Fiche technique"><Info /></button>
      </header>

      {/* Zone haute : contexte */}
      <section className="flex-1 overflow-y-auto space-y-3">
        <h2 className="text-2xl font-black">{ex.name}</h2>
        <p className="text-apex">Série {setIdx + 1}/{totalSets} • Cible {ex.reps}-{ex.reps} reps</p>
        {target && (
          <div className="card text-sm">
            <p className="text-zinc-400">Dernière perf : {target.last ? target.last.map((s) => `${s.weight}kg×${s.reps}`).join(' • ') : 'aucune'}</p>
            <p className="mt-1">Objectif : <b>{target.weight} kg × {target.reps}</b> ({target.note})</p>
          </div>
        )}
        {done[exIdx]?.length > 0 && <p className="text-sm text-zinc-400">Validé : {done[exIdx].map((s) => `${s.weight}×${s.reps}`).join(' • ')}</p>}
        {plates && <PlateCalculator initial={weight} />}
      </section>

      {/* Zone de pouce : tiers inférieur */}
      <MusicBar compact />
      <section className="space-y-3 pt-2 pb-3 mt-auto">
        {rest > 0 && (
          <div className="card flex items-center justify-between border-apex">
            <span className="flex items-center gap-2"><Timer className="text-apex" /> Repos</span>
            <span className="text-3xl font-black tabular-nums">{Math.floor(rest / 60)}:{String(rest % 60).padStart(2, '0')}</span>
            <button className="btn btn-ghost !py-2" onClick={() => setRest(0)}>Passer</button>
          </div>
        )}
        <div className="flex gap-2">
          <Stepper value={weight} set={setWeight} step={ex.inc || 1} label="Charge (kg)" />
          <Stepper value={reps} set={setReps} step={1} label="Reps" />
        </div>
        <div className="flex gap-2">
          <button className="btn btn-ghost" onClick={() => setPlates(!plates)} aria-label="Disques"><Calculator /></button>
          <button className="btn btn-primary flex-1 text-xl flex items-center justify-center gap-2" onClick={validate}><Check /> Valider la série</button>
        </div>
        <button className="w-full text-xs text-zinc-500 py-1" onClick={() => finishExercise(done.length > exIdx ? done : [...done])}>Passer à l'exercice suivant</button>
      </section>
      {info && <ExerciseModal exerciseId={ex.id} onClose={() => setInfo(false)} />}
    </div>
  );
}
