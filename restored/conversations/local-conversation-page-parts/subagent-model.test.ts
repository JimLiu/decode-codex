import { describe, expect, it } from "bun:test";

import {
  ensureSubagentBelongsToParent,
  getSubagentPreview,
  getSubagentPreviewTimestamp,
  selectInlineActivitySubagents,
  selectSubagentsNeedingPreviewHydration,
  splitSubagentsByCompletion,
  type LocalConversationSubagent,
} from "./subagent-model";

const active: LocalConversationSubagent = {
  conversationId: "child-active",
  displayName: "Research",
  lastAssistantMessage: null,
  lastAssistantMessageAtMs: null,
  showInlineActivity: true,
  status: "active",
  statusSummary: "Searching",
};
const done: LocalConversationSubagent = {
  conversationId: "child-done",
  displayName: "Tests",
  lastAssistantMessage: "All tests pass",
  lastAssistantMessageAtMs: 1_700_000_000_000,
  showInlineActivity: true,
  status: "done",
};

describe("local conversation subagent model", () => {
  it("selects inline threads and groups them by completion", () => {
    const hidden = {
      ...active,
      conversationId: "hidden",
      showInlineActivity: false,
    };
    const visible = selectInlineActivitySubagents([active, done, hidden]);
    expect(visible).toEqual([active, done]);
    expect(splitSubagentsByCompletion(visible)).toEqual({
      active: [active],
      done: [done],
    });
  });

  it("derives previews, timestamps, and hydration candidates", () => {
    expect(getSubagentPreview(active)).toBe("Searching");
    expect(getSubagentPreviewTimestamp(active)).toBeNull();
    expect(getSubagentPreviewTimestamp(done)).toBe("2023-11-14T22:13:20.000Z");
    expect(
      selectSubagentsNeedingPreviewHydration(
        [active, done],
        new Set(["already-requested"]),
      ),
    ).toEqual(["child-active"]);
  });

  it("hydrates and validates a selected descendant chain", async () => {
    const parents = new Map([
      ["grandchild", "child"],
      ["child", "parent"],
    ]);
    const hydrated: Array<{ includeTurns: boolean; threadIds: string[] }> = [];
    const result = await ensureSubagentBelongsToParent({
      hostId: "local",
      parentConversationId: "parent",
      selectedConversationId: "grandchild",
      reader: {
        getParentConversationId: (id) => parents.get(id) ?? null,
        hasConversation: (id) => id === "parent" || parents.has(id),
        hydrate: async ({ includeTurns, threadIds }) => {
          hydrated.push({ includeTurns, threadIds });
        },
      },
    });

    expect(result).toBe(true);
    expect(hydrated).toEqual([
      { includeTurns: true, threadIds: ["grandchild"] },
      { includeTurns: true, threadIds: ["child"] },
      { includeTurns: true, threadIds: ["parent"] },
    ]);
  });

  it("rejects cycles and selecting the parent itself", async () => {
    const reader = {
      getParentConversationId: (id: string) => (id === "a" ? "b" : "a"),
      hasConversation: () => true,
      hydrate: async () => {},
    };
    expect(
      await ensureSubagentBelongsToParent({
        hostId: "local",
        parentConversationId: "parent",
        selectedConversationId: "a",
        reader,
      }),
    ).toBe(false);
    expect(
      await ensureSubagentBelongsToParent({
        hostId: "local",
        parentConversationId: "parent",
        selectedConversationId: "parent",
        reader,
      }),
    ).toBe(false);
  });
});
