// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js
import { describe, expect, test } from "bun:test";
import { resolvePermissionContext } from "./permission-context";

const settledContext = {
  activeRemoteProjectId: null,
  activeRemoteProjectPending: false,
  activeWorkspaceRoots: [] as string[],
  activeWorkspaceRootsPending: false,
  conversationCwd: null,
  conversationId: null,
  conversationWorkspaceKind: null,
  currentWorkspaceRoot: null,
  cwdOverride: undefined,
  isWorkspaceSelectionMissing: false,
};

describe("permission context", () => {
  test("treats a settled empty home workspace as projectless", () => {
    expect(resolvePermissionContext(settledContext)).toMatchObject({
      cwd: null,
      isContextPending: false,
      isProjectless: true,
    });
  });

  test("does not classify home while workspace sources are pending", () => {
    expect(
      resolvePermissionContext({
        ...settledContext,
        activeWorkspaceRootsPending: true,
      }),
    ).toMatchObject({ isContextPending: true, isProjectless: false });
  });

  test("uses the conversation workspace kind for existing threads", () => {
    expect(
      resolvePermissionContext({
        ...settledContext,
        conversationId: "thread-1",
        conversationWorkspaceKind: "projectless",
      }),
    ).toMatchObject({ isContextPending: false, isProjectless: true });
  });

  test("an explicit tilde override is projectless even without workspace state", () => {
    expect(
      resolvePermissionContext({
        ...settledContext,
        activeWorkspaceRootsPending: true,
        cwdOverride: "~",
      }),
    ).toMatchObject({
      cwd: "~",
      hasExplicitCwdOverride: true,
      isContextPending: false,
      isProjectless: true,
    });
  });
});
