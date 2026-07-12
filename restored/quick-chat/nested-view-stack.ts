// Restored from ref/webview/assets/app-initial~app-main~quick-chat-window-page-BcSWfURC.js
// Nested sidebar-search and detail-view stack behavior used by Ibe.
export type QuickChatNestedSearch = {
  cancel(): void;
  conversationId: string;
  returnFocus: HTMLElement | null;
  title: string;
};

export type QuickChatDetailRequest<TRequest = unknown> = TRequest & {
  returnFocus: HTMLElement | null;
};

export function captureQuickChatReturnFocus() {
  return document.activeElement instanceof HTMLElement
    ? document.activeElement
    : null;
}

export function pushQuickChatNestedSearch(
  stack: readonly QuickChatNestedSearch[],
  search: Omit<QuickChatNestedSearch, "returnFocus">,
) {
  return [
    ...stack,
    { ...search, returnFocus: captureQuickChatReturnFocus() },
  ];
}

export function createQuickChatDetailRequest<TRequest extends object>(
  request: TRequest,
): QuickChatDetailRequest<TRequest> {
  return { ...request, returnFocus: captureQuickChatReturnFocus() };
}

function restoreFocus(element: HTMLElement | null | undefined) {
  requestAnimationFrame(() => element?.focus());
}

export function closeQuickChatDetail<TRequest extends object>(
  request: QuickChatDetailRequest<TRequest> | null,
) {
  restoreFocus(request?.returnFocus);
  return null;
}

export function truncateQuickChatNestedSearches(
  stack: readonly QuickChatNestedSearch[],
  startIndex: number,
) {
  const removed = stack.slice(startIndex);
  const returnFocus = removed[0]?.returnFocus;
  if (removed.length !== 0) {
    for (const item of removed) item.cancel();
    restoreFocus(returnFocus);
  }
  return stack.slice(0, startIndex);
}

export function popQuickChatNestedSearch(
  stack: readonly QuickChatNestedSearch[],
) {
  return truncateQuickChatNestedSearches(stack, stack.length - 1);
}

export function cancelAllQuickChatNestedSearches(
  stack: readonly QuickChatNestedSearch[],
) {
  for (const item of stack) item.cancel();
}
