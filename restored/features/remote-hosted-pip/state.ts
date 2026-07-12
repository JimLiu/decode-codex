// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js
// Persisted visibility and per-thread stream state for remote-hosted picture-in-picture.

import {
  createAppScopedDerivedSignalFamily,
  createAppScopedSignalFamily,
} from "../../runtime/app-scope-runtime";
import { createPersistedSignal } from "../../runtime/persisted-signal";

export function updateRemoteHostedPipHiddenThreadIds(
  hiddenThreadIds: string[] | null | undefined,
  conversationId: string | null | undefined,
  isVisible: boolean,
): string[] {
  const current = hiddenThreadIds ?? [];
  if (conversationId == null) return current;
  if (isVisible) {
    return current.filter((threadId) => threadId !== conversationId);
  }
  return current.includes(conversationId)
    ? current
    : [...current, conversationId].sort();
}

export const remoteHostedPipHiddenThreadIdsSignal = createPersistedSignal(
  "remote-hosted-pip-hidden-thread-ids",
  [] as string[],
);

export const isRemoteHostedPipThreadVisibleSignal =
  createAppScopedDerivedSignalFamily<string | null, boolean>(
    (conversationId, { get }) =>
      conversationId == null ||
      !(get(remoteHostedPipHiddenThreadIdsSignal) ?? []).includes(
        conversationId,
      ),
  );

export const remoteHostedPipStreamActiveSignal = createAppScopedSignalFamily<
  string,
  boolean
>(() => false);

export function initRemoteHostedPipStateChunk(): void {}
