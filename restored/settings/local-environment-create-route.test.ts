// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js
import { describe, expect, test } from "bun:test";

import {
  buildLocalEnvironmentCreateRoute,
  parseLocalEnvironmentCreateRoute,
} from "./local-environment-create-route";

describe("local environment create route", () => {
  test("builds the workspace and optional config query", () => {
    expect(
      buildLocalEnvironmentCreateRoute({
        configPath: "/tmp/config.toml",
        workspaceRoot: "/tmp/project",
      }),
    ).toBe(
      "/settings/local-environments/create?workspaceRoot=%2Ftmp%2Fproject&configPath=%2Ftmp%2Fconfig.toml",
    );
  });

  test("parses the current optional stable-worktree reopen state", () => {
    expect(
      parseLocalEnvironmentCreateRoute(
        new URLSearchParams({ workspaceRoot: "/tmp/project" }),
        {
          hostId: "local",
          reopenStableWorktreeId: "worktree-1",
          returnTo: "/local/thread-1",
        },
      ),
    ).toEqual({
      configPath: null,
      hostId: "local",
      reopenStableWorktreeId: "worktree-1",
      returnTo: "/local/thread-1",
      workspaceRoot: "/tmp/project",
    });
  });

  test("rejects unsafe return paths and empty optional ids", () => {
    const searchParams = new URLSearchParams({ workspaceRoot: "/tmp/project" });
    expect(
      parseLocalEnvironmentCreateRoute(searchParams, {
        hostId: "local",
        returnTo: "//outside.example",
      }),
    ).toBeNull();
    expect(
      parseLocalEnvironmentCreateRoute(searchParams, {
        hostId: "local",
        reopenStableWorktreeId: "",
        returnTo: "/",
      }),
    ).toBeNull();
  });
});
