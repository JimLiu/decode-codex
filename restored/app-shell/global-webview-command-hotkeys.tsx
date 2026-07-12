// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js (kWe).
import { Fragment, useEffect } from "react";
import { useGateValue } from "../vendor/statsig-current-runtime";
import { useAppScopeValue } from "../boundaries/app-scope";
import {
  commandAcceleratorsSignal,
  hasCustomCommandKeybindingSignal,
} from "../utils/command-keybindings";
import {
  CODEX_COMMANDS,
  isElectronRuntimeCommand,
  isMouseNavigationKey,
} from "../utils/electron-menu-shortcuts";
import { useHotkey } from "../utils/use-hotkey";
import {
  hasCommand,
  runCommand,
  runKeyboardCommand,
} from "../utils/run-command";

type WebviewCommand = (typeof CODEX_COMMANDS)[number];

function CommandAcceleratorHotkey({
  accelerator,
  command,
}: {
  accelerator: string;
  command: WebviewCommand;
}) {
  const customBinding = useAppScopeValue<boolean>(
    hasCustomCommandKeybindingSignal,
    command.id,
  );
  const yieldToSelectedText =
    command.id === "toggleSidebar" && !customBinding;
  const onlyWithin = yieldToSelectedText ? "[data-codex-composer]" : undefined;
  const enabled =
    yieldToSelectedText ||
    command.shortcutScope === "app" ||
    command.id === "focusBrowserAddressBar" ||
    hasCommand(command.id) ||
    customBinding;

  useHotkey({
    accelerator,
    allowRepeat: command.allowsKeyRepeat === true,
    enabled,
    onKeyDown: (event) => {
      const target = event.target instanceof Element ? event.target : null;
      const container =
        onlyWithin == null ? null : target?.closest(onlyWithin) ?? null;
      if (onlyWithin != null && container == null) return;
      const selection = target?.ownerDocument.getSelection();
      if (
        yieldToSelectedText &&
        container != null &&
        selection?.anchorNode != null &&
        selection.focusNode != null &&
        container.contains(selection.anchorNode) &&
        container.contains(selection.focusNode) &&
        selection.toString().length > 0
      ) {
        return;
      }
      if (!event.defaultPrevented && runKeyboardCommand(command.id, event)) {
        event.preventDefault();
      }
    },
  });
  return null;
}

function CommandHotkeys({ command }: { command: WebviewCommand }) {
  const accelerators = useAppScopeValue<string[]>(
    commandAcceleratorsSignal,
    command.id,
  );
  return (
    <Fragment>
      {accelerators
        .filter((accelerator) => !isMouseNavigationKey(accelerator))
        .map((accelerator) => (
          <CommandAcceleratorHotkey
            key={accelerator}
            accelerator={accelerator}
            command={command}
          />
        ))}
    </Fragment>
  );
}

function MouseHistoryNavigationHotkeys() {
  const backAccelerators = useAppScopeValue<string[]>(
    commandAcceleratorsSignal,
    "navigateBack",
  );
  const forwardAccelerators = useAppScopeValue<string[]>(
    commandAcceleratorsSignal,
    "navigateForward",
  );
  const backEnabled = backAccelerators.includes("MouseBack");
  const forwardEnabled = forwardAccelerators.includes("MouseForward");

  useEffect(() => {
    const suppress = (event: MouseEvent) => {
      if (event.button === 3 || event.button === 4) {
        event.preventDefault();
        event.stopPropagation();
      }
    };
    const navigate = (event: MouseEvent) => {
      suppress(event);
      const commandId =
        backEnabled && event.button === 3
          ? "navigateBack"
          : forwardEnabled && event.button === 4
            ? "navigateForward"
            : null;
      if (commandId != null && event.isTrusted) {
        runCommand(commandId, "mouse_navigation");
      }
    };
    window.addEventListener("mousedown", suppress, true);
    window.addEventListener("mouseup", navigate, true);
    window.addEventListener("auxclick", suppress, true);
    return () => {
      window.removeEventListener("mousedown", suppress, true);
      window.removeEventListener("mouseup", navigate, true);
      window.removeEventListener("auxclick", suppress, true);
    };
  }, [backEnabled, forwardEnabled]);
  return null;
}

export function GlobalWebviewCommandHotkeys() {
  const findShortcutsEnabled = useGateValue("3796967399");
  const commands = CODEX_COMMANDS.filter(
    (command) =>
      command.kind === "webview" &&
      isElectronRuntimeCommand(command) &&
      (!findShortcutsEnabled || command.id !== "findInThread"),
  );
  return (
    <>
      <MouseHistoryNavigationHotkeys />
      {commands.map((command) => (
        <CommandHotkeys key={command.id} command={command} />
      ))}
    </>
  );
}
