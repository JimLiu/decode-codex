// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js
import {
  appScopeRoot,
  appScopeUnderscore,
} from "../../boundaries/app-scope";
import { sendAppServerRequest } from "../../boundaries/use-host-config.facade";
import { createPersistedSignal } from "../../runtime/persisted-signal";

export const AUTO_REVIEW_APPROVAL_NUDGE_GATE = "994057110";
export const DEFAULT_MANUAL_APPROVAL_THRESHOLD = 3;
export const AUTO_REVIEW_AGENT_MODE = "guardian-approvals";

export type AutoReviewApprovalNudge = {
  type: "autoReviewApprovalNudge";
};

export interface AutoReviewApprovalNudgeStore {
  get<TValue>(signal: unknown, key?: string): TValue;
  set(signal: unknown, value: unknown): void;
  set(signal: unknown, key: string, value: unknown): void;
}

export const autoReviewApprovalNudgeDismissedSignal = createPersistedSignal(
  "auto-review-approval-nudge-dismissed-v1",
  false,
);
export const manualApprovalCountSignal = appScopeUnderscore(
  appScopeRoot,
  0,
);
export const aboveComposerSuggestionSignal = appScopeUnderscore<
  AutoReviewApprovalNudge | null
>(appScopeRoot, null);
export const activeConversationIdsSignal = appScopeUnderscore<string[]>(
  appScopeRoot,
  () => [],
);

type AgentMode = string;

export type SwitchToAutoReviewOptions = {
  conversationId: string;
  setAgentMode(mode: typeof AUTO_REVIEW_AGENT_MODE): void;
  setPreferredNonFullAccessMode(mode: typeof AUTO_REVIEW_AGENT_MODE): void;
  startAgentMode: AgentMode;
};

export type AutoReviewApprovalNudgeRuntime = {
  dismissSuggestion(
    store: AutoReviewApprovalNudgeStore,
    conversationId: string,
  ): void;
  recordAgentModeTransition(
    store: AutoReviewApprovalNudgeStore,
    transition: { startAgentMode: AgentMode; endAgentMode: AgentMode },
  ): void;
  updateThreadSettings(
    conversationId: string,
    threadSettings: { approvalsReviewer: "guardian_subagent" },
  ): Promise<unknown>;
};

const defaultRuntime: AutoReviewApprovalNudgeRuntime = {
  dismissSuggestion(store, conversationId) {
    store.set(aboveComposerSuggestionSignal, conversationId, null);
  },
  recordAgentModeTransition() {},
  updateThreadSettings(conversationId, threadSettings) {
    return sendAppServerRequest("update-thread-settings-for-next-turn", {
      conversationId,
      threadSettings,
    });
  },
};

let runtime = defaultRuntime;

/** Wires the semantic module to the host suggestion/analytics registries. */
export function configureAutoReviewApprovalNudgeRuntime(
  nextRuntime: Partial<AutoReviewApprovalNudgeRuntime>,
): void {
  runtime = { ...defaultRuntime, ...nextRuntime };
}

export function parseManualApprovalThreshold(config: unknown): number {
  if (typeof config !== "object" || config == null) {
    return DEFAULT_MANUAL_APPROVAL_THRESHOLD;
  }
  const value = (config as { manual_approval_threshold?: unknown })
    .manual_approval_threshold;
  return typeof value === "number" && Number.isInteger(value) && value > 0
    ? value
    : DEFAULT_MANUAL_APPROVAL_THRESHOLD;
}

export function shouldOfferAutoReviewApprovalNudge({
  agentMode,
  isConfigDataPending,
  isGuardianModeAvailable,
  isGuardianModeVisible,
  showGuardianOption,
}: {
  agentMode: AgentMode;
  isConfigDataPending: boolean;
  isGuardianModeAvailable: boolean;
  isGuardianModeVisible: boolean;
  showGuardianOption: boolean;
}): boolean {
  return (
    agentMode === "auto" &&
    !isConfigDataPending &&
    isGuardianModeAvailable &&
    isGuardianModeVisible &&
    showGuardianOption
  );
}

export function recordManualApprovalForAutoReviewNudge(
  store: AutoReviewApprovalNudgeStore,
  conversationId: string,
  threshold: number,
  enabled: boolean,
): void {
  if (
    !enabled ||
    store.get<boolean>(autoReviewApprovalNudgeDismissedSignal) ||
    store.get<AutoReviewApprovalNudge | null>(
      aboveComposerSuggestionSignal,
      conversationId,
    ) != null
  ) {
    return;
  }
  const nextCount =
    store.get<number>(manualApprovalCountSignal, conversationId) + 1;
  store.set(manualApprovalCountSignal, conversationId, nextCount);
  if (nextCount >= threshold) {
    store.set(aboveComposerSuggestionSignal, conversationId, {
      type: "autoReviewApprovalNudge",
    });
  }
}

export function dismissAutoReviewApprovalNudge(
  store: AutoReviewApprovalNudgeStore,
  conversationId: string,
): void {
  if (
    store.get<AutoReviewApprovalNudge | null>(
      aboveComposerSuggestionSignal,
      conversationId,
    )?.type !== "autoReviewApprovalNudge"
  ) {
    return;
  }
  runtime.dismissSuggestion(store, conversationId);
  store.set(manualApprovalCountSignal, conversationId, 0);
}

/** Permanently dismisses this nudge and removes every currently visible copy. */
export function dismissAllAutoReviewApprovalNudges(
  store: AutoReviewApprovalNudgeStore,
  conversationId: string,
): void {
  store.set(autoReviewApprovalNudgeDismissedSignal, true);
  dismissAutoReviewApprovalNudge(store, conversationId);
  for (const activeConversationId of store.get<string[]>(
    activeConversationIdsSignal,
  )) {
    dismissAutoReviewApprovalNudge(store, activeConversationId);
  }
}

/** Switches the current thread to automatic approval review from the nudge. */
export async function switchThreadToAutoReviewFromNudge(
  store: AutoReviewApprovalNudgeStore,
  {
    conversationId,
    setAgentMode,
    setPreferredNonFullAccessMode,
    startAgentMode,
  }: SwitchToAutoReviewOptions,
): Promise<void> {
  await runtime.updateThreadSettings(conversationId, {
    approvalsReviewer: "guardian_subagent",
  });
  setPreferredNonFullAccessMode(AUTO_REVIEW_AGENT_MODE);
  setAgentMode(AUTO_REVIEW_AGENT_MODE);
  runtime.recordAgentModeTransition(store, {
    startAgentMode,
    endAgentMode: AUTO_REVIEW_AGENT_MODE,
  });
  dismissAutoReviewApprovalNudge(store, conversationId);
}

export function initAutoReviewApprovalNudgeStateChunk(): void {}
