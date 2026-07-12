// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js
import { appMainLogger } from "../runtime/app-main-host-runtime";
import { invokeAppServerRequest } from "../runtime/onboarding-common-runtime";
import { terminalSessionManager } from "../runtime/terminal-session-manager-runtime";
import { createToolErrorResult } from "../runtime/tool-result-runtime";
import type { TerminalSessionSnapshot } from "../runtime/terminal-session-types";

export const READ_THREAD_TERMINAL_TOOL_NAME = "read_thread_terminal";

export const readThreadTerminalToolDefinition = {
  name: READ_THREAD_TERMINAL_TOOL_NAME,
  description:
    "Read the current app terminal output for this desktop thread. Use it when you need shell output or the current prompt before deciding the next step. This tool takes no arguments.",
  inputSchema: {
    type: "object",
    properties: {},
    additionalProperties: false,
  },
};

function formatTerminalSnapshot(snapshot: TerminalSessionSnapshot | null) {
  if (snapshot == null) {
    return createToolErrorResult(
      "No app terminal session is attached to this thread yet.",
    );
  }
  return {
    contentItems: [
      {
        type: "inputText" as const,
        text: [
          "App terminal snapshot for this thread:",
          `cwd: ${snapshot.cwd}`,
          `shell: ${snapshot.shell}`,
          snapshot.truncated
            ? "note: output is truncated to the latest terminal buffer kept by the app."
            : null,
          "```text",
          snapshot.buffer.length > 0
            ? snapshot.buffer
            : "[terminal has no output yet]",
          "```",
        ]
          .filter((line) => line != null)
          .join("\n"),
      },
    ],
    success: true,
  };
}

export async function handleReadThreadTerminalTool(
  argumentsValue: unknown,
  threadId: string,
) {
  if (
    argumentsValue == null ||
    typeof argumentsValue !== "object" ||
    Array.isArray(argumentsValue) ||
    Object.keys(argumentsValue).length !== 0
  ) {
    return createToolErrorResult(
      `${READ_THREAD_TERMINAL_TOOL_NAME} takes no arguments.`,
    );
  }
  try {
    const localSnapshot = terminalSessionManager.getSnapshotForConversation(
      threadId,
    );
    if (localSnapshot != null) return formatTerminalSnapshot(localSnapshot);
    const response = (await invokeAppServerRequest("thread-terminal-snapshot", {
      params: { threadId },
    })) as { session?: TerminalSessionSnapshot | null };
    return formatTerminalSnapshot(response.session ?? null);
  } catch (error) {
    appMainLogger.error("Failed to resolve thread terminal snapshot", {
      safe: { threadId, tool: READ_THREAD_TERMINAL_TOOL_NAME },
      sensitive: { error },
    });
    return createToolErrorResult(
      "Failed to read the app terminal for this thread.",
    );
  }
}
