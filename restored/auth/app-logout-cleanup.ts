// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js (qHe/JHe/YHe).
// Clears account-scoped renderer state before the auth provider publishes logout.
import type { RuntimeQueryClient } from "../runtime/query-client/react-query-types";
import { resetPersistedAtomStore } from "../utils/persisted-atom";

export type AppLogoutCleanupOptions = {
  queryClient: RuntimeQueryClient;
};

export function runAppLogoutCleanup({
  queryClient,
}: AppLogoutCleanupOptions): void {
  window.electronBridge?.hotkeyWindowHotkeys?.dismiss?.();
  queryClient.removeQueries();
  resetPersistedAtomStore();
}
