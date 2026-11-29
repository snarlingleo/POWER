import React, { useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db/database';
import { adaptWorkoutToReadiness, calculateMacros } from '../utils/coachEngine';
import { Activity, Play, Watch, Flame, CheckCircle2 } from 'lucide-react';

export default function Dashboard({ profile, onStartSession }) {
  const today = new Date().toISOString().slice(0, 10);

  const workouts = useLiveQuery(
    () => db.workouts.where({ profileId: profile.id }).toArray(),
    [profile.id]
  );

  const todayReadiness = useLiveQuery(
    () => db.readiness.where({ profileId: profile.id, date: today }).first(),
    [profile.id, today]
  );

  const todayNutrition = useLiveQuery(
    () => db.nutrition.where({ profileId: profile.id, date: today }).first(),
    [profile.id, today]
  );

  const [selectedDay, setSelectedDay] = useState(0);

  const readinessScore = todayReadiness?.score || 84;
  const rawWorkout = workouts?.[selectedDay] || workouts?.[0];
  const adaptedWorkout = adaptWorkoutToReadiness(rawWorkout, readinessScore);
  const macros = calculateMacros(profile);

  return (
    <div className="space-y-4 pb-24">
      {/* HEADER BIENVENUE */}
      <div className="flex justify-between items-center">
        <div>
          <p className="text-xs text-zinc-400 uppercase font-semibold">APEX COACH OS</p>
          <h1 className="text-2xl font-black">Salut, {profile.name}</h1>
        </div>
        <div className="px-3 py-1.5 bg-zinc-900 border border-zinc-800 rounded-2xl flex items-center gap-2">
          <Watch className="w-4 h-4 text-emerald-400" />
          <span className="text-xs font-bold">Amazfit Sync</span>
        </div>
      </div>

      {/* CARTE SCORE DE FORME (READINESS) */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-5">
        <div className="flex justify-between items-center mb-3">
          <div className="flex items-center gap-2">
            <Activity className="w-5 h-5 text-emerald-400" />
            <span className="font-bold text-sm">Score de Forme Quotidien</span>
          </div>
          <span className="text-2xl font-black text-emerald-400">{readinessScore}/100</span>
        </div>

        <div className="grid grid-cols-3 gap-2 text-center bg-black border border-zinc-800 rounded-2xl p-3">
          <div>
            <p className="text-[11px] text-zinc-400">Sommeil</p>
            <p className="font-bold text-sm">{todayReadiness?.sleepHours || 7.6}h</p>
          </div>
          <div>
            <p className="text-[11px] text-zinc-400">FC Repos</p>
            <p className="font-bold text-sm">{todayReadiness?.rhr || 58} bpm</p>
          </div>
          <div>
            <p className="text-[11px] text-zinc-400">Pas Zepp</p>
            <p className="font-bold text-sm">{todayReadiness?.steps || 7450}</p>
          </div>
        </div>
      </div>

      {/* SÉANCE DU JOUR ADAPTÉE */}
      {adaptedWorkout && (
        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-5 space-y-4">
          <div className="flex justify-between items-center">
            <span className={`text-[11px] font-extrabold uppercase ${adaptedWorkout.statusColor}`}>
              {adaptedWorkout.statusBadge}
            </span>
            {workouts?.length > 1 && (
              <button
                onClick={() => setSelectedDay((d) => (d + 1) % workouts.length)}
                className="text-xs text-zinc-400 underline"
              >
                Alterner séance
              </button>
            )}
          </div>

          <div>
            <h2 className="text-xl font-extrabold">{adaptedWorkout.name}</h2>
            <p className="text-xs text-zinc-400 mt-0.5">
              {adaptedWorkout.exercises.length} exercices • ~45 min
            </p>
          </div>

          <div className="space-y-2">
            {adaptedWorkout.exercises.map((ex, i) => (
              <div
                key={i}
                className="flex items-center justify-between bg-black border border-zinc-800/80 px-3.5 py-2.5 rounded-xl text-sm"
              >
                <span className="font-medium">{ex.displayName || ex.name}</span>
                <span className="text-xs font-bold text-emerald-400">
                  {ex.defaultSets} × {ex.repRange[0]}-{ex.repRange[1]}
                </span>
              </div>
            ))}
          </div>

          <button
            onClick={() => onStartSession(adaptedWorkout)}
            className="w-full py-4 bg-emerald-500 hover:bg-emerald-400 text-black font-black rounded-2xl flex items-center justify-center gap-2 text-base shadow-lg shadow-emerald-500/20"
          >
            <Play className="w-5 h-5 fill-black" /> LANCER LA SÉANCE
          </button>
        </div>
      )}

      {/* APERÇU NUTRITION RAPIDE */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-emerald-500/15 rounded-2xl text-emerald-400">
            <Flame className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-zinc-400">Calories & Protéines</p>
            <p className="font-extrabold text-base">
              {todayNutrition?.kcal || 0} / {macros.kcal} kcal
            </p>
          </div>
        </div>
        <div className="text-right">
          <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-400">
            <CheckCircle2 className="w-4 h-4" /> 100% Halal
          </span>
          <p className="text-xs text-zinc-400">
            {todayNutrition?.protein || 0}g / {macros.protein}g prot
          </p>
        </div>
      </div>
    </div>
  );
}
