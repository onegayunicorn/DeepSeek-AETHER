import { useEffect, useRef, type KeyboardEvent } from "react";
import { Orbit, Send, Square } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useActiveConversation, useChatStore } from "@/stores/chat-store";
import { useSettingsStore } from "@/stores/settings-store";
import { useUiStore } from "@/stores/ui-store";

export function Composer() {
  const active = useActiveConversation();
  const status = useChatStore((s) => s.status);
  const sendMessage = useChatStore((s) => s.sendMessage);
  const stopGeneration = useChatStore((s) => s.stopGeneration);
  const drafts = useChatStore((s) => s.drafts);
  const setDraft = useChatStore((s) => s.setDraft);
  const sendOnEnter = useSettingsStore((s) => s.sendOnEnter);
  const setCycleOpen = useUiStore((s) => s.setCycleOpen);
  const taRef = useRef<HTMLTextAreaElement>(null);
  const isStreaming = status === "streaming" || status === "submitting";
  const conversationId = active?.id ?? "draft";
  const text = drafts[conversationId] ?? "";

  useEffect(() => {
    const el = taRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 180)}px`;
  }, [text]);

  const handleSend = () => {
    const trimmed = text.trim();
    if (!trimmed || isStreaming) return;
    void sendMessage(trimmed);
  };

  const handleKey = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey && sendOnEnter) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="border-t border-border bg-surface/80 px-3 pt-3 pb-16 backdrop-blur-sm md:px-4">
      <div className="mx-auto max-w-3xl">
        <div
          className={cn(
            "rounded-2xl border border-border bg-surface-2 transition-colors",
            "focus-within:border-accent/60",
          )}
        >
          <textarea
            id="composer"
            ref={taRef}
            value={text}
            onChange={(e) => setDraft(conversationId, e.target.value)}
            onKeyDown={handleKey}
            placeholder={isStreaming ? "Gemma is responding…" : "Message Gemma…"}
            rows={1}
            className="w-full resize-none bg-transparent px-4 py-3 text-sm text-fg placeholder:text-subtle focus:outline-none disabled:opacity-50"
          />
          <div className="flex items-center justify-between px-2 pb-2">
            <div className="flex items-center gap-1">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => setCycleOpen(true)}
                title="Open Photonic Cycle visualizer"
              >
                <Orbit className="size-4" />
                <span className="hidden sm:inline">Cycle</span>
              </Button>
              <span className="ml-1 hidden font-mono text-[10px] text-subtle md:inline">
                {sendOnEnter ? "Enter to send · Shift+Enter for newline" : "Ctrl+Enter to send"}
              </span>
            </div>
            {isStreaming ? (
              <Button
                type="button"
                variant="danger"
                size="sm"
                onClick={stopGeneration}
                className="bg-danger/15"
              >
                <Square className="size-3 fill-current" />
                Stop
              </Button>
            ) : (
              <Button type="button" size="sm" onClick={handleSend} disabled={!text.trim()}>
                <Send className="size-3.5" />
                Send
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
