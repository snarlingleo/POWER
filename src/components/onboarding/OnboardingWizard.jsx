import React, { useState } from 'react';
import { db } from '../../db/database';
import { generateProgramForProfile } from '../../utils/coachEngine';
import { ShieldCheck, ArrowRight } from 'lucide-react';

export default function OnboardingWizard({ onComplete }) {
  const [form, setForm] = useState({
    name: '',
    sex: 'M',
    age: 22,
    height: 178,
    weight: 74,
    goal: 'recomp',
    level: 'Débutant',
    location: 'gym',
    daysPerWeek: 3,
    ramadanMode: false
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;

    // Désactiver les anciens profils
    const existing = await db.profiles.toArray();
    for (const p of existing) {
      await db.profiles.update(p.id, { isActive: false });
    }

    const profileId = await db.profiles.add({
      ...form,
      isActive: true,
      halalStrict: true,
      createdAt: new Date().toISOString()
    });

    const exercises = await db.exercises.toArray();
    const program = generateProgramForProfile(form, exercises);

    for (const session of program) {
      await db.workouts.add({
        profileId,
        dayIndex: session.dayIndex,
        name: session.name,
        exercises: session.exercises
      });
    }

    onComplete();
  };

  return (
    <div className="min-h-screen bg-black text-white p-6 flex flex-col justify-between max-w-lg mx-auto">
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold mb-4">
          <ShieldCheck className="w-4 h-4" /> 100 % LOCAL • HORS-LIGNE • HALAL STRICT
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight mb-2">APEX COACH OS</h1>
        <p className="text-zinc-400 text-sm mb-6">
          Configure ton profil athlète. Toutes tes données restent chiffrées localement sur ton iPhone.
        </p>

        <form id="onboarding-form" onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs text-zinc-400 uppercase mb-1">Prénom / Profil</label>
            <input
              type="text"
              required
              placeholder="Ex: Rayan"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 text-white focus:border-emerald-500 outline-none"
            />
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-xs text-zinc-400 mb-1">Âge</label>
              <input
                type="number"
                value={form.age}
                onChange={(e) => setForm({ ...form, age: Number(e.target.value) })}
                className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-3 text-center font-bold"
              />
            </div>
            <div>
              <label className="block text-xs text-zinc-400 mb-1">Taille (cm)</label>
              <input
                type="number"
                value={form.height}
                onChange={(e) => setForm({ ...form, height: Number(e.target.value) })}
                className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-3 text-center font-bold"
              />
            </div>
            <div>
              <label className="block text-xs text-zinc-400 mb-1">Poids (kg)</label>
              <input
                type="number"
                value={form.weight}
                onChange={(e) => setForm({ ...form, weight: Number(e.target.value) })}
                className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-3 text-center font-bold"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs text-zinc-400 uppercase mb-1">Objectif Principal</label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'cut', label: 'Sèche' },
                { id: 'recomp', label: 'Recomp' },
                { id: 'bulk', label: 'Masse' }
              ].map((g) => (
                <button
                  type="button"
                  key={g.id}
                  onClick={() => setForm({ ...form, goal: g.id })}
                  className={`py-3 rounded-xl font-semibold text-sm border ${
                    form.goal === g.id
                      ? 'bg-emerald-500 text-black border-emerald-500'
                      : 'bg-zinc-900 text-zinc-300 border-zinc-800'
                  }`}
                >
                  {g.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-zinc-400 uppercase mb-1">Lieu</label>
              <select
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
                className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-3 text-sm"
              >
                <option value="gym">Salle de Sport</option>
                <option value="home">Maison / Sans matériel</option>
              </select>
            </div>
            <div>
              <label className="block text-xs text-zinc-400 uppercase mb-1">Séances / sem</label>
              <select
                value={form.daysPerWeek}
                onChange={(e) => setForm({ ...form, daysPerWeek: Number(e.target.value) })}
                className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-3 text-sm"
              >
                <option value={3}>3 jours (Full Body)</option>
                <option value={4}>4 jours (Haut / Bas)</option>
              </select>
            </div>
          </div>
        </form>
      </div>

      <button
        type="submit"
        form="onboarding-form"
        className="w-full mt-6 py-4 bg-emerald-500 hover:bg-emerald-400 text-black font-bold rounded-2xl flex items-center justify-center gap-2 text-base shadow-lg shadow-emerald-500/20"
      >
        Générer mon Système <ArrowRight className="w-5 h-5" />
      </button>
    </div>
  );
}
