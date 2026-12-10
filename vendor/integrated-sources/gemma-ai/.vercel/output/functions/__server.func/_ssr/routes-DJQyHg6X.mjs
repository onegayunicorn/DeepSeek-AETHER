import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { o as require_jsx_runtime, r as Slot } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { C as Atom, S as Check, _ as Menu, a as Square, b as Copy, c as Send, d as Plus, f as Play, g as Orbit, h as Pause, i as Trash2, l as RotateCcw, m as Pencil, n as User, o as Shield, p as Pin, s as Settings, t as X, u as RefreshCw, v as Ellipsis, x as CircleAlert, y as Cpu } from "../_libs/lucide-react.mjs";
import { a as DEFAULT_MODEL_ID, c as getModel, i as validateMessage, n as ChatRequestError, o as DEFAULT_SYSTEM_INSTRUCTION, r as MAX_OUTPUT_TOKENS, s as MODELS } from "./router-D9BXuLg3.mjs";
import { n as clsx, t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { n as create, t as persist } from "../_libs/zustand.mjs";
import { t as Markdown$1 } from "../_libs/react-markdown+[...].mjs";
import { t as remarkGfm } from "../_libs/remark-gfm.mjs";
import { a as DialogOverlay$1, i as DialogDescription$1, n as DialogClose, o as DialogPortal$1, r as DialogContent$1, s as DialogTitle$1, t as Dialog$1 } from "../_libs/@radix-ui/react-dialog+[...].mjs";
import { a as Separator2, i as Root2, n as Item2, o as Trigger, r as Portal2, t as Content2 } from "../_libs/@radix-ui/react-dropdown-menu+[...].mjs";
import { i as SliderTrack, n as SliderRange, r as SliderThumb, t as Slider$1 } from "../_libs/@radix-ui/react-slider+[...].mjs";
import { n as SwitchThumb, t as Switch$1 } from "../_libs/radix-ui__react-switch.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-DJQyHg6X.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var buttonVariants = cva("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-[opacity,background-color,transform,color] duration-150 disabled:pointer-events-none disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 active:scale-[0.98] [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", {
	variants: {
		variant: {
			default: "bg-accent text-accent-fg hover:opacity-90",
			secondary: "bg-surface text-fg border border-border hover:bg-hover",
			ghost: "text-muted hover:text-fg hover:bg-hover",
			danger: "text-danger hover:bg-danger/10",
			ice: "bg-ice/12 text-ice hover:bg-ice/20"
		},
		size: {
			default: "h-9 px-3",
			sm: "h-8 px-2.5 text-xs",
			lg: "h-11 px-4",
			icon: "h-9 w-9",
			"icon-sm": "h-8 w-8"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
});
var Button = import_react.forwardRef(({ className, variant, size, asChild = false, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(asChild ? Slot : "button", {
		className: cn(buttonVariants({
			variant,
			size,
			className
		})),
		ref,
		...props
	});
});
Button.displayName = "Button";
var useUiStore = create((set) => ({
	sidebarOpen: false,
	settingsOpen: false,
	cycleOpen: false,
	setSidebarOpen: (sidebarOpen) => set({ sidebarOpen }),
	setSettingsOpen: (settingsOpen) => set({ settingsOpen }),
	setCycleOpen: (cycleOpen) => set({ cycleOpen })
}));
var SUGGESTIONS = [
	{
		icon: Orbit,
		label: "Walk through the Photonic-Biological Condensation Cycle"
	},
	{
		icon: Atom,
		label: "Explain the Quantum Zeno trap in the Sovereign framework"
	},
	{
		icon: Shield,
		label: "Describe the system architecture and security perimeter"
	},
	{
		icon: Cpu,
		label: "How would a BCI pipeline stay under 100 ms latency?"
	}
];
function EmptyState({ onPrompt }) {
	const setCycleOpen = useUiStore((s) => s.setCycleOpen);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-full flex-col items-center justify-center px-6 py-16 text-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mb-6 flex size-16 items-center justify-center rounded-2xl border border-border bg-surface-2",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
					width: "28",
					height: "28",
					viewBox: "0 0 32 32",
					fill: "none",
					"aria-hidden": "true",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
							cx: "16",
							cy: "16",
							r: "12",
							stroke: "currentColor",
							strokeWidth: "1.4",
							className: "text-ice"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
							cx: "16",
							cy: "16",
							r: "6",
							stroke: "currentColor",
							strokeWidth: "1.4",
							className: "text-accent"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
							cx: "16",
							cy: "16",
							r: "2.2",
							fill: "currentColor",
							className: "text-accent"
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-2xl font-semibold tracking-tight text-fg",
				children: "Gemma"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 max-w-md text-sm leading-relaxed text-muted",
				children: "A research-oriented chat exploring the Photonic-Biological Condensation Cycle, spectral invariance, and the Sovereign systems stack."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				variant: "secondary",
				className: "mt-5",
				onClick: () => setCycleOpen(true),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Orbit, { className: "size-4" }), "Open cycle visualizer"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-8 grid w-full max-w-2xl gap-2 sm:grid-cols-2",
				children: SUGGESTIONS.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => onPrompt(s.label),
					className: "flex min-h-11 items-start gap-3 rounded-xl border border-border bg-surface px-4 py-3 text-left text-sm text-muted transition-colors hover:border-accent/40 hover:bg-hover hover:text-fg",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(s.icon, { className: "mt-0.5 size-4 shrink-0 text-ice" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: s.label })]
				}, s.label))
			})
		]
	});
}
function CodeBlock({ language, value }) {
	const [copied, setCopied] = (0, import_react.useState)(false);
	const copy = async () => {
		try {
			await navigator.clipboard.writeText(value);
			setCopied(true);
			window.setTimeout(() => setCopied(false), 1400);
		} catch {}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "my-3 overflow-hidden rounded-lg border border-border bg-surface-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center justify-between border-b border-border px-3 py-1.5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "font-mono text-[10px] tracking-wide text-muted uppercase",
				children: language || "code"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: copy,
				className: "inline-flex h-8 items-center gap-1 rounded-md px-2 text-[11px] text-muted hover:bg-hover hover:text-fg",
				children: [copied ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "size-3" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "size-3" }), copied ? "Copied" : "Copy"]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
			className: "overflow-x-auto p-3 text-xs leading-relaxed",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
				className: "font-mono text-fg",
				children: value
			})
		})]
	});
}
function Markdown({ content, streaming }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "markdown-body",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Markdown$1, {
			remarkPlugins: [remarkGfm],
			components: {
				a: ({ href, children }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href,
					target: "_blank",
					rel: "noreferrer",
					children
				}),
				pre: ({ children }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children }),
				code: ({ className, children }) => {
					const match = /language-(\w+)/.exec(className ?? "");
					const value = String(children).replace(/\n$/, "");
					if (!match && !value.includes("\n")) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
						className,
						children
					});
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CodeBlock, {
						language: match?.[1],
						value
					});
				}
			},
			children: content
		}), streaming ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "streaming-caret",
			"aria-hidden": "true"
		}) : null]
	});
}
var TIME_FORMAT = {
	hour: "2-digit",
	minute: "2-digit"
};
function formatTime(iso) {
	const date = new Date(iso);
	if (Number.isNaN(date.getTime())) return "";
	return date.toLocaleTimeString([], TIME_FORMAT);
}
function titleFromPrompt(content) {
	const cleaned = content.replace(/\s+/g, " ").trim();
	if (!cleaned) return "New chat";
	if (cleaned.length <= 42) return cleaned;
	return `${cleaned.slice(0, 42).trimEnd()}…`;
}
function startOfDay(date) {
	const copy = new Date(date);
	copy.setHours(0, 0, 0, 0);
	return copy.getTime();
}
function conversationGroup(updatedAt, pinned) {
	if (pinned) return "Pinned";
	const then = startOfDay(new Date(updatedAt));
	const diff = startOfDay(/* @__PURE__ */ new Date()) - then;
	const day = 864e5;
	if (diff < day) return "Today";
	if (diff < day * 2) return "Yesterday";
	if (diff < day * 7) return "Last 7 days";
	return "Older";
}
function createId(prefix = "id") {
	if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") return `${prefix}_${crypto.randomUUID()}`;
	return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
}
async function* parseSse(response) {
	const reader = response.body?.getReader();
	if (!reader) {
		yield {
			type: "error",
			error: {
				code: "empty",
				message: "Empty response from the server.",
				retryable: true
			}
		};
		return;
	}
	const decoder = new TextDecoder();
	let buffer = "";
	while (true) {
		const { done, value } = await reader.read();
		if (done) break;
		buffer += decoder.decode(value, { stream: true });
		const parts = buffer.split("\n\n");
		buffer = parts.pop() ?? "";
		for (const part of parts) {
			const line = part.split("\n").map((l) => l.trim()).find((l) => l.startsWith("data:"));
			if (!line) continue;
			const data = line.slice(5).trim();
			if (!data) continue;
			try {
				yield JSON.parse(data);
			} catch {}
		}
	}
}
async function* streamChat(request, signal) {
	const response = await fetch("/api/chat", {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(request),
		signal
	});
	const contentType = response.headers.get("content-type") ?? "";
	if (!response.ok || !contentType.includes("text/event-stream")) {
		let error = {
			code: "http",
			message: `Request failed (${response.status}).`,
			retryable: response.status >= 500,
			status: response.status
		};
		try {
			const json = await response.json();
			if (json.error) error = json.error;
		} catch {}
		throw new ChatRequestError(error);
	}
	yield* parseSse(response);
}
async function checkAiAvailable() {
	try {
		const res = await fetch("/api/chat", { method: "GET" });
		if (!res.ok) return false;
		const json = await res.json();
		return Boolean(json.available);
	} catch {
		return false;
	}
}
var DEFAULTS = {
	generation: {
		temperature: .7,
		topP: 1,
		maxOutputTokens: 1024,
		systemInstruction: DEFAULT_SYSTEM_INSTRUCTION
	},
	autoScroll: true,
	sendOnEnter: true
};
var useSettingsStore = create()(persist((set) => ({
	...DEFAULTS,
	updateGeneration: (key, value) => set((s) => ({ generation: {
		...s.generation,
		[key]: value
	} })),
	setAutoScroll: (autoScroll) => set({ autoScroll }),
	setSendOnEnter: (sendOnEnter) => set({ sendOnEnter }),
	reset: () => set(DEFAULTS)
}), { name: "gemma:settings:v1" }));
var MAX_CONVERSATIONS = 60;
var abortController = null;
function nowIso() {
	return (/* @__PURE__ */ new Date()).toISOString();
}
function sortConversations(list) {
	return [...list].sort((a, b) => {
		if (Boolean(a.pinned) !== Boolean(b.pinned)) return a.pinned ? -1 : 1;
		return b.updatedAt.localeCompare(a.updatedAt);
	});
}
async function runGeneration(set, get, conversationId, assistantId) {
	abortController?.abort();
	const controller = new AbortController();
	abortController = controller;
	const conversation = get().conversations.find((c) => c.id === conversationId);
	if (!conversation) return;
	const settings = useSettingsStore.getState();
	const history = conversation.messages.filter((m) => m.id !== assistantId && (m.role === "user" || m.role === "assistant") && m.status !== "error").map((m) => ({
		role: m.role,
		content: m.content
	}));
	set(() => ({ status: "streaming" }));
	const patchAssistant = (patch) => {
		set((s) => ({ conversations: s.conversations.map((c) => c.id !== conversationId ? c : {
			...c,
			updatedAt: nowIso(),
			messages: c.messages.map((m) => m.id === assistantId ? {
				...m,
				...patch,
				updatedAt: nowIso()
			} : m)
		}) }));
	};
	try {
		for await (const event of streamChat({
			conversationId,
			messages: history,
			model: conversation.model,
			settings: settings.generation
		}, controller.signal)) if (event.type === "delta") {
			const current = get().conversations.find((c) => c.id === conversationId)?.messages.find((m) => m.id === assistantId);
			patchAssistant({
				status: "streaming",
				content: `${current?.content ?? ""}${event.text}`
			});
		} else if (event.type === "usage") patchAssistant({ usage: event.usage });
		else if (event.type === "error") {
			patchAssistant({
				status: "error",
				error: event.error
			});
			set(() => ({ status: "error" }));
			return;
		} else if (event.type === "done") patchAssistant({ status: "complete" });
		const final = get().conversations.find((c) => c.id === conversationId)?.messages.find((m) => m.id === assistantId);
		if (final && final.status === "streaming") patchAssistant({ status: "complete" });
		set(() => ({ status: "idle" }));
	} catch (err) {
		if (controller.signal.aborted) {
			const current = get().conversations.find((c) => c.id === conversationId)?.messages.find((m) => m.id === assistantId);
			patchAssistant({
				status: "cancelled",
				error: current?.content ? void 0 : {
					code: "cancelled",
					message: "Generation stopped.",
					retryable: true
				}
			});
			set(() => ({ status: "idle" }));
			return;
		}
		patchAssistant({
			status: "error",
			error: err instanceof ChatRequestError ? err.error : {
				code: "network",
				message: err instanceof Error ? err.message : "Failed to generate a response.",
				retryable: true
			}
		});
		set(() => ({ status: "error" }));
	} finally {
		if (abortController === controller) abortController = null;
	}
}
var useChatStore = create()(persist((set, get) => ({
	conversations: [],
	activeId: null,
	status: "idle",
	drafts: {},
	createConversation: (model) => {
		const id = createId("convo");
		const conversation = {
			id,
			title: "New chat",
			model: model ?? get().conversations.find((c) => c.id === get().activeId)?.model ?? DEFAULT_MODEL_ID,
			createdAt: nowIso(),
			updatedAt: nowIso(),
			messages: []
		};
		set((s) => ({
			conversations: sortConversations([conversation, ...s.conversations]).slice(0, MAX_CONVERSATIONS),
			activeId: id
		}));
		return id;
	},
	selectConversation: (id) => {
		if (get().status === "streaming") return;
		set({ activeId: id });
	},
	deleteConversation: (id) => {
		set((s) => {
			const conversations = s.conversations.filter((c) => c.id !== id);
			const drafts = { ...s.drafts };
			delete drafts[id];
			return {
				conversations,
				drafts,
				activeId: s.activeId === id ? conversations[0]?.id ?? null : s.activeId
			};
		});
	},
	renameConversation: (id, title) => {
		const next = title.trim() || "Untitled";
		set((s) => ({ conversations: s.conversations.map((c) => c.id === id ? {
			...c,
			title: next.slice(0, 80),
			updatedAt: nowIso()
		} : c) }));
	},
	pinConversation: (id) => {
		set((s) => ({ conversations: sortConversations(s.conversations.map((c) => c.id === id ? {
			...c,
			pinned: !c.pinned,
			updatedAt: nowIso()
		} : c)) }));
	},
	setModel: (model) => {
		const { activeId } = get();
		if (!activeId) return;
		set((s) => ({ conversations: s.conversations.map((c) => c.id === activeId ? {
			...c,
			model,
			updatedAt: nowIso()
		} : c) }));
	},
	setDraft: (conversationId, draft) => {
		set((s) => ({ drafts: {
			...s.drafts,
			[conversationId]: draft
		} }));
	},
	sendMessage: async (content) => {
		const trimmed = content.trim();
		if (!trimmed) return;
		const invalid = validateMessage(trimmed);
		if (invalid) throw new Error(invalid);
		if (get().status === "streaming" || get().status === "submitting") return;
		let conversationId = get().activeId;
		if (!conversationId) conversationId = get().createConversation();
		const conversation = get().conversations.find((c) => c.id === conversationId);
		if (!conversation) return;
		const userMsg = {
			id: createId("msg"),
			conversationId,
			role: "user",
			content: trimmed,
			createdAt: nowIso(),
			status: "complete"
		};
		const assistantMsg = {
			id: createId("msg"),
			conversationId,
			role: "assistant",
			content: "",
			createdAt: nowIso(),
			status: "pending",
			model: conversation.model
		};
		const isFirst = conversation.messages.length === 0;
		set((s) => ({
			status: "submitting",
			drafts: {
				...s.drafts,
				[conversationId]: ""
			},
			conversations: sortConversations(s.conversations.map((c) => c.id !== conversationId ? c : {
				...c,
				title: isFirst ? titleFromPrompt(trimmed) : c.title,
				updatedAt: nowIso(),
				messages: [
					...c.messages,
					userMsg,
					assistantMsg
				]
			}))
		}));
		await runGeneration(set, get, conversationId, assistantMsg.id);
	},
	stopGeneration: () => {
		abortController?.abort();
	},
	retryMessage: async (messageId) => {
		const { activeId, conversations, status } = get();
		if (!activeId || status === "streaming") return;
		const convo = conversations.find((c) => c.id === activeId);
		if (!convo) return;
		const target = convo.messages.find((m) => m.id === messageId);
		if (!target || target.role !== "assistant") return;
		set((s) => ({ conversations: s.conversations.map((c) => c.id !== activeId ? c : {
			...c,
			messages: c.messages.map((m) => m.id === messageId ? {
				...m,
				content: "",
				status: "pending",
				error: void 0,
				updatedAt: nowIso()
			} : m)
		}) }));
		await runGeneration(set, get, activeId, messageId);
	},
	clearAll: () => set({
		conversations: [],
		activeId: null,
		drafts: {},
		status: "idle"
	})
}), {
	name: "gemma:conversations:v1",
	partialize: (s) => ({
		conversations: s.conversations.slice(0, MAX_CONVERSATIONS).map((c) => ({
			...c,
			messages: c.messages.map((m) => m.status === "streaming" || m.status === "pending" ? {
				...m,
				status: "cancelled"
			} : m)
		})),
		activeId: s.activeId,
		drafts: s.drafts
	})
}));
function useActiveConversation() {
	return useChatStore((s) => s.conversations.find((c) => c.id === s.activeId) ?? null);
}
function RoleMark({ role }) {
	if (role === "user") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex size-8 shrink-0 items-center justify-center rounded-full border border-accent/30 bg-accent/15 text-accent",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, { className: "size-3.5" })
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex size-8 shrink-0 items-center justify-center rounded-full border border-border bg-surface-2 text-ice",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
			width: "14",
			height: "14",
			viewBox: "0 0 24 24",
			fill: "none",
			stroke: "currentColor",
			strokeWidth: "1.8",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "12",
				cy: "12",
				r: "3"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4" })]
		})
	});
}
function TypingIndicator() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center gap-1 py-1",
		"aria-label": "Gemma is typing",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "typing-dot inline-block size-1.5 rounded-full bg-muted" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "typing-dot inline-block size-1.5 rounded-full bg-muted [animation-delay:0.2s]" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "typing-dot inline-block size-1.5 rounded-full bg-muted [animation-delay:0.4s]" })
		]
	});
}
function MessageBubble({ message }) {
	const retryMessage = useChatStore((s) => s.retryMessage);
	const isUser = message.role === "user";
	const isStreaming = message.status === "streaming" || message.status === "pending";
	const isError = message.status === "error";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: cn("animate-message-in flex gap-3", isUser ? "flex-row-reverse" : "flex-row"),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RoleMark, { role: message.role }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: cn("min-w-0 max-w-[min(100%,42rem)] flex-1", isUser ? "items-end" : "items-start"),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-1 flex items-center gap-2 text-xs text-muted",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-medium text-fg",
							children: isUser ? "You" : "Gemma"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							"aria-hidden": "true",
							children: "·"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatTime(message.createdAt) }),
						message.model && !isUser ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							"aria-hidden": "true",
							children: "·"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "rounded bg-surface-2 px-1.5 py-0.5 font-mono text-[10px]",
							children: getModel(message.model).shortName
						})] }) : null,
						message.usage?.totalTokens ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							"aria-hidden": "true",
							children: "·"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-mono text-[10px] text-subtle tabular-nums",
							children: [message.usage.totalTokens, " tok"]
						})] }) : null
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: cn("inline-block rounded-2xl px-4 py-3", isError ? "border border-danger/40 bg-danger/10 text-danger" : isUser ? "rounded-tr-md border border-accent/20 bg-accent/10" : "rounded-tl-md border border-border bg-surface"),
					children: isError ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start gap-2 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "mt-0.5 size-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: message.error?.message ?? "An error occurred" })]
					}) : message.content.length === 0 && isStreaming ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TypingIndicator, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Markdown, {
						content: message.content,
						streaming: isStreaming && Boolean(message.content)
					})
				}),
				isError && message.error?.retryable ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "ghost",
					size: "sm",
					className: "mt-2",
					onClick: () => void retryMessage(message.id),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "size-3.5" }), "Retry"]
				}) : null
			]
		})]
	});
}
function Composer() {
	const active = useActiveConversation();
	const status = useChatStore((s) => s.status);
	const sendMessage = useChatStore((s) => s.sendMessage);
	const stopGeneration = useChatStore((s) => s.stopGeneration);
	const drafts = useChatStore((s) => s.drafts);
	const setDraft = useChatStore((s) => s.setDraft);
	const sendOnEnter = useSettingsStore((s) => s.sendOnEnter);
	const setCycleOpen = useUiStore((s) => s.setCycleOpen);
	const taRef = (0, import_react.useRef)(null);
	const isStreaming = status === "streaming" || status === "submitting";
	const conversationId = active?.id ?? "draft";
	const text = drafts[conversationId] ?? "";
	(0, import_react.useEffect)(() => {
		const el = taRef.current;
		if (!el) return;
		el.style.height = "auto";
		el.style.height = `${Math.min(el.scrollHeight, 180)}px`;
	}, [text]);
	const handleSend = () => {
		const trimmed = text.trim();
		if (!trimmed || isStreaming) return;
		sendMessage(trimmed);
	};
	const handleKey = (e) => {
		if (e.key === "Enter" && !e.shiftKey && sendOnEnter) {
			e.preventDefault();
			handleSend();
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "border-t border-border bg-surface/80 px-3 py-3 backdrop-blur-sm md:px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mx-auto max-w-3xl",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: cn("rounded-2xl border border-border bg-surface-2 transition-colors", "focus-within:border-accent/60"),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
					id: "composer",
					ref: taRef,
					value: text,
					onChange: (e) => setDraft(conversationId, e.target.value),
					onKeyDown: handleKey,
					placeholder: isStreaming ? "Gemma is responding…" : "Message Gemma…",
					rows: 1,
					className: "w-full resize-none bg-transparent px-4 py-3 text-sm text-fg placeholder:text-subtle focus:outline-none disabled:opacity-50"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between px-2 pb-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							type: "button",
							variant: "ghost",
							size: "sm",
							onClick: () => setCycleOpen(true),
							title: "Open Photonic Cycle visualizer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Orbit, { className: "size-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "hidden sm:inline",
								children: "Cycle"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "ml-1 hidden font-mono text-[10px] text-subtle md:inline",
							children: sendOnEnter ? "Enter to send · Shift+Enter for newline" : "Ctrl+Enter to send"
						})]
					}), isStreaming ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						type: "button",
						variant: "danger",
						size: "sm",
						onClick: stopGeneration,
						className: "bg-danger/15",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Square, { className: "size-3 fill-current" }), "Stop"]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						type: "button",
						size: "sm",
						onClick: handleSend,
						disabled: !text.trim(),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "size-3.5" }), "Send"]
					})]
				})]
			})
		})
	});
}
function useAutoScroll() {
	const ref = (0, import_react.useRef)(null);
	const active = useActiveConversation();
	const status = useChatStore((s) => s.status);
	const autoScroll = useSettingsStore((s) => s.autoScroll);
	(0, import_react.useEffect)(() => {
		if (!autoScroll) return;
		const el = ref.current;
		if (!el) return;
		el.scrollTop = el.scrollHeight;
	}, [
		active?.messages,
		status,
		autoScroll
	]);
	return ref;
}
function ConversationView() {
	const active = useActiveConversation();
	const sendMessage = useChatStore((s) => s.sendMessage);
	const scrollRef = useAutoScroll();
	const messages = active?.messages ?? [];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-h-0 min-w-0 flex-1 flex-col",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			ref: scrollRef,
			className: "flex-1 overflow-y-auto",
			children: messages.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { onPrompt: (text) => void sendMessage(text) }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mx-auto max-w-3xl space-y-5 px-4 py-6",
				children: messages.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageBubble, { message: m }, m.id))
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Composer, {})]
	});
}
var Dialog = Dialog$1;
var DialogPortal = DialogPortal$1;
var DialogOverlay = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay$1, {
	ref,
	className: cn("fixed inset-0 z-50 bg-bg/70", className),
	...props
}));
DialogOverlay.displayName = DialogOverlay$1.displayName;
var DialogContent = import_react.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent$1, {
	ref,
	className: cn("fixed top-1/2 left-1/2 z-50 w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 rounded-xl border border-border bg-surface p-5 shadow-[var(--shadow)]", className),
	...props,
	children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogClose, {
		className: "absolute top-3 right-3 rounded-md p-2 text-muted hover:bg-hover hover:text-fg",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "sr-only",
			children: "Close"
		})]
	})]
})] }));
DialogContent.displayName = DialogContent$1.displayName;
function DialogHeader({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: cn("mb-4 space-y-1 pr-8", className),
		...props
	});
}
function DialogTitle({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle$1, {
		className: cn("text-base font-semibold tracking-tight", className),
		...props
	});
}
function DialogDescription({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription$1, {
		className: cn("text-sm text-muted", className),
		...props
	});
}
function clamp(v, min, max) {
	return Math.max(min, Math.min(max, v));
}
function alpha(tau) {
	if (tau < .33) return 1;
	if (tau < .66) {
		const t = (tau - .33) / .33;
		return Math.pow(Math.cos(Math.PI * t / 2), 2);
	}
	return 0;
}
function beta(tau) {
	if (tau < .66) return 0;
	const t = (tau - .66) / .34;
	return Math.pow(Math.sin(Math.PI * t / 2), 2);
}
function gamma(tau) {
	return 1 - alpha(tau) - beta(tau);
}
function entropyFromWeights(a, b, g) {
	const comps = [
		a,
		b,
		g
	].filter((x) => x > .001);
	let s = 0;
	for (const p of comps) s -= p * Math.log2(p);
	return Math.max(0, s);
}
function coherenceAt(tau) {
	if (tau >= .66 && tau <= .72) {
		const t = (tau - .66) / .06;
		return .92 + .07 * Math.sin(t * Math.PI);
	}
	if (tau > .33 && tau < .66) return .5 + .42 * ((tau - .33) / .33);
	if (tau > .72) return .95 - .45 * Math.min(1, (tau - .72) / .28);
	return .5;
}
function phaseOf(tau) {
	if (tau < .33) return "EMBODIED";
	if (tau < .4) return "ZENO_RELEASE";
	if (tau < .66) return "PHOTONIC_EXPANSION";
	if (tau < .72) return "PURE_LIGHT";
	if (tau < .88) return "CONDENSATION";
	return "NEW_BEING";
}
function filamentPattern(tau) {
	const g = gamma(tau);
	const b = beta(tau);
	if (tau < .33) return {
		pattern: 15,
		intensity: 140,
		label: "BIO_DANCE"
	};
	if (tau < .4) return {
		pattern: 15,
		intensity: 255,
		label: "ZENO_FLASH"
	};
	if (tau < .66) return {
		pattern: 5,
		intensity: Math.floor(100 + g * 155),
		label: "FIELD_EXPAND"
	};
	if (tau < .72) return {
		pattern: 5,
		intensity: 240,
		label: "PURE_GOLDEN"
	};
	if (tau < .88) return {
		pattern: 10,
		intensity: Math.floor(80 + b * 160),
		label: "SEEDING"
	};
	return {
		pattern: 15,
		intensity: 145,
		label: "NEW_RHYTHM"
	};
}
function photonicEigenvalues() {
	const phi = (1 + Math.sqrt(5)) / 2;
	const eig = [1];
	for (let i = 1; i < 8; i++) eig.push(Math.pow(1 / phi, i));
	return eig;
}
function neuralEigenvalues(tau) {
	const base = photonicEigenvalues();
	const drift = tau > .33 && tau < .88 ? .012 * Math.sin((tau - .33) * Math.PI * 3) : .002;
	return base.map((v, i) => clamp(v - drift * (i + 1) * .25, .001, 1));
}
function spectralCorrelation(tau) {
	const p = photonicEigenvalues().slice(0, 5);
	const n = neuralEigenvalues(tau).slice(0, 5);
	const mean = (a) => a.reduce((s, x) => s + x, 0) / a.length;
	const mp = mean(p);
	const mn = mean(n);
	let num = 0;
	let dp = 0;
	let dn = 0;
	for (let i = 0; i < p.length; i++) {
		num += (p[i] - mp) * (n[i] - mn);
		dp += (p[i] - mp) ** 2;
		dn += (n[i] - mn) ** 2;
	}
	const denom = Math.sqrt(dp * dn);
	return denom === 0 ? 1 : num / denom;
}
var PhotonicCycleSimulator = class {
	tau = 0;
	history = [];
	maxHistory = 1e3;
	snapshot() {
		const t = this.tau;
		const a = alpha(t);
		const b = beta(t);
		const g = gamma(t);
		return {
			tau: t,
			phase: phaseOf(t),
			alpha: a,
			beta: b,
			gamma: g,
			entropy: entropyFromWeights(a, b, g),
			coherence: coherenceAt(t),
			norm: 1,
			filaments: filamentPattern(t),
			eigenvalues: {
				photonic: photonicEigenvalues().slice(0, 5),
				neural: neuralEigenvalues(t).slice(0, 5)
			},
			spectralCorrelation: spectralCorrelation(t)
		};
	}
	advance(dt) {
		this.tau = clamp(this.tau + dt, 0, 1);
		const s = this.snapshot();
		this.history.push({
			tau: s.tau,
			entropy: s.entropy,
			coherence: s.coherence
		});
		if (this.history.length > this.maxHistory) this.history.shift();
		return s;
	}
	setTau(t) {
		this.tau = clamp(t, 0, 1);
		return this.snapshot();
	}
	reset() {
		this.tau = 0;
		this.history = [];
		return this.snapshot();
	}
	isComplete() {
		return this.tau >= 1;
	}
	fullCycle(steps = 200) {
		this.reset();
		const out = [];
		const dt = 1 / (steps - 1);
		for (let i = 0; i < steps; i++) {
			out.push(this.snapshot());
			if (i < steps - 1) this.advance(dt);
		}
		return out;
	}
};
var globalCycleSimulator = new PhotonicCycleSimulator();
var PHASES = [
	{
		key: "EMBODIED",
		label: "Embodiment",
		range: "τ 0.00–0.33",
		color: "#c85a3a",
		mid: .16
	},
	{
		key: "ZENO_RELEASE",
		label: "Zeno Release",
		range: "τ 0.33–0.40",
		color: "#e8a87c",
		mid: .36
	},
	{
		key: "PHOTONIC_EXPANSION",
		label: "Photonic Expansion",
		range: "τ 0.40–0.66",
		color: "#2d7eb5",
		mid: .53
	},
	{
		key: "PURE_LIGHT",
		label: "Pure Light",
		range: "τ 0.66–0.72",
		color: "#7ec8e3",
		mid: .69
	},
	{
		key: "CONDENSATION",
		label: "Condensation",
		range: "τ 0.72–0.88",
		color: "#0d9669",
		mid: .8
	},
	{
		key: "NEW_BEING",
		label: "New Being",
		range: "τ 0.88–1.00",
		color: "#4ade80",
		mid: .94
	}
];
function Metric({ label, value, color, pct }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-lg border border-border bg-surface-2 p-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mb-1 text-[10px] tracking-wider text-muted uppercase",
				children: label
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "text-lg font-semibold tabular-nums",
				style: { color },
				children: value
			}),
			pct !== void 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-1.5 h-1 overflow-hidden rounded-full bg-border",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "h-full rounded-full transition-[width] duration-150",
					style: {
						width: `${pct}%`,
						background: color
					}
				})
			}) : null
		]
	});
}
function drawCycle(canvas, s) {
	if (!canvas) return;
	const rect = canvas.getBoundingClientRect();
	if (rect.width === 0 || rect.height === 0) return;
	if (canvas.width !== rect.width * devicePixelRatio) {
		canvas.width = rect.width * devicePixelRatio;
		canvas.height = rect.height * devicePixelRatio;
	}
	const ctx = canvas.getContext("2d");
	if (!ctx) return;
	ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
	const w = rect.width;
	const h = rect.height;
	ctx.clearRect(0, 0, w, h);
	ctx.strokeStyle = "rgba(255,255,255,0.04)";
	ctx.lineWidth = 1;
	for (let x = 0; x < w; x += 36) {
		ctx.beginPath();
		ctx.moveTo(x, 0);
		ctx.lineTo(x, h);
		ctx.stroke();
	}
	for (let y = 0; y < h; y += 36) {
		ctx.beginPath();
		ctx.moveTo(0, y);
		ctx.lineTo(w, y);
		ctx.stroke();
	}
	const cx = w / 2;
	const cy = h / 2;
	const arcR = Math.min(w, h) * .32;
	const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, arcR * 1.4);
	const glowColor = s.gamma > .5 ? `rgba(124,158,201,${.12 + s.gamma * .2})` : s.beta > .3 ? `rgba(74,222,128,${.08 + s.beta * .18})` : `rgba(200,90,58,${.06 + s.alpha * .15})`;
	g.addColorStop(0, glowColor);
	g.addColorStop(1, "transparent");
	ctx.fillStyle = g;
	ctx.fillRect(0, 0, w, h);
	ctx.beginPath();
	ctx.arc(cx, cy, arcR, 0, Math.PI * 2);
	ctx.strokeStyle = "rgba(255,255,255,0.12)";
	ctx.lineWidth = 1.5;
	ctx.stroke();
	const midTaus = PHASES.map((p) => p.mid);
	PHASES.forEach((p, i) => {
		const angle = -Math.PI / 2 + midTaus[i] * Math.PI * 2;
		const px = cx + Math.cos(angle) * arcR;
		const py = cy + Math.sin(angle) * arcR;
		ctx.beginPath();
		ctx.arc(px, py, 4, 0, Math.PI * 2);
		ctx.fillStyle = p.color;
		ctx.fill();
	});
	for (let i = 0; i < 16; i++) {
		const tt = Math.max(0, s.tau - i * .012);
		const ta = -Math.PI / 2 + tt * Math.PI * 2;
		const tx = cx + Math.cos(ta) * arcR;
		const ty = cy + Math.sin(ta) * arcR;
		ctx.beginPath();
		ctx.arc(tx, ty, 3.5 - i * .18, 0, Math.PI * 2);
		ctx.fillStyle = `rgba(124,158,201,${(1 - i / 16) * .7})`;
		ctx.fill();
	}
	const curAngle = -Math.PI / 2 + s.tau * Math.PI * 2;
	const curX = cx + Math.cos(curAngle) * arcR;
	const curY = cy + Math.sin(curAngle) * arcR;
	ctx.beginPath();
	ctx.arc(curX, curY, 7, 0, Math.PI * 2);
	const pg = ctx.createRadialGradient(curX, curY, 0, curX, curY, 11);
	pg.addColorStop(0, "#ffffff");
	pg.addColorStop(.5, s.gamma > .5 ? "#7ec8e3" : s.beta > .3 ? "#4ade80" : "#e8a87c");
	pg.addColorStop(1, "transparent");
	ctx.fillStyle = pg;
	ctx.fill();
	ctx.fillStyle = "rgba(255,255,255,0.9)";
	ctx.font = "bold 13px IBM Plex Mono, monospace";
	ctx.textAlign = "center";
	ctx.fillText(`τ=${s.tau.toFixed(3)}`, cx, cy + 4);
	ctx.font = "10px IBM Plex Mono, monospace";
	ctx.fillStyle = "rgba(255,255,255,0.5)";
	ctx.fillText("‖Ψ‖=1.000", cx, cy + 20);
}
function drawPlasma(canvas, s, time) {
	if (!canvas) return;
	const rect = canvas.getBoundingClientRect();
	if (rect.width === 0 || rect.height === 0) return;
	if (canvas.width !== rect.width * devicePixelRatio) {
		canvas.width = rect.width * devicePixelRatio;
		canvas.height = rect.height * devicePixelRatio;
	}
	const ctx = canvas.getContext("2d");
	if (!ctx) return;
	ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
	const w = rect.width;
	const h = rect.height;
	ctx.clearRect(0, 0, w, h);
	const cx = w / 2;
	const cy = h / 2;
	const r = Math.min(w, h) * .32;
	const intensity = s.filaments.intensity / 255;
	const sg = ctx.createRadialGradient(cx, cy, r * .1, cx, cy, r * 1.3);
	sg.addColorStop(0, `rgba(180,220,255,${.35 * intensity})`);
	sg.addColorStop(.4, `rgba(100,160,220,${.18 * intensity})`);
	sg.addColorStop(1, "transparent");
	ctx.fillStyle = sg;
	ctx.beginPath();
	ctx.arc(cx, cy, r * 1.3, 0, Math.PI * 2);
	ctx.fill();
	ctx.beginPath();
	ctx.arc(cx, cy, r, 0, Math.PI * 2);
	ctx.strokeStyle = "rgba(150,200,255,0.3)";
	ctx.lineWidth = 1;
	ctx.stroke();
	const filColors = [
		"#c85a3a",
		"#2d7eb5",
		"#7ec8e3",
		"#0d9669"
	];
	for (let qi = 0; qi < 4; qi++) {
		const active = s.filaments.pattern >> 3 - qi & 1;
		const angle = -Math.PI / 2 + qi * Math.PI / 2;
		const qx = cx + Math.cos(angle) * r * .7;
		const qy = cy + Math.sin(angle) * r * .7;
		if (active) {
			ctx.beginPath();
			const steps = 18;
			for (let st = 0; st <= steps; st++) {
				const sf = st / steps;
				const px = cx + (qx - cx) * sf + Math.sin(sf * 8 + time * .003 + qi) * 6 * sf;
				const py = cy + (qy - cy) * sf + Math.cos(sf * 6 + time * .004 + qi * 2) * 5 * sf;
				if (st === 0) ctx.moveTo(px, py);
				else ctx.lineTo(px, py);
			}
			ctx.strokeStyle = filColors[qi];
			ctx.globalAlpha = .3 + intensity * .7;
			ctx.lineWidth = 1.5 + intensity * 2;
			ctx.stroke();
			ctx.globalAlpha = 1;
			ctx.beginPath();
			ctx.arc(qx, qy, 4 + intensity * 4, 0, Math.PI * 2);
			const ng = ctx.createRadialGradient(qx, qy, 0, qx, qy, 10);
			ng.addColorStop(0, "#ffffff");
			ng.addColorStop(.5, filColors[qi]);
			ng.addColorStop(1, "transparent");
			ctx.fillStyle = ng;
			ctx.fill();
		} else {
			ctx.beginPath();
			ctx.arc(qx, qy, 2.5, 0, Math.PI * 2);
			ctx.fillStyle = "rgba(255,255,255,0.15)";
			ctx.fill();
		}
	}
	ctx.beginPath();
	ctx.arc(cx, cy, 5 + intensity * 3, 0, Math.PI * 2);
	const cg = ctx.createRadialGradient(cx, cy, 0, cx, cy, 12);
	cg.addColorStop(0, "#ffffff");
	cg.addColorStop(.5, s.tau > .33 && s.tau < .4 ? "#e8d48b" : "rgba(180,220,255,0.8)");
	cg.addColorStop(1, "transparent");
	ctx.fillStyle = cg;
	ctx.fill();
}
function CycleModal() {
	const open = useUiStore((s) => s.cycleOpen);
	const setOpen = useUiStore((s) => s.setCycleOpen);
	const canvasRef = (0, import_react.useRef)(null);
	const plasmaRef = (0, import_react.useRef)(null);
	const rafRef = (0, import_react.useRef)(null);
	const [running, setRunning] = (0, import_react.useState)(false);
	const [speed, setSpeed] = (0, import_react.useState)(1);
	const [state, setState] = (0, import_react.useState)(() => globalCycleSimulator.snapshot());
	(0, import_react.useEffect)(() => {
		if (!open) {
			setRunning(false);
			return;
		}
		setState(globalCycleSimulator.snapshot());
		let last = performance.now();
		const tick = (now) => {
			const dt = (now - last) / 1e3;
			last = now;
			if (running) {
				const s = globalCycleSimulator.advance(dt * .08 * speed);
				setState(s);
				if (globalCycleSimulator.isComplete()) setRunning(false);
			}
			drawCycle(canvasRef.current, globalCycleSimulator.snapshot());
			drawPlasma(plasmaRef.current, globalCycleSimulator.snapshot(), now);
			rafRef.current = requestAnimationFrame(tick);
		};
		rafRef.current = requestAnimationFrame(tick);
		return () => {
			if (rafRef.current) cancelAnimationFrame(rafRef.current);
		};
	}, [
		open,
		running,
		speed
	]);
	const phaseIdx = PHASES.findIndex((p) => p.key === state.phase);
	const jumpToPhase = (idx) => {
		const phase = PHASES[idx];
		if (!phase) return;
		setState(globalCycleSimulator.setTau(phase.mid));
		setRunning(false);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange: setOpen,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "max-h-[92vh] max-w-5xl overflow-hidden p-0",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex items-center justify-between border-b border-border px-5 py-3 pr-12",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, {
					className: "mb-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Photonic-Biological Condensation Cycle" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogDescription, {
						className: "font-mono",
						children: [
							"τ = ",
							state.tau.toFixed(3),
							" · phase:",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								style: { color: PHASES[phaseIdx]?.color },
								children: state.phase
							}),
							" · ‖Ψ‖ = ",
							state.norm.toFixed(3)
						]
					})]
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "max-h-[calc(92vh-4.5rem)] space-y-4 overflow-y-auto p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-2 gap-1 sm:grid-cols-3 lg:grid-cols-6",
						children: PHASES.map((p, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => jumpToPhase(i),
							className: cn("rounded-lg border px-2 py-2 text-left text-xs transition-colors", i === phaseIdx ? "border-accent/50 bg-accent/15" : "border-border bg-surface-2 hover:border-accent/30"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-medium",
								style: { color: i === phaseIdx ? p.color : void 0 },
								children: p.label
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-0.5 font-mono text-[10px] text-subtle",
								children: p.range
							})]
						}, p.key))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-1 gap-4 lg:grid-cols-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "rounded-xl border border-border bg-[#0b1220] p-3 lg:col-span-2",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", {
								ref: canvasRef,
								className: "block h-[220px] w-full rounded-lg sm:h-[280px]"
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl border border-border bg-[#050810] p-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mb-2 text-[11px] font-medium tracking-wider text-muted uppercase",
									children: "Plasma output"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", {
									ref: plasmaRef,
									className: "block h-[140px] w-full rounded-lg"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-3 grid grid-cols-4 gap-1 text-center",
									children: [
										"Q0",
										"Q1",
										"Q2",
										"Q3"
									].map((q, i) => {
										const on = state.filaments.pattern >> 3 - i & 1;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "rounded py-1 font-mono text-[10px]",
											style: {
												background: on ? "rgba(124,158,201,0.15)" : "rgba(128,128,128,0.05)",
												color: on ? "#a3b8c9" : "#4b5563"
											},
											children: [
												q,
												" ",
												on ? "ON" : "—"
											]
										}, q);
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-2 font-mono text-[10px] text-muted",
									children: [
										"pattern: 0b",
										state.filaments.pattern.toString(2).padStart(4, "0"),
										" · intensity:",
										" ",
										state.filaments.intensity
									]
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-3 md:grid-cols-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, {
								label: "α Bio",
								value: state.alpha.toFixed(3),
								color: "#c85a3a",
								pct: state.alpha * 100
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, {
								label: "γ Photonic",
								value: state.gamma.toFixed(3),
								color: "#7c9ec9",
								pct: state.gamma * 100
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, {
								label: "β New-bio",
								value: state.beta.toFixed(3),
								color: "#4ade80",
								pct: state.beta * 100
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, {
								label: "Entropy S",
								value: state.entropy.toFixed(3),
								color: "#c9a36a"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, {
								label: "Coherence C",
								value: state.coherence.toFixed(3),
								color: "#a3b8c9"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-3 rounded-xl border border-border bg-surface-2 p-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "sm",
								onClick: () => {
									if (globalCycleSimulator.isComplete()) globalCycleSimulator.reset();
									setRunning((r) => !r);
								},
								children: running ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, { className: "size-3.5" }), "Pause"] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "size-3.5" }), globalCycleSimulator.isComplete() ? "Replay" : "Play"] })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "secondary",
								size: "sm",
								onClick: () => {
									setState(globalCycleSimulator.reset());
									setRunning(false);
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "size-3.5" }), "Reset"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs text-muted",
										children: "Speed"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "range",
										min: "0.2",
										max: "4",
										step: "0.1",
										value: speed,
										onChange: (e) => setSpeed(parseFloat(e.target.value)),
										className: "w-28 accent-accent"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "w-10 font-mono text-xs tabular-nums",
										children: [speed.toFixed(1), "×"]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "ml-auto font-mono text-[11px] text-muted",
								children: ["filament: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-ice",
									children: state.filaments.label
								})]
							})
						]
					})
				]
			})]
		})
	});
}
var DropdownMenu = Root2;
var DropdownMenuTrigger = Trigger;
var DropdownMenuContent = import_react.forwardRef(({ className, sideOffset = 6, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Portal2, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Content2, {
	ref,
	sideOffset,
	className: cn("z-50 min-w-40 overflow-hidden rounded-lg border border-border bg-surface p-1 shadow-[var(--shadow)]", className),
	...props
}) }));
DropdownMenuContent.displayName = Content2.displayName;
var DropdownMenuItem = import_react.forwardRef(({ className, inset, danger, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Item2, {
	ref,
	className: cn("relative flex min-h-11 cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 text-sm outline-none select-none md:min-h-0", "focus:bg-hover data-disabled:pointer-events-none data-disabled:opacity-40", inset && "pl-8", danger ? "text-danger" : "text-fg", className),
	...props
}));
DropdownMenuItem.displayName = Item2.displayName;
var DropdownMenuSeparator = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Separator2, {
	ref,
	className: cn("-mx-1 my-1 h-px bg-border", className),
	...props
}));
DropdownMenuSeparator.displayName = Separator2.displayName;
function Header() {
	const active = useActiveConversation();
	const setModel = useChatStore((s) => s.setModel);
	const setSidebarOpen = useUiStore((s) => s.setSidebarOpen);
	const setSettingsOpen = useUiStore((s) => s.setSettingsOpen);
	const setCycleOpen = useUiStore((s) => s.setCycleOpen);
	const model = getModel(active?.model);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "flex h-12 shrink-0 items-center justify-between gap-3 border-b border-border bg-surface/60 px-3 backdrop-blur-sm",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex min-w-0 items-center gap-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "ghost",
					size: "icon",
					className: "lg:hidden",
					onClick: () => setSidebarOpen(true),
					"aria-label": "Open conversations",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { className: "size-4" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "truncate text-sm font-medium",
					children: active?.title ?? "Gemma"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "hidden font-mono text-[11px] text-subtle sm:inline",
					children: active ? `${active.messages.length} msg` : ""
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-1",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenu, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuTrigger, {
					asChild: true,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "secondary",
						size: "sm",
						className: "hidden sm:inline-flex",
						children: model.name
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuContent, {
					align: "end",
					children: MODELS.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuItem, {
						onSelect: () => setModel(m.id),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: m.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-[11px] text-muted",
							children: m.description
						})] })
					}, m.id))
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "ghost",
					size: "icon",
					onClick: () => setCycleOpen(true),
					"aria-label": "Photonic cycle",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Orbit, { className: "size-4" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "ghost",
					size: "icon",
					onClick: () => setSettingsOpen(true),
					"aria-label": "Settings",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Settings, { className: "size-4" })
				})
			]
		})]
	});
}
var GROUP_ORDER = [
	"Pinned",
	"Today",
	"Yesterday",
	"Last 7 days",
	"Older"
];
function SidebarBody() {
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
	const [renamingId, setRenamingId] = (0, import_react.useState)(null);
	const [renameValue, setRenameValue] = (0, import_react.useState)("");
	const grouped = (0, import_react.useMemo)(() => {
		const map = /* @__PURE__ */ new Map();
		for (const group of GROUP_ORDER) map.set(group, []);
		for (const c of conversations) {
			const g = conversationGroup(c.updatedAt, c.pinned);
			map.get(g)?.push(c);
		}
		return GROUP_ORDER.filter((g) => (map.get(g)?.length ?? 0) > 0).map((g) => ({
			group: g,
			items: map.get(g) ?? []
		}));
	}, [conversations]);
	const startRename = (c) => {
		setRenamingId(c.id);
		setRenameValue(c.title);
	};
	const commitRename = () => {
		if (renamingId) renameConversation(renamingId, renameValue);
		setRenamingId(null);
	};
	const pick = (id) => {
		selectConversation(id);
		setSidebarOpen(false);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-full flex-col bg-surface",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "border-b border-border p-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-3 flex items-center gap-2 px-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex size-8 items-center justify-center rounded-lg border border-border bg-surface-2",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
							width: "16",
							height: "16",
							viewBox: "0 0 32 32",
							fill: "none",
							"aria-hidden": "true",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
									cx: "16",
									cy: "16",
									r: "12",
									stroke: "#9eb3c7",
									strokeWidth: "1.6"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
									cx: "16",
									cy: "16",
									r: "6",
									stroke: "#d97757",
									strokeWidth: "1.6"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
									cx: "16",
									cy: "16",
									r: "2.4",
									fill: "#d97757"
								})
							]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-sm font-semibold tracking-tight",
						children: "Gemma"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "font-mono text-[10px] text-subtle",
						children: "Sovereign v4.5"
					})] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					className: "w-full",
					onClick: () => createConversation(),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" }), "New conversation"]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-1 border-b border-border p-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => {
						setCycleOpen(true);
						setSidebarOpen(false);
					},
					className: "flex min-h-11 w-full items-center gap-2 rounded-lg px-3 text-sm text-muted transition-colors hover:bg-hover hover:text-fg",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Orbit, { className: "size-4 text-ice" }), "Photonic Cycle"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => {
						setSettingsOpen(true);
						setSidebarOpen(false);
					},
					className: "flex min-h-11 w-full items-center gap-2 rounded-lg px-3 text-sm text-muted transition-colors hover:bg-hover hover:text-fg",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Settings, { className: "size-4" }), "Settings"]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex-1 overflow-y-auto p-2",
				children: grouped.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "px-3 py-6 text-xs text-subtle italic",
					children: "No conversations yet"
				}) : grouped.map(({ group, items }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "px-3 py-2 text-[10px] font-medium tracking-wider text-subtle uppercase",
						children: group
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "space-y-0.5",
						children: items.map((c) => {
							const isActive = c.id === activeId;
							const last = c.messages[c.messages.length - 1];
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: cn("group flex items-start gap-1 rounded-lg border px-2 py-2 transition-colors", isActive ? "border-accent/30 bg-accent/10" : "border-transparent hover:bg-hover"),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => pick(c.id),
									className: "min-w-0 flex-1 text-left",
									children: renamingId === c.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										autoFocus: true,
										value: renameValue,
										onChange: (e) => setRenameValue(e.target.value),
										onBlur: commitRename,
										onKeyDown: (e) => {
											if (e.key === "Enter") commitRename();
											if (e.key === "Escape") setRenamingId(null);
										},
										onClick: (e) => e.stopPropagation(),
										className: "h-8 w-full rounded-md border border-accent/40 bg-bg px-2 text-sm text-fg outline-none"
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "truncate text-sm font-medium text-fg",
										children: c.title
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-0.5 truncate text-[11px] text-subtle",
										children: last ? `${last.role === "user" ? "You: " : ""}${last.content.slice(0, 48) || "…"}` : "No messages"
									})] })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenu, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuTrigger, {
									asChild: true,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										className: "flex size-8 shrink-0 items-center justify-center rounded-md text-subtle opacity-100 hover:bg-surface-2 hover:text-fg md:opacity-0 md:group-hover:opacity-100",
										"aria-label": "Conversation actions",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ellipsis, { className: "size-4" })
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuContent, {
									align: "end",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuItem, {
											onSelect: () => startRename(c),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "size-3.5" }), "Rename"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuItem, {
											onSelect: () => pinConversation(c.id),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pin, { className: "size-3.5" }), c.pinned ? "Unpin" : "Pin"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuSeparator, {}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuItem, {
											danger: true,
											onSelect: () => deleteConversation(c.id),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-3.5" }), "Delete"]
										})
									]
								})] })]
							}, c.id);
						})
					})]
				}, group))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "border-t border-border p-3",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 px-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-2 rounded-full bg-success" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-mono text-xs text-muted",
						children: "‖Ψ‖=1.000"
					})]
				})
			})
		]
	});
}
function Sidebar() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("aside", {
		className: "animate-sidebar-in hidden h-full w-72 shrink-0 border-r border-border lg:flex lg:flex-col",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SidebarBody, {})
	});
}
function Label({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
		className: cn("text-xs font-medium tracking-wide text-muted uppercase", className),
		...props
	});
}
var Slider = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Slider$1, {
	ref,
	className: cn("relative flex w-full touch-none items-center select-none", className),
	...props,
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SliderTrack, {
		className: "relative h-1.5 w-full grow overflow-hidden rounded-full bg-hover",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SliderRange, { className: "absolute h-full bg-accent" })
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SliderThumb, { className: "block h-4 w-4 rounded-full border border-accent bg-fg shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60" })]
}));
Slider.displayName = Slider$1.displayName;
var Switch = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch$1, {
	className: cn("peer inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border border-border transition-colors", "data-[state=checked]:bg-accent data-[state=unchecked]:bg-hover", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 disabled:cursor-not-allowed disabled:opacity-50", className),
	...props,
	ref,
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SwitchThumb, { className: cn("pointer-events-none block h-4 w-4 rounded-full bg-fg shadow-sm transition-transform", "data-[state=checked]:translate-x-[22px] data-[state=unchecked]:translate-x-[3px]") })
}));
Switch.displayName = Switch$1.displayName;
var Textarea = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
	className: cn("flex min-h-11 w-full resize-none rounded-md border border-border bg-surface-2 px-3 py-2 text-sm text-fg placeholder:text-subtle", "transition-colors duration-150 focus-visible:border-accent focus-visible:outline-none", "disabled:cursor-not-allowed disabled:opacity-50", className),
	ref,
	...props
}));
Textarea.displayName = "Textarea";
function SettingsPanel() {
	const open = useUiStore((s) => s.settingsOpen);
	const setOpen = useUiStore((s) => s.setSettingsOpen);
	const settings = useSettingsStore();
	const active = useActiveConversation();
	const setModel = useChatStore((s) => s.setModel);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange: setOpen,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "max-h-[85vh] overflow-y-auto",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Settings" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: "Tune generation, scrolling, and the Gemma system prompt." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "model",
						children: "Model"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
						id: "model",
						value: active?.model ?? MODELS[0].id,
						onChange: (e) => setModel(e.target.value),
						className: "mt-2 flex h-11 w-full rounded-md border border-border bg-surface-2 px-3 text-sm text-fg",
						children: MODELS.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: m.id,
							children: m.name
						}, m.id))
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mb-2 flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Temperature" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-mono text-sm tabular-nums",
								children: settings.generation.temperature.toFixed(2)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
							min: 0,
							max: 1.5,
							step: .05,
							value: [settings.generation.temperature],
							onValueChange: ([v]) => settings.updateGeneration("temperature", v ?? .7)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-1 flex justify-between font-mono text-[10px] text-subtle",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "precise" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "balanced" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "creative" })
							]
						})
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-2 flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Max output tokens" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-mono text-sm tabular-nums",
							children: settings.generation.maxOutputTokens
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
						min: 256,
						max: MAX_OUTPUT_TOKENS,
						step: 64,
						value: [settings.generation.maxOutputTokens],
						onValueChange: ([v]) => settings.updateGeneration("maxOutputTokens", v ?? 1024)
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "system",
						children: "System instruction"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
						id: "system",
						className: "mt-2 min-h-28",
						value: settings.generation.systemInstruction,
						onChange: (e) => settings.updateGeneration("systemInstruction", e.target.value)
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "flex min-h-11 cursor-pointer items-center justify-between gap-3 rounded-lg border border-border bg-surface-2 px-3 py-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-sm font-medium",
							children: "Auto-scroll to new messages"
						}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
							checked: settings.autoScroll,
							onCheckedChange: settings.setAutoScroll
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "flex min-h-11 cursor-pointer items-center justify-between gap-3 rounded-lg border border-border bg-surface-2 px-3 py-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-sm font-medium",
							children: "Send on Enter"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-xs text-muted",
							children: "Shift+Enter inserts a newline"
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
							checked: settings.sendOnEnter,
							onCheckedChange: settings.setSendOnEnter
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "secondary",
						className: "w-full",
						onClick: () => settings.reset(),
						children: "Reset to defaults"
					})
				]
			})]
		})
	});
}
var Sheet = Dialog$1;
var SheetContent = import_react.forwardRef(({ className, children, side = "left", ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogPortal$1, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay$1, { className: "fixed inset-0 z-50 bg-bg/70" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent$1, {
	ref,
	className: cn("fixed z-50 flex h-full w-[min(20rem,calc(100%-2rem))] flex-col border-border bg-surface shadow-[var(--shadow)]", side === "left" ? "inset-y-0 left-0 border-r" : "inset-y-0 right-0 border-l", className),
	...props,
	children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle$1, {
			className: "sr-only",
			children: "Conversations"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription$1, {
			className: "sr-only",
			children: "Browse and manage Gemma conversations"
		}),
		children
	]
})] }));
SheetContent.displayName = "SheetContent";
function useKeyboardShortcuts() {
	const createConversation = useChatStore((s) => s.createConversation);
	const stopGeneration = useChatStore((s) => s.stopGeneration);
	const status = useChatStore((s) => s.status);
	const setSettingsOpen = useUiStore((s) => s.setSettingsOpen);
	const setCycleOpen = useUiStore((s) => s.setCycleOpen);
	const setSidebarOpen = useUiStore((s) => s.setSidebarOpen);
	(0, import_react.useEffect)(() => {
		const onKey = (e) => {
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
			if (e.key === "Escape" && status === "streaming") stopGeneration();
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [
		createConversation,
		setCycleOpen,
		setSettingsOpen,
		setSidebarOpen,
		status,
		stopGeneration
	]);
}
function ShellInner() {
	const sidebarOpen = useUiStore((s) => s.sidebarOpen);
	const setSidebarOpen = useUiStore((s) => s.setSidebarOpen);
	const [aiAvailable, setAiAvailable] = (0, import_react.useState)(null);
	useKeyboardShortcuts();
	(0, import_react.useEffect)(() => {
		let cancelled = false;
		checkAiAvailable().then((ok) => {
			if (!cancelled) setAiAvailable(ok);
		}).catch(() => {
			if (!cancelled) setAiAvailable(false);
		});
		return () => {
			cancelled = true;
		};
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-dvh overflow-hidden bg-bg text-fg",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				href: "#composer",
				className: "sr-only focus:not-sr-only focus:absolute focus:z-50 focus:m-3 focus:rounded-md focus:bg-surface focus:px-3 focus:py-2",
				children: "Skip to composer"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sidebar, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sheet, {
				open: sidebarOpen,
				onOpenChange: setSidebarOpen,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetContent, {
					side: "left",
					className: "w-72 bg-surface p-0",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SidebarBody, {})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex min-w-0 flex-1 flex-col",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
					aiAvailable === false ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "border-b border-danger/30 bg-danger/10 px-4 py-2 text-center text-xs text-danger",
						children: "Gemma is offline in this environment. You can still browse saved chats, but new replies cannot be generated."
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConversationView, {})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsPanel, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CycleModal, {})
		]
	});
}
function AppShell() {
	const [ready, setReady] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => setReady(true), []);
	if (!ready) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex h-dvh items-center justify-center bg-bg text-muted",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "text-sm",
			children: "Loading Gemma…"
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShellInner, {});
}
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {});
}
//#endregion
export { Home as component };
