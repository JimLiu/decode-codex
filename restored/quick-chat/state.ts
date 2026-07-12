// Restored from ref/webview/assets/app-initial~app-main~new-thread-panel-page~appgen-library-page~hotkey-window-thread-page~ho~jodr0e7v-CZ6beq_4.js
// Quick-chat lifecycle state used by TUe/SUe.
import {
  appScopeRoot,
  createAppScopeSignal,
} from "../boundaries/app-scope";

export type QuickChatDockPosition =
  | "bottom-left"
  | "bottom-right"
  | null;
export type QuickChatSession = {
  conversationId: string;
  hasConversation: boolean;
  initialScrollMode: "follow" | "anchor-latest";
  selectedTextSourceConversationId: string | null;
  title: string | null;
};
export type QuickChatSize = { height: number; width: number };
export type QuickChatStore = {
  get<T>(signal: unknown): T;
  set<T>(signal: unknown, value: T | ((current: T) => T)): void;
};

export const DEFAULT_QUICK_CHAT_SIZE: QuickChatSize = {
  height: 640,
  width: 560,
};
export const QUICK_CHAT_CLOSED_SESSION_RETENTION_MS = 70_000;

export const quickChatOpenSignal = createAppScopeSignal(
  appScopeRoot,
  false,
);
export const quickChatHasOpenedSignal = createAppScopeSignal(
  appScopeRoot,
  false,
);
export const quickChatLandingSignal = createAppScopeSignal<"welcome" | "recent">(
  appScopeRoot,
  "recent",
);
export const quickChatDockPositionSignal =
  createAppScopeSignal<QuickChatDockPosition>(appScopeRoot, "bottom-right");
export const quickChatSizeSignal = createAppScopeSignal<QuickChatSize>(
  appScopeRoot,
  DEFAULT_QUICK_CHAT_SIZE,
);
export const quickChatSessionSignal =
  createAppScopeSignal<QuickChatSession | null>(appScopeRoot, null);

function createConversationId() {
  return crypto.randomUUID();
}

export function createQuickChatSession(
  store: QuickChatStore,
  {
    conversationId = createConversationId(),
    initialScrollMode = "follow",
    selectedTextSourceConversationId = null,
  }: Partial<
    Pick<
      QuickChatSession,
      | "conversationId"
      | "initialScrollMode"
      | "selectedTextSourceConversationId"
    >
  > = {},
) {
  store.set(quickChatSessionSignal, {
    conversationId,
    hasConversation: false,
    initialScrollMode,
    selectedTextSourceConversationId,
    title: null,
  });
  return conversationId;
}

function revealQuickChat(store: QuickChatStore, hasConversation: boolean) {
  const firstOpen = !store.get<boolean>(quickChatHasOpenedSignal);
  store.set(quickChatHasOpenedSignal, true);
  store.set(
    quickChatLandingSignal,
    firstOpen && !hasConversation ? "welcome" : "recent",
  );
  store.set(quickChatOpenSignal, true);
}

export function openQuickChat(store: QuickChatStore) {
  const session = store.get<QuickChatSession | null>(quickChatSessionSignal);
  if (session == null) createQuickChatSession(store);
  revealQuickChat(store, session?.hasConversation ?? false);
}

export function openFreshQuickChat(store: QuickChatStore) {
  createQuickChatSession(store);
  revealQuickChat(store, false);
}

export function toggleQuickChat(store: QuickChatStore) {
  if (store.get<boolean>(quickChatOpenSignal)) {
    closeQuickChat(store);
  } else {
    openQuickChat(store);
  }
}

export function closeQuickChat(store: QuickChatStore) {
  store.set(quickChatOpenSignal, false);
  store.set(quickChatLandingSignal, "recent");
}

export function openExistingQuickChatConversation(
  store: QuickChatStore,
  conversationId: string,
  title: string | null,
) {
  store.set(quickChatSessionSignal, {
    conversationId,
    hasConversation: true,
    initialScrollMode: "follow",
    selectedTextSourceConversationId: null,
    title,
  });
  revealQuickChat(store, true);
}

export function markQuickChatConversationStarted(
  store: QuickChatStore,
  conversationId: string,
) {
  const session = store.get<QuickChatSession | null>(quickChatSessionSignal);
  if (
    session?.conversationId !== conversationId ||
    session.hasConversation
  ) {
    return;
  }
  store.set(quickChatSessionSignal, { ...session, hasConversation: true });
  store.set(quickChatLandingSignal, "recent");
}

export function setQuickChatDockPosition(
  store: QuickChatStore,
  position: QuickChatDockPosition,
) {
  store.set(quickChatDockPositionSignal, position);
}

export function setQuickChatSize(store: QuickChatStore, size: QuickChatSize) {
  store.set(quickChatSizeSignal, size);
}

export function scheduleClosedQuickChatSessionCleanup(store: QuickChatStore) {
  if (store.get<boolean>(quickChatOpenSignal)) return () => {};
  const timeout = globalThis.setTimeout(() => {
    if (!store.get<boolean>(quickChatOpenSignal)) {
      store.set(quickChatSessionSignal, null);
    }
  }, QUICK_CHAT_CLOSED_SESSION_RETENTION_MS);
  return () => globalThis.clearTimeout(timeout);
}
