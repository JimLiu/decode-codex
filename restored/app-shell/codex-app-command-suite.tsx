// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js
import { UnreadThreadsCommandGroupEffect } from "./unread-threads-command-group";
import { NewThreadInProjectCommand } from "../command-menu/new-thread-in-project-command";
import { ThemeCommand } from "../command-menu/theme-command";
import { GitReviewModeCommand } from "../command-menu/git-review-mode-command";
import { ActiveKeyboardShortcutsDialogController } from "../features/keyboard-shortcuts/active-shortcuts-dialog-controller";
import { PrimaryRuntimeInstallCommand } from "../runtime/primary-runtime-install-command";
import { GlobalWebviewCommandHotkeys } from "./global-webview-command-hotkeys";
import { RecentThreadSwitcher } from "./recent-thread-switcher";
import { ExternalAgentImportCommand } from "../settings/external-agent-import-runtime/command";
import { ProcessManagerController } from "./thread-background-processes/process-manager-controller";
import { BrowserOwnershipController } from "../browser/browser-ownership-controller";
import { QuickChatEligibilityHost } from "../quick-chat/popover-host";
import { QuickChatPanel } from "../quick-chat/quick-chat-panel-adapter";
import { PlatformGate } from "./platform-gate";
import type { ReactElement } from "react";

/** Restored D1e command registrations whose target bodies are fully semantic. */
export function CodexAppCommandSuite(): ReactElement {
  return (
    <>
      <PlatformGate electron>
        <NewThreadInProjectCommand />
        <UnreadThreadsCommandGroupEffect />
        <ThemeCommand />
        <GitReviewModeCommand />
        <ActiveKeyboardShortcutsDialogController />
        <PrimaryRuntimeInstallCommand />
        <GlobalWebviewCommandHotkeys />
        <RecentThreadSwitcher />
        <ExternalAgentImportCommand />
        <ProcessManagerController />
        <BrowserOwnershipController />
        <QuickChatEligibilityHost Panel={QuickChatPanel} />
      </PlatformGate>
    </>
  );
}
