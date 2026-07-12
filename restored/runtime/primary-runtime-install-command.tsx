// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js (HGe).
import { useRef } from "react";
import { useIntl } from "../vendor/react-intl";
import { useGateValue, useStatsigClient } from "../vendor/statsig-current-runtime";
import {
  appScopeO as useAppScopeStore,
  useAppScopeValue,
} from "../boundaries/app-scope";
import { useProductLogger } from "../analytics/use-product-logger";
import { hasWorkspaceDependenciesFeature } from "../features/workspace-dependencies";
import { useHostMessageSubscription } from "./app-main-host-runtime";
import { invokeAppServerRequest } from "./onboarding-common-runtime";
import { useQuery } from "./query-client/react-query-runtime";
import { currentHostIdSignal } from "../remote-connections/remote-connection-manager-runtime";
import { toastApiSignal } from "../ui/toast-signal";
import { useCommandHandler } from "../utils/keyboard-shortcuts-runtime";
import {
  hasPendingPrimaryRuntimeInstall,
  primaryRuntimeInstallReleaseSignal,
} from "./primary-runtime-install-state";
import {
  installPrimaryRuntime,
  PRIMARY_RUNTIME_INSTALL_COMMAND_FEATURE_ID,
} from "./primary-runtime-install-action";
import { refreshPrimaryRuntimeConfigFromStatsig } from "./primary-runtime-query-keys";

type ExperimentalFeature = { enabled?: boolean; name?: string };

export function PrimaryRuntimeInstallCommand() {
  const store = useAppScopeStore();
  const intl = useIntl();
  const hostId = useAppScopeValue<string>(currentHostIdSignal) ?? "local";
  const release = useAppScopeValue<string>(primaryRuntimeInstallReleaseSignal);
  const productLogger = useProductLogger();
  const enabled = useGateValue(PRIMARY_RUNTIME_INSTALL_COMMAND_FEATURE_ID);
  const { client: statsigClient } = useStatsigClient();
  const runningRef = useRef(false);
  const { data: experimentalFeatures } = useQuery<ExperimentalFeature[]>({
    queryKey: ["experimental-features", "list", hostId],
    queryFn: async () => {
      try {
        return (await invokeAppServerRequest("list-experimental-features", {
          hostId,
        })) as ExperimentalFeature[];
      } catch {
        return [];
      }
    },
    staleTime: 60_000,
  });

  useHostMessageSubscription(
    "set-primary-runtime-install-release",
    (message) => {
      const nextRelease = (message as { release?: unknown }).release;
      if (typeof nextRelease === "string") {
        store.set(primaryRuntimeInstallReleaseSignal, nextRelease);
      }
    },
    [store],
  );

  useCommandHandler("installPrimaryRuntime", () => {
    if (!enabled || !hasWorkspaceDependenciesFeature(experimentalFeatures)) {
      return;
    }
    const toast = store.get(toastApiSignal);
    if (runningRef.current || hasPendingPrimaryRuntimeInstall()) {
      toast.info(
        intl.formatMessage({
          id: "codex.command.installPrimaryRuntime.alreadyRunning",
          defaultMessage: "Codex runtime install is already running",
          description:
            "Toast shown when a user starts the Codex runtime installer while another install is already running",
        }),
        { id: "install-primary-runtime-already-running" },
      );
      return;
    }
    runningRef.current = true;
    void refreshPrimaryRuntimeConfigFromStatsig(statsigClient)
      .then(() =>
        installPrimaryRuntime({
          formatMessage: intl.formatMessage,
          hostId,
          productLogger,
          release,
          toast,
        }),
      )
      .finally(() => {
        runningRef.current = false;
      });
  });

  return null;
}
