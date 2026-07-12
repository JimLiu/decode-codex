// Restored from ref/webview/assets/app-initial~app-main~onboarding-page-CgNc-Bk2.js
// Current conversational-onboarding plugin task output acceptance. These tasks
// report text plus a URL and track execution completion when accepted.

import { trackConversationalOnboardingExecutionCompleted } from "./conversational-onboarding-analytics";
import type { ConversationalOnboardingTaskId } from "./conversational-onboarding-task-registry";

export type ConversationalOnboardingPluginTaskOutput =
  | { outcome: "completed"; output: string; url: string }
  | { outcome: "not_completed"; output: string };

type ConversationalOnboardingPluginTaskSelection = {
  selectedTask: ConversationalOnboardingTaskId;
};

type ProductLoggerScope = Parameters<
  typeof trackConversationalOnboardingExecutionCompleted
>[0];

type ContentItem = {
  type: string;
  text?: string;
};

function parsePluginTaskOutput(
  value: unknown,
  allowEmptyCompletedOutput = false,
): ConversationalOnboardingPluginTaskOutput | null {
  if (value == null || typeof value !== "object") return null;
  const input = value as Record<string, unknown>;
  const output = typeof input.output === "string" ? input.output.trim() : "";
  if (input.outcome === "not_completed") {
    return output.length > 0 ? { outcome: "not_completed", output } : null;
  }
  if (
    input.outcome !== "completed" ||
    typeof input.url !== "string" ||
    (!allowEmptyCompletedOutput && output.length === 0)
  ) {
    return null;
  }
  try {
    new URL(input.url);
  } catch {
    return null;
  }
  return { outcome: "completed", output, url: input.url };
}

export const conversationalOnboardingCompletionTool = {
  name: "complete_conversational_onboarding_task",
  description:
    "Report a terminal plugin-based conversational onboarding task outcome before the final response. Use completed with a concise, user-facing output and the created or affected resource URL when the intended action happened. Use not_completed with a friendly, first-person, user-facing sentence when execution succeeded but the intended result could not be achieved.",
  inputSchema: {
    type: "object",
    oneOf: [
      {
        properties: {
          outcome: { const: "completed" },
          output: { type: "string" },
          url: { type: "string", format: "uri" },
        },
        required: ["outcome", "output", "url"],
        additionalProperties: false,
      },
      {
        properties: {
          outcome: { const: "not_completed" },
          output: { type: "string" },
        },
        required: ["outcome", "output"],
        additionalProperties: false,
      },
    ],
  },
};

const taskSelectionByConversationId = new Map<
  string,
  ConversationalOnboardingPluginTaskSelection
>();
const completedConversationIds = new Set<string>();

export function initConversationalOnboardingPluginTaskOutputChunk(): void {}

export function registerConversationalOnboardingPluginTaskOutput(
  conversationId: string,
  selection: ConversationalOnboardingPluginTaskSelection,
): void {
  taskSelectionByConversationId.set(conversationId, selection);
}

export function cancelConversationalOnboardingPluginTaskOutput(
  conversationId: string,
): void {
  taskSelectionByConversationId.delete(conversationId);
  completedConversationIds.add(conversationId);
}

export function acceptConversationalOnboardingPluginTaskOutput({
  argumentsValue,
  conversationId,
  scope,
}: {
  argumentsValue: unknown;
  conversationId: string;
  scope: ProductLoggerScope;
}): ConversationalOnboardingPluginTaskOutput | null {
  const accepted = readConversationalOnboardingPluginTaskOutput({
    argumentsValue,
    conversationId,
  });
  if (accepted == null) return null;
  trackConversationalOnboardingExecutionCompleted(scope, accepted.selectedTask);
  return accepted.completion;
}

function readConversationalOnboardingPluginTaskOutput({
  argumentsValue,
  conversationId,
}: {
  argumentsValue: unknown;
  conversationId: string;
}): {
  completion: ConversationalOnboardingPluginTaskOutput;
  selectedTask: ConversationalOnboardingTaskId;
} | null {
  if (completedConversationIds.has(conversationId)) return null;

  const selection = taskSelectionByConversationId.get(conversationId);
  if (selection == null) return null;

  const parsedOutput = parsePluginTaskOutput(argumentsValue);
  if (parsedOutput == null) return null;

  taskSelectionByConversationId.delete(conversationId);
  completedConversationIds.add(conversationId);
  return {
    completion: parsedOutput,
    selectedTask: selection.selectedTask,
  };
}

export function parseAcceptedConversationalOnboardingPluginTaskResult(
  contentItems: ContentItem[] | null | undefined,
): ConversationalOnboardingPluginTaskOutput | null {
  const inputText = contentItems?.find(
    (item) => item.type === "inputText",
  )?.text;
  if (inputText == null) return null;
  try {
    const parsedJson = JSON.parse(inputText) as unknown;
    if (
      parsedJson == null ||
      typeof parsedJson !== "object" ||
      (parsedJson as { accepted?: unknown }).accepted !== true
    ) {
      return null;
    }
    return parsePluginTaskOutput(
      (parsedJson as { result?: unknown }).result,
      true,
    );
  } catch {
    return null;
  }
}
