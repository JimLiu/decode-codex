// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js
// Exact semantic rewrite of the target PS cross-host sidebar aggregation atom.
import { appScopeRoot } from "../boundaries/app-scope";
import { createParametricAtom } from "../runtime/onboarding-scope-runtime";
import { getSidebarThreadListModelRuntimeDependencies } from "../appgen/library-hot-current-runtime-backing";

export interface SidebarModelOptions {
  canStartProjectlessChat: boolean;
  localProjectActionsEnabled: boolean;
}

export interface SidebarTask {
  key: string;
  kind: "local" | "remote" | "pending-worktree";
  conversation?: {
    id: string;
    workspaceKind?: string | null;
  };
  task?: { id: string };
  pendingWorktree?: {
    launchMode?: string;
    [key: string]: unknown;
  };
}

export interface SidebarItem {
  task: SidebarTask;
  [key: string]: unknown;
}

export interface SidebarProjectGroup {
  projectId: string;
  threadKeys: string[];
  [key: string]: unknown;
}

export interface SidebarThreadListFullModel {
  allSidebarItems: SidebarItem[];
  allProjectGroups: SidebarProjectGroup[];
  connectionGroups: SidebarProjectGroup[];
  discoveredThreadWorkspaceRootHints: Record<string, unknown>;
  effectiveSidebarOrganizeMode: string;
  hasAnyProjectRows: boolean;
  hasAnyRecentSectionProjectRows: boolean;
  hasConnectedRemoteHosts: boolean;
  hasUnpinnedProjectRows: boolean;
  isChronologicalList: boolean;
  isWorkspaceRootOptionsLoading: boolean;
  navigationThreadKeys: string[];
  pendingStableWorktrees: SidebarTask["pendingWorktree"][];
  pinnedProjectGroups: SidebarProjectGroup[];
  pinnedThreadKeys: string[];
  projectSidebarEnabled: boolean;
  recentRenderableThreadKeys: string[];
  showProjectsEmptyState: boolean;
  showProjectsSection: boolean;
  showRecent: boolean;
  showRecentChatsSection: boolean;
  shortcutThreadKeys: string[];
  threadProjectAssignments: Record<string, unknown>;
  homeContainerIdByThreadId: Map<string, string>;
  visibleRecentChatThreadKeys: string[];
  visibleCloudThreadKeys: string[];
  visibleSidebarSectionKeys: string[];
  visibleUnpinnedProjectGroups: SidebarProjectGroup[];
  workspaceRootOptions: unknown[] | null | undefined;
}

const ADDITIONAL_ITEMS_BEFORE_SECTIONS: SidebarItem[] = [];

function localConversationIds(items: SidebarItem[]): string[] {
  return items.flatMap((item) =>
    item.task.kind === "local" && item.task.conversation != null
      ? [item.task.conversation.id]
      : [],
  );
}

function pendingStableWorktrees(
  items: SidebarItem[],
): SidebarTask["pendingWorktree"][] {
  return items.flatMap((item) =>
    item.task.kind === "pending-worktree" &&
    item.task.pendingWorktree?.launchMode === "create-stable-worktree"
      ? [item.task.pendingWorktree]
      : [],
  );
}

export const sidebarThreadListFullModelAtom = createParametricAtom<
  SidebarModelOptions,
  SidebarThreadListFullModel
>(appScopeRoot, (options, { get }) => {
  const runtime = getSidebarThreadListModelRuntimeDependencies();
  const hasConnectedRemoteHosts = Boolean(
    get(runtime.hasConnectedRemoteHostsSignal),
  );
  const projectSidebarEnabled =
    options.localProjectActionsEnabled || hasConnectedRemoteHosts;
  const effectiveSidebarOrganizeMode = String(
    get(runtime.getEffectiveOrganizeMode, {
      localProjectActionsEnabled: options.localProjectActionsEnabled,
    }),
  );
  const isRecentModeSuppressed = Boolean(
    get(runtime.isRecentModeSuppressedSignal),
  );
  const isChronologicalList = effectiveSidebarOrganizeMode === "recent";
  const showRecent = isChronologicalList && !isRecentModeSuppressed;
  const preferredSectionOrder = get(runtime.preferChatsBeforeThreadsSignal)
    ? ["chats", "threads"]
    : ["threads", "chats"];

  const threadLists = get(runtime.sidebarThreadKeysSignal) as {
    allSidebarThreadKeys: string[];
    pinnedThreadKeys: string[];
    unpinnedThreadKeys: string[];
  };
  const allThreadKeys = threadLists.allSidebarThreadKeys;
  const pinnedThreadKeys = threadLists.pinnedThreadKeys;
  const unpinnedThreadKeys = threadLists.unpinnedThreadKeys;
  const pinnedItems = get(
    runtime.resolveSidebarItems,
    pinnedThreadKeys,
  ) as SidebarItem[];
  const unpinnedItems = get(
    runtime.resolveSidebarItems,
    unpinnedThreadKeys,
  ) as SidebarItem[];
  const additionalItems = get(
    runtime.resolveSidebarItems,
    ADDITIONAL_ITEMS_BEFORE_SECTIONS,
  ) as SidebarItem[];
  const allSidebarItems = get(
    runtime.resolveSidebarItems,
    allThreadKeys,
  ) as SidebarItem[];
  const conversationIds = localConversationIds(allSidebarItems);
  const itemByThreadKey = new Map(
    unpinnedItems.map((item) => [item.task.key, item]),
  );
  const stableWorktrees = pendingStableWorktrees(unpinnedItems);

  const pinnedProjectIds = runtime.readPersistedSidebarValue(
    get,
    runtime.persistedSidebarKeys.PINNED_PROJECT_IDS,
  ) as string[] | null | undefined;
  const assignmentState = runtime.reconcileThreadProjectAssignments(get, {
    conversationIds,
    projectlessThreadIds: runtime.readPersistedSidebarValue(
      get,
      runtime.persistedSidebarKeys.PROJECTLESS_THREAD_IDS,
    ),
    threadProjectAssignments: runtime.readPersistedSidebarValue(
      get,
      runtime.persistedSidebarKeys.THREAD_PROJECT_ASSIGNMENTS,
    ),
  }) as {
    projectlessThreadIds?: string[] | null;
    threadProjectAssignments: Record<string, unknown>;
  };
  const projectlessThreadIds = assignmentState.projectlessThreadIds;
  const projectlessThreadIdSet =
    projectlessThreadIds == null ? undefined : new Set(projectlessThreadIds);

  get(runtime.primeSidebarThreadModelSignal);
  get(runtime.observeSidebarThreadKeysSignal, allThreadKeys);
  const projectState = get(runtime.resolveProjectGroups, {
    threadKeys: allThreadKeys,
    enabled:
      !showRecent ||
      (pinnedProjectIds != null && pinnedProjectIds.length > 0) ||
      allThreadKeys.length > 0 ||
      Boolean(get(runtime.hasSidebarSearchSignal)),
    threadProjectAssignments: assignmentState.threadProjectAssignments,
    projectlessThreadIds,
  }) as {
    groups: SidebarProjectGroup[];
    isWorkspaceRootOptionsLoading: boolean;
    workspaceRootOptions?: unknown[] | null;
    discoveredThreadWorkspaceRootHints: Record<string, unknown>;
  };
  const groupsWithoutPinnedThreads = runtime.hidePinnedThreadsFromGroups({
    groups: projectState.groups,
    hiddenTaskKeys: new Set(pinnedThreadKeys),
  }) as SidebarProjectGroup[];
  const homeContainerIdByThreadId = runtime.buildHomeContainerIdByThreadId({
    allSidebarItems,
    groups: projectState.groups,
    projectlessThreadIds: projectlessThreadIdSet,
  }) as Map<string, string>;
  const splitGroups = runtime.splitPinnedProjectGroups(
    groupsWithoutPinnedThreads,
    pinnedProjectIds,
  ) as {
    pinnedGroups: SidebarProjectGroup[];
    unpinnedGroups: SidebarProjectGroup[];
  };
  const visibleUnpinnedProjectGroups =
    isChronologicalList && isRecentModeSuppressed
      ? (runtime.sortProjectGroupsByRecency(
          splitGroups.unpinnedGroups,
          itemByThreadKey,
        ) as SidebarProjectGroup[])
      : splitGroups.unpinnedGroups;
  const unpinnedItemsOutsidePinnedProjects = runtime.removePinnedProjectThreads(
    {
      pinnedProjectGroups: splitGroups.pinnedGroups,
      unpinnedItems,
    },
  ) as SidebarItem[];

  let visibleRecentChatItems: SidebarItem[] = [];
  if (!showRecent) {
    const groupedThreadKeys = new Set(
      projectState.groups.flatMap((group) => group.threadKeys),
    );
    visibleRecentChatItems = (
      runtime.selectProjectlessItems({
        items: unpinnedItemsOutsidePinnedProjects,
        projectlessThreadIds: projectlessThreadIdSet,
      }) as SidebarItem[]
    ).filter((item) => !groupedThreadKeys.has(item.task.key));
  }
  const visibleProjectlessItems = projectSidebarEnabled
    ? visibleRecentChatItems
    : [];
  const visibleRecentChatThreadKeys = visibleProjectlessItems.map(
    (item) => item.task.key,
  );
  const showRecentChatsSection =
    !showRecent &&
    effectiveSidebarOrganizeMode !== "connection" &&
    (visibleProjectlessItems.length > 0 || options.canStartProjectlessChat);

  const connectionSourceGroups = get(
    runtime.groupItemsByConnection,
    unpinnedItemsOutsidePinnedProjects
      .filter(
        (item) =>
          item.task.kind !== "pending-worktree" ||
          item.task.pendingWorktree?.launchMode !== "create-stable-worktree",
      )
      .map((item) => item.task.key),
  );
  const connectionGroups =
    effectiveSidebarOrganizeMode === "connection"
      ? (runtime.createConnectionGroups({
          connectionGroupOrder: runtime.readPersistedSidebarValue(
            get,
            runtime.persistedSidebarKeys.CONNECTION_GROUP_ORDER,
          ),
          groups: connectionSourceGroups,
          includeEmptyGroup: options.canStartProjectlessChat,
        }) as SidebarProjectGroup[])
      : [];
  const hasUnpinnedProjectRows =
    (effectiveSidebarOrganizeMode === "connection"
      ? connectionGroups.length
      : visibleUnpinnedProjectGroups.length) > 0 || stableWorktrees.length > 0;
  const remoteProjects =
    (runtime.readPersistedSidebarValue(
      get,
      runtime.persistedSidebarKeys.REMOTE_PROJECTS,
    ) as unknown[] | null | undefined) ?? [];
  const hasAnyProjectRows =
    hasUnpinnedProjectRows ||
    splitGroups.pinnedGroups.length > 0 ||
    (projectState.workspaceRootOptions?.length ?? 0) > 0 ||
    runtime.hasMatchingRemoteProject(
      remoteProjects,
      get(runtime.remoteProjectsSignal),
    );
  const hasAnyRecentSectionProjectRows =
    hasUnpinnedProjectRows ||
    splitGroups.pinnedGroups.length > 0 ||
    (projectState.workspaceRootOptions?.length ?? 0) > 0;
  const showProjectsSection =
    showRecent || hasUnpinnedProjectRows || splitGroups.pinnedGroups.length > 0;
  const visibleSidebarSectionKeys = preferredSectionOrder.filter((section) =>
    section === "threads"
      ? showProjectsSection
      : section === "chats"
        ? showRecentChatsSection
        : true,
  );
  const recentRenderableItems = unpinnedItems.filter(
    (item) =>
      item.task.kind !== "pending-worktree" ||
      item.task.pendingWorktree?.launchMode !== "create-stable-worktree",
  );
  const pinnedProjectThreadItems = splitGroups.pinnedGroups.flatMap((group) =>
    runtime.wrapThreadItems(
      runtime.selectItemsByThreadKeys(group.threadKeys, itemByThreadKey),
    ),
  ) as SidebarItem[];
  const groupedThreadItems = (
    effectiveSidebarOrganizeMode === "connection"
      ? connectionGroups.flatMap((group) =>
          runtime.selectConnectionItems(group.threadKeys, itemByThreadKey),
        )
      : visibleUnpinnedProjectGroups.flatMap((group) =>
          runtime.wrapThreadItems(
            runtime.selectItemsByThreadKeys(group.threadKeys, itemByThreadKey),
          ),
        )
  ) as SidebarItem[];
  const visibleCloudThreadItems = unpinnedItemsOutsidePinnedProjects.filter(
    () => false,
  );
  const navigationThreadKeys = (
    runtime.buildNavigationItems({
      additionalItemsBeforeSections: additionalItems,
      cloudThreadItems: visibleCloudThreadItems,
      groupedThreadItems,
      pinnedItems,
      pinnedProjectThreadItems,
      recentRenderableItems,
      showRecent,
      visibleRecentChatItems: visibleProjectlessItems,
      visibleSidebarSectionKeys,
    }) as SidebarItem[]
  ).map((item) => item.task.key);

  return {
    allSidebarItems,
    allProjectGroups: projectState.groups,
    connectionGroups,
    discoveredThreadWorkspaceRootHints:
      projectState.discoveredThreadWorkspaceRootHints,
    effectiveSidebarOrganizeMode,
    hasAnyProjectRows,
    hasAnyRecentSectionProjectRows,
    hasConnectedRemoteHosts,
    hasUnpinnedProjectRows,
    isChronologicalList,
    isWorkspaceRootOptionsLoading: projectState.isWorkspaceRootOptionsLoading,
    navigationThreadKeys,
    pendingStableWorktrees: stableWorktrees,
    pinnedProjectGroups: splitGroups.pinnedGroups,
    pinnedThreadKeys,
    projectSidebarEnabled,
    recentRenderableThreadKeys: recentRenderableItems.map(
      (item) => item.task.key,
    ),
    showProjectsEmptyState:
      !showRecent &&
      !hasUnpinnedProjectRows &&
      splitGroups.pinnedGroups.length > 0,
    showProjectsSection,
    showRecent,
    showRecentChatsSection,
    shortcutThreadKeys: navigationThreadKeys.slice(0, 9),
    threadProjectAssignments: assignmentState.threadProjectAssignments,
    homeContainerIdByThreadId,
    visibleRecentChatThreadKeys,
    visibleCloudThreadKeys: visibleCloudThreadItems.map(
      (item) => item.task.key,
    ),
    visibleSidebarSectionKeys,
    visibleUnpinnedProjectGroups,
    workspaceRootOptions: projectState.workspaceRootOptions,
  };
});
