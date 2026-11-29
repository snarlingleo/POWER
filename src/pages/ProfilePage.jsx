import React, { useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db/database';
import { exportFullBackup, importFullBackup } from '../utils/backupManager';
import { parseZeppCSV } from '../utils/zeppParser';
import { Download, Upload, Watch, UserPlus, Check } from 'lucide-react';

export default function ProfilePage({ profile, onNewProfile }) {
  const allProfiles = useLiveQuery(() => db.profiles.toArray(), []);
  const [syncStatus, setSyncStatus] = useState('');

  const handleSwitchProfile = async (targetId) => {
    for (const p of allProfiles || []) {
      await db.profiles.update(p.id, { isActive: p.id === targetId });
    }
  };

  const handleZeppUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    try {
      const data = parseZeppCSV(text);
      const today = new Date().toISOString().slice(0, 10);
      await db.readiness.add({
        profileId: profile.id,
        date: today,
        ...data
      });
      setSyncStatus(`Amazfit synchronisée ! Score Readiness : ${data.score}/100`);
    } catch (err) {
      setSyncStatus('Erreur lecture CSV Zepp.');
    }
  };

  const handleRestoreJSON = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    await importFullBackup(file);
    window.location.reload();
  };

  return (
    <div className="space-y-5 pb-24">
      <h1 className="text-2xl font-black">Profil & Synchronisation</h1>

      {/* MULTI-PROFILS */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-4 space-y-3">
        <div className="flex justify-between items-center">
          <h3 className="font-bold text-sm">Profils Locaux</h3>
          <button
            onClick={onNewProfile}
            className="px-3 py-1.5 bg-emerald-500/15 text-emerald-400 rounded-xl text-xs font-bold flex items-center gap-1"
          >
            <UserPlus className="w-3.5 h-3.5" /> Nouveau
          </button>
        </div>

        {(allProfiles || []).map((p) => (
          <button
            key={p.id}
            onClick={() => handleSwitchProfile(p.id)}
            className={`w-full p-3 rounded-2xl border flex justify-between items-center ${
              p.id === profile.id
                ? 'bg-emerald-500/10 border-emerald-500 text-white'
                : 'bg-black border-zinc-800 text-zinc-400'
            }`}
          >
            <div className="text-left">
              <p className="font-bold text-sm">{p.name}</p>
              <p className="text-xs text-zinc-400">
                {p.weight} kg • Objectif {p.goal.toUpperCase()}
              </p>
            </div>
            {p.id === profile.id && <Check className="w-5 h-5 text-emerald-400" />}
          </button>
        ))}
      </div>

      {/* SYNC AMAZFIT BIP MAX / ZEPP */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-4 space-y-3">
        <div className="flex items-center gap-2">
          <Watch className="w-5 h-5 text-emerald-400" />
          <h3 className="font-bold text-sm">Amazfit Bip Max (Zepp / Raccourcis iOS)</h3>
        </div>
        <p className="text-xs text-zinc-400">
          Importe un export CSV Zepp ou utilise l'URL Raccourci iOS (<code>?sleep=7.5&rhr=58&steps=8000</code>).
        </p>
        <label className="block w-full py-3 bg-black border border-zinc-700 rounded-xl text-center text-xs font-bold cursor-pointer">
          Importer Fichier CSV Zepp
          <input type="file" accept=".csv" onChange={handleZeppUpload} className="hidden" />
        </label>
        {syncStatus && <p className="text-xs text-emerald-400 font-semibold">{syncStatus}</p>}
      </div>

      {/* SAUVEGARDE & RESTAURATION JSON */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-4 space-y-3">
        <h3 className="font-bold text-sm">Sauvegarde iCloud Drive / GitHub (.json)</h3>
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={exportFullBackup}
            className="py-3 bg-emerald-500 text-black font-bold rounded-xl text-xs flex items-center justify-center gap-1.5"
          >
            <Download className="w-4 h-4" /> Exporter JSON
          </button>
          <label className="py-3 bg-zinc-800 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 cursor-pointer">
            <Upload className="w-4 h-4" /> Restaurer JSON
            <input type="file" accept=".json" onChange={handleRestoreJSON} className="hidden" />
          </label>
        </div>
      </div>
    </div>
  );
}
