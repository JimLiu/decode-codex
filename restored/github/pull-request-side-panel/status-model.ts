// Restored from ref/webview/assets/local-conversation-page-BU8CFfWN.js

export type PullRequestDisplayStatus = "closed" | "draft" | "merged" | "open";
export type PullRequestStatusAction =
  | "close"
  | "mark-draft"
  | "mark-ready"
  | "reopen"
  | "reopen-ready";
export type PullRequestStatusMutationAction =
  | "close"
  | "mark_draft"
  | "mark_ready"
  | "reopen";

export type PullRequestMergeBlocker = "conflicts" | "unknown" | string | null;
export type PullRequestCiStatus = "failing" | "none" | "passing" | "pending";
export type PullRequestMergeStatus =
  | "conflicts"
  | "draft"
  | "failingChecks"
  | "loading"
  | "merged"
  | "merging"
  | "pendingChecks"
  | "unknown"
  | null;

export type PullRequestBodyState = {
  isDraft?: boolean | null;
  state?: "closed" | "merged" | "open" | string | null;
};

export type PullRequestStatusCache = {
  canMerge?: boolean | null;
  checks?: readonly unknown[];
  ciStatus?: PullRequestCiStatus;
  commentAttachments?: readonly unknown[];
  hasOpenPr?: boolean;
  isDraft?: boolean;
  mergeBlocker?: PullRequestMergeBlocker;
  reviewers?: {
    approved?: readonly unknown[];
    commentCounts?: readonly unknown[];
    commented?: readonly unknown[];
    changesRequested?: readonly unknown[];
    requested?: readonly unknown[];
    requestedTeams?: readonly unknown[];
    unresolvedCommentCount?: number;
  };
  state?: string;
  status?: string;
  [key: string]: unknown;
};

export function resetPullRequestStatusAfterMerge<
  T extends PullRequestStatusCache,
>(cachedStatus: T | null | undefined): T | null | undefined {
  if (cachedStatus == null || cachedStatus.status !== "success") {
    return cachedStatus;
  }
  return {
    ...cachedStatus,
    canMerge: false,
    checks: [],
    ciStatus: "none",
    commentAttachments: [],
    hasOpenPr: false,
    isDraft: false,
    mergeBlocker: null,
    state: "merged",
    reviewers: {
      approved: [],
      commentCounts: [],
      commented: [],
      changesRequested: [],
      requested: [],
      requestedTeams: [],
      unresolvedCommentCount: 0,
    },
  } as T;
}

export function resolvePullRequestDisplayStatus({
  boardState,
  pullRequestBody,
}: {
  boardState?: string | null;
  pullRequestBody?: PullRequestBodyState | null;
}): PullRequestDisplayStatus {
  if (boardState === "merged" || pullRequestBody?.state === "merged") {
    return "merged";
  }
  if (pullRequestBody == null) {
    return boardState === "draft" ? "draft" : "open";
  }
  if (pullRequestBody.state === "closed") {
    return "closed";
  }
  return pullRequestBody.isDraft ? "draft" : "open";
}

export function getPullRequestStatusAction({
  currentStatus,
  nextStatus,
  reopenAsReady,
}: {
  currentStatus: PullRequestDisplayStatus;
  nextStatus: Exclude<PullRequestDisplayStatus, "merged">;
  reopenAsReady: boolean;
}): PullRequestStatusAction {
  switch (nextStatus) {
    case "closed":
      return "close";
    case "draft":
      return "mark-draft";
    case "open":
      if (currentStatus === "closed") {
        return reopenAsReady ? "reopen-ready" : "reopen";
      }
      return "mark-ready";
  }
}

export function toPullRequestStatusMutationAction(
  action: PullRequestStatusAction,
): PullRequestStatusMutationAction {
  switch (action) {
    case "close":
      return "close";
    case "mark-draft":
      return "mark_draft";
    case "mark-ready":
      return "mark_ready";
    case "reopen":
    case "reopen-ready":
      return "reopen";
  }
}

export function resolvePullRequestMergeStatus({
  canMerge,
  ciStatus,
  isDraft,
  isMerged,
  isMerging,
  mergeBlocker,
}: {
  canMerge?: boolean | null;
  ciStatus: PullRequestCiStatus;
  isDraft: boolean;
  isMerged: boolean;
  isMerging: boolean;
  mergeBlocker: PullRequestMergeBlocker;
}): PullRequestMergeStatus {
  if (canMerge == null) return "loading";
  if (isMerged) return "merged";
  if (isDraft) return "draft";
  if (canMerge) return isMerging ? "merging" : null;
  if (mergeBlocker === "conflicts") return "conflicts";
  if (mergeBlocker === "unknown") return "unknown";
  if (ciStatus === "failing") return "failingChecks";
  if (ciStatus === "pending") return "pendingChecks";
  return "unknown";
}
