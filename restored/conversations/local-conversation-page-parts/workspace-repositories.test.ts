import { describe, expect, it } from "bun:test";

import {
  createWorkspaceRepositoryId,
  groupWorkspaceRootsByRepository,
  resolveRuntimeWorkspaceRoots,
} from "./workspace-repositories";

describe("local conversation workspace repositories", () => {
  it("prefers explicit runtime roots and falls back to cwd", () => {
    expect(
      resolveRuntimeWorkspaceRoots({
        cwd: "/repo",
        runtimeWorkspaceRoots: ["/repo/app", "/repo/api"],
      }),
    ).toEqual(["/repo/app", "/repo/api"]);
    expect(resolveRuntimeWorkspaceRoots({ cwd: "/repo" })).toEqual(["/repo"]);
    expect(resolveRuntimeWorkspaceRoots({ cwd: null })).toEqual([]);
  });

  it("groups multiple workspace roots belonging to one repository", () => {
    const repositories = groupWorkspaceRootsByRepository({
      hostId: "local",
      workspaceRoots: ["/repo/app", "/repo/api", "/outside"],
      origins: [
        { commonDir: "/repo/.git", dir: "/repo/app", root: "/repo" },
        { commonDir: "/repo/.git", dir: "/repo/api", root: "/repo" },
        { commonDir: null, dir: "/outside", root: "/outside" },
      ],
      createRepository: ({ hostId, root }) => ({ hostId, root }),
    });

    expect(repositories).toEqual([
      {
        hostId: "local",
        id: createWorkspaceRepositoryId("local", "/repo"),
        root: "/repo",
        runtimeWorkspaceRoots: ["/repo/app", "/repo/api"],
      },
    ]);
  });
});
