// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js

import * as React from "react";
import { useAtom } from "jotai";
import clsx from "clsx";
import { useIntl, FormattedMessage } from "../vendor/react-intl";
import {
  appScopeO as useAppScopeStore,
  appScopeT as appScopeRoot,
  appScopeA as useAppScopeFamilyValue,
  appScopeS as useAppScopeValue,
} from "../boundaries/app-scope";
import { Button } from "../ui/button";
import { Tooltip } from "../ui/tooltip-b";
import { Dropdown, DropdownMenu } from "../ui/dropdown";
import { PlatformGate } from "../app-shell/platform-gate";
import { AskForApprovalIcon } from "../icons/ask-for-approval-icon";
import { SettingsGearIcon } from "../icons/settings-gear-icon";
import { ShieldAlertIcon } from "../icons/shield-alert-icon";
import { ShieldCodeIcon } from "../icons/shield-code-icon";
import { CheckMdIcon } from "../icons/check-md-icon";
import { ComposerFooterSelectedValue } from "./composer-footer-selected-value";
import { FullAccessConfirmationDialog } from "./full-access-confirmation-dialog";
import {
  canAgentModeUseOverrides,
  getDefaultWorkspaceWriteMode,
  resolveNextFallbackAgentMode,
  resolveNonFullAccessAgentMode,
  selectFallbackAgentMode,
  shouldWaitForPermissionModeSelection,
} from "../utils/use-permissions-mode/mode-selection";
import {
  canUseWorkspaceWriteOnRequest,
  getAvailablePermissionModeState,
  getProjectlessDefaultAgentMode,
  permissionProfileIdToAgentMode,
} from "../utils/use-permissions-mode/mode-availability";
import { usePermissionsConfigData } from "../utils/use-permissions-mode/config-data";
import {
  permissionProfilesQuery,
  selectAvailablePermissionProfiles,
} from "../utils/use-permissions-mode/permission-profiles";
import { usePermissionsMode } from "../utils/use-permissions-mode/use-permissions-mode";
import { usePreferredNonFullAccessMode } from "../utils/use-permissions-mode/preferred-mode";
import {
  appendCustomPermissionMode,
  composerPermissionModeVisibilitySignal,
  resolvePermissionModeVisibility,
} from "../utils/use-permissions-mode/visibility";
import { useThreadDetailLevel } from "../utils/thread-detail-level";
import { LOCAL_HOST_ID } from "../boundaries/use-host-config.facade";
import { A as conversationCwdSignal } from "../boundaries/thread-context-inputs.facade";
import { isRemoteProjectPendingSignal } from "../runtime/workspace-signals";
import { currentWorkspaceRootSignal } from "../conversations/local-conversation-thread-parts/thread-summary-panel-runtime";
import { skipFullAccessConfirmSignal } from "./composer-interaction-state";
import { openModalControllerModal } from "../ui/modal-controller-state";
import {
  codexComposerPermissionsModeChangedEvent,
  logProductEvent,
} from "../analytics/product-logger";
import { openInBrowserFromEvent } from "../runtime/resource-open-runtime";
import { composerPermissionThreadStatusSignal } from "./composer-permission-thread-status";
import { useWindowsSandboxRequirementSummary } from "../features/windows-sandbox/requirement-summary";
import {
  filterVisiblePermissionModes,
  getPermissionMenuOptionState,
  isSelectablePermissionProfile,
} from "./composer-permissions-dropdown-model";
import type {
  AgentMode,
  PermissionConfigData,
  PermissionProfile,
} from "../utils/use-permissions-mode/types";

export interface ComposerPermissionsDropdownProps {
  conversationId?: string | null;
  hostId: string;
  cwdOverride?: string | null;
  configDataOverride?: PermissionConfigData;
  permissionProfilesOverride?: PermissionProfile[];
  defaultOpen?: boolean;
  DropdownContainer?: React.ComponentType<React.PropsWithChildren>;
  hideLabel?: boolean;
}

export function ComposerPermissionsDropdown({
  conversationId,
  hostId,
  cwdOverride,
  configDataOverride,
  permissionProfilesOverride,
  defaultOpen = false,
  DropdownContainer,
  hideLabel = false,
}: ComposerPermissionsDropdownProps): React.ReactElement | null {
  const appScopeStore = useAppScopeStore(appScopeRoot);
  const intl = useIntl();
  const permissionContext = {
    conversationId,
    hostId,
    cwdOverride,
  };
  const queriedConfigData = usePermissionsConfigData(permissionContext);
  const configData = configDataOverride ?? queriedConfigData;
  const conversationCwd = useAppScopeFamilyValue(
    conversationCwdSignal,
    conversationId,
  );
  const currentWorkspaceRoot = useAppScopeValue(currentWorkspaceRootSignal);
  const isRemoteProjectPending = useAppScopeValue(isRemoteProjectPendingSignal);
  const hasCwdOverride = cwdOverride !== undefined;
  const isCwdPending =
    (hasCwdOverride && cwdOverride == null) ||
    (!hasCwdOverride && conversationCwd == null && isRemoteProjectPending);
  const resolvedCwd = hasCwdOverride
    ? (cwdOverride ?? null)
    : (conversationCwd ?? currentWorkspaceRoot);
  const permissionProfilesContext = {
    hostId,
    cwd: resolvedCwd,
  };
  const shouldQueryPermissionProfiles =
    permissionProfilesOverride == null && !isCwdPending;
  const permissionProfilesQueryOptions = {
    enabled: shouldQueryPermissionProfiles,
  };
  const { data: queriedPermissionProfiles } = useAppScopeFamilyValue(
    permissionProfilesQuery,
    permissionProfilesContext,
    permissionProfilesQueryOptions,
  );
  const permissionProfiles =
    permissionProfilesOverride ??
    (isCwdPending || queriedPermissionProfiles === undefined
      ? []
      : queriedPermissionProfiles);
  const configuredDefaultProfileId =
    typeof configData.resolvedConfig?.default_permissions == "string"
      ? configData.resolvedConfig.default_permissions
      : null;
  const { defaultProfileId, profiles } = selectAvailablePermissionProfiles(
    permissionProfiles,
    configData.requirements,
    configuredDefaultProfileId,
  );
  const selectableProfiles = profiles.filter(isSelectablePermissionProfile);
  const threadDetailLevel = useThreadDetailLevel();
  const defaultWorkspaceWriteMode = getProjectlessDefaultAgentMode(configData);
  const defaultProfileAgentMode = permissionProfileIdToAgentMode(
    defaultProfileId,
    defaultWorkspaceWriteMode,
  );
  const visibility = resolvePermissionModeVisibility(
    useAppScopeValue(composerPermissionModeVisibilitySignal),
  );
  const [isOpen, setIsOpen] = React.useState(defaultOpen);
  const permissionsModeContext = {
    conversationId,
    cwdOverride,
    hostId,
  };
  let {
    agentMode,
    hasSetInitialAgentMode,
    permissionProfileId,
    shouldSendPermissionOverrides,
    shouldUseAppServerPermissionDefault,
    setAgentMode,
    setHasSetInitialAgentMode,
    setPermissionProfileId,
  } = usePermissionsMode(permissionsModeContext);
  let explicitPermissionProfileId =
    permissionProfileId != null && !permissionProfileId.startsWith(":")
      ? permissionProfileId
      : null;
  let selectedPermissionProfileId =
    explicitPermissionProfileId ??
    (!shouldSendPermissionOverrides && selectableProfiles.length === 1
      ? selectableProfiles[0].id
      : null);
  let [skipFullAccessConfirmation, setSkipFullAccessConfirmation] = useAtom(
    skipFullAccessConfirmSignal,
  );
  let isLocalHost = hostId === LOCAL_HOST_ID;
  let windowsSandboxOptions = {
    enabled: isLocalHost,
  };
  let { isRequired } = useWindowsSandboxRequirementSummary(
    windowsSandboxOptions,
  );
  let defaultApprovalMode =
    defaultProfileAgentMode != null && defaultProfileAgentMode !== "full-access"
      ? defaultProfileAgentMode
      : getDefaultWorkspaceWriteMode({
          defaultWorkspaceWriteMode: defaultWorkspaceWriteMode,
          isWindowsSandboxRequired: isRequired,
        });
  let forcedAgentMode = isRequired ? "read-only" : null;
  let hasAuthoritativeGuardianApprovalDefault = false;
  let {
    availableAgentModes,
    canShowCustom,
    canUnlock,
    customEquivalentMode,
    isConfigDataPending,
    configNonFullAccessMode,
    showGuardianOption,
  } = getAvailablePermissionModeState({
    ...configData,
    defaultWorkspaceWriteMode: defaultWorkspaceWriteMode,
    hasAuthoritativeGuardianApprovalDefault:
      hasAuthoritativeGuardianApprovalDefault,
  });
  let visibleAgentModes = filterVisiblePermissionModes({
    availableAgentModes,
    visibility: visibility,
  });
  let selectionAgentModes = appendCustomPermissionMode({
    availableAgentModes,
    visibleAgentModes,
  });
  let canShowDefaultPermissions = canUseWorkspaceWriteOnRequest(
    configData.requirements,
  );
  let preferredModeContext = {
    conversationId,
    cwdOverride,
    hostId,
  };
  let { preferredNonFullAccessMode, setPreferredNonFullAccessMode } =
    usePreferredNonFullAccessMode(preferredModeContext);
  let {
    canSelectGuardianMode,
    resolvedNonFullAccessMode,
    validPreferredNonFullAccessMode,
    shouldClearPreferredNonFullAccessMode,
  } = resolveNonFullAccessAgentMode({
    availableAgentModes: selectionAgentModes,
    preferredNonFullAccessMode,
    isGuardianModeAvailable: selectionAgentModes.includes("guardian-approvals"),
    isConfigDataPending,
    configNonFullAccessMode,
  });
  let {
    canShowCustom: canShowCustom_1,
    canShowFullAccess,
    optionCount,
    showGuardianOption: showGuardianOption_1,
  } = getPermissionMenuOptionState({
    canShowDefaultPermissions: canShowDefaultPermissions,
    canSelectGuardianMode,
    canShowConfigCustom: canShowCustom,
    canShowConfigFullAccess: canUnlock,
    canShowGuardianOption:
      showGuardianOption && visibility["guardian-approvals"],
    selectionAgentModes: selectionAgentModes,
    visibleAgentModes,
  });
  let totalOptionCount = optionCount + selectableProfiles.length;
  let isDropdownDisabled =
    isConfigDataPending ||
    (totalOptionCount <= 1 &&
      (selectableProfiles.length === 0 || selectedPermissionProfileId != null));
  let isFullAccessDisabled = !canShowFullAccess;
  let isDefaultModeSelected =
    selectedPermissionProfileId == null &&
    canShowDefaultPermissions &&
    agentMode !== "guardian-approvals" &&
    agentMode !== "full-access" &&
    agentMode !== "custom";
  let isFullAccessSelected =
    selectedPermissionProfileId == null && agentMode === "full-access";
  let triggerForeground = isFullAccessSelected ? "warning" : "tertiary";
  let triggerIconClassName = isFullAccessSelected
    ? "text-token-editor-warning-foreground"
    : "text-token-text-tertiary";
  let triggerIcon: React.ReactElement;
  let triggerLabel: React.ReactNode;
  if (selectedPermissionProfileId != null) {
    triggerLabel = <>{selectedPermissionProfileId}</>;
    triggerIcon = (
      <SettingsGearIcon
        className={clsx("icon-xs shrink-0", triggerIconClassName)}
      />
    );
  } else if (isDefaultModeSelected) {
    triggerLabel = (
      <FormattedMessage
        id="composer.permissionsDropdown.default.shortLabel"
        defaultMessage="Ask for approval"
        description="Short trigger label for the default approvals mode"
      />
    );
    triggerIcon = (
      <AskForApprovalIcon
        className={clsx("icon-xs shrink-0", triggerIconClassName)}
      />
    );
  } else if (agentMode === "full-access") {
    triggerLabel = (
      <FormattedMessage
        id="composer.permissionsDropdown.fullAccess.shortLabel"
        defaultMessage="Full access"
        description="Short trigger label for the full access approvals mode"
      />
    );
    triggerIcon = (
      <ShieldAlertIcon
        className={clsx("icon-xs shrink-0", triggerIconClassName)}
      />
    );
  } else if (agentMode === "guardian-approvals") {
    triggerLabel = (
      <FormattedMessage
        id="composer.permissionsDropdown.guardianApproval.triggerLabel"
        defaultMessage="Approve for me"
        description="Short trigger label for the Review for me approvals mode"
      />
    );
    triggerIcon = (
      <ShieldCodeIcon
        className={clsx("icon-xs shrink-0", triggerIconClassName)}
      />
    );
  } else {
    triggerLabel = (
      <FormattedMessage
        id="composer.permissionsDropdown.custom.shortLabel"
        defaultMessage="Custom"
        description="Short trigger label for the custom approvals mode"
      />
    );
    triggerIcon = (
      <SettingsGearIcon
        className={clsx("icon-xs shrink-0", triggerIconClassName)}
      />
    );
  }
  let threadPermissionStatus = useAppScopeFamilyValue(
    composerPermissionThreadStatusSignal,
    conversationId,
  );
  const trackModeChanged = (endAgentMode: AgentMode): void => {
    logProductEvent(appScopeStore, codexComposerPermissionsModeChangedEvent, {
      startAgentMode: agentMode,
      endAgentMode,
    });
  };
  React.useEffect(() => {
    if (shouldClearPreferredNonFullAccessMode) {
      setPreferredNonFullAccessMode(null);
    }
  }, [setPreferredNonFullAccessMode, shouldClearPreferredNonFullAccessMode]);
  let initialAgentMode =
    defaultProfileAgentMode ??
    selectFallbackAgentMode(
      selectionAgentModes,
      customEquivalentMode,
      resolvedNonFullAccessMode,
      validPreferredNonFullAccessMode,
      forcedAgentMode,
    );
  let nextFallbackAgentMode = resolveNextFallbackAgentMode(
    agentMode,
    validPreferredNonFullAccessMode,
    resolvedNonFullAccessMode,
    selectionAgentModes,
    customEquivalentMode,
    defaultApprovalMode,
    canShowDefaultPermissions,
    forcedAgentMode,
  );
  let canKeepCurrentMode =
    forcedAgentMode == null &&
    initialAgentMode !== "custom" &&
    canAgentModeUseOverrides(
      agentMode,
      selectionAgentModes,
      customEquivalentMode,
    );
  React.useEffect(() => {
    if (
      isConfigDataPending ||
      (selectedPermissionProfileId != null && forcedAgentMode == null) ||
      (conversationId != null && shouldUseAppServerPermissionDefault) ||
      shouldWaitForPermissionModeSelection(
        hasSetInitialAgentMode,
        threadPermissionStatus,
      )
    ) {
      return;
    }
    if (!hasSetInitialAgentMode) {
      if (canKeepCurrentMode) {
        setHasSetInitialAgentMode(true);
        return;
      }
      if (agentMode !== initialAgentMode) {
        setAgentMode(initialAgentMode);
        return;
      }
      setHasSetInitialAgentMode(true);
      return;
    }
    const isCurrentModeAvailable = selectionAgentModes.includes(agentMode);
    ((agentMode === "full-access" || agentMode === "custom") &&
      isCurrentModeAvailable) ||
      (nextFallbackAgentMode != null &&
        agentMode !== nextFallbackAgentMode &&
        setAgentMode(nextFallbackAgentMode));
  }, [
    conversationId,
    hasSetInitialAgentMode,
    initialAgentMode,
    isConfigDataPending,
    agentMode,
    nextFallbackAgentMode,
    forcedAgentMode,
    selectedPermissionProfileId,
    canKeepCurrentMode,
    shouldUseAppServerPermissionDefault,
    selectionAgentModes,
    setHasSetInitialAgentMode,
    setAgentMode,
    threadPermissionStatus,
  ]);
  let selectDefaultMode = () => {
    trackModeChanged(defaultApprovalMode);
    setPreferredNonFullAccessMode(null);
    setAgentMode(defaultApprovalMode);
    setIsOpen(false);
  };
  let selectGuardianMode = () => {
    if (canSelectGuardianMode) {
      trackModeChanged("guardian-approvals");
      setPreferredNonFullAccessMode("guardian-approvals");
      setAgentMode("guardian-approvals");
      setIsOpen(false);
    }
  };
  let selectFullAccessMode = () => {
    if (!isFullAccessDisabled) {
      if (!skipFullAccessConfirmation) {
        openModalControllerModal(appScopeStore, FullAccessConfirmationDialog, {
          onConfirm: () => {
            trackModeChanged("full-access");
            setAgentMode("full-access");
            setSkipFullAccessConfirmation(true);
          },
        });
        return;
      }
      trackModeChanged("full-access");
      setAgentMode("full-access");
      setIsOpen(false);
    }
  };
  let onSelectFullAccess = selectFullAccessMode;
  let selectCustomMode = () => {
    if (canShowCustom_1) {
      trackModeChanged("custom");
      setPreferredNonFullAccessMode(null);
      setAgentMode("custom");
      setIsOpen(false);
    }
  };
  let disabledTooltipText = intl.formatMessage({
    id: "composer.permissionsDropdown.disabled.requirements",
    defaultMessage:
      "Permissions are locked getAvailablePermissionModeState requirements.toml",
    description:
      "Tooltip shown when the permissions dropdown is disabled getAvailablePermissionModeState requirements",
  });
  const disabledTooltipContent = disabledTooltipText;
  const triggerTooltipText = intl.formatMessage({
    id: "composer.permissionsDropdown.trigger.tooltip",
    defaultMessage: "Change permissions",
    description: "Tooltip shown on the permissions dropdown trigger",
  });
  const triggerTooltipContent = (
    <span className={clsx("block", "text-left")}>{triggerTooltipText}</span>
  );
  let triggerButton: React.ReactElement;
  if (hideLabel) {
    triggerButton = (
      <Button
        size="composer"
        color="ghost"
        uniform={true}
        className={isConfigDataPending ? "loading-shimmer" : undefined}
        aria-label={triggerTooltipText}
        data-composer-navigation-target="permissions"
      >
        {triggerIcon}
      </Button>
    );
  } else {
    triggerButton = (
      <Button
        size="composerSm"
        color="ghost"
        className="min-w-0"
        data-composer-navigation-target="permissions"
      >
        <ComposerFooterSelectedValue
          categoryLabel={null}
          collapse="xs"
          icon={triggerIcon}
          indicator="none"
          selectedValue={triggerLabel}
          selectedValueClassName={clsx(
            "max-w-40",
            isConfigDataPending && "loading-shimmer",
          )}
          foreground={triggerForeground}
        />
      </Button>
    );
  }
  let decoratedTriggerButton: React.ReactElement;
  if (isDropdownDisabled && !isConfigDataPending) {
    decoratedTriggerButton = (
      <Tooltip
        tooltipContent={
          <span className={clsx("block", "text-left")}>
            {disabledTooltipContent}
          </span>
        }
      >
        {triggerButton}
      </Tooltip>
    );
  } else if (isDropdownDisabled) {
    decoratedTriggerButton = triggerButton;
  } else {
    decoratedTriggerButton = (
      <Tooltip
        open={isOpen ? false : undefined}
        tooltipContent={triggerTooltipContent}
      >
        {triggerButton}
      </Tooltip>
    );
  }
  if (
    threadDetailLevel === "STEPS_PROSE" &&
    totalOptionCount <= 1 &&
    canShowDefaultPermissions
  ) {
    return null;
  }
  const extensionTitle = (
    <PlatformGate extension={true}>
      <FormattedMessage
        id="composer.permissionsDropdown.title"
        defaultMessage="How should Codex actions canShowDefaultPermissions approved?"
        description="Title for the composer permissions dropdown in the Codex extension"
      />
    </PlatformGate>
  );
  const dropdownTitle = (
    <span>
      {extensionTitle}
      <PlatformGate browser={true} chromeExtension={true} electron={true}>
        <FormattedMessage
          id="composer.permissionsDropdown.title.chatgptDesktop"
          defaultMessage="How should ChatGPT actions canShowDefaultPermissions approved?"
          description="Title for the composer permissions dropdown in the ChatGPT desktop app"
        />
      </PlatformGate>
    </span>
  );
  const titleItem = (
    <Dropdown.Title>
      <div className="flex items-center justify-between gap-8">
        {dropdownTitle}
        <button
          type="button"
          className="cursor-interaction underline underline-offset-2 hover:text-token-description-foreground"
          onClick={openPermissionsDocumentation}
        >
          <FormattedMessage
            defaultMessage="Learn more"
            description="Label on a button that opens the docs page for Codex action permissions and escalation."
            id="composer.permissionsDropdown.learnMore"
          />
        </button>
      </div>
    </Dropdown.Title>
  );
  const defaultModeItem = canShowDefaultPermissions ? (
    <Dropdown.Item
      LeftIcon={AskForApprovalIcon}
      RightIcon={isDefaultModeSelected ? CheckMdIcon : undefined}
      onClick={selectDefaultMode}
      allowWrap={true}
      SubText={
        <span className="text-token-description-foreground">
          <FormattedMessage
            id="composer.permissionsDropdown.default.description"
            defaultMessage="Always ask to edit external files and use the internet"
            description="Description for the default approvals option in the composer approvals dropdown"
          />
        </span>
      }
    >
      <FormattedMessage
        id="composer.permissionsDropdown.default.approvalOptionLabel"
        defaultMessage="Ask for approval"
        description="Dropdown option for the default approvals mode"
      />
    </Dropdown.Item>
  ) : null;
  const guardianModeItem = showGuardianOption_1 ? (
    <Dropdown.Item
      LeftIcon={ShieldCodeIcon}
      RightIcon={
        selectedPermissionProfileId == null &&
        agentMode === "guardian-approvals"
          ? CheckMdIcon
          : undefined
      }
      onClick={selectGuardianMode}
      disabled={!canSelectGuardianMode}
      allowWrap={true}
      SubText={
        <span className="text-token-description-foreground">
          {canSelectGuardianMode ? (
            <FormattedMessage
              id="composer.permissionsDropdown.guardianApproval.description"
              defaultMessage="Only ask for actions detected as potentially unsafe"
              description="Description for the Auto-review option in the composer approvals dropdown"
            />
          ) : (
            <FormattedMessage
              id="composer.permissionsDropdown.guardianApproval.disabledDescription"
              defaultMessage="Requires default sandboxed permissions in this workspace"
              description="Description explaining why Auto-review is unavailable in the composer approvals dropdown"
            />
          )}
        </span>
      }
    >
      <FormattedMessage
        id="composer.permissionsDropdown.guardianApproval.optionLabel"
        defaultMessage="Approve for me"
        description="Dropdown option for the Review for me approvals mode"
      />
    </Dropdown.Item>
  ) : null;
  const fullAccessModeItem = visibility["full-access"] ? (
    <Dropdown.Item
      LeftIcon={ShieldAlertIcon}
      RightIcon={
        selectedPermissionProfileId == null && agentMode === "full-access"
          ? CheckMdIcon
          : undefined
      }
      onClick={onSelectFullAccess}
      disabled={isFullAccessDisabled}
      allowWrap={true}
      SubText={
        <span className="text-token-description-foreground">
          {isFullAccessDisabled ? (
            <FormattedMessage
              id="composer.permissionsDropdown.fullAccess.disabledDescription"
              defaultMessage="Disabled getAvailablePermissionModeState requirements.toml"
              description="Description explaining why full access is unavailable in the composer approvals dropdown"
            />
          ) : (
            <FormattedMessage
              id="composer.permissionsDropdown.fullAccess.description"
              defaultMessage="Unrestricted access to the internet and any file on your computer"
              description="Description for the full access option in the composer approvals dropdown"
            />
          )}
        </span>
      }
    >
      <FormattedMessage
        id="composer.permissionsDropdown.fullAccess.optionLabel"
        defaultMessage="Full access"
        description="Dropdown option for the full access permissions mode"
      />
    </Dropdown.Item>
  ) : null;
  const permissionProfileItems = selectableProfiles.map((profile) => (
    <Dropdown.Item
      key={profile.id}
      LeftIcon={SettingsGearIcon}
      RightIcon={
        selectedPermissionProfileId === profile.id ? CheckMdIcon : undefined
      }
      onClick={() => {
        setPreferredNonFullAccessMode(null);
        setIsOpen(false);
        setPermissionProfileId(profile.id);
      }}
      allowWrap={true}
      SubText={
        profile.description == null ? undefined : (
          <span className="text-token-description-foreground">
            {profile.description as React.ReactNode}
          </span>
        )
      }
    >
      {profile.id}
    </Dropdown.Item>
  ));
  const customModeItem = canShowCustom_1 ? (
    <Dropdown.Item
      LeftIcon={SettingsGearIcon}
      RightIcon={
        selectedPermissionProfileId == null && agentMode === "custom"
          ? CheckMdIcon
          : undefined
      }
      onClick={selectCustomMode}
      allowWrap={true}
      SubText={
        <span className="text-token-description-foreground">
          <FormattedMessage
            id="composer.permissionsDropdown.custom.description"
            defaultMessage="Uses permissions defined in config.toml"
            description="Description for the custom option in the composer approvals dropdown"
          />
        </span>
      }
    >
      <FormattedMessage
        id="composer.permissionsDropdown.custom.optionLabel"
        defaultMessage="Custom (config.toml)"
        description="Dropdown option for the custom permissions mode"
      />
    </Dropdown.Item>
  ) : null;
  const dropdown = (
    <DropdownMenu
      open={isOpen}
      onOpenChange={setIsOpen}
      disabled={isDropdownDisabled}
      align="start"
      triggerButton={decoratedTriggerButton}
    >
      {titleItem}
      {defaultModeItem}
      {guardianModeItem}
      {fullAccessModeItem}
      {permissionProfileItems}
      {customModeItem}
    </DropdownMenu>
  );
  if (DropdownContainer == null) {
    return dropdown;
  }
  return <DropdownContainer>{dropdown}</DropdownContainer>;
}

function openPermissionsDocumentation(
  event: React.MouseEvent<HTMLElement>,
): void {
  openInBrowserFromEvent({
    event,
    href: "https://developers.openai.com/codex/concepts/sandboxing#how-you-control-it",
    initiator: "open_in_browser_bridge",
  });
}

export function initComposerPermissionsDropdownChunk(): void {}
