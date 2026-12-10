import { Menu, Orbit, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MODELS, getModel } from "@/lib/models";
import { useActiveConversation, useChatStore } from "@/stores/chat-store";
import { useUiStore } from "@/stores/ui-store";

export function Header() {
  const active = useActiveConversation();
  const setModel = useChatStore((s) => s.setModel);
  const setSidebarOpen = useUiStore((s) => s.setSidebarOpen);
  const setSettingsOpen = useUiStore((s) => s.setSettingsOpen);
  const setCycleOpen = useUiStore((s) => s.setCycleOpen);
  const model = getModel(active?.model);

  return (
    <header className="flex h-12 shrink-0 items-center justify-between gap-3 border-b border-border bg-surface/60 px-3 backdrop-blur-sm">
      <div className="flex min-w-0 items-center gap-2">
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden"
          onClick={() => setSidebarOpen(true)}
          aria-label="Open conversations"
        >
          <Menu className="size-4" />
        </Button>
        <h2 className="truncate text-sm font-medium">{active?.title ?? "Gemma"}</h2>
        <span className="hidden font-mono text-[11px] text-subtle sm:inline">
          {active ? `${active.messages.length} msg` : ""}
        </span>
      </div>
      <div className="flex items-center gap-1">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="secondary" size="sm" className="hidden sm:inline-flex">
              {model.name}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            {MODELS.map((m) => (
              <DropdownMenuItem key={m.id} onSelect={() => setModel(m.id)}>
                <div>
                  <div>{m.name}</div>
                  <div className="text-[11px] text-muted">{m.description}</div>
                </div>
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
        <Button variant="ghost" size="icon" onClick={() => setCycleOpen(true)} aria-label="Photonic cycle">
          <Orbit className="size-4" />
        </Button>
        <Button variant="ghost" size="icon" onClick={() => setSettingsOpen(true)} aria-label="Settings">
          <Settings className="size-4" />
        </Button>
      </div>
    </header>
  );
}
