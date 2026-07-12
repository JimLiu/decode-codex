// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js
import { describe, expect, test } from "bun:test";
import {
  getPermissionsDropdownDisplayModel,
  filterVisiblePermissionModes,
  getPermissionMenuOptionState,
  includeCustomPermissionMode,
  isSelectablePermissionProfile,
  normalizePermissionProfileId,
  resolvePermissionsTriggerKind,
} from "./composer-permissions-dropdown-model";

describe("composer permissions dropdown model", () => {
  test("distinguishes real profile ids from internal mode sentinels", () => {
    expect(normalizePermissionProfileId("team-safe")).toBe("team-safe");
    expect(normalizePermissionProfileId(":default")).toBeNull();
    expect(normalizePermissionProfileId(null)).toBeNull();
    expect(isSelectablePermissionProfile({ id: "team-safe" })).toBe(true);
    expect(isSelectablePermissionProfile({ id: ":default" })).toBe(false);
  });

  test("gives profiles precedence over built-in trigger modes", () => {
    expect(resolvePermissionsTriggerKind("full-access", "locked", true)).toBe(
      "profile",
    );
    expect(resolvePermissionsTriggerKind("workspace-write", null, true)).toBe(
      "default",
    );
    expect(
      resolvePermissionsTriggerKind("guardian-approvals", null, true),
    ).toBe("guardian-approvals");
  });

  test("disables a settled single-option menu and marks full access as warning", () => {
    expect(
      getPermissionsDropdownDisplayModel({
        agentMode: "full-access",
        appMode: "default",
        builtInOptionCount: 1,
        isConfigDataPending: false,
        permissionProfileCount: 0,
        permissionProfileId: null,
        solePermissionProfileId: null,
        requirementsAllowDefaultPermissions: false,
        shouldSendPermissionOverrides: true,
      }),
    ).toEqual({
      disabled: true,
      hidden: false,
      optionCount: 1,
      selectedProfileId: null,
      triggerKind: "full-access",
      triggerTone: "warning",
    });
  });

  test("hides the sole requirements-backed option in prose mode", () => {
    const model = getPermissionsDropdownDisplayModel({
      agentMode: "workspace-write",
      appMode: "STEPS_PROSE",
      builtInOptionCount: 1,
      isConfigDataPending: false,
      permissionProfileCount: 0,
      permissionProfileId: null,
      solePermissionProfileId: null,
      requirementsAllowDefaultPermissions: true,
      shouldSendPermissionOverrides: false,
    });
    expect(model.hidden).toBe(true);
    expect(model.triggerKind).toBe("default");
  });

  test("applies visibility before adding custom as a selection-only mode", () => {
    const visibleModes = filterVisiblePermissionModes({
      availableAgentModes: [
        "auto",
        "guardian-approvals",
        "full-access",
        "custom",
      ],
      visibility: {
        "full-access": false,
        "guardian-approvals": true,
      },
    });
    expect(visibleModes).toEqual(["auto", "guardian-approvals"]);
    expect(
      includeCustomPermissionMode(
        ["auto", "guardian-approvals", "full-access", "custom"],
        visibleModes,
      ),
    ).toEqual(["auto", "guardian-approvals", "custom"]);
  });

  test("counts only selectable guardian and visible config modes", () => {
    expect(
      getPermissionMenuOptionState({
        canSelectGuardianMode: false,
        canShowConfigCustom: true,
        canShowConfigFullAccess: true,
        canShowDefaultPermissions: true,
        canShowGuardianOption: true,
        selectionAgentModes: ["auto", "full-access", "custom"],
        visibleAgentModes: ["auto", "full-access"],
      }),
    ).toEqual({
      canShowCustom: true,
      canShowFullAccess: true,
      optionCount: 3,
      showGuardianOption: true,
    });
  });
});
