// Synthesized keypress "thock": no audio file, no download. Off unless <html data-sound="on">.
let ctx: AudioContext | null = null;

export function soundEnabled(): boolean {
  return typeof document !== "undefined" && document.documentElement.dataset.sound === "on";
}

export function setSound(on: boolean) {
  document.documentElement.dataset.sound = on ? "on" : "off";
  try {
    localStorage.setItem("tasta-sound", on ? "on" : "off");
  } catch {}
  listeners.forEach((cb) => cb());
  if (on) thock(true);
}

export function thock(force = false) {
  if (!force && !soundEnabled()) return;
  try {
    ctx ??= new AudioContext();
    if (ctx.state === "suspended") void ctx.resume();
    const t = ctx.currentTime;

    // Low thump.
    const osc = ctx.createOscillator();
    const oscGain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(190, t);
    osc.frequency.exponentialRampToValueAtTime(70, t + 0.07);
    oscGain.gain.setValueAtTime(0.35, t);
    oscGain.gain.exponentialRampToValueAtTime(0.001, t + 0.09);
    osc.connect(oscGain).connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.1);

    // Short filtered noise click.
    const len = Math.floor(ctx.sampleRate * 0.04);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len) ** 2;
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 1800;
    const nGain = ctx.createGain();
    nGain.gain.value = 0.25;
    src.connect(lp).connect(nGain).connect(ctx.destination);
    src.start(t);
  } catch {}
}

// Tiny store for React (useSyncExternalStore) so no setState-in-effect is needed.
const listeners = new Set<() => void>();
export function subscribeSound(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}
export function getSoundSnapshot(): boolean {
  if (typeof document === "undefined") return false;
  if (!document.documentElement.dataset.sound) {
    let stored: string | null = null;
    try {
      stored = localStorage.getItem("tasta-sound");
    } catch {}
    document.documentElement.dataset.sound = stored === "on" ? "on" : "off";
  }
  return document.documentElement.dataset.sound === "on";
}
export const getServerSoundSnapshot = () => false;
