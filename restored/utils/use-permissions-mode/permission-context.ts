// Restored from ref/webview/assets/app-initial~app-main~onboarding-page-D4eTO0KG.js
export interface PermissionContextInput {
  activeRemoteProjectId?: string | null;
  activeRemoteProjectPending: boolean;
  activeWorkspaceRoots?: string[] | null;
  activeWorkspaceRootsPending: boolean;
  conversationCwd?: string | null;
  conversationId?: string | null;
  conversationWorkspaceKind?: string | null;
  currentWorkspaceRoot?: string | null;
  cwdOverride?: string | null;
  isWorkspaceSelectionMissing: boolean;
}

export interface PermissionContextResolution {
  cwd: string | null;
  hasExplicitCwdOverride: boolean;
  isContextPending: boolean;
  isCwdRequiredButMissing: boolean;
  isProjectless: boolean;
  isWorkspaceRequiredButMissing: boolean;
}

/** Exact project/cwd projection used by the target D4eTO0KG config-data hook. */
export function resolvePermissionContext({
  activeRemoteProjectId,
  activeRemoteProjectPending,
  activeWorkspaceRoots,
  activeWorkspaceRootsPending,
  conversationCwd,
  conversationId,
  conversationWorkspaceKind,
  currentWorkspaceRoot,
  cwdOverride,
  isWorkspaceSelectionMissing,
}: PermissionContextInput): PermissionContextResolution {
  const hasExplicitCwdOverride = cwdOverride !== undefined;
  const cwd = hasExplicitCwdOverride
    ? (cwdOverride ?? null)
    : (conversationCwd ?? currentWorkspaceRoot ?? null);
  const isCwdRequiredButMissing = hasExplicitCwdOverride && cwd == null;
  const isWorkspaceRequiredButMissing =
    !hasExplicitCwdOverride &&
    conversationCwd == null &&
    isWorkspaceSelectionMissing;
  const isContextPending =
    !hasExplicitCwdOverride &&
    (conversationId == null
      ? activeWorkspaceRootsPending || activeRemoteProjectPending
      : conversationWorkspaceKind == null);
  const isProjectless =
    cwdOverride === "~" ||
    (!hasExplicitCwdOverride &&
      !isContextPending &&
      (conversationId == null
        ? activeRemoteProjectId == null &&
          (activeWorkspaceRoots?.length ?? 0) === 0
        : conversationWorkspaceKind === "projectless"));

  return {
    cwd,
    hasExplicitCwdOverride,
    isContextPending,
    isCwdRequiredButMissing,
    isProjectless,
    isWorkspaceRequiredButMissing,
  };
}
