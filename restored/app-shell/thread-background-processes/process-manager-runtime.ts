// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js
import { initConversationProcessInventoryChunk } from "./conversation-process-signal";

export const HIDDEN_RECENT_PROCESS_AGE_SECONDS = 3;
export const STARTING_PROCESS_BACKDATE_MS = 1_000;

/** Initializes the process inventory and process-manager timing constants. */
export function initProcessManagerRuntimeChunk(): void {
  initConversationProcessInventoryChunk();
}
