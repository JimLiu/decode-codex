// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js
import { sendAppServerRequest } from "../../boundaries/use-host-config.facade";
import { vscodeApiH, vscodeApiN } from "../../boundaries/vscode-api";
import { setPinnedThread } from "../../utils/set-pinned-thread";
import { resolvePendingWorktreeInitialTitle } from "./helpers";
import type { PendingWorktreeEntry, PendingWorktreeHostConfig } from "./types";

export async function finalizePendingWorktreeConversation({
  entry,
  conversationId,
  hostConfig,
  threadGoalObjective,
}: {
  entry: PendingWorktreeEntry;
  conversationId: string;
  hostConfig: PendingWorktreeHostConfig;
  threadGoalObjective?: string | null;
}): Promise<void> {
  if (entry.isPinned) {
    try {
      await setPinnedThread(conversationId, true, entry.pinnedBeforeThreadId);
    } catch (error) {
      vscodeApiH.warning(
        "Worktree conversation started, but failed to set pinned metadata: {}",
        { safe: {}, sensitive: { error } },
      );
    }
  }
  const onlyIfUntitled =
    entry.initialThreadTitle == null && entry.labelEdited === true;
  const initialTitle = resolvePendingWorktreeInitialTitle(entry);
  if (initialTitle.length > 0) {
    await sendAppServerRequest("set-thread-title", {
      conversationId,
      title: initialTitle,
      ...(onlyIfUntitled ? { onlyIfUntitled: true } : {}),
    });
  }
  if (entry.worktreeGitRoot != null) {
    try {
      await vscodeApiN("worktree-set-owner-thread", {
        params: {
          hostId: hostConfig.id,
          worktree: entry.worktreeGitRoot,
          conversationId,
        },
      });
    } catch (error) {
      vscodeApiH.warning(
        "Worktree created and conversation started, but failed to set worktree owner metadata: {}",
        { safe: {}, sensitive: { error } },
      );
    }
  }
  if (
    entry.launchMode === "start-conversation" &&
    threadGoalObjective != null
  ) {
    await sendAppServerRequest("set-thread-goal", {
      appendTranscriptItem: false,
      conversationId,
      hostId: entry.threadStartHostId ?? hostConfig.id,
      objective: threadGoalObjective,
    });
  }
}
