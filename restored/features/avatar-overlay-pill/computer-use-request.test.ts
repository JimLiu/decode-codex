// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js
import { describe, expect, test } from "bun:test";
import { buildComputerUsePersistentApprovalRequest } from "./computer-use-request";

describe("buildComputerUsePersistentApprovalRequest", () => {
  test("normalizes computer-use requests and de-duplicates persistence modes", () => {
    expect(
      buildComputerUsePersistentApprovalRequest({
        approval: {
          connector_id: "Computer Use Chrome",
          persist: ["session", "session"],
          tool_params: { app: "Fallback" },
        },
        kind: "mcpToolCall",
        toolParamsDisplay: [{ name: "app", value: " Chrome " }],
      }),
    ).toMatchObject({
      appDisplayName: "Chrome",
      connectorName: "Computer Use",
      persistModes: ["session"],
    });
  });

  test("rejects unrelated connectors", () => {
    expect(
      buildComputerUsePersistentApprovalRequest({
        approval: {
          connector_id: "google-drive",
          persist: "session",
          tool_params: { app: "Drive" },
        },
        kind: "mcpToolCall",
      }),
    ).toBeNull();
  });
});
