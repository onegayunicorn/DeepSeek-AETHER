import { AlertCircle, RefreshCw, User } from "lucide-react";
import { Markdown } from "@/components/chat/Markdown";
import { Button } from "@/components/ui/button";
import { formatTime } from "@/lib/formatting";
import { getModel } from "@/lib/models";
import { cn } from "@/lib/utils";
import { useChatStore } from "@/stores/chat-store";
import type { Message } from "@/types/chat";

function RoleMark({ role }: { role: Message["role"] }) {
  if (role === "user") {
    return (
      <div className="flex size-8 shrink-0 items-center justify-center rounded-full border border-accent/30 bg-accent/15 text-accent">
        <User className="size-3.5" />
      </div>
    );
  }
  return (
    <div className="flex size-8 shrink-0 items-center justify-center rounded-full border border-border bg-surface-2 text-ice">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="12" cy="12" r="3" />
        <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4" />
      </svg>
    </div>
  );
}

function TypingIndicator() {
  return (
    <div className="flex items-center gap-1 py-1" aria-label="Gemma is typing">
      <span className="typing-dot inline-block size-1.5 rounded-full bg-muted" />
      <span className="typing-dot inline-block size-1.5 rounded-full bg-muted [animation-delay:0.2s]" />
      <span className="typing-dot inline-block size-1.5 rounded-full bg-muted [animation-delay:0.4s]" />
    </div>
  );
}

export function MessageBubble({ message }: { message: Message }) {
  const retryMessage = useChatStore((s) => s.retryMessage);
  const isUser = message.role === "user";
  const isStreaming = message.status === "streaming" || message.status === "pending";
  const isError = message.status === "error";

  return (
    <article
      className={cn("animate-message-in flex gap-3", isUser ? "flex-row-reverse" : "flex-row")}
    >
      <RoleMark role={message.role} />
      <div className={cn("min-w-0 max-w-[min(100%,42rem)] flex-1", isUser ? "items-end" : "items-start")}>
        <div className="mb-1 flex items-center gap-2 text-xs text-muted">
          <span className="font-medium text-fg">{isUser ? "You" : "Gemma"}</span>
          <span aria-hidden="true">·</span>
          <span>{formatTime(message.createdAt)}</span>
          {message.model && !isUser ? (
            <>
              <span aria-hidden="true">·</span>
              <span className="rounded bg-surface-2 px-1.5 py-0.5 font-mono text-[10px]">
                {getModel(message.model).shortName}
              </span>
            </>
          ) : null}
          {message.usage?.totalTokens ? (
            <>
              <span aria-hidden="true">·</span>
              <span className="font-mono text-[10px] text-subtle tabular-nums">
                {message.usage.totalTokens} tok
              </span>
            </>
          ) : null}
        </div>

        <div
          className={cn(
            "inline-block rounded-2xl px-4 py-3",
            isError
              ? "border border-danger/40 bg-danger/10 text-danger"
              : isUser
                ? "rounded-tr-md border border-accent/20 bg-accent/10"
                : "rounded-tl-md border border-border bg-surface",
          )}
        >
          {isError ? (
            <div className="flex items-start gap-2 text-sm">
              <AlertCircle className="mt-0.5 size-4 shrink-0" />
              <span>{message.error?.message ?? "An error occurred"}</span>
            </div>
          ) : message.content.length === 0 && isStreaming ? (
            <TypingIndicator />
          ) : (
            <Markdown content={message.content} streaming={isStreaming && Boolean(message.content)} />
          )}
        </div>

        {isError && message.error?.retryable ? (
          <Button
            variant="ghost"
            size="sm"
            className="mt-2"
            onClick={() => void retryMessage(message.id)}
          >
            <RefreshCw className="size-3.5" />
            Retry
          </Button>
        ) : null}
      </div>
    </article>
  );
}
