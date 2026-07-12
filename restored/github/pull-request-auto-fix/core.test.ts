import { describe, expect, it } from "bun:test";

import {
  createPullRequestAutoFixAutomation,
  createPullRequestAutoFixHeartbeatPrompt,
  createPullRequestAutoFixInitialPrompt,
  findPullRequestAutoFixAutomation,
  getPullRequestAutoFixDisabledReason,
  isPullRequestAutoFixRunning,
  type HeartbeatAutomation,
  type PullRequestAutoFixItem,
} from "./core";

const item: PullRequestAutoFixItem = {
  baseBranch: "main",
  headBranch: "fix/checks",
  number: 42,
  repo: "openai/codex",
  url: "https://github.com/openai/codex/pull/42",
};

describe("pull request auto-fix core", () => {
  it("builds the initial and heartbeat prompts with the source markers", () => {
    const initialPrompt = createPullRequestAutoFixInitialPrompt({ item });
    const heartbeatPrompt = createPullRequestAutoFixHeartbeatPrompt({ item });

    expect(initialPrompt).toContain("Begin automatically fixing PR #42.");
    expect(heartbeatPrompt).toContain("## Pull request fix automation:");
    expect(heartbeatPrompt).toContain(
      "Pull request URL: https://github.com/openai/codex/pull/42",
    );
    expect(heartbeatPrompt).toContain(
      "the heartbeat will check again in 10 minutes",
    );
  });

  it("creates the hourly heartbeat with the bundled ten-minute offset", () => {
    const automation = createPullRequestAutoFixAutomation({
      item,
      targetThreadId: "thread-42",
      createHeartbeatSchedule: (schedule) => schedule,
    });

    expect(automation.name).toBe("Auto-fix PR #42");
    expect(automation.targetThreadId).toBe("thread-42");
    expect(automation.rrule).toEqual({
      intervalHours: 1,
      intervalMinutes: 10,
    });
  });

  it("finds only non-deleted heartbeat automations for the requested PR", () => {
    const prompt = createPullRequestAutoFixHeartbeatPrompt({ item });
    const automation: HeartbeatAutomation = {
      id: "automation-42",
      kind: "heartbeat",
      model: null,
      name: "Auto-fix PR #42",
      prompt,
      reasoningEffort: null,
      rrule: {},
      status: "ACTIVE",
      targetThreadId: "thread-42",
    };

    expect(findPullRequestAutoFixAutomation([automation], item.url)).toBe(
      automation,
    );
    expect(isPullRequestAutoFixRunning(automation)).toBe(true);
    expect(
      findPullRequestAutoFixAutomation(
        [{ ...automation, status: "DELETED" }],
        item.url,
      ),
    ).toBeNull();
  });

  it("allows an existing automation to remain controllable after the PR closes", () => {
    expect(
      getPullRequestAutoFixDisabledReason({
        automationIsRunning: true,
        heartbeatAutomationsEnabled: false,
        hostSupportsAutomations: true,
        listAutomationsHasError: false,
        parentConversationId: "parent-thread",
        pullRequestIsOpen: false,
      }),
    ).toBeNull();
    expect(
      getPullRequestAutoFixDisabledReason({
        automationIsRunning: false,
        heartbeatAutomationsEnabled: true,
        hostSupportsAutomations: true,
        listAutomationsHasError: false,
        parentConversationId: "parent-thread",
        pullRequestIsOpen: false,
      }),
    ).toBe("pull-request-closed");
  });
});
