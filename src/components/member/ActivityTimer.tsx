import { useEffect, useRef, useState } from "react";
import { Minus, Pause, Play, Plus, RotateCcw, Timer } from "lucide-react";

function bell() {
  try {
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new Ctx();
    [0, 0.9, 1.8].forEach((t) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = "sine";
      o.frequency.value = 880;
      o.connect(g);
      g.connect(ctx.destination);
      const s = ctx.currentTime + t;
      g.gain.setValueAtTime(0.0001, s);
      g.gain.exponentialRampToValueAtTime(0.6, s + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, s + 0.8);
      o.start(s);
      o.stop(s + 0.85);
    });
    setTimeout(() => ctx.close(), 3000);
  } catch {
    /* audio unavailable */
  }
}

export function ActivityTimer({ minutes }: { minutes: number }) {
  const [total, setTotal] = useState(minutes * 60);
  const [left, setLeft] = useState(minutes * 60);
  const [running, setRunning] = useState(false);
  const endRef = useRef(0);

  useEffect(() => {
    setTotal(minutes * 60);
    setLeft(minutes * 60);
    setRunning(false);
  }, [minutes]);

  useEffect(() => {
    if (!running) return;
    endRef.current = Date.now() + left * 1000;
    const id = setInterval(() => {
      const r = Math.max(0, Math.round((endRef.current - Date.now()) / 1000));
      setLeft(r);
      if (r === 0) {
        setRunning(false);
        bell();
        navigator.vibrate?.([300, 150, 300]);
      }
    }, 250);
    return () => clearInterval(id);
  }, [running]); // eslint-disable-line react-hooks/exhaustive-deps

  const adjust = (d: number) => {
    const n = Math.max(60, left + d);
    if (running) endRef.current += (n - left) * 1000;
    setLeft(n);
    setTotal((t) => Math.max(t + d, n));
  };

  const mm = String(Math.floor(left / 60)).padStart(2, "0");
  const ss = String(left % 60).padStart(2, "0");
  const pct = total ? (left / total) * 100 : 0;
  const warn = left > 0 && left <= 30;
  const finished = left === 0;
  const btn = "flex h-11 w-11 items-center justify-center rounded-full bg-ink-soft active:scale-95";

  return (
    <div className="fixed inset-x-3 bottom-[calc(4.5rem+env(safe-area-inset-bottom))] z-40 mx-auto max-w-md rounded-2xl bg-ink text-ink-foreground shadow-2xl ring-1 ring-primary/40 md:bottom-6">
      <div className="h-1 overflow-hidden rounded-t-2xl bg-ink-soft">
        <div className="h-full bg-primary transition-[width] duration-300" style={{ width: `${pct}%` }} />
      </div>
      <div className="flex items-center gap-2 p-2.5 sm:gap-3 sm:p-3">
        <Timer className="ml-1 hidden h-5 w-5 text-primary min-[380px]:block" />
        <div className={`flex-1 font-mono text-2xl font-bold tabular-nums sm:text-3xl ${warn ? "animate-pulse text-primary" : ""}`} aria-live="polite">
          {finished ? "TIME!" : `${mm}:${ss}`}
        </div>
        <button aria-label="Subtract 1 minute from class drill" onClick={() => adjust(-60)} className={btn}><Minus className="h-4 w-4" /></button>
        <button aria-label="Add 1 minute to class drill" onClick={() => adjust(60)} className={btn}><Plus className="h-4 w-4" /></button>
        <button aria-label="Reset drill timer" onClick={() => { setRunning(false); setTotal(minutes * 60); setLeft(minutes * 60); }} className={btn}><RotateCcw className="h-4 w-4" /></button>
        <button
          aria-label={running ? "Pause drill timer" : "Start drill timer"}
          onClick={() => { if (finished) { setLeft(total); } setRunning((r) => !r); }}
          className="flex h-12 w-12 items-center justify-center rounded-full border border-ink-foreground/20 bg-primary text-primary-foreground active:scale-95"
        >
          {running ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
        </button>
      </div>
    </div>
  );
}
