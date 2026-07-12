import { describe, expect, test } from "bun:test";
import {
  selectMainSidebarThreadListModel,
  selectPinnedSidebarThreadListModel,
  type SidebarThreadListModel,
} from "./sidebar-model-projections";

const model = {
  isWorkspaceRootOptionsLoading: false,
  pinnedProjectGroups: [],
  pinnedThreadKeys: ["a"],
  connectionGroups: [],
  recentRenderableThreadKeys: ["a"],
  visibleCloudThreadKeys: [],
  visibleRecentChatThreadKeys: ["a"],
  visibleUnpinnedProjectGroups: [],
  pendingStableWorktrees: [],
} as unknown as SidebarThreadListModel;

describe("sidebar model projections", () => {
  test("selects the pinned consumer surface and preserves equal arrays", () => {
    const first = selectPinnedSidebarThreadListModel(model);
    const second = selectPinnedSidebarThreadListModel(
      { ...model, pinnedThreadKeys: ["a"] },
      first,
    );
    expect(second).toBe(first);
  });

  test("selects only the main-list consumer fields", () => {
    const selected = selectMainSidebarThreadListModel(model);
    expect(selected).not.toHaveProperty("pinnedThreadKeys");
    expect(selected.recentRenderableThreadKeys).toEqual(["a"]);
  });
});
