// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js
import { describe, expect, test } from "bun:test";
import { resolveComposerPermissionThreadStatus } from "./composer-permission-thread-status";

describe("composer permission thread status", () => {
  test("distinguishes drafts, pending resumes, empty threads and active histories", () => {
    expect(resolveComposerPermissionThreadStatus({})).toBe("not-thread");
    expect(
      resolveComposerPermissionThreadStatus({
        conversationId: "thread-1",
        resumeState: "needs_resume",
        turnCount: 2,
      }),
    ).toBe("pending");
    expect(
      resolveComposerPermissionThreadStatus({
        conversationId: "thread-1",
        resumeState: "resumed",
        turnCount: 0,
      }),
    ).toBe("empty");
    expect(
      resolveComposerPermissionThreadStatus({
        conversationId: "thread-1",
        resumeState: "resumed",
        turnCount: 2,
      }),
    ).toBe("has-turns");
  });
});
