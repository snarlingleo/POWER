import { X } from 'lucide-react';
import { EXERCISES } from '../../db/seedData';

export default function ExerciseModal({ exerciseId, onClose }) {
  const ex = EXERCISES.find((e) => e.id === exerciseId);
  if (!ex) return null;
  return (
    <div className="fixed inset-0 z-50 bg-black/90 flex items-end" onClick={onClose}>
      <div className="w-full bg-card border-t border-line rounded-t-3xl p-5 pb-safe max-h-[85%] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        <div className="flex justify-between items-start">
          <h2 className="text-xl font-black">{ex.name}</h2>
          <button onClick={onClose} aria-label="Fermer" className="p-2"><X /></button>
        </div>
        <p className="text-apex text-sm mt-1">{ex.muscles.join(' • ')}</p>
        <h3 className="mt-4 font-bold">3 règles d'or</h3>
        <ol className="list-decimal ml-5 mt-1 space-y-1 text-zinc-300">{ex.rules.map((r) => <li key={r}>{r}</li>)}</ol>
        <h3 className="mt-4 font-bold">Variantes</h3>
        <ul className="mt-1 space-y-1 text-zinc-300 text-sm">
          {Object.entries(ex.variants).map(([k, v]) => (
            <li key={k}><span className="text-zinc-500">{{ beginner: 'Débutant', intermediate: 'Intermédiaire', knee: 'Genou sensible', shoulder: 'Épaule sensible', back: 'Dos sensible' }[k]} :</span> {v}</li>
          ))}
        </ul>
        <div className="mt-4 p-3 rounded-xl bg-black border border-line text-sm">
          <b>Machine prise ?</b> Substituez par : <span className="text-apex">{ex.machine}</span>
        </div>
      </div>
    </div>
  );
}
