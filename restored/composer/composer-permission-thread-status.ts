// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js
import { appScopeL, appScopeRoot } from "../boundaries/app-scope";
import {
  conversationResumeStateSignal,
  conversationTurnCountSignal,
} from "../runtime/conversation-state-runtime";

export type ComposerPermissionThreadStatus =
  | "not-thread"
  | "pending"
  | "empty"
  | "has-turns";

export function resolveComposerPermissionThreadStatus({
  conversationId,
  resumeState,
  turnCount,
}: {
  conversationId?: string | null;
  resumeState?: string | null;
  turnCount?: number | null;
}): ComposerPermissionThreadStatus {
  if (conversationId == null) return "not-thread";
  if (turnCount == null || resumeState !== "resumed") return "pending";
  return turnCount === 0 ? "empty" : "has-turns";
}

export const composerPermissionThreadStatusSignal =
  appScopeL<ComposerPermissionThreadStatus>(
    appScopeRoot,
    (conversationId, store) =>
      resolveComposerPermissionThreadStatus({
        conversationId:
          typeof conversationId === "string" ? conversationId : null,
        resumeState: store.get(conversationResumeStateSignal, conversationId),
        turnCount: store.get(conversationTurnCountSignal, conversationId),
      }),
  );
