// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js
import {
  getAutomationMutationErrorMessage,
  invalidateAutomationsListQuery,
  removeAutomationFromListCache,
  toAutomationSummary,
  upsertAutomationInListCache,
  type Automation,
  type AutomationsListQueryClient,
} from "./automation-list-cache";
import {
  getAutomationDeleteFailureMessage,
  type AutomationDeleteFailureReason,
} from "./automation-delete-failure-message";
import { invokeAppServerRequest } from "../runtime/onboarding-common-runtime";
import { createToolErrorResult } from "../runtime/tool-result-runtime";

export const AUTOMATION_UPDATE_TOOL_NAME = "automation_update";

const UNSAFE_WORKTREE_UPDATE_MESSAGE =
  "For safety, the model cannot immediately update a worktree automation that may run a local environment setup script. Use suggested_update so the user can review it, or set localEnvironmentConfigPath to null.";

type AutomationMode =
  | "view"
  | "create"
  | "suggested-create"
  | "update"
  | "suggested-update"
  | "delete";

type AutomationToolArguments = {
  destination?: "local" | "thread";
  executionEnvironment?: "local" | "worktree";
  id?: string;
  kind?: "cron" | "heartbeat";
  localEnvironmentConfigPath?: string | null;
  mode: AutomationMode | "suggested_create" | "suggested_update";
  model?: string | null;
  name?: string;
  projectId?: string | null;
  prompt?: string;
  reasoningEffort?: string | null;
  rrule?: string;
  status?: string;
  targetThreadId?: string;
};

function normalizeMode(mode: AutomationToolArguments["mode"]): AutomationMode {
  return mode === "suggested_create"
    ? "suggested-create"
    : mode === "suggested_update"
      ? "suggested-update"
      : mode;
}

function parseAutomationArguments(value: unknown): AutomationToolArguments | null {
  if (value == null || typeof value !== "object") return null;
  const input = value as Record<string, unknown>;
  if (typeof input.mode !== "string") return null;
  const modes = new Set([
    "view",
    "create",
    "suggested_create",
    "suggested-create",
    "update",
    "suggested_update",
    "suggested-update",
    "delete",
  ]);
  if (!modes.has(input.mode)) return null;
  if (["view", "update", "suggested_update", "suggested-update", "delete"].includes(input.mode) && typeof input.id !== "string") {
    return null;
  }
  if (["create", "update"].includes(input.mode)) {
    if (
      (input.kind !== "cron" && input.kind !== "heartbeat") ||
      typeof input.name !== "string" ||
      typeof input.prompt !== "string" ||
      typeof input.rrule !== "string"
    ) {
      return null;
    }
  }
  return input as AutomationToolArguments;
}

function createPayload(
  input: AutomationToolArguments,
  callingThreadId: string,
) {
  return input.kind === "heartbeat"
    ? {
        kind: "heartbeat",
        name: input.name ?? "",
        prompt: input.prompt ?? "",
        targetThreadId: input.targetThreadId ?? callingThreadId,
        model: null,
        reasoningEffort: null,
        rrule: input.rrule ?? "",
      }
    : {
        kind: "cron",
        name: input.name ?? "",
        prompt: input.prompt ?? "",
        projectId: input.projectId ?? null,
        executionEnvironment: "local",
        localEnvironmentConfigPath: null,
        model: input.model ?? null,
        reasoningEffort: input.reasoningEffort ?? null,
        rrule: input.rrule ?? "",
      };
}

function updatePayload(
  input: AutomationToolArguments,
  callingThreadId: string,
) {
  return input.kind === "heartbeat"
    ? {
        id: input.id ?? "",
        kind: "heartbeat",
        name: input.name ?? "",
        prompt: input.prompt ?? "",
        status: input.status ?? "ACTIVE",
        targetThreadId: input.targetThreadId ?? callingThreadId,
        model: null,
        reasoningEffort: null,
        rrule: input.rrule ?? "",
      }
    : {
        id: input.id ?? "",
        kind: "cron",
        name: input.name ?? "",
        prompt: input.prompt ?? "",
        status: input.status ?? "ACTIVE",
        projectId: input.projectId ?? null,
        executionEnvironment: input.executionEnvironment ?? "local",
        localEnvironmentConfigPath: input.localEnvironmentConfigPath,
        model: input.model ?? null,
        reasoningEffort: input.reasoningEffort ?? null,
        rrule: input.rrule ?? "",
      };
}

function automationToolResult(
  result?: {
    automationId: string;
    deleteStatus?: "deleted" | "not_found";
    mode: "create" | "update" | "delete";
    snapshot?: ReturnType<typeof toAutomationSummary> | null;
  },
) {
  return {
    contentItems: [
      {
        type: "inputText" as const,
        text:
          result == null
            ? "Rendered automation card in the app."
            : result.mode === "create"
              ? "Created automation in the app."
              : result.mode === "update"
                ? "Updated automation in the app."
                : result.deleteStatus === "not_found"
                  ? "Automation already does not exist in the app."
                  : "Deleted automation in the app.",
      },
      ...(result == null
        ? []
        : [{ type: "inputText" as const, text: JSON.stringify(result) }]),
    ],
    success: true,
  };
}

export async function handleAutomationDynamicTool({
  argumentsValue,
  callingThreadId,
  queryClient,
}: {
  argumentsValue: unknown;
  callingThreadId: string;
  queryClient: AutomationsListQueryClient;
}) {
  const input = parseAutomationArguments(argumentsValue);
  if (input == null) {
    return createToolErrorResult(
      `${AUTOMATION_UPDATE_TOOL_NAME} received invalid arguments.`,
    );
  }
  const mode = normalizeMode(input.mode);
  if (mode === "suggested-create" || mode === "suggested-update" || mode === "view") {
    return automationToolResult();
  }
  if (
    input.kind === "cron" &&
    mode === "update" &&
    input.executionEnvironment === "worktree" &&
    input.localEnvironmentConfigPath !== null
  ) {
    return createToolErrorResult(UNSAFE_WORKTREE_UPDATE_MESSAGE);
  }
  try {
    if (mode === "create") {
      const { item } = (await invokeAppServerRequest("automation-create", {
        params: createPayload(input, callingThreadId),
      })) as { item: Automation };
      upsertAutomationInListCache(queryClient, item);
      await invalidateAutomationsListQuery(queryClient);
      return automationToolResult({ automationId: item.id, mode: "create" });
    }
    if (mode === "update") {
      const { item } = (await invokeAppServerRequest("automation-update", {
        params: updatePayload(input, callingThreadId),
      })) as { item: Automation };
      upsertAutomationInListCache(queryClient, item);
      await invalidateAutomationsListQuery(queryClient);
      return automationToolResult({ automationId: item.id, mode: "update" });
    }
    const response = (await invokeAppServerRequest("automation-delete", {
      params: { id: input.id ?? "" },
    })) as {
      item: Automation | null;
      status: AutomationDeleteFailureReason;
      success: boolean;
    };
    await invalidateAutomationsListQuery(queryClient);
    if (!response.success) {
      return createToolErrorResult(
        getAutomationDeleteFailureMessage(response.status) ??
          "Automation was not deleted.",
      );
    }
    removeAutomationFromListCache(queryClient, input.id ?? "");
    return automationToolResult({
      automationId: input.id ?? "",
      mode: "delete",
      deleteStatus:
        response.status === "not_found" ? "not_found" : "deleted",
      snapshot:
        response.item == null ? null : toAutomationSummary(response.item),
    });
  } catch (error) {
    return createToolErrorResult(
      getAutomationMutationErrorMessage({ error, mode }),
    );
  }
}
