import { useState } from 'react';
import { db } from '../../db/database';
import { computeMacros, generateProgram } from '../../utils/coachEngine';

const steps = ['Identité', 'Objectif', 'Entraînement', 'Nutrition'];

export default function OnboardingWizard({ onDone, onCancel }) {
  const [i, setI] = useState(0);
  const [f, setF] = useState({
    name: '', sex: 'M', age: 22, height: 175, weight: 70, activity: 'mid', goal: 'maintain',
    level: 'beginner', place: 'gym', daysPerWeek: 3, constraints: [], ramadan: false, budget: 40, halal: true
  });
  const set = (k, v) => setF((p) => ({ ...p, [k]: v }));
  const toggleC = (c) => set('constraints', f.constraints.includes(c) ? f.constraints.filter((x) => x !== c) : [...f.constraints, c]);
  const Num = ({ k, label, step = 1 }) => (
    <label className="block text-sm text-zinc-400">{label}
      <input className="input mt-1" type="number" inputMode="decimal" step={step} value={f[k]} onChange={(e) => set(k, Number(e.target.value))} />
    </label>
  );
  const Choice = ({ k, opts }) => (
    <div className="grid grid-cols-2 gap-2">
      {opts.map(([v, l]) => (
        <button key={v} onClick={() => set(k, v)} className={`btn ${f[k] === v ? 'btn-primary' : 'btn-ghost'}`}>{l}</button>
      ))}
    </div>
  );

  const finish = async () => {
    const id = await db.profiles.add({
      ...f, name: f.name.trim() || 'Athlète', createdAt: Date.now(),
      program: generateProgram(f), macros: computeMacros(f), photos: [], baseRhr: null, baseHrv: null
    });
    onDone(id);
  };

  return (
    <div className="h-full flex flex-col pt-safe px-4 pb-safe">
      <header className="py-4">
        <h1 className="text-2xl font-black text-apex">APEX COACH OS</h1>
        <p className="text-zinc-400 text-sm">Étape {i + 1}/{steps.length} : {steps[i]}</p>
      </header>
      <div className="flex-1 overflow-y-auto space-y-4">
        {i === 0 && (<>
          <label className="block text-sm text-zinc-400">Prénom
            <input className="input mt-1" value={f.name} onChange={(e) => set('name', e.target.value)} />
          </label>
          <Choice k="sex" opts={[['M', 'Homme'], ['F', 'Femme']]} />
          <div className="grid grid-cols-3 gap-2"><Num k="age" label="Âge" /><Num k="height" label="Taille (cm)" /><Num k="weight" label="Poids (kg)" step="0.1" /></div>
        </>)}
        {i === 1 && (<>
          <p className="text-sm text-zinc-400">Objectif</p>
          <Choice k="goal" opts={[['cut', 'Sèche'], ['maintain', 'Maintien'], ['bulk', 'Prise de masse'], ['recomp', 'Recomposition']]} />
          <p className="text-sm text-zinc-400">Activité quotidienne</p>
          <Choice k="activity" opts={[['low', 'Faible'], ['mid', 'Modérée'], ['high', 'Élevée']]} />
        </>)}
        {i === 2 && (<>
          <p className="text-sm text-zinc-400">Niveau</p>
          <Choice k="level" opts={[['beginner', 'Débutant'], ['intermediate', 'Intermédiaire']]} />
          <p className="text-sm text-zinc-400">Lieu</p>
          <Choice k="place" opts={[['gym', 'Salle'], ['home', 'Maison']]} />
          <p className="text-sm text-zinc-400">Séances par semaine</p>
          <Choice k="daysPerWeek" opts={[[3, '3 jours'], [4, '4 jours']]} />
          <p className="text-sm text-zinc-400">Blessures / contraintes</p>
          <div className="grid grid-cols-3 gap-2">
            {[['knee', 'Genou'], ['shoulder', 'Épaule'], ['back', 'Dos']].map(([v, l]) => (
              <button key={v} onClick={() => toggleC(v)} className={`btn ${f.constraints.includes(v) ? 'btn-primary' : 'btn-ghost'}`}>{l}</button>
            ))}
          </div>
        </>)}
        {i === 3 && (<>
          <div className="card flex items-center justify-between"><span>Régime 100 % Halal</span><input type="checkbox" checked={f.halal} onChange={(e) => set('halal', e.target.checked)} className="w-6 h-6" /></div>
          <div className="card flex items-center justify-between"><span>Mode Ramadan</span><input type="checkbox" checked={f.ramadan} onChange={(e) => set('ramadan', e.target.checked)} className="w-6 h-6" /></div>
          <Num k="budget" label="Budget courses hebdo (€)" />
        </>)}
      </div>
      <div className="py-3 grid grid-cols-2 gap-2">
        {i > 0 ? <button className="btn btn-ghost" onClick={() => setI(i - 1)}>Retour</button>
          : onCancel ? <button className="btn btn-ghost" onClick={onCancel}>Annuler</button> : <span />}
        {i < steps.length - 1
          ? <button className="btn btn-primary" onClick={() => setI(i + 1)}>Suivant</button>
          : <button className="btn btn-primary" onClick={finish}>Créer mon profil</button>}
      </div>
    </div>
  );
}
