// Restored from ref/webview/assets/local-conversation-page-BU8CFfWN.js

export type LocalConversationSubagentStatus = "active" | "done" | "pending";

export type LocalConversationSubagent = {
  conversationId: string;
  displayName: string;
  lastAssistantMessage?: string | null;
  lastAssistantMessageAtMs?: number | null;
  showInlineActivity: boolean;
  status: LocalConversationSubagentStatus;
  statusSummary?: string | null;
};

export type SubagentSections = {
  active: LocalConversationSubagent[];
  done: LocalConversationSubagent[];
};

export function selectInlineActivitySubagents(
  subagents: readonly LocalConversationSubagent[],
): LocalConversationSubagent[] {
  return subagents.filter((subagent) => subagent.showInlineActivity);
}

export function splitSubagentsByCompletion(
  subagents: readonly LocalConversationSubagent[],
): SubagentSections {
  return {
    active: subagents.filter((subagent) => subagent.status !== "done"),
    done: subagents.filter((subagent) => subagent.status === "done"),
  };
}

export function getSubagentConversationId(
  subagent: LocalConversationSubagent,
): string {
  return subagent.conversationId;
}

export function getSubagentPreview(
  subagent: LocalConversationSubagent,
): string | null {
  return subagent.lastAssistantMessage ?? subagent.statusSummary ?? null;
}

export function getSubagentPreviewTimestamp(
  subagent: LocalConversationSubagent,
): string | null {
  return subagent.lastAssistantMessage == null ||
    subagent.lastAssistantMessageAtMs == null
    ? null
    : new Date(subagent.lastAssistantMessageAtMs).toISOString();
}

export function selectSubagentsNeedingPreviewHydration(
  visibleSubagents: readonly LocalConversationSubagent[],
  requestedConversationIds: ReadonlySet<string>,
): string[] {
  return visibleSubagents
    .filter((subagent) => subagent.lastAssistantMessage == null)
    .map(getSubagentConversationId)
    .filter((conversationId) => !requestedConversationIds.has(conversationId));
}

export type SubagentThreadChainReader = {
  getParentConversationId(conversationId: string): string | null;
  hasConversation(conversationId: string): boolean;
  hydrate(options: {
    hostId: string;
    includeTurns: boolean;
    threadIds: string[];
  }): Promise<void>;
};

export async function ensureSubagentBelongsToParent({
  hostId,
  parentConversationId,
  reader,
  selectedConversationId,
}: {
  hostId: string;
  parentConversationId: string;
  reader: SubagentThreadChainReader;
  selectedConversationId: string;
}): Promise<boolean> {
  if (selectedConversationId === parentConversationId) return false;

  const visitedConversationIds = new Set<string>();
  let currentConversationId = selectedConversationId;
  let depth = 0;

  while (currentConversationId !== parentConversationId) {
    if (visitedConversationIds.has(currentConversationId)) return false;
    visitedConversationIds.add(currentConversationId);

    const includeTurns = depth < 2;
    if (
      includeTurns ||
      !reader.hasConversation(currentConversationId) ||
      reader.getParentConversationId(currentConversationId) == null
    ) {
      await reader.hydrate({
        hostId,
        includeTurns,
        threadIds: [currentConversationId],
      });
    }

    if (!reader.hasConversation(currentConversationId)) return false;
    const parentId = reader.getParentConversationId(currentConversationId);
    if (parentId == null) return false;
    currentConversationId = parentId;
    depth += 1;
  }

  await reader.hydrate({
    hostId,
    includeTurns: true,
    threadIds: [parentConversationId],
  });
  return true;
}
