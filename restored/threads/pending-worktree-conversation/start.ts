// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js
import {
  formatGoalObjectiveInput,
  sendAppServerRequest,
} from "../../boundaries/use-host-config.facade";
import { buildStartConversationParams } from "../../utils/build-start-conversation-params";
import {
  buildWorktreeInitPayload,
  removeThreadGoalDraftPastedTextAttachments,
  replaceFirstTextInput,
  resolvePendingWorktreeInitialTitle,
} from "./helpers";
import type { PendingWorktreeEntry } from "./types";

export async function startPendingWorktreeConversation({
  entry,
  threadGoalObjective,
  workspaceRoot,
}: {
  entry: PendingWorktreeEntry;
  threadGoalObjective?: string | null;
  workspaceRoot: string;
}) {
  const worktreeInit = buildWorktreeInitPayload(entry);
  if (entry.launchMode === "fork-conversation") {
    const conversationId =
      entry.targetTurnId == null
        ? await sendAppServerRequest("fork-conversation-from-latest", {
            hostId: entry.hostId,
            conversationId: entry.sourceConversationId,
            cwd: workspaceRoot,
            workspaceRoots: [workspaceRoot],
            collaborationMode: entry.sourceCollaborationMode,
            threadSource: entry.threadSource,
          })
        : await sendAppServerRequest("fork-conversation-from-turn", {
            conversationId: entry.sourceConversationId,
            targetTurnId: entry.targetTurnId,
            cwd: workspaceRoot,
            workspaceRoots: [workspaceRoot],
            collaborationMode: entry.sourceCollaborationMode,
            threadSource: entry.threadSource,
          });
    if (worktreeInit != null) {
      await sendAppServerRequest("add-worktree-init-synthetic-turn", {
        conversationId,
        worktreeInit,
      });
    }
    return conversationId;
  }
  if (entry.launchMode !== "start-conversation") {
    throw Error(`Unsupported launch mode: ${entry.launchMode}`);
  }
  const startConversationInput =
    threadGoalObjective == null
      ? entry.startConversationParamsInput
      : {
          ...entry.startConversationParamsInput,
          fileAttachments: removeThreadGoalDraftPastedTextAttachments(entry),
          input: replaceFirstTextInput(
            entry.startConversationParamsInput.input,
            formatGoalObjectiveInput(threadGoalObjective),
          ),
        };
  const initialTitle = resolvePendingWorktreeInitialTitle(entry);
  const projectAssignment = startConversationInput.projectAssignment as
    | (Record<string, unknown> & { cwd?: string })
    | null
    | undefined;
  return sendAppServerRequest("start-conversation", {
    hostId: entry.threadStartHostId ?? entry.hostId,
    ...buildStartConversationParams({
      ...startConversationInput,
      workspaceRoots: [workspaceRoot],
      cwd: workspaceRoot,
      projectAssignment:
        projectAssignment == null
          ? projectAssignment
          : { ...projectAssignment, cwd: workspaceRoot },
    } as Parameters<typeof buildStartConversationParams>[0]),
    initialTitle: initialTitle || undefined,
    skipAutoTitleGeneration: initialTitle.length > 0,
    worktreeInit: worktreeInit ?? undefined,
  });
}
