import React from 'react';
import { Music, ExternalLink } from 'lucide-react';

export default function MusicBar() {
  return (
    <div className="flex items-center justify-between bg-zinc-900/90 border border-zinc-800 rounded-2xl px-3.5 py-2 mb-3">
      <div className="flex items-center gap-2 text-xs text-zinc-400">
        <Music className="w-4 h-4 text-emerald-400 animate-pulse" />
        <span className="font-medium text-zinc-200">Audio Salle (Ducking actif)</span>
      </div>
      <div className="flex items-center gap-2">
        <a
          href="music://"
          className="px-2.5 py-1 bg-rose-500/15 text-rose-400 border border-rose-500/30 rounded-lg text-[11px] font-semibold flex items-center gap-1"
        >
          Apple Music <ExternalLink className="w-3 h-3" />
        </a>
        <a
          href="spotify://"
          className="px-2.5 py-1 bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 rounded-lg text-[11px] font-semibold flex items-center gap-1"
        >
          Spotify <ExternalLink className="w-3 h-3" />
        </a>
      </div>
    </div>
  );
}
