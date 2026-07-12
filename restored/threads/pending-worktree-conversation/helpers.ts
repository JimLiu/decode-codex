// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js
import type {
  ConversationInputItem,
  FileAttachment,
  PendingWorktreeEntry,
  WorktreeInitPayload,
} from "./types";

export function resolvePendingWorktreeInitialTitle(
  entry: PendingWorktreeEntry,
): string {
  return (
    entry.labelEdited ? entry.label : (entry.initialThreadTitle ?? "")
  ).trim();
}

export function replaceFirstTextInput(
  input: ConversationInputItem[],
  text: string,
): ConversationInputItem[] {
  let replacedTextInput = false;
  return input.map((item) =>
    !replacedTextInput && item.type === "text"
      ? ((replacedTextInput = true), { ...item, text })
      : item,
  );
}

export function removeThreadGoalDraftPastedTextAttachments(
  entry: PendingWorktreeEntry,
): FileAttachment[] {
  const pastedTextAttachmentPaths = new Set(
    entry.threadGoalDraft?.pastedTextAttachments?.map(
      (attachment) => attachment.file.path,
    ),
  );
  return entry.startConversationParamsInput.fileAttachments.filter(
    (attachment) =>
      !pastedTextAttachmentPaths.has(attachment.path ?? undefined),
  );
}

export function buildWorktreeInitPayload(
  entry: PendingWorktreeEntry,
): WorktreeInitPayload | null {
  if (entry.phase !== "worktree-ready") return null;
  return {
    id: `${entry.id}:${entry.attempt}`,
    worktreeOutputText: entry.worktreeOutputText,
    setup:
      entry.localEnvironmentConfigPath == null
        ? null
        : {
            outcome: entry.errorMessage == null ? "completed" : "skipped",
            outputText: entry.setupOutputText,
          },
  };
}
