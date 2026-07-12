// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js
import { describe, expect, test } from "bun:test";
import { preserveEqualConnectionGroups } from "./sidebar-model-equality";

describe("sidebar thread-list stable selectors", () => {
  test("preserves structurally equal connection groups", () => {
    const previous = [
      {
        hostDisplayName: "Local",
        hostId: "local",
        key: "local",
        kind: "local",
        threadKeys: ["a", "b"],
      },
    ];
    const equal = previous.map((group) => ({
      ...group,
      threadKeys: [...group.threadKeys],
    }));
    expect(preserveEqualConnectionGroups(previous, equal)).toBe(previous);
  });

  test("replaces a group list when identity or thread order changes", () => {
    const previous = [{ key: "local", kind: "local", threadKeys: ["a", "b"] }];
    const reordered = [{ key: "local", kind: "local", threadKeys: ["b", "a"] }];
    expect(preserveEqualConnectionGroups(previous, reordered)).toBe(reordered);
  });
});
