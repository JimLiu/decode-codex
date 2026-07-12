// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js
import { appScopeO as useAppScopeStore } from "../boundaries/app-scope";
import {
  getAppServerConnectionStateForHost,
  setAppServerConnectionState,
} from "../boundaries/thread-context-inputs.facade";
import { browserSidebarManager } from "../browser/sidebar-manager";
import { useHostMessageSubscription } from "../runtime/app-main-host-runtime";
import { invokeAppServerRequest } from "../runtime/onboarding-common-runtime";
import { useQueryClient } from "../runtime/query-client/react-query-context";

interface AppServerInitializedMessage {
  appServerVersion?: string | null;
  hostId: string;
  installedCodexVersion?: string | null;
}

/** SYe app-server initialized/connection-changed branches. */
export function AppServerLifecycleMessageEffects(): null {
  const store = useAppScopeStore();
  const queryClient = useQueryClient();

  useHostMessageSubscription(
    "codex-app-server-initialized",
    (rawMessage) => {
      const message = rawMessage as unknown as AppServerInitializedMessage;
      const current = getAppServerConnectionStateForHost(store, message.hostId);
      setAppServerConnectionState(store, {
        ...current,
        hostId: message.hostId,
        appServerVersion: message.appServerVersion,
        installedCodexVersion: message.installedCodexVersion,
        source: "app_server_initialized",
      });
      if (message.appServerVersion != null) {
        void invokeAppServerRequest("refresh-recent-conversations-for-host", {
          hostId: message.hostId,
        }).catch(() => {});
      }
      queryClient.invalidateQueries({
        queryKey: ["app-server-version", message.hostId],
      });
    },
    [queryClient, store],
  );
  useHostMessageSubscription(
    "codex-app-server-connection-changed",
    (message) => {
      queryClient.invalidateQueries({
        queryKey: ["vscode", "chronicle-permissions"],
      });
      if (message.hostId === "local" && message.state !== "connected") {
        browserSidebarManager.clearBrowserUseState();
      }
    },
    [queryClient],
  );
  return null;
}
