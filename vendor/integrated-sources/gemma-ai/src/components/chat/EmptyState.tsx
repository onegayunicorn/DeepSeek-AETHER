import { Atom, Cpu, Orbit, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useUiStore } from "@/stores/ui-store";

const SUGGESTIONS = [
  {
    icon: Orbit,
    label: "Walk through the Photonic-Biological Condensation Cycle",
  },
  {
    icon: Atom,
    label: "Explain the Quantum Zeno trap in the Sovereign framework",
  },
  {
    icon: Shield,
    label: "Describe the system architecture and security perimeter",
  },
  {
    icon: Cpu,
    label: "How would a BCI pipeline stay under 100 ms latency?",
  },
];

export function EmptyState({ onPrompt }: { onPrompt: (text: string) => void }) {
  const setCycleOpen = useUiStore((s) => s.setCycleOpen);

  return (
    <div className="flex h-full flex-col items-center justify-center px-6 py-16 text-center">
      <div className="mb-6 flex size-16 items-center justify-center rounded-2xl border border-border bg-surface-2">
        <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="12" stroke="currentColor" strokeWidth="1.4" className="text-ice" />
          <circle cx="16" cy="16" r="6" stroke="currentColor" strokeWidth="1.4" className="text-accent" />
          <circle cx="16" cy="16" r="2.2" fill="currentColor" className="text-accent" />
        </svg>
      </div>
      <h1 className="text-2xl font-semibold tracking-tight text-fg">Gemma</h1>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
        A research-oriented chat exploring the Photonic-Biological Condensation Cycle,
        spectral invariance, and the Sovereign systems stack.
      </p>
      <Button variant="secondary" className="mt-5" onClick={() => setCycleOpen(true)}>
        <Orbit className="size-4" />
        Open cycle visualizer
      </Button>
      <div className="mt-8 grid w-full max-w-2xl gap-2 sm:grid-cols-2">
        {SUGGESTIONS.map((s) => (
          <button
            key={s.label}
            type="button"
            onClick={() => onPrompt(s.label)}
            className="flex min-h-11 items-start gap-3 rounded-xl border border-border bg-surface px-4 py-3 text-left text-sm text-muted transition-colors hover:border-accent/40 hover:bg-hover hover:text-fg"
          >
            <s.icon className="mt-0.5 size-4 shrink-0 text-ice" />
            <span>{s.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
