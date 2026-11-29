import React from 'react';
import { X, RefreshCw, CheckCircle2 } from 'lucide-react';

export default function ExerciseModal({ exercise, onSubstitute, onClose }) {
  if (!exercise) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-end justify-center p-4">
      <div className="bg-zinc-900 border border-zinc-800 rounded-3xl w-full max-w-lg p-5 pb-8 space-y-4">
        <div className="flex justify-between items-start">
          <div>
            <span className="text-xs font-semibold text-emerald-400 uppercase">
              {exercise.muscleGroup} • {exercise.equipment}
            </span>
            <h3 className="text-xl font-bold mt-0.5">{exercise.displayName || exercise.name}</h3>
          </div>
          <button onClick={onClose} className="p-2 bg-zinc-800 rounded-full">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="bg-black border border-zinc-800 rounded-2xl p-4 space-y-2.5">
          <p className="text-xs font-bold text-zinc-400 uppercase">3 Règles d'Or Exécution</p>
          {exercise.rules?.map((rule, idx) => (
            <div key={idx} className="flex items-start gap-2.5 text-sm text-zinc-200">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>{rule}</span>
            </div>
          ))}
        </div>

        <div className="space-y-2">
          <p className="text-xs font-bold text-zinc-400 uppercase">Machine prise ? Substitution rapide :</p>
          {exercise.altMachine && (
            <button
              onClick={() => onSubstitute(exercise.altMachine)}
              className="w-full py-3 px-4 bg-zinc-800 hover:bg-zinc-700 rounded-xl flex items-center justify-between text-sm font-medium"
            >
              <span>{exercise.altMachine}</span>
              <RefreshCw className="w-4 h-4 text-emerald-400" />
            </button>
          )}
          {exercise.altHome && (
            <button
              onClick={() => onSubstitute(exercise.altHome)}
              className="w-full py-3 px-4 bg-zinc-800 hover:bg-zinc-700 rounded-xl flex items-center justify-between text-sm font-medium"
            >
              <span>{exercise.altHome}</span>
              <RefreshCw className="w-4 h-4 text-emerald-400" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
