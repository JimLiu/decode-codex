export type SidebarProjectGroup = {
  projectId: string;
  projectKind: "local" | "remote";
  threadKeys: string[];
  [key: string]: unknown;
};

export type SidebarThreadListModel = Record<string, unknown> & {
  isWorkspaceRootOptionsLoading: boolean;
  pinnedProjectGroups: SidebarProjectGroup[];
  pinnedThreadKeys: string[];
};

function preserveEqualArray<T>(previous: T[], next: T[]): T[] {
  return previous.length === next.length &&
    next.every((value, index) => previous[index] === value)
    ? previous
    : next;
}

function preserveEqualObject<T extends Record<string, unknown>>(
  previous: T | null,
  next: T,
): T {
  if (previous == null) return next;
  for (const key of Object.keys(next))
    if (previous[key] !== next[key]) return next;
  return previous;
}

export function selectPinnedSidebarThreadListModel(
  model: SidebarThreadListModel,
  previous: Record<string, unknown> | null = null,
) {
  return preserveEqualObject(previous, {
    isWorkspaceRootOptionsLoading: model.isWorkspaceRootOptionsLoading,
    pinnedProjectGroups: preserveEqualArray(
      (previous?.pinnedProjectGroups as SidebarProjectGroup[] | undefined) ??
        [],
      model.pinnedProjectGroups,
    ),
    pinnedThreadKeys: preserveEqualArray(
      (previous?.pinnedThreadKeys as string[] | undefined) ?? [],
      model.pinnedThreadKeys,
    ),
  });
}

const MAIN_MODEL_KEYS = [
  "connectionGroups",
  "effectiveSidebarOrganizeMode",
  "hasAnyProjectRows",
  "hasConnectedRemoteHosts",
  "hasUnpinnedProjectRows",
  "isChronologicalList",
  "isWorkspaceRootOptionsLoading",
  "pendingStableWorktrees",
  "projectSidebarEnabled",
  "recentRenderableThreadKeys",
  "showProjectsEmptyState",
  "showProjectsSection",
  "showRecent",
  "showRecentChatsSection",
  "visibleCloudThreadKeys",
  "visibleRecentChatThreadKeys",
  "visibleUnpinnedProjectGroups",
] as const;
const MAIN_ARRAY_KEYS = new Set<string>([
  "connectionGroups",
  "pendingStableWorktrees",
  "recentRenderableThreadKeys",
  "visibleCloudThreadKeys",
  "visibleRecentChatThreadKeys",
  "visibleUnpinnedProjectGroups",
]);

export function selectMainSidebarThreadListModel(
  model: SidebarThreadListModel,
  previous: Record<string, unknown> | null = null,
) {
  const next: Record<string, unknown> = {};
  for (const key of MAIN_MODEL_KEYS) {
    const value = model[key];
    next[key] =
      MAIN_ARRAY_KEYS.has(key) && Array.isArray(value)
        ? preserveEqualArray(
            (previous?.[key] as unknown[] | undefined) ?? [],
            value,
          )
        : value;
  }
  return preserveEqualObject(previous, next);
}
