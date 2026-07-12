import { afterEach, describe, expect, test } from "bun:test";
import {
  aboveComposerSuggestionSignal,
  activeConversationIdsSignal,
  autoReviewApprovalNudgeDismissedSignal,
  configureAutoReviewApprovalNudgeRuntime,
  dismissAllAutoReviewApprovalNudges,
  manualApprovalCountSignal,
  parseManualApprovalThreshold,
  recordManualApprovalForAutoReviewNudge,
  switchThreadToAutoReviewFromNudge,
  type AutoReviewApprovalNudgeStore,
} from "./state";

function createStore(): AutoReviewApprovalNudgeStore {
  const values = new Map<unknown, Map<string, unknown>>();
  const bucket = (signal: unknown) => {
    let entries = values.get(signal);
    if (entries == null) {
      entries = new Map();
      values.set(signal, entries);
    }
    return entries;
  };
  return {
    get(signal, familyKey) {
      const value = bucket(signal).get(familyKey ?? "");
      if (value !== undefined) return value as never;
      if (signal === manualApprovalCountSignal) return 0 as never;
      if (signal === activeConversationIdsSignal) return [] as never;
      if (signal === autoReviewApprovalNudgeDismissedSignal) return false as never;
      return null as never;
    },
    set(signal, keyOrValue, value?) {
      if (arguments.length === 3) bucket(signal).set(keyOrValue as string, value);
      else bucket(signal).set("", keyOrValue);
    },
  };
}

afterEach(() => configureAutoReviewApprovalNudgeRuntime({}));

describe("auto-review approval nudge", () => {
  test("parses only positive integer thresholds", () => {
    expect(parseManualApprovalThreshold({ manual_approval_threshold: 5 })).toBe(5);
    expect(parseManualApprovalThreshold({ manual_approval_threshold: 0 })).toBe(3);
    expect(parseManualApprovalThreshold(null)).toBe(3);
  });

  test("counts approvals, shows at threshold, then permanently dismisses all copies", () => {
    const store = createStore();
    recordManualApprovalForAutoReviewNudge(store, "a", 2, true);
    expect(store.get(manualApprovalCountSignal, "a")).toBe(1);
    recordManualApprovalForAutoReviewNudge(store, "a", 2, true);
    expect(store.get(aboveComposerSuggestionSignal, "a")).toEqual({
      type: "autoReviewApprovalNudge",
    });
    store.set(aboveComposerSuggestionSignal, "b", { type: "autoReviewApprovalNudge" });
    store.set(activeConversationIdsSignal, ["a", "b"]);
    dismissAllAutoReviewApprovalNudges(store, "a");
    expect(store.get(autoReviewApprovalNudgeDismissedSignal)).toBe(true);
    expect(store.get(aboveComposerSuggestionSignal, "a")).toBe(null);
    expect(store.get(aboveComposerSuggestionSignal, "b")).toBe(null);
  });

  test("persists reviewer before changing modes, recording, and dismissing", async () => {
    const store = createStore();
    store.set(aboveComposerSuggestionSignal, "thread", { type: "autoReviewApprovalNudge" });
    const events: string[] = [];
    configureAutoReviewApprovalNudgeRuntime({
      async updateThreadSettings() { events.push("persist"); },
      recordAgentModeTransition() { events.push("transition"); },
      dismissSuggestion(targetStore, id) {
        events.push("dismiss");
        targetStore.set(aboveComposerSuggestionSignal, id, null);
      },
    });
    await switchThreadToAutoReviewFromNudge(store, {
      conversationId: "thread",
      setAgentMode: () => events.push("mode"),
      setPreferredNonFullAccessMode: () => events.push("preferred"),
      startAgentMode: "auto",
    });
    expect(events).toEqual(["persist", "preferred", "mode", "transition", "dismiss"]);
  });
});
