// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js
import { appScopeO as useAppScopeStore } from "../boundaries/app-scope";
import { setAppServerConnectionState } from "../boundaries/thread-context-inputs.facade";
import { useHostMessageSubscription } from "../runtime/app-main-host-runtime";
import {
  appServerFatalErrorSignal,
  type AppServerFatalError,
} from "./app-server-fatal-error-boundary";

interface AppServerFatalErrorMessage extends AppServerFatalError {
  type: "codex-app-server-fatal-error";
  hostId: string;
}

/** SYe fatal-error branch: records the failed host state and exposes the crash payload. */
export function AppServerFatalErrorMessageEffect(): null {
  const store = useAppScopeStore();
  useHostMessageSubscription(
    "codex-app-server-fatal-error",
    (message) => {
      const fatalError = message as AppServerFatalErrorMessage;
      setAppServerConnectionState(store, {
        error: fatalError.errorMessage,
        hostId: fatalError.hostId,
        source: "fatal_error_message",
        state: "error",
      });
      store.set(appServerFatalErrorSignal, fatalError);
    },
    [store],
  );
  return null;
}
