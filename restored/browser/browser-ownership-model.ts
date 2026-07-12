// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js (hUe/N1).
// Pure request and routing decisions for browser ownership reconciliation.
import type { RouteScope } from "../conversations/current-route-signal";

export type BrowserOpenRequest = {
  active?: boolean;
  adoptionLease?: unknown;
  adoptedWebContentsId?: number | null;
  browserTabId?: string;
  conversationId?: string;
  dedicatedTab?: boolean;
  hostId?: string;
  initialUrl?: string;
  initiator?: string;
  insertToRightOfTabId?: string;
  open?: boolean | null;
  source?: string;
  url?: string | null;
};

export type BrowserCloseRequest = {
  browserTabId: string;
  conversationId: string;
};

export type BrowserClearPendingRequest = {
  browserTabId?: string | null;
  conversationId: string;
};

export function isDedicatedBrowserUrl(url: string | null | undefined) {
  return (
    url?.startsWith("chrome://extensions") === true ||
    url?.startsWith("chrome://policy") === true ||
    url?.startsWith("chrome-extension://") === true
  );
}

export function shouldOpenDedicatedBrowserTab({
  adoptedWebContentsId,
  adoptionLease,
  initialUrl,
  multiBrowserTabsEnabled,
}: {
  adoptedWebContentsId?: number | null;
  adoptionLease?: unknown;
  initialUrl?: string | null;
  multiBrowserTabsEnabled: boolean;
}) {
  return (
    (multiBrowserTabsEnabled &&
      adoptionLease != null &&
      adoptedWebContentsId != null) ||
    isDedicatedBrowserUrl(initialUrl)
  );
}

export function resolveBrowserTabAfterActivation(
  requestedTabId: string | null | undefined,
  activeTabId: string | null | undefined,
  activate: boolean,
) {
  return activate
    ? (activeTabId ?? requestedTabId ?? null)
    : (requestedTabId ?? null);
}

export function getRouteConversationId(routeScope: RouteScope): string | null {
  const route = routeScope.value;
  return typeof route.conversationId === "string"
    ? route.conversationId
    : typeof route.clientThreadId === "string"
      ? route.clientThreadId
      : null;
}
