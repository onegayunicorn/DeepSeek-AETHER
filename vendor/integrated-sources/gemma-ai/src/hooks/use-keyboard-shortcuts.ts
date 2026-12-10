import { useEffect } from "react";
import { useChatStore } from "@/stores/chat-store";
import { useUiStore } from "@/stores/ui-store";

export function useKeyboardShortcuts() {
  const createConversation = useChatStore((s) => s.createConversation);
  const stopGeneration = useChatStore((s) => s.stopGeneration);
  const status = useChatStore((s) => s.status);
  const setSettingsOpen = useUiStore((s) => s.setSettingsOpen);
  const setCycleOpen = useUiStore((s) => s.setCycleOpen);
  const setSidebarOpen = useUiStore((s) => s.setSidebarOpen);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const meta = e.metaKey || e.ctrlKey;
      if (meta && e.key.toLowerCase() === "n") {
        e.preventDefault();
        createConversation();
        return;
      }
      if (meta && e.key.toLowerCase() === ",") {
        e.preventDefault();
        setSettingsOpen(true);
        return;
      }
      if (meta && e.key.toLowerCase() === "b") {
        e.preventDefault();
        setSidebarOpen(true);
        return;
      }
      if (meta && e.shiftKey && e.key.toLowerCase() === "c") {
        e.preventDefault();
        setCycleOpen(true);
        return;
      }
      if (e.key === "Escape" && status === "streaming") {
        stopGeneration();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [createConversation, setCycleOpen, setSettingsOpen, setSidebarOpen, status, stopGeneration]);
}
