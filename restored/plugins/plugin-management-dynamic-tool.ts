// Restored from ref/webview/assets/app-initial~app-main~onboarding-page~hotkey-window-thread-page~quick-chat-window-page~chatg~c1urrgy0-DDu6e9kb.js
import { appsListQueryKey } from "../connectors/apps-queries/list";
import { invokeAppServerRequest } from "../runtime/onboarding-common-runtime";
import { createToolErrorResult } from "../runtime/tool-result-runtime";

export const PLUGIN_MANAGEMENT_NAMESPACE = "plugin_management";
export const UNINSTALL_PLUGIN_TOOL_NAME = "uninstall_plugin";
const PLUGIN_MANAGEMENT_APP_ID = "connector_openai_plugin_management";

export const uninstallPluginToolDefinition = {
  name: UNINSTALL_PLUGIN_TOOL_NAME,
  description:
    "Uninstall an installed Codex plugin when the user explicitly asks to uninstall or remove it. The explicit request is authorization; do not ask for another confirmation. If the result is ambiguous, ask the user to choose an exact plugin ID before retrying. Do not use this tool for ChatGPT apps, status, or permission questions.",
  inputSchema: {
    type: "object",
    properties: {
      plugin: {
        type: "string",
        description: "The plugin's user-facing name or exact plugin ID.",
      },
    },
    required: ["plugin"],
    additionalProperties: false,
  },
};

export type PluginManagementQueryClient = {
  getQueryState(queryKey: readonly unknown[]): { status?: string; data?: unknown } | undefined;
  invalidateQueries(filters: { queryKey: readonly unknown[] }): Promise<unknown>;
};

type InstalledPlugin = {
  id: string;
  installed?: boolean;
  name?: string;
  remotePluginId?: string | null;
};

type InstalledPluginEntry = {
  marketplaceName: string;
  plugin: InstalledPlugin;
};

function normalizePluginIdentity(value: string): string {
  return value.normalize("NFKC").trim().toLowerCase();
}

function normalizePluginName(value: string): string {
  return normalizePluginIdentity(value).replace(/\s+/gu, " ");
}

function normalizePluginNameWithoutSeparators(value: string): string {
  return normalizePluginName(value).replace(/[\s_-]+/gu, "");
}

function displayPluginName(entry: InstalledPluginEntry): string {
  return entry.plugin.name ?? entry.plugin.id;
}

function pluginRequestId(entry: InstalledPluginEntry): string {
  return entry.plugin.remotePluginId ?? entry.plugin.id;
}

function findPluginMatches(
  entries: InstalledPluginEntry[],
  requestedPlugin: string,
): { kind: "none" | "exact" | "separator-insensitive"; plugins: InstalledPluginEntry[] } {
  const installed = entries.filter(({ plugin }) => plugin.installed === true);
  const exactId = normalizePluginIdentity(requestedPlugin);
  const idMatches = installed.filter((entry) =>
    [
      entry.plugin.id,
      entry.plugin.remotePluginId,
      `${entry.plugin.name}@${entry.marketplaceName}`,
    ].some(
      (candidate) =>
        candidate != null && normalizePluginIdentity(candidate) === exactId,
    ),
  );
  if (idMatches.length > 0) return { kind: "exact", plugins: idMatches };
  const exactName = normalizePluginName(requestedPlugin);
  const nameMatches = installed.filter((entry) =>
    [displayPluginName(entry), entry.plugin.name].some(
      (candidate) =>
        candidate != null && normalizePluginName(candidate) === exactName,
    ),
  );
  if (nameMatches.length > 0) return { kind: "exact", plugins: nameMatches };
  const looseName = normalizePluginNameWithoutSeparators(requestedPlugin);
  const looseMatches = installed.filter((entry) =>
    [displayPluginName(entry), entry.plugin.name].some(
      (candidate) =>
        candidate != null &&
        normalizePluginNameWithoutSeparators(candidate) === looseName,
    ),
  );
  return looseMatches.length > 0
    ? { kind: "separator-insensitive", plugins: looseMatches }
    : { kind: "none", plugins: [] };
}

function successResult(payload: unknown) {
  return {
    contentItems: [{ type: "inputText" as const, text: JSON.stringify(payload) }],
    success: true,
  };
}

export function isPluginManagementAvailable(
  hostId: string,
  queryClient: PluginManagementQueryClient,
): boolean {
  const query = queryClient.getQueryState(appsListQueryKey(hostId));
  if (query?.status !== "success" || !Array.isArray(query.data)) return false;
  const app = query.data.find(
    (candidate: any) => candidate?.id === PLUGIN_MANAGEMENT_APP_ID,
  );
  return app?.isAccessible === true && app.isEnabled === true;
}

export function buildPluginManagementNamespace(
  hostId: string,
  queryClient: PluginManagementQueryClient,
) {
  return hostId !== "local" || !isPluginManagementAvailable(hostId, queryClient)
    ? []
    : [
        {
          type: "namespace",
          name: PLUGIN_MANAGEMENT_NAMESPACE,
          description: "Tools provided by the Plugin Management app in Codex.",
          tools: [
            { type: "function", ...uninstallPluginToolDefinition, deferLoading: true },
          ],
        },
      ];
}

export async function handlePluginManagementDynamicTool({
  argumentsValue,
  cwd,
  hostId,
  queryClient,
  tool,
}: {
  argumentsValue: unknown;
  cwd: string | null;
  hostId: string;
  queryClient: PluginManagementQueryClient;
  tool: string;
}) {
  if (tool !== UNINSTALL_PLUGIN_TOOL_NAME) {
    return createToolErrorResult(
      `Unsupported Plugin Management dynamic tool: ${tool}.`,
    );
  }
  if (hostId !== "local") {
    return createToolErrorResult(
      "Plugin uninstall is only supported for local desktop threads.",
    );
  }
  const plugin =
    typeof (argumentsValue as { plugin?: unknown })?.plugin === "string"
      ? (argumentsValue as { plugin: string }).plugin.trim()
      : "";
  if (plugin.length === 0 || !/[\p{L}\p{N}]/u.test(plugin)) {
    return createToolErrorResult(
      `${UNINSTALL_PLUGIN_TOOL_NAME} received invalid arguments.`,
    );
  }
  if (!isPluginManagementAvailable(hostId, queryClient)) {
    return createToolErrorResult("Plugin Management is not currently available.");
  }
  try {
    const response = (await invokeAppServerRequest(
      "send-cli-request-for-host",
      {
        hostId,
        method: "plugin/installed",
        params: { cwds: cwd == null || cwd === "~" ? null : [cwd] },
      },
    )) as {
      marketplaceLoadErrors: unknown[];
      marketplaces: Array<{ name: string; plugins: InstalledPlugin[] }>;
    };
    if (response.marketplaceLoadErrors.length > 0) {
      return createToolErrorResult(
        "Could not load all installed plugins. Try again.",
      );
    }
    const matches = findPluginMatches(
      response.marketplaces.flatMap((marketplace) =>
        marketplace.plugins.map((installedPlugin) => ({
          marketplaceName: marketplace.name,
          plugin: installedPlugin,
        })),
      ),
      plugin,
    );
    if (matches.kind === "none") return successResult({ status: "not_installed" });
    if (matches.kind === "separator-insensitive" || matches.plugins.length > 1) {
      return successResult({
        status: "ambiguous",
        plugins: matches.plugins.map((entry) => ({
          id: pluginRequestId(entry),
          name: displayPluginName(entry),
        })),
      });
    }
    const match = matches.plugins[0]!;
    await invokeAppServerRequest("uninstall-plugin", {
      hostId,
      pluginId: match.plugin.id,
    });
    await queryClient.invalidateQueries({ queryKey: ["plugins"] });
    return successResult({
      status: "uninstalled",
      plugin: { id: match.plugin.id, name: displayPluginName(match) },
    });
  } catch {
    return createToolErrorResult("Failed to uninstall plugin.");
  }
}
