// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js
import { vscodeApiF as hostBridge } from "../boundaries/vscode-api";
import { useHostMessageSubscription } from "../runtime/app-main-host-runtime";
import { invokeAppServerRequest } from "../runtime/onboarding-common-runtime";

interface AppStateSnapshotRequest {
  hostId: string;
  reason: unknown;
  requestId: string;
}

export async function collectAndDispatchAppStateSnapshot(
  request: AppStateSnapshotRequest,
  collect: typeof invokeAppServerRequest = invokeAppServerRequest,
  dispatch: typeof hostBridge.dispatchMessage = hostBridge.dispatchMessage.bind(
    hostBridge,
  ),
): Promise<void> {
  const fields = await collect("collect-app-state-snapshot-for-host", {
    hostId: request.hostId,
    reason: request.reason,
  });
  if (fields == null) return;
  dispatch("electron-app-state-snapshot-response", {
    requestId: request.requestId,
    fields,
  });
}

/** SYe electron-app-state-snapshot-request branch. */
export function AppStateSnapshotMessageEffect(): null {
  useHostMessageSubscription(
    "electron-app-state-snapshot-request",
    (message) => {
      void collectAndDispatchAppStateSnapshot(
        message as unknown as AppStateSnapshotRequest,
      );
    },
  );
  return null;
}
