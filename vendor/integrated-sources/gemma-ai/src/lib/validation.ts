export const MAX_MESSAGE_CHARS = 16_000;
export const MAX_OUTPUT_TOKENS = 2048;
export const MIN_OUTPUT_TOKENS = 256;

export function validateMessage(content: string): string | null {
  const trimmed = content.trim();
  if (!trimmed) return "Message is empty.";
  if (trimmed.length > MAX_MESSAGE_CHARS) {
    return `Message is too long (${trimmed.length.toLocaleString()} / ${MAX_MESSAGE_CHARS.toLocaleString()} characters).`;
  }
  return null;
}

export function clampTemperature(n: number): number {
  if (!Number.isFinite(n)) return 0.7;
  return Math.min(1.5, Math.max(0, n));
}

export function clampTopP(n: number): number {
  if (!Number.isFinite(n)) return 1;
  return Math.min(1, Math.max(0, n));
}

export function clampMaxTokens(n: number): number {
  if (!Number.isFinite(n)) return 1024;
  return Math.min(MAX_OUTPUT_TOKENS, Math.max(MIN_OUTPUT_TOKENS, Math.round(n)));
}
