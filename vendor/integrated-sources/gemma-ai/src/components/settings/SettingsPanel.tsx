import { MODELS, getModel } from "@/lib/models";
import { MAX_OUTPUT_TOKENS, MIN_OUTPUT_TOKENS } from "@/lib/validation";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { useActiveConversation, useChatStore } from "@/stores/chat-store";
import { useSettingsStore } from "@/stores/settings-store";
import { useUiStore } from "@/stores/ui-store";
import { ChevronDown } from "lucide-react";

export function SettingsPanel() {
  const open = useUiStore((s) => s.settingsOpen);
  const setOpen = useUiStore((s) => s.setSettingsOpen);
  const settings = useSettingsStore();
  const active = useActiveConversation();
  const setModel = useChatStore((s) => s.setModel);
  const createConversation = useChatStore((s) => s.createConversation);
  const model = getModel(active?.model);

  const pickModel = (id: string) => {
    if (!active) createConversation(id);
    setModel(id);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Settings</DialogTitle>
          <DialogDescription>Tune generation, scrolling, and the Gemma system prompt.</DialogDescription>
        </DialogHeader>

        <div className="space-y-5">
          <div>
            <Label>Model</Label>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="secondary" className="mt-2 h-11 w-full justify-between">
                  <span>
                    {model.name}
                    <span className="ml-2 font-normal text-muted">{model.description}</span>
                  </span>
                  <ChevronDown className="size-4 text-muted" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-[var(--radix-dropdown-menu-trigger-width)]">
                {MODELS.map((m) => (
                  <DropdownMenuItem key={m.id} onSelect={() => pickModel(m.id)}>
                    <div>
                      <div>{m.name}</div>
                      <div className="text-[11px] text-muted">{m.description}</div>
                    </div>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between">
              <Label>Temperature</Label>
              <span className="font-mono text-sm tabular-nums">{settings.generation.temperature.toFixed(2)}</span>
            </div>
            <Slider
              min={0}
              max={1.5}
              step={0.05}
              value={[settings.generation.temperature]}
              onValueChange={([v]) => settings.updateGeneration("temperature", v ?? 0.7)}
            />
            <div className="mt-1 flex justify-between font-mono text-[10px] text-subtle">
              <span>precise</span>
              <span>balanced</span>
              <span>creative</span>
            </div>
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between">
              <Label>Max output tokens</Label>
              <span className="font-mono text-sm tabular-nums">{settings.generation.maxOutputTokens}</span>
            </div>
            <Slider
              min={MIN_OUTPUT_TOKENS}
              max={MAX_OUTPUT_TOKENS}
              step={64}
              value={[settings.generation.maxOutputTokens]}
              onValueChange={([v]) => settings.updateGeneration("maxOutputTokens", v ?? 1024)}
            />
          </div>

          <div>
            <Label htmlFor="system">System instruction</Label>
            <Textarea
              id="system"
              className="mt-2 min-h-28"
              value={settings.generation.systemInstruction}
              onChange={(e) => settings.updateGeneration("systemInstruction", e.target.value)}
            />
          </div>

          <label className="flex min-h-11 cursor-pointer items-center justify-between gap-3 rounded-lg border border-border bg-surface-2 px-3 py-3">
            <div className="text-sm font-medium">Auto-scroll to new messages</div>
            <Switch checked={settings.autoScroll} onCheckedChange={settings.setAutoScroll} />
          </label>

          <label className="flex min-h-11 cursor-pointer items-center justify-between gap-3 rounded-lg border border-border bg-surface-2 px-3 py-3">
            <div>
              <div className="text-sm font-medium">Send on Enter</div>
              <div className="text-xs text-muted">Shift+Enter inserts a newline</div>
            </div>
            <Switch checked={settings.sendOnEnter} onCheckedChange={settings.setSendOnEnter} />
          </label>

          <Button variant="secondary" className="w-full" onClick={() => settings.reset()}>
            Reset to defaults
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
