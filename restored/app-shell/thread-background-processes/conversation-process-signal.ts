// Restored from ref/webview/assets/app-initial~app-main~remote-conversation-page~hotkey-window-thread-page~thread-app-shell-ch~ou5otpha-1Hh4BDD9.js
// Current export provenance: ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js
// The source initializer builds the cross-host conversation inventory consumed
// by command-execution collection. Its exact computed selector is restored in
// the heartbeat/process shared module so both features use one state graph.
import { allThreadCommandExecutionsSignal } from "../../automation/heartbeat-automation-eligibility/command-executions";

export const conversationProcessInventorySignal =
  allThreadCommandExecutionsSignal;

/** @deprecated Use conversationProcessInventorySignal. */
export const conversationProcessRowsSignal = conversationProcessInventorySignal;

export function initActiveConversationProcessRowsChunk() {}

/**
 * Initializes the selector that inventories process-bearing conversations for
 * every connected host. The target chunk exports this module initializer even
 * though the selector itself remains private to the process-manager feature.
 */
export function initConversationProcessInventoryChunk(): void {}
