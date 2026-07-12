// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js
import { useAuth } from "../auth/use-auth";
import { appScopeO as useAppScopeStore } from "../boundaries/app-scope";
import { vscodeApiF as hostBridge } from "../boundaries/vscode-api";
import { enabledReasoningEffortsSetSignal } from "../composer/enabled-reasoning-efforts";
import { getAvailableHandoffHosts } from "../conversations/available-handoff-hosts";
import { buildCodexAppToolNamespace } from "../conversations/codex-app-tool-namespace";
import { threadToolsFeatureKey } from "../conversations/codex-app-tool-definitions-runtime";
import { appMainLogger, useHostMessageSubscription } from "../runtime/app-main-host-runtime";
import { featureGateSignal } from "../runtime/feature-gate-runtime";
import { invokeAppServerRequest } from "../runtime/onboarding-common-runtime";
import { useHostConfigValue } from "../runtime/host-config-value-runtime";
import { useQueryClient } from "../runtime/query-client/react-query-context";
import { resolveThreadToolAuth } from "../thread/thread-tool-auth";
import {
  modelFilterConfigSignal,
  useModelFilterConfig,
} from "../utils/model-queries";

const CROSS_HOST_HANDOFF_GATE = "2256010998";
const ULTRA_REASONING_EFFORT_GATE = "1186680773";
const MODEL_PROVIDER_CAPABILITIES_TIMEOUT_MS = 1_000;

type DynamicToolsRequest = {
  featureOverrides?: Record<string, boolean> | null;
  hostId: string;
  mode?: string;
  requestId: string;
  responseTarget?: "electron" | "host";
  threadStartKind?: string;
  threadToolsEnabled?: boolean;
  useDefaultFeatureOverrides?: boolean;
};

export async function readDynamicToolNamespaceSupport(
  hostId: string,
): Promise<boolean> {
  try {
    const capabilities = await invokeAppServerRequest(
      "read-model-provider-capabilities-for-host",
      { hostId, timeoutMs: MODEL_PROVIDER_CAPABILITIES_TIMEOUT_MS },
    ) as { namespaceTools?: boolean } | null;
    return capabilities?.namespaceTools ?? true;
  } catch (error) {
    appMainLogger.warning("Failed to read model provider capabilities", {
      safe: { hostId },
      sensitive: { error },
    });
    return false;
  }
}

/** SYe dynamic-tools-for-thread-start-requested branch. */
export function DynamicToolsMessageEffect(): null {
  const store = useAppScopeStore();
  const auth = useAuth();
  const queryClient = useQueryClient();
  const modelAvailabilityConfig = useModelFilterConfig();
  const [defaultFeatureOverrides] = useHostConfigValue<Record<string, boolean>>(
    "statsig_default_enable_features",
  );

  useHostMessageSubscription(
    "dynamic-tools-for-thread-start-requested",
    (rawMessage) => {
      const message = rawMessage as unknown as DynamicToolsRequest;
      void (async () => {
        let dynamicTools: unknown[] = [];
        try {
          const resolvedAuth = await resolveThreadToolAuth({
            auth,
            hostId: message.hostId,
            scope: store,
          });
          const baseOverrides =
            message.featureOverrides ??
            (message.useDefaultFeatureOverrides
              ? (defaultFeatureOverrides ?? null)
              : null);
          const featureOverrides =
            message.threadToolsEnabled === true
              ? { ...baseOverrides, [threadToolsFeatureKey]: true }
              : baseOverrides ?? undefined;
          const supportsDynamicToolNamespaces =
            await readDynamicToolNamespaceSupport(message.hostId);

          dynamicTools = await buildCodexAppToolNamespace({
            availableHandoffHosts: getAvailableHandoffHosts(store),
            authMethod: resolvedAuth.authMethod,
            crossHostHandoffEnabled:
              store.get<boolean>(featureGateSignal, CROSS_HOST_HANDOFF_GATE) ===
              true,
            enabledReasoningEfforts: store.get(
              enabledReasoningEffortsSetSignal,
            ),
            featureOverrides,
            hostId: message.hostId,
            includeUltraReasoningEffort:
              store.get<boolean>(
                featureGateSignal,
                ULTRA_REASONING_EFFORT_GATE,
              ) === true,
            isAuthLoading: resolvedAuth.isAuthLoading,
            listExperimentalFeatures: (params) =>
              invokeAppServerRequest("list-experimental-features", {
                ...params,
                hostId: message.hostId,
                priority: "critical",
              }) as never,
            listModels: (params) =>
              invokeAppServerRequest("list-models-for-host", {
                ...params,
                hostId: message.hostId,
                priority: "critical",
              }) as never,
            modelAvailabilityConfig:
              store.get(modelFilterConfigSignal) ?? modelAvailabilityConfig,
            mode: message.mode,
            queryClient,
            supportsDynamicToolNamespaces,
            threadStartKind: message.threadStartKind,
          });
        } catch (error) {
          appMainLogger.error("Failed to build dynamic tools for thread start", {
            safe: {},
            sensitive: { error },
          });
        }

        if (message.responseTarget === "electron") {
          hostBridge.dispatchMessage("dynamic-tools-for-thread-start-response", {
            requestId: message.requestId,
            dynamicTools,
          });
          return;
        }
        try {
          await invokeAppServerRequest(
            "handle-dynamic-tools-for-thread-start-response-for-host",
            {
              hostId: message.hostId,
              requestId: message.requestId,
              dynamicTools,
            },
          );
        } catch (error) {
          appMainLogger.error("Failed to send dynamic tools for thread start", {
            safe: {},
            sensitive: { error },
          });
        }
      })();
    },
    [
      auth,
      defaultFeatureOverrides,
      modelAvailabilityConfig,
      queryClient,
      store,
    ],
  );
  return null;
}
