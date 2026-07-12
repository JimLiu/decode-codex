// Restored from ref/webview/assets/local-conversation-page-BU8CFfWN.js

export type PullRequestReviewer = {
  avatarUrl?: string | null;
  login: string;
};

export type ReviewerSelectOption = PullRequestReviewer & {
  id: string;
  imageUrl?: string | null;
  label: string;
};

export function resolveReviewerSearchResults({
  availableReviewers,
  isCurrentQuery,
  query,
  searchHasError,
  selectedReviewers,
}: {
  availableReviewers?: readonly PullRequestReviewer[] | null;
  isCurrentQuery: boolean;
  query: string;
  searchHasError: boolean;
  selectedReviewers: readonly PullRequestReviewer[];
}): PullRequestReviewer[] | undefined {
  if (searchHasError && isCurrentQuery) return [];
  if (query.length > 0 && !isCurrentQuery) return undefined;

  if (availableReviewers == null) {
    if (selectedReviewers.length > 0) return [...selectedReviewers];
    return query.length === 0 ? [] : undefined;
  }
  return deduplicateReviewers([...selectedReviewers, ...availableReviewers]);
}

export function toggleReviewer(
  reviewers: readonly PullRequestReviewer[],
  reviewer: PullRequestReviewer,
): PullRequestReviewer[] {
  const existingReviewer = reviewers.find(
    ({ login }) => login.toLowerCase() === reviewer.login.toLowerCase(),
  );
  return existingReviewer == null
    ? [...reviewers, reviewer]
    : reviewers.filter((item) => item !== existingReviewer);
}

export function toReviewerSelectOption(
  reviewer: PullRequestReviewer,
): ReviewerSelectOption {
  return {
    ...reviewer,
    id: reviewer.login.toLowerCase(),
    imageUrl: reviewer.avatarUrl,
    label: reviewer.login,
  };
}

function deduplicateReviewers(
  reviewers: readonly PullRequestReviewer[],
): PullRequestReviewer[] {
  const byLogin = new Map<string, PullRequestReviewer>();
  for (const reviewer of reviewers) {
    const key = reviewer.login.toLowerCase();
    if (!byLogin.has(key)) byLogin.set(key, reviewer);
  }
  return [...byLogin.values()];
}
