// Restored from ref/webview/assets/app-initial~app-main~quick-chat-window-page-BcSWfURC.js
// Escape-key priority and Add-to-Codex operation used by the Quick Chat popover.
export type QuickChatEscapeAction =
  | "close-detail"
  | "pop-nested-view"
  | "close-history"
  | "close-popover"
  | null;

export function resolveQuickChatEscapeAction({
  detailOpen,
  eventDefaultPrevented,
  historyOpen,
  nestedViewCount,
  variant,
}: {
  detailOpen: boolean;
  eventDefaultPrevented: boolean;
  historyOpen: boolean;
  nestedViewCount: number;
  variant: "floating" | "window";
}): QuickChatEscapeAction {
  if (eventDefaultPrevented) return null;
  if (detailOpen) return "close-detail";
  if (nestedViewCount > 0) return "pop-nested-view";
  if (historyOpen) return "close-history";
  return variant === "floating" ? "close-popover" : null;
}

export type AddQuickChatToCodexInput = {
  conversationId: string | null;
  fallbackTitle: string;
  title: string | null | undefined;
};

export type AddQuickChatToCodexResult =
  | { status: "unavailable" }
  | { status: "succeeded" }
  | { status: "failed"; error: unknown };

export async function addQuickChatToCodex({
  input,
  onAddToComposer,
}: {
  input: AddQuickChatToCodexInput;
  onAddToComposer(args: { conversationId: string; title: string }): Promise<void>;
}): Promise<AddQuickChatToCodexResult> {
  if (input.conversationId == null) return { status: "unavailable" };
  try {
    await onAddToComposer({
      conversationId: input.conversationId,
      title: input.title?.trim() || input.fallbackTitle,
    });
    return { status: "succeeded" };
  } catch (error) {
    return { status: "failed", error };
  }
}
