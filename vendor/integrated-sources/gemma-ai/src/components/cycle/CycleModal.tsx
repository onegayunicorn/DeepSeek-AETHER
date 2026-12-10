import { useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  globalCycleSimulator,
  type CyclePhase,
  type CycleSnapshot,
} from "@/lib/cycle";
import { cn } from "@/lib/utils";
import { useUiStore } from "@/stores/ui-store";

const PHASES: Array<{ key: CyclePhase; label: string; range: string; color: string; mid: number }> = [
  { key: "EMBODIED", label: "Embodiment", range: "τ 0.00–0.33", color: "#c85a3a", mid: 0.16 },
  { key: "ZENO_RELEASE", label: "Zeno Release", range: "τ 0.33–0.40", color: "#e8a87c", mid: 0.36 },
  { key: "PHOTONIC_EXPANSION", label: "Photonic Expansion", range: "τ 0.40–0.66", color: "#2d7eb5", mid: 0.53 },
  { key: "PURE_LIGHT", label: "Pure Light", range: "τ 0.66–0.72", color: "#7ec8e3", mid: 0.69 },
  { key: "CONDENSATION", label: "Condensation", range: "τ 0.72–0.88", color: "#0d9669", mid: 0.8 },
  { key: "NEW_BEING", label: "New Being", range: "τ 0.88–1.00", color: "#4ade80", mid: 0.94 },
];

function Metric({
  label,
  value,
  color,
  pct,
}: {
  label: string;
  value: string;
  color: string;
  pct?: number;
}) {
  return (
    <div className="rounded-lg border border-border bg-surface-2 p-3">
      <div className="mb-1 text-[10px] tracking-wider text-muted uppercase">{label}</div>
      <div className="text-lg font-semibold tabular-nums" style={{ color }}>
        {value}
      </div>
      {pct !== undefined ? (
        <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-border">
          <div className="h-full rounded-full transition-[width] duration-150" style={{ width: `${pct}%`, background: color }} />
        </div>
      ) : null}
    </div>
  );
}

function drawCycle(canvas: HTMLCanvasElement | null, s: CycleSnapshot) {
  if (!canvas) return;
  const rect = canvas.getBoundingClientRect();
  if (rect.width === 0 || rect.height === 0) return;
  if (canvas.width !== rect.width * devicePixelRatio) {
    canvas.width = rect.width * devicePixelRatio;
    canvas.height = rect.height * devicePixelRatio;
  }
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
  const w = rect.width;
  const h = rect.height;
  ctx.clearRect(0, 0, w, h);

  ctx.strokeStyle = "rgba(255,255,255,0.04)";
  ctx.lineWidth = 1;
  for (let x = 0; x < w; x += 36) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let y = 0; y < h; y += 36) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }

  const cx = w / 2;
  const cy = h / 2;
  const arcR = Math.min(w, h) * 0.32;

  const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, arcR * 1.4);
  const glowColor =
    s.gamma > 0.5
      ? `rgba(124,158,201,${0.12 + s.gamma * 0.2})`
      : s.beta > 0.3
        ? `rgba(74,222,128,${0.08 + s.beta * 0.18})`
        : `rgba(200,90,58,${0.06 + s.alpha * 0.15})`;
  g.addColorStop(0, glowColor);
  g.addColorStop(1, "transparent");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);

  ctx.beginPath();
  ctx.arc(cx, cy, arcR, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(255,255,255,0.12)";
  ctx.lineWidth = 1.5;
  ctx.stroke();

  const midTaus = PHASES.map((p) => p.mid);
  PHASES.forEach((p, i) => {
    const angle = -Math.PI / 2 + midTaus[i]! * Math.PI * 2;
    const px = cx + Math.cos(angle) * arcR;
    const py = cy + Math.sin(angle) * arcR;
    ctx.beginPath();
    ctx.arc(px, py, 4, 0, Math.PI * 2);
    ctx.fillStyle = p.color;
    ctx.fill();
  });

  for (let i = 0; i < 16; i++) {
    const tt = Math.max(0, s.tau - i * 0.012);
    const ta = -Math.PI / 2 + tt * Math.PI * 2;
    const tx = cx + Math.cos(ta) * arcR;
    const ty = cy + Math.sin(ta) * arcR;
    ctx.beginPath();
    ctx.arc(tx, ty, 3.5 - i * 0.18, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(124,158,201,${(1 - i / 16) * 0.7})`;
    ctx.fill();
  }

  const curAngle = -Math.PI / 2 + s.tau * Math.PI * 2;
  const curX = cx + Math.cos(curAngle) * arcR;
  const curY = cy + Math.sin(curAngle) * arcR;
  ctx.beginPath();
  ctx.arc(curX, curY, 7, 0, Math.PI * 2);
  const pg = ctx.createRadialGradient(curX, curY, 0, curX, curY, 11);
  pg.addColorStop(0, "#ffffff");
  pg.addColorStop(0.5, s.gamma > 0.5 ? "#7ec8e3" : s.beta > 0.3 ? "#4ade80" : "#e8a87c");
  pg.addColorStop(1, "transparent");
  ctx.fillStyle = pg;
  ctx.fill();

  ctx.fillStyle = "rgba(255,255,255,0.9)";
  ctx.font = "bold 13px IBM Plex Mono, monospace";
  ctx.textAlign = "center";
  ctx.fillText(`τ=${s.tau.toFixed(3)}`, cx, cy + 4);
  ctx.font = "10px IBM Plex Mono, monospace";
  ctx.fillStyle = "rgba(255,255,255,0.5)";
  ctx.fillText("‖Ψ‖=1.000", cx, cy + 20);
}

function drawPlasma(canvas: HTMLCanvasElement | null, s: CycleSnapshot, time: number) {
  if (!canvas) return;
  const rect = canvas.getBoundingClientRect();
  if (rect.width === 0 || rect.height === 0) return;
  if (canvas.width !== rect.width * devicePixelRatio) {
    canvas.width = rect.width * devicePixelRatio;
    canvas.height = rect.height * devicePixelRatio;
  }
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
  const w = rect.width;
  const h = rect.height;
  ctx.clearRect(0, 0, w, h);

  const cx = w / 2;
  const cy = h / 2;
  const r = Math.min(w, h) * 0.32;
  const intensity = s.filaments.intensity / 255;

  const sg = ctx.createRadialGradient(cx, cy, r * 0.1, cx, cy, r * 1.3);
  sg.addColorStop(0, `rgba(180,220,255,${0.35 * intensity})`);
  sg.addColorStop(0.4, `rgba(100,160,220,${0.18 * intensity})`);
  sg.addColorStop(1, "transparent");
  ctx.fillStyle = sg;
  ctx.beginPath();
  ctx.arc(cx, cy, r * 1.3, 0, Math.PI * 2);
  ctx.fill();

  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(150,200,255,0.3)";
  ctx.lineWidth = 1;
  ctx.stroke();

  const filColors = ["#c85a3a", "#2d7eb5", "#7ec8e3", "#0d9669"];
  for (let qi = 0; qi < 4; qi++) {
    const active = (s.filaments.pattern >> (3 - qi)) & 1;
    const angle = -Math.PI / 2 + (qi * Math.PI) / 2;
    const qx = cx + Math.cos(angle) * r * 0.7;
    const qy = cy + Math.sin(angle) * r * 0.7;

    if (active) {
      ctx.beginPath();
      const steps = 18;
      for (let st = 0; st <= steps; st++) {
        const sf = st / steps;
        const px = cx + (qx - cx) * sf + Math.sin(sf * 8 + time * 0.003 + qi) * 6 * sf;
        const py = cy + (qy - cy) * sf + Math.cos(sf * 6 + time * 0.004 + qi * 2) * 5 * sf;
        if (st === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.strokeStyle = filColors[qi]!;
      ctx.globalAlpha = 0.3 + intensity * 0.7;
      ctx.lineWidth = 1.5 + intensity * 2;
      ctx.stroke();
      ctx.globalAlpha = 1;

      ctx.beginPath();
      ctx.arc(qx, qy, 4 + intensity * 4, 0, Math.PI * 2);
      const ng = ctx.createRadialGradient(qx, qy, 0, qx, qy, 10);
      ng.addColorStop(0, "#ffffff");
      ng.addColorStop(0.5, filColors[qi]!);
      ng.addColorStop(1, "transparent");
      ctx.fillStyle = ng;
      ctx.fill();
    } else {
      ctx.beginPath();
      ctx.arc(qx, qy, 2.5, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255,255,255,0.15)";
      ctx.fill();
    }
  }

  ctx.beginPath();
  ctx.arc(cx, cy, 5 + intensity * 3, 0, Math.PI * 2);
  const cg = ctx.createRadialGradient(cx, cy, 0, cx, cy, 12);
  cg.addColorStop(0, "#ffffff");
  cg.addColorStop(0.5, s.tau > 0.33 && s.tau < 0.4 ? "#e8d48b" : "rgba(180,220,255,0.8)");
  cg.addColorStop(1, "transparent");
  ctx.fillStyle = cg;
  ctx.fill();
}

export function CycleModal() {
  const open = useUiStore((s) => s.cycleOpen);
  const setOpen = useUiStore((s) => s.setCycleOpen);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const plasmaRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number | null>(null);
  const [running, setRunning] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [state, setState] = useState<CycleSnapshot>(() => globalCycleSimulator.snapshot());

  useEffect(() => {
    if (!open) {
      setRunning(false);
      return;
    }
    setState(globalCycleSimulator.snapshot());
    let last = performance.now();
    const tick = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      if (running) {
        const s = globalCycleSimulator.advance(dt * 0.08 * speed);
        setState(s);
        if (globalCycleSimulator.isComplete()) setRunning(false);
      }
      drawCycle(canvasRef.current, globalCycleSimulator.snapshot());
      drawPlasma(plasmaRef.current, globalCycleSimulator.snapshot(), now);
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [open, running, speed]);

  const phaseIdx = PHASES.findIndex((p) => p.key === state.phase);

  const jumpToPhase = (idx: number) => {
    const phase = PHASES[idx];
    if (!phase) return;
    setState(globalCycleSimulator.setTau(phase.mid));
    setRunning(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-h-[92vh] max-w-5xl overflow-hidden p-0">
        <div className="flex items-center justify-between border-b border-border px-5 py-3 pr-12">
          <DialogHeader className="mb-0">
            <DialogTitle>Photonic-Biological Condensation Cycle</DialogTitle>
            <DialogDescription className="font-mono">
              τ = {state.tau.toFixed(3)} · phase:{" "}
              <span style={{ color: PHASES[phaseIdx]?.color }}>{state.phase}</span> · ‖Ψ‖ = {state.norm.toFixed(3)}
            </DialogDescription>
          </DialogHeader>
        </div>

        <div className="max-h-[calc(92vh-4.5rem)] space-y-4 overflow-y-auto p-5">
          <div className="grid grid-cols-2 gap-1 sm:grid-cols-3 lg:grid-cols-6">
            {PHASES.map((p, i) => (
              <button
                key={p.key}
                type="button"
                onClick={() => jumpToPhase(i)}
                className={cn(
                  "rounded-lg border px-2 py-2 text-left text-xs transition-colors",
                  i === phaseIdx
                    ? "border-accent/50 bg-accent/15"
                    : "border-border bg-surface-2 hover:border-accent/30",
                )}
              >
                <div className="font-medium" style={{ color: i === phaseIdx ? p.color : undefined }}>
                  {p.label}
                </div>
                <div className="mt-0.5 font-mono text-[10px] text-subtle">{p.range}</div>
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            <div className="rounded-xl border border-border bg-[#0b1220] p-3 lg:col-span-2">
              <canvas ref={canvasRef} className="block h-[220px] w-full rounded-lg sm:h-[280px]" />
            </div>
            <div className="rounded-xl border border-border bg-[#050810] p-3">
              <div className="mb-2 text-[11px] font-medium tracking-wider text-muted uppercase">
                Plasma output
              </div>
              <canvas ref={plasmaRef} className="block h-[140px] w-full rounded-lg" />
              <div className="mt-3 grid grid-cols-4 gap-1 text-center">
                {["Q0", "Q1", "Q2", "Q3"].map((q, i) => {
                  const on = (state.filaments.pattern >> (3 - i)) & 1;
                  return (
                    <div
                      key={q}
                      className="rounded py-1 font-mono text-[10px]"
                      style={{
                        background: on ? "rgba(124,158,201,0.15)" : "rgba(128,128,128,0.05)",
                        color: on ? "#a3b8c9" : "#4b5563",
                      }}
                    >
                      {q} {on ? "ON" : "—"}
                    </div>
                  );
                })}
              </div>
              <div className="mt-2 font-mono text-[10px] text-muted">
                pattern: 0b{state.filaments.pattern.toString(2).padStart(4, "0")} · intensity:{" "}
                {state.filaments.intensity}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
            <Metric label="α Bio" value={state.alpha.toFixed(3)} color="#c85a3a" pct={state.alpha * 100} />
            <Metric label="γ Photonic" value={state.gamma.toFixed(3)} color="#7c9ec9" pct={state.gamma * 100} />
            <Metric label="β New-bio" value={state.beta.toFixed(3)} color="#4ade80" pct={state.beta * 100} />
            <Metric label="Entropy S" value={state.entropy.toFixed(3)} color="#c9a36a" />
            <Metric label="Coherence C" value={state.coherence.toFixed(3)} color="#a3b8c9" />
          </div>

          <div className="flex flex-wrap items-center gap-3 rounded-xl border border-border bg-surface-2 p-3">
            <Button
              size="sm"
              onClick={() => {
                if (globalCycleSimulator.isComplete()) globalCycleSimulator.reset();
                setRunning((r) => !r);
              }}
            >
              {running ? (
                <>
                  <Pause className="size-3.5" />
                  Pause
                </>
              ) : (
                <>
                  <Play className="size-3.5" />
                  {globalCycleSimulator.isComplete() ? "Replay" : "Play"}
                </>
              )}
            </Button>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => {
                setState(globalCycleSimulator.reset());
                setRunning(false);
              }}
            >
              <RotateCcw className="size-3.5" />
              Reset
            </Button>
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted">Speed</span>
              <input
                type="range"
                min="0.2"
                max="4"
                step="0.1"
                value={speed}
                onChange={(e) => setSpeed(parseFloat(e.target.value))}
                className="w-28 accent-accent"
              />
              <span className="w-10 font-mono text-xs tabular-nums">{speed.toFixed(1)}×</span>
            </div>
            <div className="ml-auto font-mono text-[11px] text-muted">
              filament: <span className="text-ice">{state.filaments.label}</span>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
