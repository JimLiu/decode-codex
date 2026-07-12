// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js (Fqe/Vqe).
// Builds the currently active shortcut rows and owns the showKeyboardShortcuts dialog.
import { useMemo, useState } from "react";
import { useIntl } from "../../vendor/react-intl";
import { useGateValue } from "../../vendor/statsig-current-runtime";
import { useAppScopeValue } from "../../boundaries/app-scope";
import { browserSidebarEnabledSignal } from "../../runtime/browser-feature-runtime";
import { DialogLayout } from "../../ui/dialog-layout";
import {
  commandKeymapStateQuery,
  getCommandKeybindingOptions,
} from "../../utils/command-keybindings";
import {
  commandMenuStacksSignal,
  getCommandMenuStackSize,
  getTopCommandMenuItem,
  type CommandMenuStackByScope,
} from "../../utils/command-menu-state";
import { hasBuiltInCommand } from "../../utils/run-command";
import { useCommandHandler } from "../../utils/keyboard-shortcuts-runtime";
import { usePlatform } from "../../utils/use-platform";
import {
  compareKeyboardShortcutCommands,
  getKeyboardShortcutCommandCopy,
  isKeyboardShortcutCommandAvailable,
  KeyboardShortcutsDialog,
  type KeyboardShortcutsDialogItem,
  type KeyboardShortcutCommandTextOverride,
} from "./index";
import {
  SHORTCUT_COMMANDS,
  type KeymapState,
} from "../../settings/keyboard-shortcuts-settings/types";

type ActiveShortcutOptions = {
  browserSidebarEnabled: boolean;
  isGlobalDictationEnabled: boolean;
  isHotkeyWindowEnabled: boolean;
  isProcessManagerEnabled: boolean;
  isVoiceInputEnabled: boolean;
  keymapState: KeymapState;
  modeSwitchAvailable: boolean;
  platform: string;
  registeredCommands: CommandMenuStackByScope;
  intl: ReturnType<typeof useIntl>;
};

export function buildActiveKeyboardShortcutItems({
  browserSidebarEnabled,
  intl,
  isGlobalDictationEnabled,
  isHotkeyWindowEnabled,
  isProcessManagerEnabled,
  isVoiceInputEnabled,
  keymapState,
  modeSwitchAvailable,
  platform,
  registeredCommands,
}: ActiveShortcutOptions): KeyboardShortcutsDialogItem[] {
  return SHORTCUT_COMMANDS.flatMap((command) => {
    if (
      !isKeyboardShortcutCommandAvailable(command.id, {
        browserSidebarEnabled,
        modeSwitchAvailable,
        isGlobalDictationEnabled,
        isHotkeyWindowEnabled,
        isProcessManagerEnabled,
        isRestrictedCommandEnabled: false,
        isVoiceInputEnabled,
        platform,
      })
    ) {
      return [];
    }
    const shortcutEntries = getCommandKeybindingOptions(
      command.id,
      keymapState,
      platform,
    );
    if (
      shortcutEntries.length === 0 ||
      (command.kind === "webview" &&
        !hasBuiltInCommand(command.id) &&
        getCommandMenuStackSize(registeredCommands, command.id) === 0)
    ) {
      return [];
    }
    return [{ command, shortcutEntries }];
  })
    .sort((first, second) =>
      compareKeyboardShortcutCommands(first.command, second.command),
    )
    .map(({ command, shortcutEntries }) => {
      const copy = getKeyboardShortcutCommandCopy(
        command,
        intl,
        getTopCommandMenuItem(registeredCommands, command.id) as
          | KeyboardShortcutCommandTextOverride
          | undefined,
      );
      return {
        id: command.id,
        ...copy,
        shortcutLabels: shortcutEntries.map(({ label }) => label),
        sectionKey:
          command.kind === "webview" && command.commandMenuGroupKey != null
            ? command.commandMenuGroupKey
            : "general",
      };
    });
}

export function ActiveKeyboardShortcutsDialogController() {
  const intl = useIntl();
  const { platform } = usePlatform();
  const browserSidebarEnabled = useAppScopeValue<boolean>(
    browserSidebarEnabledSignal,
  );
  const registeredCommands = useAppScopeValue<CommandMenuStackByScope>(
    commandMenuStacksSignal,
  );
  const isGlobalDictationEnabled = useGateValue("1244621283");
  const isHotkeyWindowEnabled = useGateValue("1372061905");
  const isProcessManagerEnabled = useGateValue("3264431617");
  const isVoiceInputEnabled = useGateValue("4100906017");
  const modeSwitchAvailable =
    getCommandMenuStackSize(registeredCommands, "switchToMode1") > 0;
  const [open, setOpen] = useState(false);
  const { data: keymapState } = useAppScopeValue(commandKeymapStateQuery) as {
    data: KeymapState | null | undefined;
  };

  useCommandHandler("showKeyboardShortcuts", () => {
    setOpen((current) => !current);
  });

  const items = useMemo(
    () =>
      keymapState == null
        ? null
        : buildActiveKeyboardShortcutItems({
            browserSidebarEnabled,
            intl,
            isGlobalDictationEnabled,
            isHotkeyWindowEnabled,
            isProcessManagerEnabled,
            isVoiceInputEnabled,
            keymapState,
            modeSwitchAvailable,
            platform,
            registeredCommands,
          }),
    [
      browserSidebarEnabled,
      intl,
      isGlobalDictationEnabled,
      isHotkeyWindowEnabled,
      isProcessManagerEnabled,
      isVoiceInputEnabled,
      keymapState,
      modeSwitchAvailable,
      platform,
      registeredCommands,
    ],
  );

  return (
    <DialogLayout open={open} onOpenChange={setOpen} size="wide">
      <KeyboardShortcutsDialog items={items} />
    </DialogLayout>
  );
}
