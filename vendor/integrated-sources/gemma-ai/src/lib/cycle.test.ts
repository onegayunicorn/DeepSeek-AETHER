import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  PhotonicCycleSimulator,
  alpha,
  beta,
  gamma,
  entropyFromWeights,
  coherenceAt,
  phaseOf,
  photonicEigenvalues,
  neuralEigenvalues,
  spectralCorrelation,
} from "./cycle.ts";

describe("PhotonicCycleSimulator · weight functions", () => {
  it("α(τ) = 1 in embodiment, 0 after collapse", () => {
    assert.ok(Math.abs(alpha(0) - 1.0) < 1e-6);
    assert.ok(Math.abs(alpha(0.2) - 1.0) < 1e-6);
    assert.ok(Math.abs(alpha(0.66)) < 0.01);
    assert.ok(Math.abs(alpha(1.0)) < 1e-6);
  });

  it("β(τ) = 0 before condensation, 1 at end", () => {
    assert.ok(Math.abs(beta(0)) < 1e-6);
    assert.ok(Math.abs(beta(0.5)) < 1e-6);
    assert.ok(Math.abs(beta(0.66)) < 0.01);
    assert.ok(Math.abs(beta(1.0) - 1.0) < 0.01);
  });

  it("α + β + γ = 1 for every τ (unitarity)", () => {
    for (let i = 0; i <= 100; i++) {
      const tau = i / 100;
      assert.ok(Math.abs(alpha(tau) + beta(tau) + gamma(tau) - 1.0) < 1e-6);
    }
  });
});

describe("PhotonicCycleSimulator · entropy & coherence", () => {
  it("entropy is minimized near the pure-photonic midpoint", () => {
    const sTransition = entropyFromWeights(alpha(0.5), beta(0.5), gamma(0.5));
    const sPure = entropyFromWeights(alpha(0.69), beta(0.69), gamma(0.69));
    assert.ok(sPure < sTransition);
  });

  it("coherence peaks in pure-light phase", () => {
    assert.ok(coherenceAt(0.69) > 0.9);
    assert.ok(coherenceAt(0.1) < 0.6);
  });
});

describe("PhotonicCycleSimulator · phase labels", () => {
  it("covers all six phases", () => {
    assert.equal(phaseOf(0.1), "EMBODIED");
    assert.equal(phaseOf(0.36), "ZENO_RELEASE");
    assert.equal(phaseOf(0.5), "PHOTONIC_EXPANSION");
    assert.equal(phaseOf(0.7), "PURE_LIGHT");
    assert.equal(phaseOf(0.8), "CONDENSATION");
    assert.equal(phaseOf(0.95), "NEW_BEING");
  });
});

describe("PhotonicCycleSimulator · spectral invariance", () => {
  it("photonic eigenvalues follow golden-ratio cascade", () => {
    const eig = photonicEigenvalues();
    const phi = (1 + Math.sqrt(5)) / 2;
    assert.ok(Math.abs(eig[0]! - 1.0) < 1e-6);
    assert.ok(Math.abs(eig[1]! - 1 / phi) < 0.001);
    assert.ok(Math.abs(eig[2]! - 1 / phi ** 2) < 0.001);
  });

  it("spectral correlation stays high across the cycle", () => {
    for (let i = 0; i <= 20; i++) {
      const tau = i / 20;
      assert.ok(spectralCorrelation(tau) > 0.97);
    }
  });

  it("neural spectrum is a near-copy of photonic", () => {
    const p = photonicEigenvalues().slice(0, 5);
    const n = neuralEigenvalues(0.5).slice(0, 5);
    for (let i = 0; i < p.length; i++) {
      assert.ok(Math.abs(p[i]! - n[i]!) < 0.05);
    }
  });
});

describe("PhotonicCycleSimulator · class", () => {
  it("advances τ and stays within [0,1]", () => {
    const sim = new PhotonicCycleSimulator();
    for (let i = 0; i < 200; i++) sim.advance(0.01);
    assert.equal(sim.isComplete(), true);
    assert.ok(Math.abs(sim.snapshot().tau - 1.0) < 1e-6);
  });

  it("reset returns to τ=0", () => {
    const sim = new PhotonicCycleSimulator();
    sim.advance(0.5);
    sim.reset();
    assert.ok(Math.abs(sim.snapshot().tau) < 1e-6);
  });

  it("fullCycle produces the requested number of snapshots", () => {
    const sim = new PhotonicCycleSimulator();
    const out = sim.fullCycle(50);
    assert.equal(out.length, 50);
    assert.ok(Math.abs(out[0]!.tau) < 1e-6);
    assert.ok(Math.abs(out[49]!.tau - 1.0) < 1e-6);
  });

  it("norm is always 1.0", () => {
    const sim = new PhotonicCycleSimulator();
    for (const s of sim.fullCycle(100)) {
      assert.ok(Math.abs(s.norm - 1.0) < 1e-6);
    }
  });
});
