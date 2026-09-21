// Mechanical keyboard click: public/sfx/key-1.mp3 (user-supplied single key type), lazy-loaded; WebAudio synth as fallback.
// On by default; <html data-sound="off"> silences it.
let ctx: AudioContext | null = null;
let buffers: AudioBuffer[] = [];
let loading = false;
const SAMPLES = 1;

// Browsers refuse to start audio before a gesture, and creating a context earlier
// only logs a warning. Nothing plays until the visitor touches the page.
let gestured = false;
if (typeof window !== "undefined") {
  const arm = () => {
    gestured = true;
    void loadSamples();
  };
  window.addEventListener("pointerdown", arm, { once: true, passive: true });
  window.addEventListener("keydown", arm, { once: true });
}

export function soundEnabled(): boolean {
  return typeof document !== "undefined" && document.documentElement.dataset.sound !== "off";
}

function getCtx(): AudioContext | null {
  if (!gestured) return null;
  ctx ??= new AudioContext();
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}

async function loadSamples() {
  if (loading || buffers.length) return;
  const ac = getCtx();
  if (!ac) return;
  loading = true;
  const loaded = await Promise.all(
    Array.from({ length: SAMPLES }, (_, i) =>
      fetch(`/sfx/key-${i + 1}.mp3`)
        .then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(new Error(String(r.status)))))
        .then((b) => ac.decodeAudioData(b))
        .catch(() => null)
    )
  );
  buffers = loaded.filter((b): b is AudioBuffer => b !== null);
  loading = false;
}

export function setSound(on: boolean) {
  soundOn = on;
  document.documentElement.dataset.sound = on ? "on" : "off";
  try {
    localStorage.setItem("tasta-sound", on ? "on" : "off");
  } catch {}
  listeners.forEach((cb) => cb());
  if (on) {
    void loadSamples().then(() => thock(true));
  }
}

function synth(ac: AudioContext) {
  const t = ac.currentTime;
  const osc = ac.createOscillator();
  const g = ac.createGain();
  osc.type = "triangle";
  osc.frequency.setValueAtTime(2600, t);
  osc.frequency.exponentialRampToValueAtTime(900, t + 0.02);
  g.gain.setValueAtTime(0.18, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + 0.05);
  osc.connect(g).connect(ac.destination);
  osc.start(t);
  osc.stop(t + 0.06);
  const len = Math.floor(ac.sampleRate * 0.03);
  const buf = ac.createBuffer(1, len, ac.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len) ** 3;
  const src = ac.createBufferSource();
  src.buffer = buf;
  const hp = ac.createBiquadFilter();
  hp.type = "highpass";
  hp.frequency.value = 1800;
  const ng = ac.createGain();
  ng.gain.value = 0.35;
  src.connect(hp).connect(ng).connect(ac.destination);
  src.start(t);
}

export function thock(force = false) {
  if (!force && !soundEnabled()) return;
  try {
    const ac = getCtx();
    if (!ac) return;
    if (!buffers.length) {
      void loadSamples();
      synth(ac);
      return;
    }
    const src = ac.createBufferSource();
    src.buffer = buffers[Math.floor(Math.random() * buffers.length)]!;
    src.playbackRate.value = 0.94 + Math.random() * 0.12;
    const g = ac.createGain();
    g.gain.value = 0.9;
    src.connect(g).connect(ac.destination);
    src.start();
  } catch {}
}

// Tiny store for React (useSyncExternalStore) so no setState-in-effect is needed. The snapshot is
// a plain read: resolving the stored preference writes to <html> and would otherwise be a side
// effect inside render, on the very element React is hydrating.
const listeners = new Set<() => void>();
let soundOn = true;

function resolveSound() {
  if (document.documentElement.dataset.sound) return;
  let stored: string | null = null;
  try {
    stored = localStorage.getItem("tasta-sound");
  } catch {}
  // On unless this visitor turned it off before.
  document.documentElement.dataset.sound = stored === "off" ? "off" : "on";
  soundOn = stored !== "off";
  if (soundOn) void loadSamples();
  listeners.forEach((cb) => cb());
}

export function subscribeSound(cb: () => void) {
  listeners.add(cb);
  resolveSound();
  return () => listeners.delete(cb);
}
export function getSoundSnapshot(): boolean {
  return soundOn;
}
export const getServerSoundSnapshot = () => true;
