import React, { useState, useEffect } from 'react';
import { db } from '../../db/database';
import { getNextTarget } from '../../utils/coachEngine';
import {
  playRestEndChime,
  triggerHaptic,
  requestWakeLock,
  releaseWakeLock
} from '../../utils/audioTimer';
import MusicBar from '../layout/MusicBar';
import PlateCalculator from './PlateCalculator';
import ExerciseModal from './ExerciseModal';
import {
  Check,
  Timer,
  Info,
  Disc,
  ChevronRight,
  X,
  Plus,
  Minus,
  Trophy
} from 'lucide-react';

export default function ActiveSession({ profile, workout, onFinish }) {
  const [exercises, setExercises] = useState(workout.exercises || []);
  const [currentExIndex, setCurrentExIndex] = useState(0);
  const [completedSets, setCompletedSets] = useState([]);
  const [weight, setWeight] = useState(12);
  const [reps, setReps] = useState(10);
  const [targetInfo, setTargetInfo] = useState(null);

  // Chrono de repos
  const [restSeconds, setRestSeconds] = useState(0);
  const [isResting, setIsResting] = useState(false);

  // Modales
  const [showPlates, setShowPlates] = useState(false);
  const [showExModal, setShowExModal] = useState(false);

  const currentEx = exercises[currentExIndex];

  useEffect(() => {
    requestWakeLock();
    return () => releaseWakeLock();
  }, []);

  // Charger l'historique pour la double progression à chaque changement d'exercice
  useEffect(() => {
    async function loadProgression() {
      if (!currentEx) return;
      const pastLogs = await db.logs
        .where({ profileId: profile.id, exerciseId: currentEx.id })
        .toArray();
      const target = getNextTarget(currentEx, pastLogs);
      setTargetInfo(target);
      setWeight(target.suggestedWeight);
      setReps(target.suggestedReps);
    }
    loadProgression();
  }, [currentExIndex, currentEx, profile.id]);

  // Décompte chrono
  useEffect(() => {
    if (!isResting) return;
    if (restSeconds <= 0) {
      setIsResting(false);
      playRestEndChime();
      return;
    }
    const timer = setInterval(() => {
      setRestSeconds((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [isResting, restSeconds]);

  const handleValidateSet = async () => {
    triggerHaptic([50, 30, 50]);
    const today = new Date().toISOString().slice(0, 10);

    await db.logs.add({
      profileId: profile.id,
      exerciseId: currentEx.id,
      exerciseName: currentEx.displayName || currentEx.name,
      date: today,
      weight,
      reps,
      rpe: 8
    });

    const newSet = { exIndex: currentExIndex, weight, reps };
    const updatedSets = [...completedSets, newSet];
    setCompletedSets(updatedSets);

    // Démarrer le repos automatiquement
    setRestSeconds(currentEx.restSec || 90);
    setIsResting(true);
  };

  const handleNextExercise = () => {
    triggerHaptic(30);
    setIsResting(false);
    if (currentExIndex < exercises.length - 1) {
      setCurrentExIndex(currentExIndex + 1);
    } else {
      onFinish();
    }
  };

  const handleSubstitute = (newName) => {
    const updated = [...exercises];
    updated[currentExIndex] = { ...currentEx, displayName: newName };
    setExercises(updated);
    setShowExModal(false);
  };

  const setsDoneForCurrent = completedSets.filter((s) => s.exIndex === currentExIndex).length;

  return (
    <div className="fixed inset-0 z-50 bg-black text-white flex flex-col justify-between p-4 pt-safe-top pb-safe-bottom max-w-lg mx-auto">
      {/* HEADER HAUT */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <button
            onClick={onFinish}
            className="p-2.5 bg-zinc-900 border border-zinc-800 rounded-xl text-zinc-400"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="text-center">
            <span className="text-[11px] font-bold text-emerald-400 uppercase tracking-wider">
              Exercice {currentExIndex + 1} / {exercises.length}
            </span>
            <p className="text-xs text-zinc-400">{workout.name}</p>
          </div>
          <button
            onClick={() => setShowPlates(true)}
            className="p-2.5 bg-zinc-900 border border-zinc-800 rounded-xl text-emerald-400"
          >
            <Disc className="w-5 h-5" />
          </button>
        </div>

        <MusicBar />

        {/* CARTE EXERCICE ACTIF */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-5 mt-2">
          <div className="flex justify-between items-start gap-2">
            <div>
              <span className="text-xs text-zinc-400 uppercase font-semibold">
                {currentEx.muscleGroup} • Série {setsDoneForCurrent + 1} / {currentEx.defaultSets}
              </span>
              <h2 className="text-2xl font-extrabold mt-1 leading-tight">
                {currentEx.displayName || currentEx.name}
              </h2>
            </div>
            <button
              onClick={() => setShowExModal(true)}
              className="p-2.5 bg-zinc-800 rounded-xl text-zinc-300 shrink-0"
            >
              <Info className="w-5 h-5" />
            </button>
          </div>

          {targetInfo && (
            <div className="mt-3 px-3 py-2 bg-emerald-500/10 border border-emerald-500/25 rounded-xl flex items-center gap-2 text-xs text-emerald-300">
              <Trophy className="w-4 h-4 shrink-0" />
              <span>{targetInfo.tip}</span>
            </div>
          )}

          {/* Historique des séries validées sur cet exo */}
          {setsDoneForCurrent > 0 && (
            <div className="flex flex-wrap gap-2 mt-4">
              {completedSets
                .filter((s) => s.exIndex === currentExIndex)
                .map((s, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 bg-zinc-800 rounded-lg text-xs font-bold text-emerald-400"
                  >
                    S{i + 1}: {s.weight}kg × {s.reps}
                  </span>
                ))}
            </div>
          )}
        </div>
      </div>

      {/* ZONE DE POUCE (TIERS INFÉRIEUR DE L'ÉCRAN) */}
      <div className="space-y-3">
        {/* CHRONO DE REPOS ACTIF */}
        {isResting && (
          <div className="bg-emerald-500/15 border border-emerald-500/40 rounded-2xl p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Timer className="w-6 h-6 text-emerald-400 animate-spin" />
              <div>
                <p className="text-xs text-emerald-300 uppercase font-bold">Repos en cours</p>
                <p className="text-2xl font-black text-white">
                  {Math.floor(restSeconds / 60)}:
                  {String(restSeconds % 60).padStart(2, '0')}
                </p>
              </div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setRestSeconds((s) => s + 30)}
                className="px-3 py-2 bg-zinc-900 rounded-xl text-xs font-bold"
              >
                +30s
              </button>
              <button
                onClick={() => setIsResting(false)}
                className="px-3 py-2 bg-emerald-500 text-black rounded-xl text-xs font-bold"
              >
                Passer
              </button>
            </div>
          </div>
        )}

        {/* CONTRÔLES POIDS & REPS GÉANTS */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-3">
            <p className="text-[11px] text-zinc-400 uppercase text-center mb-1">Charge (kg)</p>
            <div className="flex items-center justify-between">
              <button
                onClick={() => setWeight((w) => Math.max(0, w - 1))}
                className="w-11 h-11 bg-zinc-800 rounded-xl flex items-center justify-center active:scale-95"
              >
                <Minus className="w-5 h-5" />
              </button>
              <span className="text-2xl font-black">{weight}</span>
              <button
                onClick={() => setWeight((w) => w + 1)}
                className="w-11 h-11 bg-zinc-800 rounded-xl flex items-center justify-center active:scale-95"
              >
                <Plus className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-3">
            <p className="text-[11px] text-zinc-400 uppercase text-center mb-1">Répétitions</p>
            <div className="flex items-center justify-between">
              <button
                onClick={() => setReps((r) => Math.max(1, r - 1))}
                className="w-11 h-11 bg-zinc-800 rounded-xl flex items-center justify-center active:scale-95"
              >
                <Minus className="w-5 h-5" />
              </button>
              <span className="text-2xl font-black">{reps}</span>
              <button
                onClick={() => setReps((r) => r + 1)}
                className="w-11 h-11 bg-zinc-800 rounded-xl flex items-center justify-center active:scale-95"
              >
                <Plus className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* BOUTONS D'ACTION PRINCIPAUX */}
        <div className="grid grid-cols-3 gap-3">
          <button
            onClick={handleValidateSet}
            className="col-span-2 py-4 bg-emerald-500 hover:bg-emerald-400 active:scale-[0.98] text-black font-black rounded-2xl flex items-center justify-center gap-2 text-base shadow-lg shadow-emerald-500/20"
          >
            <Check className="w-6 h-6 stroke-[3px]" /> VALIDER SÉRIE
          </button>
          <button
            onClick={handleNextExercise}
            className="col-span-1 py-4 bg-zinc-800 hover:bg-zinc-700 text-white font-bold rounded-2xl flex items-center justify-center gap-1 text-sm"
          >
            {currentExIndex === exercises.length - 1 ? 'Terminer' : 'Suivant'}
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {showPlates && (
        <PlateCalculator initialWeight={weight} onClose={() => setShowPlates(false)} />
      )}
      {showExModal && (
        <ExerciseModal
          exercise={currentEx}
          onSubstitute={handleSubstitute}
          onClose={() => setShowExModal(false)}
        />
      )}
    </div>
  );
}
