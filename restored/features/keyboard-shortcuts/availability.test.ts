// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js
import { describe, expect, test } from "bun:test";

import {
  compareKeyboardShortcutCommands,
  isKeyboardShortcutCommandFeatureEnabled,
} from "./availability";
import type { KeyboardShortcutCommand } from "./types";

const featureAvailability = {
  modeSwitchAvailable: true,
  isGlobalDictationEnabled: true,
  isHotkeyWindowEnabled: true,
  isProcessManagerEnabled: true,
  isRestrictedCommandEnabled: false,
  isVoiceInputEnabled: true,
};

describe("keyboard shortcut availability", () => {
  test("applies the current find-shortcuts gate", () => {
    expect(
      isKeyboardShortcutCommandFeatureEnabled("findInThread", {
        ...featureAvailability,
        findShortcutsEnabled: true,
      }),
    ).toBe(false);
    expect(
      isKeyboardShortcutCommandFeatureEnabled("findInThread", {
        ...featureAvailability,
        findShortcutsEnabled: false,
      }),
    ).toBe(true);
  });

  test("orders priority commands before lexical id order", () => {
    const command = (id: string): KeyboardShortcutCommand => ({
      id,
      kind: "webview",
      commandMenuGroupKey: "newTask",
      electron: { menuTitleIntlId: "unused" },
    });
    expect(
      [command("openSideChat"), command("newTask"), command("quickChat")]
        .sort(compareKeyboardShortcutCommands)
        .map(({ id }) => id),
    ).toEqual(["newTask", "quickChat", "openSideChat"]);
  });
});
