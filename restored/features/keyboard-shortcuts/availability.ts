// Restored from ref/webview/assets/keyboard-shortcuts-search-input-C1dmntOi.js
// Also restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js
// keyboard-shortcuts-search-input-C1dmntOi chunk restored from the Codex webview bundle.
import { COMMAND_MENU_GROUP_ORDER } from "../../utils/electron-menu-shortcuts";
import type { KeyboardShortcutCommand } from "./types";
export type KeyboardShortcutFeatureAvailability = {
  findShortcutsEnabled?: boolean;
  modeSwitchAvailable: boolean;
  isGlobalDictationEnabled: boolean;
  isHotkeyWindowEnabled: boolean;
  isProcessManagerEnabled: boolean;
  isRestrictedCommandEnabled?: boolean;
  isVoiceInputEnabled: boolean;
};
export type KeyboardShortcutAvailability =
  KeyboardShortcutFeatureAvailability & {
    browserSidebarEnabled: boolean;
    platform: string;
  };
export function isKeyboardShortcutCommandAvailable(
  commandId: string,
  {
    browserSidebarEnabled,
    modeSwitchAvailable,
    isGlobalDictationEnabled,
    isHotkeyWindowEnabled,
    isProcessManagerEnabled,
    isRestrictedCommandEnabled,
    isVoiceInputEnabled,
    platform,
  }: KeyboardShortcutAvailability,
): boolean {
  if (
    !isKeyboardShortcutCommandFeatureEnabled(commandId, {
      modeSwitchAvailable,
      isGlobalDictationEnabled,
      isHotkeyWindowEnabled,
      isProcessManagerEnabled,
      isRestrictedCommandEnabled,
      isVoiceInputEnabled,
    })
  ) {
    return false;
  }
  if (commandId === "copyConversationPath") return platform === "macOS";
  if (
    commandId === "hardReloadBrowserPage" ||
    commandId === "openBrowserTab" ||
    commandId === "reloadBrowserPage" ||
    commandId === "toggleBrowserPanel"
  ) {
    return browserSidebarEnabled;
  }
  return commandId !== "toggleTraceRecording";
}

export function initKeyboardShortcutAvailabilityChunk(): void {}

export function isKeyboardShortcutCommandFeatureEnabled(
  commandId: string,
  {
    modeSwitchAvailable,
    isGlobalDictationEnabled,
    isHotkeyWindowEnabled,
    isProcessManagerEnabled,
    findShortcutsEnabled = false,
    isRestrictedCommandEnabled: _isRestrictedCommandEnabled,
    isVoiceInputEnabled,
  }: KeyboardShortcutFeatureAvailability,
): boolean {
  if (findShortcutsEnabled && commandId === "findInThread") return false;
  if (commandId === "hotkeyWindow") return isHotkeyWindowEnabled;
  if (commandId === "switchToMode1" || commandId === "switchToMode2") {
    return modeSwitchAvailable;
  }
  if (commandId === "openProcessManager") return isProcessManagerEnabled;
  if (
    commandId === "globalDictationHold" ||
    commandId === "globalDictationToggle"
  ) {
    return isGlobalDictationEnabled && isVoiceInputEnabled;
  }
  return true;
}
export function compareKeyboardShortcutCommands(
  firstCommand: KeyboardShortcutCommand,
  secondCommand: KeyboardShortcutCommand,
): number {
  const groupDelta =
    getCommandMenuGroupRank(firstCommand) -
    getCommandMenuGroupRank(secondCommand);
  if (groupDelta !== 0) return groupDelta;
  const commandDelta =
    getPriorityCommandRank(firstCommand.id) -
    getPriorityCommandRank(secondCommand.id);
  return commandDelta === 0
    ? firstCommand.id.localeCompare(secondCommand.id)
    : commandDelta;
}

export function initKeyboardShortcutCommandOrderingChunk(): void {}

function getCommandMenuGroupRank(command: KeyboardShortcutCommand): number {
  if (command.kind !== "webview" || command.commandMenuGroupKey == null) {
    return COMMAND_MENU_GROUP_ORDER.length;
  }
  return COMMAND_MENU_GROUP_ORDER.indexOf(command.commandMenuGroupKey);
}

const priorityCommandOrder = [
  "newTask",
  "quickChat",
  "archiveThread",
  "newProjectlessTask",
  "openSideChat",
] as const;

function getPriorityCommandRank(commandId: string): number {
  const rank = priorityCommandOrder.indexOf(
    commandId as (typeof priorityCommandOrder)[number],
  );
  return rank === -1 ? priorityCommandOrder.length : rank;
}
