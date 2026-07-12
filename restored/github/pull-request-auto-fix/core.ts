// Restored from ref/webview/assets/local-conversation-page-BU8CFfWN.js

export const PULL_REQUEST_AUTO_FIX_INTERVAL_MINUTES = 10;
export const PULL_REQUEST_URL_PROMPT_PREFIX = "Pull request URL: ";
export const PULL_REQUEST_FIX_AUTOMATION_MARKER =
  "## Pull request fix automation:";

export type PullRequestAutoFixItem = {
  baseBranch: string;
  headBranch: string;
  hostId?: string | null;
  number: number;
  repo?: string | null;
  url: string;
};

export type HeartbeatAutomationStatus = "ACTIVE" | "PAUSED" | "DELETED";

export type HeartbeatAutomation = {
  id: string;
  kind: "heartbeat";
  model: string | null;
  name: string;
  prompt: string;
  reasoningEffort: string | null;
  rrule: Record<string, unknown>;
  status: HeartbeatAutomationStatus;
  targetThreadId: string;
};

export type HeartbeatScheduleFactory = (options: {
  intervalHours: number;
  intervalMinutes: number;
}) => Record<string, unknown>;

export type CreatePullRequestAutoFixAutomationOptions = {
  item: PullRequestAutoFixItem;
  repo?: string | null;
  targetThreadId: string;
  createHeartbeatSchedule: HeartbeatScheduleFactory;
};

export type PullRequestAutoFixDisabledReason =
  | "automations-unavailable"
  | "missing-conversation"
  | "pull-request-closed"
  | "unsupported-automation-host";

export function getPullRequestAutoFixDisabledReason({
  automationIsRunning,
  heartbeatAutomationsEnabled,
  hostSupportsAutomations,
  listAutomationsHasError,
  parentConversationId,
  pullRequestIsOpen,
}: {
  automationIsRunning: boolean;
  heartbeatAutomationsEnabled: boolean;
  hostSupportsAutomations: boolean;
  listAutomationsHasError: boolean;
  parentConversationId: string | null;
  pullRequestIsOpen: boolean;
}): PullRequestAutoFixDisabledReason | null {
  if (parentConversationId == null) return "missing-conversation";
  if (!heartbeatAutomationsEnabled && !automationIsRunning) {
    return "automations-unavailable";
  }
  if (!pullRequestIsOpen && !automationIsRunning) {
    return "pull-request-closed";
  }
  if (!hostSupportsAutomations) return "unsupported-automation-host";
  return listAutomationsHasError ? "automations-unavailable" : null;
}

export function createPullRequestAutoFixAutomation({
  item,
  repo,
  targetThreadId,
  createHeartbeatSchedule,
}: CreatePullRequestAutoFixAutomationOptions): Omit<
  HeartbeatAutomation,
  "id" | "status"
> {
  return {
    kind: "heartbeat",
    name: `Auto-fix PR #${item.number}`,
    prompt: createPullRequestAutoFixHeartbeatPrompt({ item, repo }),
    targetThreadId,
    model: null,
    reasoningEffort: null,
    rrule: createHeartbeatSchedule({
      intervalHours: 1,
      intervalMinutes: PULL_REQUEST_AUTO_FIX_INTERVAL_MINUTES,
    }),
  };
}

export function findPullRequestAutoFixAutomation(
  automations: readonly HeartbeatAutomation[] | null | undefined,
  pullRequestUrl: string,
): HeartbeatAutomation | null {
  if (automations == null) {
    return null;
  }

  const pullRequestUrlLine = `${PULL_REQUEST_URL_PROMPT_PREFIX}${pullRequestUrl}`;
  return (
    automations.find((automation) => {
      if (automation.kind !== "heartbeat" || automation.status === "DELETED") {
        return false;
      }

      const promptLines = automation.prompt.split("\n");
      return (
        promptLines.includes(PULL_REQUEST_FIX_AUTOMATION_MARKER) &&
        promptLines.includes(pullRequestUrlLine)
      );
    }) ?? null
  );
}

export function isPullRequestAutoFixRunning(
  automation: HeartbeatAutomation | null | undefined,
): boolean {
  return automation?.status === "ACTIVE";
}

export function createPullRequestAutoFixInitialPrompt({
  item,
  repo,
}: {
  item: PullRequestAutoFixItem;
  repo?: string | null;
}): string {
  return [
    `Begin automatically fixing PR #${item.number}.`,
    "A 10-minute heartbeat is attached to this thread and will continue checking the pull request until the task is complete or blocked.",
    "",
    ...createPullRequestContextLines({ item, repo }),
    ...createPullRequestAutoFixInstructions(),
  ].join("\n");
}

export function createPullRequestAutoFixHeartbeatPrompt({
  item,
  repo,
}: {
  item: PullRequestAutoFixItem;
  repo?: string | null;
}): string {
  return [
    PULL_REQUEST_FIX_AUTOMATION_MARKER,
    ...createPullRequestContextLines({ item, repo }),
    "",
    "This is a heartbeat turn. Continue automatically fixing this pull request.",
    ...createPullRequestAutoFixInstructions(),
  ].join("\n");
}

export function createPullRequestAutoFixInstructions(): string[] {
  return [
    "Inspect the latest PR state with `gh`, including mergeability and all current checks.",
    "Fix only failing checks caused by this PR and merge conflicts with its base branch. Do not change code for unrelated failures, infrastructure outages, or flakes that are not caused by the PR.",
    "Start from logs and annotations before changing code. Use installed CI skills or tools for external providers such as Buildkite, and report the exact missing credential or access if blocked.",
    "Do not modify the configured checkout, switch its branch, clean it, reset it, or commit from it.",
    "Inspect from the configured checkout, then create an isolated git worktree only when a code change or conflict resolution is required. Make every mutation in that isolated worktree so the user's active checkout is not disturbed.",
    "Keep changes minimal and PR-related. Run the narrowest useful verification, commit, and push only to the PR branch.",
    "Do not merge the pull request directly; the user controls GitHub auto-merge separately.",
    "Clean up a temporary worktree when it is safe. Never remove a worktree that contains uncommitted work or that you did not create for this task.",
    "Re-check live GitHub state instead of trusting prior turns.",
    `If checks are still pending, finish the useful work for this turn without sleeping; the heartbeat will check again in ${PULL_REQUEST_AUTO_FIX_INTERVAL_MINUTES} minutes.`,
    "When the PR is green and conflict-free, merged, or closed, pause this heartbeat automation with the automation update tool before your final response.",
    "If progress requires user input or unavailable credentials, ask one concise question in this thread, report the exact blocker, and pause this heartbeat automation. The user can reply here and resume it when ready.",
    "Do not create or suggest another automation.",
  ];
}

export function createPullRequestContextLines({
  item,
  repo,
}: {
  item: PullRequestAutoFixItem;
  repo?: string | null;
}): string[] {
  return [
    `Repository: ${repo ?? item.repo ?? "the current repository"}`,
    `Pull request: #${item.number}`,
    `${PULL_REQUEST_URL_PROMPT_PREFIX}${item.url}`,
    `Branch: ${item.headBranch} -> ${item.baseBranch}`,
  ];
}
