// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js
import { describe, expect, test } from "bun:test";
import { orderPinnedCodexMicroThreadKeys } from "./order-pinned-thread-keys";

describe("orderPinnedCodexMicroThreadKeys", () => {
  test("places pending worktrees before their pinned anchor", () => {
    expect(
      orderPinnedCodexMicroThreadKeys({
        pinnedThreadIds: ["thread-a", "thread-b"],
        threadKeys: ["key-a", "pending", "key-b"],
        referencesByThreadKey: new Map([
          ["key-a", { threadId: "thread-a" }],
          [
            "pending",
            {
              pendingWorktreeId: "worktree",
              pinnedBeforeThreadId: "thread-b",
            },
          ],
          ["key-b", { threadId: "thread-b" }],
        ]),
      }),
    ).toEqual(["key-a", "pending", "key-b"]);
  });
});
