import React, { useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db/database';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip } from 'recharts';
import { Trophy, TrendingUp } from 'lucide-react';

export default function GymPage({ profile }) {
  const logs = useLiveQuery(
    () => db.logs.where({ profileId: profile.id }).toArray(),
    [profile.id]
  );
  const exercises = useLiveQuery(() => db.exercises.toArray(), []);
  const [selectedExId, setSelectedExId] = useState('ex_bench_db');

  const filteredLogs = (logs || []).filter((l) => l.exerciseId === selectedExId);

  // Calcul 1RM estimé (Formule d'Epley : Poids * (1 + Reps/30))
  const chartData = filteredLogs.map((l) => ({
    date: l.date.slice(5),
    e1rm: Math.round(l.weight * (1 + l.reps / 30))
  }));

  const best1RM = chartData.reduce((max, d) => Math.max(max, d.e1rm), 0);

  return (
    <div className="space-y-4 pb-24">
      <h1 className="text-2xl font-black">Progression & Records</h1>

      <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-4 space-y-4">
        <div>
          <label className="text-xs text-zinc-400 uppercase font-semibold">Exercice suivi</label>
          <select
            value={selectedExId}
            onChange={(e) => setSelectedExId(e.target.value)}
            className="w-full mt-1 bg-black border border-zinc-800 rounded-xl px-3.5 py-3 text-sm font-bold"
          >
            {(exercises || []).map((ex) => (
              <option key={ex.id} value={ex.id}>
                {ex.name}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center justify-between bg-black border border-zinc-800 rounded-2xl p-4">
          <div className="flex items-center gap-3">
            <Trophy className="w-6 h-6 text-amber-400" />
            <div>
              <p className="text-xs text-zinc-400">Record 1RM Estimé</p>
              <p className="text-xl font-black text-white">{best1RM} kg</p>
            </div>
          </div>
          <TrendingUp className="w-5 h-5 text-emerald-400" />
        </div>

        <div className="h-52 w-full pt-2">
          {chartData.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <XAxis dataKey="date" stroke="#71717A" fontSize={11} />
                <YAxis stroke="#71717A" fontSize={11} domain={['auto', 'auto']} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#18181B', border: '1px solid #27272A', borderRadius: '12px' }}
                />
                <Line
                  type="monotone"
                  dataKey="e1rm"
                  stroke="#10B981"
                  strokeWidth={3}
                  dot={{ fill: '#10B981', r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-full flex items-center justify-center text-xs text-zinc-500">
              Valide ta première série sur cet exercice pour afficher ta courbe.
            </div>
          )}
        </div>
      </div>

      {/* HISTORIQUE RÉCENT */}
      <div className="space-y-2">
        <h3 className="font-bold text-sm text-zinc-300">Dernières Séries Enregistrées</h3>
        {(logs || [])
          .slice(-8)
          .reverse()
          .map((log) => (
            <div
              key={log.id}
              className="bg-zinc-900 border border-zinc-800 rounded-2xl px-4 py-3 flex justify-between items-center text-sm"
            >
              <div>
                <p className="font-bold">{log.exerciseName}</p>
                <p className="text-[11px] text-zinc-400">{log.date}</p>
              </div>
              <span className="font-black text-emerald-400">
                {log.weight} kg × {log.reps}
              </span>
            </div>
          ))}
      </div>
    </div>
  );
}
