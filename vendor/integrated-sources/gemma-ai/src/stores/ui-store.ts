import { create } from "zustand";

interface UiState {
  sidebarOpen: boolean;
  settingsOpen: boolean;
  cycleOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  setSettingsOpen: (open: boolean) => void;
  setCycleOpen: (open: boolean) => void;
}

export const useUiStore = create<UiState>((set) => ({
  sidebarOpen: false,
  settingsOpen: false,
  cycleOpen: false,
  setSidebarOpen: (sidebarOpen) => set({ sidebarOpen }),
  setSettingsOpen: (settingsOpen) => set({ settingsOpen }),
  setCycleOpen: (cycleOpen) => set({ cycleOpen }),
}));
