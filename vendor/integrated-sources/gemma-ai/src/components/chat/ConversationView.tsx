import { EmptyState } from "@/components/chat/EmptyState";
import { MessageBubble } from "@/components/chat/MessageBubble";
import { Composer } from "@/components/composer/Composer";
import { useAutoScroll } from "@/hooks/use-auto-scroll";
import { useActiveConversation, useChatStore } from "@/stores/chat-store";

export function ConversationView() {
  const active = useActiveConversation();
  const sendMessage = useChatStore((s) => s.sendMessage);
  const scrollRef = useAutoScroll<HTMLDivElement>();
  const messages = active?.messages ?? [];

  return (
    <div className="flex min-h-0 min-w-0 flex-1 flex-col">
      <div ref={scrollRef} className="flex-1 overflow-y-auto">
        {messages.length === 0 ? (
          <EmptyState onPrompt={(text) => void sendMessage(text)} />
        ) : (
          <div className="mx-auto max-w-3xl space-y-5 px-4 py-6">
            {messages.map((m) => (
              <MessageBubble key={m.id} message={m} />
            ))}
          </div>
        )}
      </div>
      <Composer />
    </div>
  );
}
