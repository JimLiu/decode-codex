// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js
import { appScopeO as useAppScopeStore } from "../boundaries/app-scope";
import {
  AUTOMATION_UPDATE_TOOL_NAME,
  handleAutomationDynamicTool,
} from "../automation/automation-dynamic-tool-handler";
import { vscodeApiF as hostBridge } from "../boundaries/vscode-api";
import { AppServerManagerRegistry } from "../app-server/app-server-manager-hooks/registry";
import {
  CREATE_THREAD_TOOL_NAME,
  FORK_THREAD_TOOL_NAME,
  GET_HANDOFF_STATUS_TOOL_NAME,
  HANDOFF_THREAD_TOOL_NAME,
  LIST_PROJECTS_TOOL_NAME,
  LIST_THREADS_TOOL_NAME,
  READ_THREAD_TOOL_NAME,
  SEND_MESSAGE_TO_THREAD_TOOL_NAME,
  SET_THREAD_ARCHIVED_TOOL_NAME,
  SET_THREAD_PINNED_TOOL_NAME,
  SET_THREAD_TITLE_TOOL_NAME,
} from "../conversations/codex-app-tool-names";
import {
  handleGetHandoffStatus,
  handleHandoffThread,
} from "../conversations/handoff-thread-tool-handlers";
import {
  handleCreateThread,
  handleForkThread,
  handleListProjects,
  handleListThreads,
  handleReadThread,
  handleSendMessageToThread,
  handleSetThreadArchived,
  handleSetThreadPinned,
  handleSetThreadTitle,
} from "../conversations/thread-management-tool-handlers";
import {
  handleReadThreadTerminalTool,
  READ_THREAD_TERMINAL_TOOL_NAME,
} from "../conversations/read-thread-terminal-tool";
import { appMainLogger, useHostMessageSubscription } from "../runtime/app-main-host-runtime";
import { invokeAppServerRequest } from "../runtime/onboarding-common-runtime";
import { createToolErrorResult } from "../runtime/tool-result-runtime";
import { useQueryClient } from "../runtime/query-client/react-query-context";
import { getWorkspaceDependenciesToolResult } from "../workspace/workspace-dependency-tools";
import { loadWorkspaceDependenciesToolName } from "../conversations/codex-app-tool-definitions-runtime";
import {
  acceptConversationalOnboardingPluginTaskOutput,
  conversationalOnboardingCompletionTool,
} from "../onboarding/conversational-onboarding-plugin-task-output";
import { conversationCwdByIdSignal } from "../boundaries/onboarding-commons-externals.facade";
import {
  handlePluginManagementDynamicTool,
  PLUGIN_MANAGEMENT_NAMESPACE,
} from "../plugins/plugin-management-dynamic-tool";
import {
  navigateToCodexPage,
  NAVIGATE_TO_CODEX_PAGE_TOOL_NAME,
} from "../runtime/navigate-to-codex-page-tool";
import {
  openInCodex,
  OPEN_IN_CODEX_TOOL_NAME,
} from "../runtime/open-in-codex-tool";
import {
  READ_SETTINGS_TOOL_NAME,
  WRITE_SETTINGS_TOOL_NAME,
} from "../settings/settings-tool-definitions";
import {
  handleReadSettingsTool,
  handleWriteSettingsTool,
} from "../settings/settings-tool-handlers";

const CODEX_APP_TOOL_NAMESPACE = "codex_app";

type DynamicToolRequestParams = {
  arguments: unknown;
  callId: string;
  namespace?: string | null;
  threadId?: string | null;
  tool: string;
};

type DynamicToolCallMessage = {
  hostId: string;
  serverRequest: {
    id: unknown;
    params: DynamicToolRequestParams;
  };
};

type ToolResult = {
  contentItems: Array<{ type: string; text: string }>;
  success: boolean;
};

async function loadAvailableModels(hostId: string): Promise<any[]> {
  const models: any[] = [];
  let cursor: string | null = null;
  do {
    const page = (await invokeAppServerRequest("list-models-for-host", {
      hostId,
      cursor,
      includeHidden: true,
      limit: 100,
      priority: "critical",
    })) as { data?: any[]; nextCursor?: string | null };
    models.push(...(page.data ?? []));
    cursor = page.nextCursor ?? null;
  } while (cursor != null);
  return models;
}

async function dispatchThreadDynamicTool({
  hostId,
  params,
  queryClient,
  store,
}: {
  hostId: string;
  params: DynamicToolRequestParams;
  queryClient: any;
  store: any;
}): Promise<ToolResult> {
  const sourceThreadId = params.threadId ?? null;
  switch (params.tool) {
    case FORK_THREAD_TOOL_NAME:
      return handleForkThread({
        scope: store,
        argumentsValue: params.arguments,
        sourceThreadId,
      });
    case HANDOFF_THREAD_TOOL_NAME:
      return handleHandoffThread({
        appServerRegistry: new AppServerManagerRegistry(store),
        argumentsValue: params.arguments,
        callId: params.callId,
        callingThreadId: sourceThreadId ?? "",
        queryClient,
        scope: store,
      });
    case GET_HANDOFF_STATUS_TOOL_NAME:
      return handleGetHandoffStatus({
        scope: store,
        argumentsValue: params.arguments,
      });
    case CREATE_THREAD_TOOL_NAME:
      return handleCreateThread({
        argumentsValue: params.arguments,
        getAvailableModels: loadAvailableModels,
        scope: store,
        sourceThreadId,
      });
    case LIST_PROJECTS_TOOL_NAME:
      return handleListProjects({
        argumentsValue: params.arguments,
        scope: store,
      });
    case LIST_THREADS_TOOL_NAME:
      return handleListThreads({
        argumentsValue: params.arguments,
        scope: store,
      });
    case READ_THREAD_TOOL_NAME:
      return handleReadThread({
        argumentsValue: params.arguments,
        scope: store,
        sourceHostId: hostId,
      });
    case SEND_MESSAGE_TO_THREAD_TOOL_NAME:
      return handleSendMessageToThread({
        argumentsValue: params.arguments,
        scope: store,
        sourceHostId: hostId,
        sourceThreadId,
      });
    case SET_THREAD_PINNED_TOOL_NAME:
      return handleSetThreadPinned({ argumentsValue: params.arguments });
    case SET_THREAD_ARCHIVED_TOOL_NAME:
      return handleSetThreadArchived({
        argumentsValue: params.arguments,
        scope: store,
        sourceThreadId,
      });
    case SET_THREAD_TITLE_TOOL_NAME:
      return handleSetThreadTitle({
        argumentsValue: params.arguments,
        scope: store,
      });
    case READ_SETTINGS_TOOL_NAME:
      return hostId === "local"
        ? handleReadSettingsTool(params.arguments)
        : createToolErrorResult(
            "Settings tools are only supported for local threads.",
          );
    case WRITE_SETTINGS_TOOL_NAME:
      return hostId === "local"
        ? handleWriteSettingsTool(params.arguments, queryClient)
        : createToolErrorResult(
            "Settings tools are only supported for local threads.",
          );
    case OPEN_IN_CODEX_TOOL_NAME:
      return openInCodex({
        argumentsValue: params.arguments,
        hostId,
        threadId: sourceThreadId ?? "",
      });
    case NAVIGATE_TO_CODEX_PAGE_TOOL_NAME:
      return navigateToCodexPage({
        argumentsValue: params.arguments,
        hostId,
        threadId: sourceThreadId ?? "",
      });
    case AUTOMATION_UPDATE_TOOL_NAME:
      return hostId === "local"
        ? handleAutomationDynamicTool({
            argumentsValue: params.arguments,
            callingThreadId: sourceThreadId ?? "",
            queryClient,
          })
        : createToolErrorResult(
            "Automations are only supported for local threads.",
          );
    case READ_THREAD_TERMINAL_TOOL_NAME:
      return handleReadThreadTerminalTool(
        params.arguments,
        sourceThreadId ?? "",
      );
    case loadWorkspaceDependenciesToolName:
      return getWorkspaceDependenciesToolResult({
        argumentsValue: params.arguments,
        hostId,
      }) as Promise<ToolResult>;
    case conversationalOnboardingCompletionTool.name: {
      if (hostId !== "local") {
        return createToolErrorResult(
          `${conversationalOnboardingCompletionTool.name} is only supported on the local desktop host.`,
        );
      }
      const result = acceptConversationalOnboardingPluginTaskOutput({
        argumentsValue: params.arguments,
        conversationId: sourceThreadId ?? "",
        scope: store,
      });
      return result == null
        ? createToolErrorResult(
            `${conversationalOnboardingCompletionTool.name} received invalid arguments.`,
          )
        : {
            contentItems: [
              {
                type: "inputText",
                text: JSON.stringify({ accepted: true, result }),
              },
            ],
            success: true,
          };
    }
    default:
      return createToolErrorResult(`Unsupported dynamic tool: ${params.tool}`);
  }
}

export async function handleDynamicToolCallMessage(
  store: any,
  queryClient: any,
  message: DynamicToolCallMessage,
): Promise<void> {
  const { id, params } = message.serverRequest;
  if (!params.threadId) {
    appMainLogger.error("Missing threadId for dynamic tool call request", {
      safe: {},
      sensitive: { id, params },
    });
    return;
  }
  const isCodexNamespace = params.namespace === CODEX_APP_TOOL_NAMESPACE;
  const isFlatCodexTool =
    params.namespace == null &&
    [
      FORK_THREAD_TOOL_NAME,
      HANDOFF_THREAD_TOOL_NAME,
      GET_HANDOFF_STATUS_TOOL_NAME,
      CREATE_THREAD_TOOL_NAME,
      LIST_PROJECTS_TOOL_NAME,
      LIST_THREADS_TOOL_NAME,
      READ_THREAD_TOOL_NAME,
      SEND_MESSAGE_TO_THREAD_TOOL_NAME,
      SET_THREAD_PINNED_TOOL_NAME,
      SET_THREAD_ARCHIVED_TOOL_NAME,
      SET_THREAD_TITLE_TOOL_NAME,
      READ_SETTINGS_TOOL_NAME,
      WRITE_SETTINGS_TOOL_NAME,
      OPEN_IN_CODEX_TOOL_NAME,
      NAVIGATE_TO_CODEX_PAGE_TOOL_NAME,
      AUTOMATION_UPDATE_TOOL_NAME,
      READ_THREAD_TERMINAL_TOOL_NAME,
      loadWorkspaceDependenciesToolName,
      conversationalOnboardingCompletionTool.name,
    ].includes(params.tool);
  const result =
    params.namespace === PLUGIN_MANAGEMENT_NAMESPACE
      ? await handlePluginManagementDynamicTool({
          argumentsValue: params.arguments,
          cwd: store.get(conversationCwdByIdSignal, params.threadId) ?? null,
          hostId: message.hostId,
          queryClient,
          tool: params.tool,
        })
      : isCodexNamespace || isFlatCodexTool
      ? await dispatchThreadDynamicTool({
          hostId: message.hostId,
          params,
          queryClient,
          store,
        })
      : createToolErrorResult(
          `Unsupported dynamic tool namespace: ${params.namespace}`,
        );

  appMainLogger.info("Sending server response", {
    safe: {},
    sensitive: { id, response: result },
  });
  hostBridge.dispatchMessage("mcp-response", {
    hostId: message.hostId,
    response: { id, result },
  });
}

/** SYe dynamic-tool-call-requested branch. */
export function DynamicToolCallMessageEffect(): null {
  const store = useAppScopeStore();
  const queryClient = useQueryClient();
  useHostMessageSubscription(
    "dynamic-tool-call-requested",
    (rawMessage) => {
      void handleDynamicToolCallMessage(
        store,
        queryClient,
        rawMessage as unknown as DynamicToolCallMessage,
      );
    },
    [queryClient, store],
  );
  return null;
}
