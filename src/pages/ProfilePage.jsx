import { useRef, useState } from 'react';
import { Download, Upload, Watch, Camera, UserPlus } from 'lucide-react';
import { db } from '../db/database';
import { exportAll, importAll, fileToDataURL } from '../utils/backupManager';
import { importZeppFile } from '../utils/zeppParser';
import { computeMacros } from '../utils/coachEngine';

export default function ProfilePage({ profile, profiles, switchProfile, addProfile }) {
  const [msg, setMsg] = useState('');
  const zepp = useRef(); const imp = useRef(); const photo = useRef();

  const run = async (fn, ok) => { try { const r = await fn(); setMsg(typeof ok === 'function' ? ok(r) : ok); } catch (e) { setMsg(`Erreur : ${e.message}`); } };
  const shortcutUrl = `${location.origin}${location.pathname}?sleep=7.2&rhr=58&hrv=45&steps=8000`;
  const recalc = () => db.profiles.update(profile.id, { macros: computeMacros(profile) });

  return (
    <div className="space-y-4 py-4">
      <h1 className="text-2xl font-black">Profil</h1>

      <section className="card space-y-2">
        <h3 className="font-bold">Profils</h3>
        <select className="input" value={profile.id} onChange={(e) => switchProfile(Number(e.target.value))}>{profiles.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</select>
        <button className="btn btn-ghost w-full flex items-center justify-center gap-2" onClick={addProfile}><UserPlus size={18} /> Nouveau profil</button>
        <button className="btn btn-ghost w-full" onClick={recalc}>Recalculer mes macros</button>
        <p className="text-xs text-zinc-400">{profile.macros.kcal} kcal • P {profile.macros.prot} • G {profile.macros.carb} • L {profile.macros.fat}</p>
      </section>

      <section className="card space-y-2">
        <h3 className="font-bold flex items-center gap-2"><Watch size={18} className="text-apex" /> Amazfit Bip Max</h3>
        <p className="text-xs text-zinc-400">Exportez vos données depuis Zepp (CSV/JSON) ou utilisez un Raccourci iOS qui ouvre cette URL :</p>
        <code className="block text-[11px] break-all bg-black p-2 rounded-lg border border-line">{shortcutUrl}</code>
        <input ref={zepp} type="file" accept=".csv,.json" hidden onChange={(e) => e.target.files && run(() => importZeppFile(e.target.files, profile.id), (n) => `${n} jour(s) importé(s)`)} />
        <button className="btn btn-ghost w-full" onClick={() => zepp.current.click()}>Importer un fichier Zepp</button>
        <div className="grid grid-cols-2 gap-2">
          {[['baseRhr', 'FC repos de base'], ['baseHrv', 'HRV de base']].map(([k, l]) => (
            <label key={k} className="text-xs text-zinc-400">{l}
              <input className="input mt-1" type="number" inputMode="numeric" defaultValue={profile[k] ?? ''} onBlur={(e) => db.profiles.update(profile.id, { [k]: Number(e.target.value) || null })} /></label>
          ))}
        </div>
      </section>

      <section className="card space-y-2">
        <h3 className="font-bold">Photos de progression</h3>
        <input ref={photo} type="file" accept="image/*" hidden onChange={async (e) => { const f = e.target.files; if (f) await db.profiles.update(profile.id, { photos: [...(profile.photos || []), { date: new Date().toISOString().slice(0, 10), data: await fileToDataURL(f) }] }); }} />
        <button className="btn btn-ghost w-full flex items-center justify-center gap-2" onClick={() => photo.current.click()}><Camera size={18} /> Ajouter une photo</button>
        <div className="grid grid-cols-3 gap-2">{(profile.photos || []).map((p, i) => <img key={i} src={p.data} alt={p.date} className="rounded-lg aspect-square object-cover" />)}</div>
      </section>

      <section className="card space-y-2">
        <h3 className="font-bold">Sauvegarde</h3>
        <button className="btn btn-primary w-full flex items-center justify-center gap-2" onClick={() => run(exportAll, 'Export terminé : enregistrez le fichier dans iCloud Drive.')}><Download size={18} /> Exporter (.json)</button>
        <input ref={imp} type="file" accept=".json" hidden onChange={(e) => e.target.files && window.confirm('Remplacer toutes les données locales ?') && run(() => importAll(e.target.files), 'Import terminé : rechargez l\'application.')} />
        <button className="btn btn-ghost w-full flex items-center justify-center gap-2" onClick={() => imp.current.click()}><Upload size={18} /> Importer (.json)</button>
        {msg && <p className="text-sm text-apex">{msg}</p>}
      </section>
    </div>
  );
}
