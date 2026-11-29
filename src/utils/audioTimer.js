let ctx;
let wakeLock = null;

// Note : iOS ne permet pas un vrai "ducking" depuis une PWA. Le mode 'ambient' mélange le son
// avec Apple Music / Spotify sans interrompre la lecture.
export function initAudio() {
  try {
    if (navigator.audioSession) navigator.audioSession.type = 'ambient';
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === 'suspended') ctx.resume();
  } catch (e) { /* silencieux */ }
}

export function restEndBeep() {
  initAudio();
  if (!ctx) return;
  const now = ctx.currentTime;
  [0, 0.25].forEach((delay) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = 180; // basse fréquence
    gain.gain.setValueAtTime(0.0001, now + delay);
    gain.gain.exponentialRampToValueAtTime(0.35, now + delay + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + delay + 0.2);
    osc.connect(gain).connect(ctx.destination);
    osc.start(now + delay);
    osc.stop(now + delay + 0.22);
  });
  haptic([200, 80, 200]);
}

export const haptic = (p = 30) => { if (navigator.vibrate) navigator.vibrate(p); };

export async function acquireWakeLock() {
  try {
    if ('wakeLock' in navigator) {
      wakeLock = await navigator.wakeLock.request('screen');
      wakeLock.addEventListener('release', () => { wakeLock = null; });
    }
  } catch (e) { /* refusé */ }
}

export async function releaseWakeLock() {
  try { await wakeLock?.release(); } catch (e) {}
  wakeLock = null;
}

document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible' && wakeLock === null && window.__apexSessionActive) acquireWakeLock();
});
