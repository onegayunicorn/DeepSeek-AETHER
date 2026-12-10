import { useMemo, useState } from "react";
import { MoreHorizontal, Pin, Plus, Settings, Trash2, Pencil, Orbit } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { conversationGroup, type DateGroup } from "@/lib/formatting";
import { cn } from "@/lib/utils";
import { useChatStore } from "@/stores/chat-store";
import { useUiStore } from "@/stores/ui-store";
import type { Conversation } from "@/types/chat";

const GROUP_ORDER: DateGroup[] = ["Pinned", "Today", "Yesterday", "Last 7 days", "Older"];

export function SidebarBody() {
  const conversations = useChatStore((s) => s.conversations);
  const activeId = useChatStore((s) => s.activeId);
  const createConversation = useChatStore((s) => s.createConversation);
  const selectConversation = useChatStore((s) => s.selectConversation);
  const deleteConversation = useChatStore((s) => s.deleteConversation);
  const renameConversation = useChatStore((s) => s.renameConversation);
  const pinConversation = useChatStore((s) => s.pinConversation);
  const setSettingsOpen = useUiStore((s) => s.setSettingsOpen);
  const setCycleOpen = useUiStore((s) => s.setCycleOpen);
  const setSidebarOpen = useUiStore((s) => s.setSidebarOpen);
  const [renamingId, setRenamingId] = useState<string | null>(null);
  const [renameValue, setRenameValue] = useState("");

  const grouped = useMemo(() => {
    const map = new Map<DateGroup, Conversation[]>();
    for (const group of GROUP_ORDER) map.set(group, []);
    for (const c of conversations) {
      const g = conversationGroup(c.updatedAt, c.pinned);
      map.get(g)?.push(c);
    }
    return GROUP_ORDER.filter((g) => (map.get(g)?.length ?? 0) > 0).map((g) => ({
      group: g,
      items: map.get(g) ?? [],
    }));
  }, [conversations]);

  const startRename = (c: Conversation) => {
    setRenamingId(c.id);
    setRenameValue(c.title);
  };

  const commitRename = () => {
    if (renamingId) renameConversation(renamingId, renameValue);
    setRenamingId(null);
  };

  const pick = (id: string) => {
    selectConversation(id);
    setSidebarOpen(false);
  };

  return (
    <div className="flex h-full flex-col bg-surface">
      <div className="border-b border-border p-3">
        <div className="mb-3 flex items-center gap-2 px-1">
          <div className="flex size-8 items-center justify-center rounded-lg border border-border bg-surface-2">
            <svg width="16" height="16" viewBox="0 0 32 32" fill="none" aria-hidden="true">
              <circle cx="16" cy="16" r="12" stroke="#9eb3c7" strokeWidth="1.6" />
              <circle cx="16" cy="16" r="6" stroke="#d97757" strokeWidth="1.6" />
              <circle cx="16" cy="16" r="2.4" fill="#d97757" />
            </svg>
          </div>
          <div>
            <div className="text-sm font-semibold tracking-tight">Gemma</div>
            <div className="font-mono text-[10px] text-subtle">Sovereign v4.5</div>
          </div>
        </div>
        <Button className="w-full" onClick={() => createConversation()}>
          <Plus className="size-4" />
          New conversation
        </Button>
      </div>

      <div className="space-y-1 border-b border-border p-2">
        <button
          type="button"
          onClick={() => {
            setCycleOpen(true);
            setSidebarOpen(false);
          }}
          className="flex min-h-11 w-full items-center gap-2 rounded-lg px-3 text-sm text-muted transition-colors hover:bg-hover hover:text-fg"
        >
          <Orbit className="size-4 text-ice" />
          Photonic Cycle
        </button>
        <button
          type="button"
          onClick={() => {
            setSettingsOpen(true);
            setSidebarOpen(false);
          }}
          className="flex min-h-11 w-full items-center gap-2 rounded-lg px-3 text-sm text-muted transition-colors hover:bg-hover hover:text-fg"
        >
          <Settings className="size-4" />
          Settings
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-2">
        {grouped.length === 0 ? (
          <p className="px-3 py-6 text-xs text-subtle italic">No conversations yet</p>
        ) : (
          grouped.map(({ group, items }) => (
            <div key={group} className="mb-3">
              <div className="px-3 py-2 text-[10px] font-medium tracking-wider text-subtle uppercase">
                {group}
              </div>
              <div className="space-y-0.5">
                {items.map((c) => {
                  const isActive = c.id === activeId;
                  const last = c.messages[c.messages.length - 1];
                  return (
                    <div
                      key={c.id}
                      className={cn(
                        "group flex items-start gap-1 rounded-lg border px-2 py-2 transition-colors",
                        isActive
                          ? "border-accent/30 bg-accent/10"
                          : "border-transparent hover:bg-hover",
                      )}
                    >
                      <button
                        type="button"
                        onClick={() => pick(c.id)}
                        className="min-w-0 flex-1 text-left"
                      >
                        {renamingId === c.id ? (
                          <input
                            autoFocus
                            value={renameValue}
                            onChange={(e) => setRenameValue(e.target.value)}
                            onBlur={commitRename}
                            onKeyDown={(e) => {
                              if (e.key === "Enter") commitRename();
                              if (e.key === "Escape") setRenamingId(null);
                            }}
                            onClick={(e) => e.stopPropagation()}
                            className="h-8 w-full rounded-md border border-accent/40 bg-bg px-2 text-sm text-fg outline-none"
                          />
                        ) : (
                          <>
                            <div className="truncate text-sm font-medium text-fg">{c.title}</div>
                            <div className="mt-0.5 truncate text-[11px] text-subtle">
                              {last
                                ? `${last.role === "user" ? "You: " : ""}${last.content.slice(0, 48) || "…"}`
                                : "No messages"}
                            </div>
                          </>
                        )}
                      </button>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <button
                            type="button"
                            className="flex size-8 shrink-0 items-center justify-center rounded-md text-subtle opacity-100 hover:bg-surface-2 hover:text-fg md:opacity-0 md:group-hover:opacity-100"
                            aria-label="Conversation actions"
                          >
                            <MoreHorizontal className="size-4" />
                          </button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onSelect={() => startRename(c)}>
                            <Pencil className="size-3.5" />
                            Rename
                          </DropdownMenuItem>
                          <DropdownMenuItem onSelect={() => pinConversation(c.id)}>
                            <Pin className="size-3.5" />
                            {c.pinned ? "Unpin" : "Pin"}
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem danger onSelect={() => deleteConversation(c.id)}>
                            <Trash2 className="size-3.5" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  );
                })}
              </div>
            </div>
          ))
        )}
      </div>

      <div className="border-t border-border p-3">
        <div className="flex items-center gap-2 px-1">
          <span className="size-2 rounded-full bg-success" />
          <span className="font-mono text-xs text-muted">
            ‖Ψ‖=1.000
          </span>
        </div>
      </div>
    </div>
  );
}

export function Sidebar() {
  return (
    <aside className="animate-sidebar-in hidden h-full w-72 shrink-0 border-r border-border lg:flex lg:flex-col">
      <SidebarBody />
    </aside>
  );
}
