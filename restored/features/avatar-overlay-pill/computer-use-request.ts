// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js

type ComputerUseApproval = {
  connector_id: string;
  connector_name?: string | null;
  persist?: string | string[] | null;
  tool_params: {
    app?: unknown;
  };
};

type McpToolCallRequest = {
  approval: ComputerUseApproval;
  kind: string;
  riskLevel?: unknown;
  subtitle?: unknown;
  toolParamsDisplay?: Array<{ name?: string; value?: unknown }> | null;
};

export type ComputerUsePersistentApprovalRequest = {
  appDisplayName: string;
  connectorName: string;
  persistModes: string[];
  riskLevel?: unknown;
  subtitle?: unknown;
};

export function buildComputerUsePersistentApprovalRequest(
  request: McpToolCallRequest,
): ComputerUsePersistentApprovalRequest | null {
  if (request.kind !== "mcpToolCall") return null;
  const approval = request.approval;
  const persistModes = normalizePersistModes(approval.persist);
  if (
    !isComputerUseConnectorId(approval.connector_id) ||
    persistModes.length === 0
  ) {
    return null;
  }
  const appDisplayName = getComputerUseAppDisplayName(approval, request);
  return appDisplayName == null
    ? null
    : {
        appDisplayName,
        connectorName: approval.connector_name ?? "Computer Use",
        persistModes,
        riskLevel: request.riskLevel,
        subtitle: request.subtitle,
      };
}

function normalizePersistModes(
  persist: string | string[] | null | undefined,
): string[] {
  return persist == null
    ? []
    : Array.isArray(persist)
      ? Array.from(new Set(persist))
      : [persist];
}

function getComputerUseAppDisplayName(
  approval: ComputerUseApproval,
  request: McpToolCallRequest,
): string | null {
  const displayedApp = request.toolParamsDisplay?.find(
    ({ name }) => name === "app",
  )?.value;
  if (typeof displayedApp === "string" && displayedApp.trim() !== "") {
    return displayedApp.trim();
  }
  const app = approval.tool_params.app;
  return typeof app === "string" && app.trim() !== "" ? app.trim() : null;
}

function isComputerUseConnectorId(connectorId: string): boolean {
  const normalized = connectorId
    .trim()
    .toLowerCase()
    .split(/[^a-z0-9]+/g)
    .filter((part) => part.length > 0)
    .join("-");
  return (
    normalized === "computer-use" || normalized.startsWith("computer-use-")
  );
}
