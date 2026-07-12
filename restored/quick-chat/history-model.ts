// Restored from ref/webview/assets/app-initial~app-main~quick-chat-window-page-BcSWfURC.js
// Normalizes optimistic and loaded ChatGPT targets into Quick Chat history rows.
export type QuickChatHistoryRow = {
  conversationId: string;
  recencyAt: number;
  title: string;
};

export type QuickChatHistoryTarget =
  | {
      kind: "optimistic";
      conversationId: string;
      recencyAt: number;
    }
  | {
      kind: string;
      conversationId: string;
      recencyAt: number;
      conversation: {
        conversation_origin?: string | null;
        title?: string | null;
      };
    };

export function normalizeQuickChatHistoryTargets({
  normalizeConversationId,
  optimisticConversationIdBySourceId,
  optimisticTitleByConversationId,
  recentFallbackTitle,
  sourceTargets,
}: {
  normalizeConversationId: (conversationId: string) => string;
  optimisticConversationIdBySourceId: ReadonlyMap<string, string>;
  optimisticTitleByConversationId: ReadonlyMap<string, string | null>;
  recentFallbackTitle: string;
  sourceTargets: readonly QuickChatHistoryTarget[];
}): QuickChatHistoryRow[] {
  return sourceTargets.flatMap((target) => {
    if (
      target.kind !== "optimistic" &&
      target.conversation.conversation_origin === "tpp"
    ) {
      return [];
    }
    const normalizedId = normalizeConversationId(target.conversationId);
    const conversationId =
      target.kind === "optimistic"
        ? (optimisticConversationIdBySourceId.get(target.conversationId) ??
          normalizedId)
        : normalizedId;
    const rawTitle =
      target.kind === "optimistic"
        ? optimisticTitleByConversationId.get(conversationId)
        : target.conversation.title;
    return [
      {
        conversationId,
        recencyAt: target.recencyAt,
        title: rawTitle?.trim() || recentFallbackTitle,
      },
    ];
  });
}

export function sortQuickChatHistoryByRecency(
  rows: readonly QuickChatHistoryRow[],
) {
  return [...rows].sort((first, second) => second.recencyAt - first.recencyAt);
}

export function getRecentQuickChatHistory(
  rows: readonly QuickChatHistoryRow[],
  limit: number = 3,
) {
  return sortQuickChatHistoryByRecency(rows).slice(0, limit);
}
