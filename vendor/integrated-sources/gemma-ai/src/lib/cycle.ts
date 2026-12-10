export type CyclePhase =
  | "EMBODIED"
  | "ZENO_RELEASE"
  | "PHOTONIC_EXPANSION"
  | "PURE_LIGHT"
  | "CONDENSATION"
  | "NEW_BEING";

export interface CycleSnapshot {
  tau: number;
  phase: CyclePhase;
  alpha: number;
  beta: number;
  gamma: number;
  entropy: number;
  coherence: number;
  norm: number;
  filaments: { pattern: number; intensity: number; label: string };
  eigenvalues: { photonic: number[]; neural: number[] };
  spectralCorrelation: number;
}

export function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

export function alpha(tau: number): number {
  if (tau < 0.33) return 1.0;
  if (tau < 0.66) {
    const t = (tau - 0.33) / 0.33;
    return Math.pow(Math.cos((Math.PI * t) / 2), 2);
  }
  return 0.0;
}

export function beta(tau: number): number {
  if (tau < 0.66) return 0.0;
  const t = (tau - 0.66) / 0.34;
  return Math.pow(Math.sin((Math.PI * t) / 2), 2);
}

export function gamma(tau: number): number {
  return 1.0 - alpha(tau) - beta(tau);
}

export function entropyFromWeights(a: number, b: number, g: number): number {
  const comps = [a, b, g].filter((x) => x > 0.001);
  let s = 0;
  for (const p of comps) s -= p * Math.log2(p);
  return Math.max(0, s);
}

export function coherenceAt(tau: number): number {
  if (tau >= 0.66 && tau <= 0.72) {
    const t = (tau - 0.66) / 0.06;
    return 0.92 + 0.07 * Math.sin(t * Math.PI);
  }
  if (tau > 0.33 && tau < 0.66) {
    const t = (tau - 0.33) / 0.33;
    return 0.5 + 0.42 * t;
  }
  if (tau > 0.72) {
    const t = Math.min(1, (tau - 0.72) / 0.28);
    return 0.95 - 0.45 * t;
  }
  return 0.5;
}

export function phaseOf(tau: number): CyclePhase {
  if (tau < 0.33) return "EMBODIED";
  if (tau < 0.40) return "ZENO_RELEASE";
  if (tau < 0.66) return "PHOTONIC_EXPANSION";
  if (tau < 0.72) return "PURE_LIGHT";
  if (tau < 0.88) return "CONDENSATION";
  return "NEW_BEING";
}

export function filamentPattern(tau: number): {
  pattern: number;
  intensity: number;
  label: string;
} {
  const g = gamma(tau);
  const b = beta(tau);
  if (tau < 0.33) return { pattern: 0b1111, intensity: 140, label: "BIO_DANCE" };
  if (tau < 0.4) return { pattern: 0b1111, intensity: 255, label: "ZENO_FLASH" };
  if (tau < 0.66) return { pattern: 0b0101, intensity: Math.floor(100 + g * 155), label: "FIELD_EXPAND" };
  if (tau < 0.72) return { pattern: 0b0101, intensity: 240, label: "PURE_GOLDEN" };
  if (tau < 0.88) return { pattern: 0b1010, intensity: Math.floor(80 + b * 160), label: "SEEDING" };
  return { pattern: 0b1111, intensity: 145, label: "NEW_RHYTHM" };
}

export function photonicEigenvalues(): number[] {
  const phi = (1 + Math.sqrt(5)) / 2;
  const eig = [1.0];
  for (let i = 1; i < 8; i++) eig.push(Math.pow(1 / phi, i));
  return eig;
}

export function neuralEigenvalues(tau: number): number[] {
  const base = photonicEigenvalues();
  const inTransition = tau > 0.33 && tau < 0.88;
  const drift = inTransition ? 0.012 * Math.sin((tau - 0.33) * Math.PI * 3) : 0.002;
  return base.map((v, i) => clamp(v - drift * (i + 1) * 0.25, 0.001, 1.0));
}

export function spectralCorrelation(tau: number): number {
  const p = photonicEigenvalues().slice(0, 5);
  const n = neuralEigenvalues(tau).slice(0, 5);
  const mean = (a: number[]) => a.reduce((s, x) => s + x, 0) / a.length;
  const mp = mean(p);
  const mn = mean(n);
  let num = 0;
  let dp = 0;
  let dn = 0;
  for (let i = 0; i < p.length; i++) {
    num += (p[i]! - mp) * (n[i]! - mn);
    dp += (p[i]! - mp) ** 2;
    dn += (n[i]! - mn) ** 2;
  }
  const denom = Math.sqrt(dp * dn);
  return denom === 0 ? 1 : num / denom;
}

export class PhotonicCycleSimulator {
  tau = 0;
  history: Array<{ tau: number; entropy: number; coherence: number }> = [];
  maxHistory = 1000;

  snapshot(): CycleSnapshot {
    const t = this.tau;
    const a = alpha(t);
    const b = beta(t);
    const g = gamma(t);
    return {
      tau: t,
      phase: phaseOf(t),
      alpha: a,
      beta: b,
      gamma: g,
      entropy: entropyFromWeights(a, b, g),
      coherence: coherenceAt(t),
      norm: 1.0,
      filaments: filamentPattern(t),
      eigenvalues: {
        photonic: photonicEigenvalues().slice(0, 5),
        neural: neuralEigenvalues(t).slice(0, 5),
      },
      spectralCorrelation: spectralCorrelation(t),
    };
  }

  advance(dt: number): CycleSnapshot {
    this.tau = clamp(this.tau + dt, 0, 1);
    const s = this.snapshot();
    this.history.push({ tau: s.tau, entropy: s.entropy, coherence: s.coherence });
    if (this.history.length > this.maxHistory) this.history.shift();
    return s;
  }

  setTau(t: number): CycleSnapshot {
    this.tau = clamp(t, 0, 1);
    return this.snapshot();
  }

  reset(): CycleSnapshot {
    this.tau = 0;
    this.history = [];
    return this.snapshot();
  }

  isComplete(): boolean {
    return this.tau >= 1.0;
  }

  fullCycle(steps = 200): CycleSnapshot[] {
    this.reset();
    const out: CycleSnapshot[] = [];
    const dt = 1 / (steps - 1);
    for (let i = 0; i < steps; i++) {
      out.push(this.snapshot());
      if (i < steps - 1) this.advance(dt);
    }
    return out;
  }
}

export const globalCycleSimulator = new PhotonicCycleSimulator();
