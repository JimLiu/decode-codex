// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js
import { appScopeO as useAppScopeStore } from "../boundaries/app-scope";
import { LOCAL_HOST_ID } from "../boundaries/use-host-config.facade";
import { useHostMessageSubscription } from "../runtime/app-main-host-runtime";
import { setGlobalStateValue } from "../runtime/global-state-runtime";
import { invokeAppServerRequest } from "../runtime/onboarding-common-runtime";
import {
  hasCommand,
  runCommand,
  runKeyboardCommand,
} from "../utils/run-command";
import { useNavigate } from "../vendor/react-router";

type RunCommandMessage = {
  allowAppShellTabShortcut?: boolean;
  id: string;
  keyboardEvent?: KeyboardEventInit | null;
  keyboardOrigin?: unknown;
  originPanel?: unknown;
};

/** SYe run-command and log-out branches. */
export function CommandAndAuthMessageEffects(): null {
  const store = useAppScopeStore();
  const navigate = useNavigate();

  useHostMessageSubscription("run-command", (rawMessage) => {
    const message = rawMessage as unknown as RunCommandMessage;
    if (!hasCommand(message.id)) return;
    const context =
      message.originPanel == null &&
      message.keyboardOrigin == null &&
      message.allowAppShellTabShortcut !== true
        ? undefined
        : {
            ...(message.allowAppShellTabShortcut === true
              ? { allowAppShellTabShortcut: true }
              : {}),
            originPanel: message.originPanel,
            keyboardOrigin: message.keyboardOrigin,
          };
    if (message.keyboardEvent == null) {
      runCommand(message.id, "host_run_command", context);
    } else {
      runKeyboardCommand(
        message.id,
        new KeyboardEvent("keydown", message.keyboardEvent),
        context,
      );
    }
  });
  useHostMessageSubscription(
    "log-out",
    () => {
      void (async () => {
        await setGlobalStateValue(
          store,
          "use-copilot-auth-if-available",
          false,
        );
        await invokeAppServerRequest("logout", { hostId: LOCAL_HOST_ID });
        navigate("/login");
      })();
    },
    [navigate, store],
  );
  return null;
}
