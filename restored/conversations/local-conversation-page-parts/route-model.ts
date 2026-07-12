// Restored from ref/webview/assets/local-conversation-page-BU8CFfWN.js

export type LocalConversationRouteKind =
  | "client-local-thread"
  | "local-thread"
  | string;

export type PendingProjectlessThread = {
  hostId?: string | null;
  status: "creating" | "failed";
  title?: string | null;
};

export type LocalConversationRouteView =
  | { kind: "conversation" }
  | { kind: "pending-projectless"; thread: PendingProjectlessThread }
  | { kind: "redirect-home"; prefillCwd?: string | null }
  | { kind: "remote-connection-unavailable" };

export function resolveLocalConversationRouteView({
  conversationCwd,
  conversationExists,
  conversationId,
  conversationWasLoaded,
  hostAvailability,
  pendingProjectlessThread,
  routeKind,
  threadWasDeleted,
}: {
  conversationCwd?: string | null;
  conversationExists: boolean;
  conversationId?: string | null;
  conversationWasLoaded: boolean;
  hostAvailability?: "available" | "unavailable" | string;
  pendingProjectlessThread?: PendingProjectlessThread | null;
  routeKind: LocalConversationRouteKind;
  threadWasDeleted: boolean;
}): LocalConversationRouteView {
  if (routeKind !== "client-local-thread" && routeKind !== "local-thread") {
    return { kind: "redirect-home" };
  }
  if (pendingProjectlessThread != null) {
    return { kind: "pending-projectless", thread: pendingProjectlessThread };
  }
  if (conversationId != null && hostAvailability === "unavailable") {
    return { kind: "remote-connection-unavailable" };
  }
  if (
    conversationId != null &&
    conversationWasLoaded &&
    !conversationExists &&
    !threadWasDeleted
  ) {
    return { kind: "redirect-home", prefillCwd: conversationCwd ?? null };
  }
  return { kind: "conversation" };
}

export function requireConversationOrClientThreadId(
  clientThreadId: string | null | undefined,
  conversationId: string | null | undefined,
  isPendingClientThreadId: (threadId: string) => boolean,
): string {
  if (conversationId != null) return conversationId;
  if (clientThreadId != null && isPendingClientThreadId(clientThreadId)) {
    return clientThreadId;
  }
  throw new Error("Expected a pending client thread or server conversation");
}
