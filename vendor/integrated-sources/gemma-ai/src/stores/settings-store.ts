import { create } from "zustand";
import { persist } from "zustand/middleware";
import { DEFAULT_SYSTEM_INSTRUCTION } from "@/lib/models";

export interface GenerationSettings {
  temperature: number;
  topP: number;
  maxOutputTokens: number;
  systemInstruction: string;
}

interface SettingsState {
  generation: GenerationSettings;
  autoScroll: boolean;
  sendOnEnter: boolean;
  updateGeneration: <K extends keyof GenerationSettings>(key: K, value: GenerationSettings[K]) => void;
  setAutoScroll: (value: boolean) => void;
  setSendOnEnter: (value: boolean) => void;
  reset: () => void;
}

const DEFAULTS: Pick<SettingsState, "generation" | "autoScroll" | "sendOnEnter"> = {
  generation: {
    temperature: 0.7,
    topP: 1,
    maxOutputTokens: 1024,
    systemInstruction: DEFAULT_SYSTEM_INSTRUCTION,
  },
  autoScroll: true,
  sendOnEnter: true,
};

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      ...DEFAULTS,
      updateGeneration: (key, value) =>
        set((s) => ({ generation: { ...s.generation, [key]: value } })),
      setAutoScroll: (autoScroll) => set({ autoScroll }),
      setSendOnEnter: (sendOnEnter) => set({ sendOnEnter }),
      reset: () => set(DEFAULTS),
    }),
    { name: "gemma:settings:v1" },
  ),
);
