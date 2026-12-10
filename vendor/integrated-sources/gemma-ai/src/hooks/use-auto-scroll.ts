import { useEffect, useRef } from "react";
import { useActiveConversation, useChatStore } from "@/stores/chat-store";
import { useSettingsStore } from "@/stores/settings-store";

export function useAutoScroll<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const active = useActiveConversation();
  const status = useChatStore((s) => s.status);
  const autoScroll = useSettingsStore((s) => s.autoScroll);

  useEffect(() => {
    if (!autoScroll) return;
    const el = ref.current;
    if (!el) return;
    el.scrollTop = el.scrollHeight;
  }, [active?.messages, status, autoScroll]);

  return ref;
}
