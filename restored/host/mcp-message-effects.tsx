// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js
import { vscodeApiH as logger } from "../boundaries/vscode-api";
import { useHostMessageSubscription } from "../runtime/app-main-host-runtime";
import { invokeAppServerRequest } from "../runtime/onboarding-common-runtime";

interface McpResponseMessage {
  hostId: string;
  message: {
    id: unknown;
    result?: unknown;
    error?: unknown;
  };
}

/** SYe mcp-response and mcp-request proxy branches. */
export function McpMessageEffects(): null {
  useHostMessageSubscription("mcp-response", (rawMessage) => {
    const message = rawMessage as unknown as McpResponseMessage;
    if (message.message.result) {
      void invokeAppServerRequest("handle-mcp-result-for-host", {
        hostId: message.hostId,
        requestId: message.message.id,
        result: message.message.result,
      });
      return;
    }
    if (message.message.error) {
      void invokeAppServerRequest("handle-mcp-error-for-host", {
        hostId: message.hostId,
        requestId: message.message.id,
        error: message.message.error,
      });
      return;
    }
    logger.error("Invalid MCP message: missing result/error", {
      safe: { id: message.message.id },
      sensitive: {},
    });
  });
  useHostMessageSubscription("mcp-request", (message) => {
    void invokeAppServerRequest("handle-app-server-request-for-host", {
      hostId: message.hostId,
      request: message.request,
    });
  });
  return null;
}
