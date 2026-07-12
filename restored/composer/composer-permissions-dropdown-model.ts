// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js
export type ComposerAgentMode =
  | "custom"
  | "full-access"
  | "guardian-approvals"
  | "read-only"
  | "workspace-write";

export type PermissionSelectionAgentMode =
  | ComposerAgentMode
  | "auto"
  | "granular";

export type PermissionModeVisibility = {
  "full-access": boolean;
  "guardian-approvals": boolean;
};

export const DEFAULT_PERMISSION_MODE_VISIBILITY: PermissionModeVisibility = {
  "full-access": true,
  "guardian-approvals": true,
};

export type PermissionsTriggerKind =
  | "custom"
  | "default"
  | "full-access"
  | "guardian-approvals"
  | "profile";

export type PermissionsDropdownDisplayInput = {
  agentMode: ComposerAgentMode;
  appMode: string;
  builtInOptionCount: number;
  isConfigDataPending: boolean;
  permissionProfileCount: number;
  permissionProfileId: string | null;
  solePermissionProfileId?: string | null;
  requirementsAllowDefaultPermissions: boolean;
  shouldSendPermissionOverrides: boolean;
};

export type PermissionsDropdownDisplayModel = {
  disabled: boolean;
  hidden: boolean;
  optionCount: number;
  selectedProfileId: string | null;
  triggerKind: PermissionsTriggerKind;
  triggerTone: "tertiary" | "warning";
};

/** A colon-prefixed value is an internal mode sentinel, not a profile id. */
export function normalizePermissionProfileId(
  permissionProfileId: string | null,
): string | null {
  return permissionProfileId != null && !permissionProfileId.startsWith(":")
    ? permissionProfileId
    : null;
}

export function isSelectablePermissionProfile(profile: {
  id: string;
}): boolean {
  return normalizePermissionProfileId(profile.id) != null;
}

export function normalizePermissionModeVisibility(
  visibility: PermissionModeVisibility | null | undefined,
): PermissionModeVisibility {
  return visibility ?? DEFAULT_PERMISSION_MODE_VISIBILITY;
}

export function setPermissionModeVisibility(
  mode: keyof PermissionModeVisibility,
  visible: boolean,
  visibility: PermissionModeVisibility | null | undefined,
): PermissionModeVisibility {
  return { ...normalizePermissionModeVisibility(visibility), [mode]: visible };
}

export function filterVisiblePermissionModes({
  availableAgentModes,
  visibility,
}: {
  availableAgentModes: PermissionSelectionAgentMode[];
  visibility: PermissionModeVisibility;
}): PermissionSelectionAgentMode[] {
  return availableAgentModes.filter((agentMode) => {
    switch (agentMode) {
      case "guardian-approvals":
        return visibility["guardian-approvals"];
      case "full-access":
        return visibility["full-access"];
      case "custom":
        return false;
      case "auto":
      case "granular":
      case "read-only":
      case "workspace-write":
        return true;
    }
  });
}

export function includeCustomPermissionMode(
  availableAgentModes: PermissionSelectionAgentMode[],
  visibleAgentModes: PermissionSelectionAgentMode[],
): PermissionSelectionAgentMode[] {
  return availableAgentModes.includes("custom")
    ? [...visibleAgentModes, "custom"]
    : visibleAgentModes;
}

export function getPermissionMenuOptionState({
  canSelectGuardianMode,
  canShowConfigCustom,
  canShowConfigFullAccess,
  canShowDefaultPermissions,
  canShowGuardianOption,
  selectionAgentModes,
  visibleAgentModes,
}: {
  canSelectGuardianMode: boolean;
  canShowConfigCustom: boolean;
  canShowConfigFullAccess: boolean;
  canShowDefaultPermissions: boolean;
  canShowGuardianOption: boolean;
  selectionAgentModes: PermissionSelectionAgentMode[];
  visibleAgentModes: PermissionSelectionAgentMode[];
}): {
  canShowCustom: boolean;
  canShowFullAccess: boolean;
  optionCount: number;
  showGuardianOption: boolean;
} {
  const canShowFullAccess =
    canShowConfigFullAccess && visibleAgentModes.includes("full-access");
  const canShowCustom =
    canShowConfigCustom && selectionAgentModes.includes("custom");
  return {
    canShowCustom,
    canShowFullAccess,
    optionCount:
      (canShowDefaultPermissions ? 1 : 0) +
      (canShowGuardianOption && canSelectGuardianMode ? 1 : 0) +
      (canShowFullAccess ? 1 : 0) +
      (canShowCustom ? 1 : 0),
    showGuardianOption: canShowGuardianOption,
  };
}

export function resolvePermissionsTriggerKind(
  agentMode: ComposerAgentMode,
  selectedProfileId: string | null,
  defaultPermissionsAvailable: boolean,
): PermissionsTriggerKind {
  if (selectedProfileId != null) return "profile";
  if (
    defaultPermissionsAvailable &&
    agentMode !== "custom" &&
    agentMode !== "full-access" &&
    agentMode !== "guardian-approvals"
  ) {
    return "default";
  }
  if (agentMode === "full-access") return "full-access";
  if (agentMode === "guardian-approvals") return "guardian-approvals";
  return "custom";
}

/**
 * Pure projection of the component's display decisions. The stateful component
 * consumes the same values after config/profile resolution.
 */
export function getPermissionsDropdownDisplayModel({
  agentMode,
  appMode,
  builtInOptionCount,
  isConfigDataPending,
  permissionProfileCount,
  permissionProfileId,
  solePermissionProfileId = null,
  requirementsAllowDefaultPermissions,
  shouldSendPermissionOverrides,
}: PermissionsDropdownDisplayInput): PermissionsDropdownDisplayModel {
  const normalizedProfileId = normalizePermissionProfileId(permissionProfileId);
  const selectedProfileId =
    normalizedProfileId ??
    (!shouldSendPermissionOverrides && permissionProfileCount === 1
      ? solePermissionProfileId
      : null);
  const optionCount = builtInOptionCount + permissionProfileCount;
  const disabled =
    isConfigDataPending ||
    (optionCount <= 1 &&
      (permissionProfileCount === 0 || selectedProfileId != null));
  const triggerKind = resolvePermissionsTriggerKind(
    agentMode,
    selectedProfileId,
    requirementsAllowDefaultPermissions,
  );

  return {
    disabled,
    hidden:
      appMode === "STEPS_PROSE" &&
      optionCount <= 1 &&
      requirementsAllowDefaultPermissions,
    optionCount,
    selectedProfileId,
    triggerKind,
    triggerTone: triggerKind === "full-access" ? "warning" : "tertiary",
  };
}
