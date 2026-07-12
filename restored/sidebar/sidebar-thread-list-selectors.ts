// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js
import { appScopeRoot } from "../boundaries/app-scope";
import { createParametricAtom } from "../runtime/onboarding-scope-runtime";
import {
  preserveEqualConnectionGroups,
  type SidebarConnectionGroup,
} from "./sidebar-model-equality";
import {
  sidebarThreadListFullModelAtom,
  type SidebarModelOptions,
} from "./sidebar-thread-list-full-model";
export type { SidebarModelOptions } from "./sidebar-thread-list-full-model";

type SidebarProjectGroup = {
  cloudEnvironment?: unknown;
  groupId?: string;
  hostDisplayName?: string;
  hostId?: string;
  isCodexWorktree?: boolean;
  label?: string;
  path?: string;
  pathAlias?: string;
  projectId?: string;
  projectKind?: string;
  repositoryData?: {
    ownerRepo?: { owner?: string; repoName?: string };
    repoPath?: string;
    rootFolder?: string;
  } | null;
  threadKeys: string[];
};

type FullSidebarModel = Record<string, unknown> & {
  allProjectGroups: SidebarProjectGroup[];
  allSidebarItems: unknown[];
  connectionGroups: unknown[];
  discoveredThreadWorkspaceRootHints: Record<string, unknown>;
  homeContainerIdByThreadId: Map<string, string>;
  isWorkspaceRootOptionsLoading: boolean;
  pendingStableWorktrees: unknown[];
  pinnedProjectGroups: SidebarProjectGroup[];
  pinnedThreadKeys: string[];
  recentRenderableThreadKeys: string[];
  shortcutThreadKeys: string[];
  threadProjectAssignments: Record<string, unknown>;
  visibleCloudThreadKeys: string[];
  visibleRecentChatThreadKeys: string[];
  visibleSidebarSectionKeys: string[];
  visibleUnpinnedProjectGroups: SidebarProjectGroup[];
};

function preserveEqualArray<T>(previous: T[], next: T[]): T[] {
  if (previous.length !== next.length) return next;
  for (let index = 0; index < next.length; index += 1) {
    if (previous[index] !== next[index]) return next;
  }
  return previous;
}

function preserveEqualMap<TKey, TValue>(
  previous: Map<TKey, TValue>,
  next: Map<TKey, TValue>,
): Map<TKey, TValue> {
  if (previous.size !== next.size) return next;
  for (const [key, value] of next) {
    if (previous.get(key) !== value) return next;
  }
  return previous;
}

function repositoriesEqual(
  previous: SidebarProjectGroup["repositoryData"],
  next: SidebarProjectGroup["repositoryData"],
): boolean {
  if (previous == null || next == null) return previous === next;
  return (
    previous.repoPath === next.repoPath &&
    previous.rootFolder === next.rootFolder &&
    previous.ownerRepo?.owner === next.ownerRepo?.owner &&
    previous.ownerRepo?.repoName === next.ownerRepo?.repoName
  );
}

function projectGroupsEqual(
  previous: SidebarProjectGroup,
  next: SidebarProjectGroup,
): boolean {
  return (
    previous.groupId === next.groupId &&
    previous.projectId === next.projectId &&
    previous.projectKind === next.projectKind &&
    previous.hostId === next.hostId &&
    previous.hostDisplayName === next.hostDisplayName &&
    previous.cloudEnvironment === next.cloudEnvironment &&
    previous.label === next.label &&
    previous.path === next.path &&
    previous.pathAlias === next.pathAlias &&
    repositoriesEqual(previous.repositoryData, next.repositoryData) &&
    previous.isCodexWorktree === next.isCodexWorktree &&
    preserveEqualArray(previous.threadKeys, next.threadKeys) ===
      previous.threadKeys
  );
}

function preserveEqualProjectGroups(
  previous: SidebarProjectGroup[],
  next: SidebarProjectGroup[],
): SidebarProjectGroup[] {
  if (previous.length !== next.length) return next;
  for (let index = 0; index < next.length; index += 1) {
    const previousGroup = previous[index];
    const nextGroup = next[index];
    if (
      previousGroup == null ||
      nextGroup == null ||
      !projectGroupsEqual(previousGroup, nextGroup)
    ) {
      return next;
    }
  }
  return previous;
}

function preserveEqualObject<T extends Record<string, unknown>>(
  previous: T | null,
  next: T,
): T {
  if (previous == null) return next;
  for (const key of Object.keys(next)) {
    if (previous[key] !== next[key]) return next;
  }
  return previous;
}

function optionsKey(options: SidebarModelOptions): string {
  return `${Number(options.canStartProjectlessChat)}:${Number(options.localProjectActionsEnabled)}`;
}

function createStableProjection<TModel extends Record<string, unknown>>(
  project: (model: FullSidebarModel, previous: TModel | null) => TModel,
) {
  const previousByOptions = new Map<string, TModel>();
  return createParametricAtom<SidebarModelOptions, TModel>(
    appScopeRoot,
    (options, { get }) => {
      const key = optionsKey(options);
      const next = project(
        get(sidebarThreadListFullModelAtom, options) as FullSidebarModel,
        previousByOptions.get(key) ?? null,
      );
      previousByOptions.set(key, next);
      return next;
    },
  );
}

export const sidebarSectionsModelAtom = createStableProjection(
  (model, previous) =>
    preserveEqualObject(previous, {
      discoveredThreadWorkspaceRootHints:
        model.discoveredThreadWorkspaceRootHints,
      isWorkspaceRootOptionsLoading: model.isWorkspaceRootOptionsLoading,
      shortcutThreadKeys: preserveEqualArray(
        (previous?.shortcutThreadKeys as string[] | undefined) ?? [],
        model.shortcutThreadKeys,
      ),
      homeContainerIdByThreadId: preserveEqualMap(
        (previous?.homeContainerIdByThreadId as
          | Map<string, string>
          | undefined) ?? new Map(),
        model.homeContainerIdByThreadId,
      ),
      visibleSidebarSectionKeys: preserveEqualArray(
        (previous?.visibleSidebarSectionKeys as string[] | undefined) ?? [],
        model.visibleSidebarSectionKeys,
      ),
    }),
);

export const projectsSidebarModelAtom = createStableProjection(
  (model, previous) =>
    preserveEqualObject(previous, {
      allProjectGroups: preserveEqualProjectGroups(
        (previous?.allProjectGroups as SidebarProjectGroup[] | undefined) ?? [],
        model.allProjectGroups,
      ),
      allSidebarItems: preserveEqualArray(
        (previous?.allSidebarItems as unknown[] | undefined) ?? [],
        model.allSidebarItems,
      ),
      threadProjectAssignments: model.threadProjectAssignments,
    }),
);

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

export const mainSidebarThreadListModelAtom = createStableProjection(
  (model, previous) => {
    const next: Record<string, unknown> = {};
    for (const key of MAIN_MODEL_KEYS) next[key] = model[key];
    next.connectionGroups = preserveEqualConnectionGroups(
      (previous?.connectionGroups as SidebarConnectionGroup[] | undefined) ??
        [],
      model.connectionGroups as SidebarConnectionGroup[],
    );
    next.pendingStableWorktrees = preserveEqualArray(
      (previous?.pendingStableWorktrees as unknown[] | undefined) ?? [],
      model.pendingStableWorktrees,
    );
    next.recentRenderableThreadKeys = preserveEqualArray(
      (previous?.recentRenderableThreadKeys as string[] | undefined) ?? [],
      model.recentRenderableThreadKeys,
    );
    next.visibleRecentChatThreadKeys = preserveEqualArray(
      (previous?.visibleRecentChatThreadKeys as string[] | undefined) ?? [],
      model.visibleRecentChatThreadKeys,
    );
    next.visibleCloudThreadKeys = preserveEqualArray(
      (previous?.visibleCloudThreadKeys as string[] | undefined) ?? [],
      model.visibleCloudThreadKeys,
    );
    next.visibleUnpinnedProjectGroups = preserveEqualProjectGroups(
      (previous?.visibleUnpinnedProjectGroups as
        | SidebarProjectGroup[]
        | undefined) ?? [],
      model.visibleUnpinnedProjectGroups,
    );
    return preserveEqualObject(previous, next);
  },
);

export const pinnedSidebarThreadListModelAtom = createStableProjection(
  (model, previous) =>
    preserveEqualObject(previous, {
      isWorkspaceRootOptionsLoading: model.isWorkspaceRootOptionsLoading,
      pinnedProjectGroups: preserveEqualProjectGroups(
        (previous?.pinnedProjectGroups as SidebarProjectGroup[] | undefined) ??
          [],
        model.pinnedProjectGroups,
      ),
      pinnedThreadKeys: preserveEqualArray(
        (previous?.pinnedThreadKeys as string[] | undefined) ?? [],
        model.pinnedThreadKeys,
      ),
    }),
);
