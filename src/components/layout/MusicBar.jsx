import { Music } from 'lucide-react';

// Schémas d'URL : ouvrent l'application si installée.
const APPS = [
  { name: 'Apple Music', url: 'music://' },
  { name: 'Spotify', url: 'spotify://' },
  { name: 'Deezer', url: 'deezer://' }
];

export default function MusicBar({ compact = false }) {
  return (
    <div className={`fixed inset-x-0 z-30 px-4 ${compact ? 'bottom-24' : 'bottom-[calc(4.5rem+env(safe-area-inset-bottom))]'}`}>
      <div className="flex items-center gap-2 bg-card border border-line rounded-full px-3 py-2">
        <Music size={16} className="text-apex shrink-0" />
        {APPS.map((a) => (
          <a key={a.name} href={a.url} className="flex-1 text-center text-xs py-1 rounded-full bg-black border border-line active:scale-95">{a.name}</a>
        ))}
      </div>
    </div>
  );
}
