import { describe, expect, it } from "bun:test";

import {
  getPullRequestStatusAction,
  resolvePullRequestDisplayStatus,
  resolvePullRequestMergeStatus,
  resetPullRequestStatusAfterMerge,
  resolveReviewerSearchResults,
  toPullRequestStatusMutationAction,
  toReviewerSelectOption,
  toggleReviewer,
} from ".";

describe("pull request side-panel status model", () => {
  it("resolves the display state from board and body data", () => {
    expect(
      resolvePullRequestDisplayStatus({
        boardState: "open",
        pullRequestBody: { isDraft: true, state: "open" },
      }),
    ).toBe("draft");
    expect(
      resolvePullRequestDisplayStatus({
        boardState: "merged",
        pullRequestBody: null,
      }),
    ).toBe("merged");
  });

  it("maps status transitions to the host mutation protocol", () => {
    expect(
      getPullRequestStatusAction({
        currentStatus: "closed",
        nextStatus: "open",
        reopenAsReady: true,
      }),
    ).toBe("reopen-ready");
    expect(toPullRequestStatusMutationAction("reopen-ready")).toBe("reopen");
    expect(toPullRequestStatusMutationAction("mark-draft")).toBe("mark_draft");
  });

  it("orders merge states like the bundled decision tree", () => {
    expect(
      resolvePullRequestMergeStatus({
        canMerge: false,
        ciStatus: "failing",
        isDraft: false,
        isMerged: false,
        isMerging: false,
        mergeBlocker: null,
      }),
    ).toBe("failingChecks");
    expect(
      resolvePullRequestMergeStatus({
        canMerge: true,
        ciStatus: "passing",
        isDraft: false,
        isMerged: false,
        isMerging: true,
        mergeBlocker: null,
      }),
    ).toBe("merging");
  });

  it("resets successful cached PR data after a merge", () => {
    expect(
      resetPullRequestStatusAfterMerge({
        status: "success",
        canMerge: true,
        checks: [{ name: "test" }],
        hasOpenPr: true,
      }),
    ).toMatchObject({
      canMerge: false,
      checks: [],
      hasOpenPr: false,
      state: "merged",
      reviewers: { unresolvedCommentCount: 0 },
    });
  });
});

describe("pull request reviewer model", () => {
  const alice = { login: "Alice", avatarUrl: "alice.png" };
  const bob = { login: "bob", avatarUrl: "bob.png" };

  it("does not display results from a stale non-empty search", () => {
    expect(
      resolveReviewerSearchResults({
        availableReviewers: [bob],
        isCurrentQuery: false,
        query: "bo",
        searchHasError: false,
        selectedReviewers: [alice],
      }),
    ).toBeUndefined();
  });

  it("merges current results case-insensitively", () => {
    expect(
      resolveReviewerSearchResults({
        availableReviewers: [{ login: "alice" }, bob],
        isCurrentQuery: true,
        query: "a",
        searchHasError: false,
        selectedReviewers: [alice],
      }),
    ).toEqual([alice, bob]);
  });

  it("toggles reviewers and produces select options", () => {
    expect(toggleReviewer([alice], { login: "ALICE" })).toEqual([]);
    expect(toggleReviewer([alice], bob)).toEqual([alice, bob]);
    expect(toReviewerSelectOption(alice)).toEqual({
      ...alice,
      id: "alice",
      imageUrl: "alice.png",
      label: "Alice",
    });
  });
});
