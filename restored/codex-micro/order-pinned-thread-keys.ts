// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js

export type CodexMicroThreadReference = {
  pendingWorktreeId?: string | null;
  pinnedBeforeThreadId?: string | null;
  threadId?: string | null;
};

/** Initializes the pinned/reorderable Codex Micro thread-list module. */
export function initCodexMicroPinnedThreadListChunk(): void {}

export function orderPinnedCodexMicroThreadKeys({
  threadKeys,
  pinnedThreadIds,
  referencesByThreadKey,
}: {
  threadKeys: string[];
  pinnedThreadIds: string[];
  referencesByThreadKey: Map<string, CodexMicroThreadReference>;
}): string[] {
  const pinnedIds = new Set(pinnedThreadIds);
  const threadKeyByPinnedThreadId = new Map<string, string>();
  const pendingKeysByPrecedingThreadId = new Map<
    string | null | undefined,
    string[]
  >();

  for (const threadKey of threadKeys) {
    const reference = referencesByThreadKey.get(threadKey);
    if (reference?.pendingWorktreeId != null) {
      const precedingThreadId = reference.pinnedBeforeThreadId;
      const pendingKeys = pendingKeysByPrecedingThreadId.get(precedingThreadId);
      if (pendingKeys == null) {
        pendingKeysByPrecedingThreadId.set(precedingThreadId, [threadKey]);
      } else {
        pendingKeys.push(threadKey);
      }
      continue;
    }
    if (reference?.threadId != null && pinnedIds.has(reference.threadId)) {
      threadKeyByPinnedThreadId.set(reference.threadId, threadKey);
    }
  }

  const orderedThreadKeys: string[] = [];
  const appendPendingKeys = (precedingThreadId: string | null | undefined) => {
    const pendingKeys = pendingKeysByPrecedingThreadId.get(precedingThreadId);
    if (pendingKeys != null) {
      orderedThreadKeys.push(...pendingKeys);
      pendingKeysByPrecedingThreadId.delete(precedingThreadId);
    }
  };

  for (const pinnedThreadId of pinnedThreadIds) {
    appendPendingKeys(pinnedThreadId);
    const threadKey = threadKeyByPinnedThreadId.get(pinnedThreadId);
    if (threadKey != null) orderedThreadKeys.push(threadKey);
  }
  appendPendingKeys(null);
  for (const pendingKeys of pendingKeysByPrecedingThreadId.values()) {
    orderedThreadKeys.push(...pendingKeys);
  }
  return orderedThreadKeys;
}
