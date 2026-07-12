// Restored from ref/webview/assets/pending-worktree-conversation-TrIGnTKW.js
import { upsertBrowserSidebarTabSource } from "../../browser/browser-sidebar-open-source";
import type { PendingWorktreeEntry } from "./types";

export function restorePendingWorktreeBrowserTransferSources(
  entry: PendingWorktreeEntry,
  conversationId: string,
): void {
  const transferSourceConversationId =
    entry.browserTransferSourceConversationId;
  if (transferSourceConversationId == null) return;
  const explicitTabIds = entry.browserTransferSourceBrowserTabIds;
  const hasExplicitTabs = explicitTabIds != null && explicitTabIds.length > 0;
  const legacyTabId = `${transferSourceConversationId}:legacy`;
  const browserTabIds = hasExplicitTabs
    ? explicitTabIds
    : [entry.browserTransferSourceBrowserTabId ?? legacyTabId];
  const activeBrowserTabId =
    entry.browserTransferSourceBrowserTabId != null &&
    browserTabIds.includes(entry.browserTransferSourceBrowserTabId)
      ? entry.browserTransferSourceBrowserTabId
      : browserTabIds.at(-1);
  for (const transferSourceBrowserTabId of browserTabIds) {
    upsertBrowserSidebarTabSource(conversationId, {
      active: transferSourceBrowserTabId === activeBrowserTabId,
      browserTabId:
        hasExplicitTabs || entry.browserTransferSourceBrowserTabId != null
          ? transferSourceBrowserTabId
          : `${conversationId}:legacy`,
      transferSourceBrowserTabId,
      transferSourceConversationId,
    });
  }
}
