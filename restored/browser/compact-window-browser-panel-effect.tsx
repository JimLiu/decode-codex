// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js
import {
  currentRouteSignal,
  isBrowserSidebarEnabledSignal,
  useAtomValue,
} from "../boundaries/onboarding-commons-externals.facade";
import { vscodeApiF as hostBridge } from "../boundaries/vscode-api";
import { isCurrentCompactWindow } from "../features/is-compact-window-context";
import { useHostMessageSubscription } from "../runtime/app-main-host-runtime";
import { openInBrowserTarget } from "../runtime/open-browser-target-runtime";

type BrowserPanelRequest = {
  conversationId?: string;
  hostId?: string;
  initiator?: string;
  source?: string;
  url?: string | null;
  [key: string]: unknown;
};

type RouteScope = {
  value:
    | { routeKind: "client-local-thread"; clientThreadId: string }
    | { routeKind: "local-thread"; conversationId: string }
    | { routeKind: "remote-thread"; taskId: string }
    | {
        routeKind:
          | "chatgpt-thread"
          | "home"
          | "new-thread-panel"
          | "other";
      };
};

function localThreadPath(threadId: string): string {
  return `/local/${encodeURIComponent(threadId)}`;
}

function remoteThreadPath(taskId: string): string {
  return `/remote/${encodeURIComponent(taskId)}`;
}

/** yUe: forwards compact-window browser opens to the main window. */
export function CompactWindowBrowserPanelEffect(): null {
  const routeScope = useAtomValue(currentRouteSignal) as RouteScope;
  const browserSidebarEnabled = useAtomValue(
    isBrowserSidebarEnabledSignal,
  ) as boolean;

  useHostMessageSubscription(
    "toggle-browser-panel",
    (rawMessage) => {
      if (!isCurrentCompactWindow() || !browserSidebarEnabled) return;
      const message = rawMessage as unknown as BrowserPanelRequest;
      const route = routeScope.value;
      switch (route.routeKind) {
        case "client-local-thread":
          hostBridge.dispatchMessage("open-browser-in-main-window", {
            path: localThreadPath(route.clientThreadId),
            browserPanel: {
              ...message,
              conversationId: route.clientThreadId,
            },
          });
          return;
        case "local-thread":
          hostBridge.dispatchMessage("open-browser-in-main-window", {
            path: localThreadPath(route.conversationId),
            browserPanel: {
              ...message,
              conversationId: route.conversationId,
            },
          });
          return;
        case "remote-thread":
          hostBridge.dispatchMessage("open-browser-in-main-window", {
            path: remoteThreadPath(route.taskId),
            browserPanel: { ...message, conversationId: route.taskId },
          });
          return;
        case "chatgpt-thread":
        case "home":
        case "new-thread-panel":
        case "other":
          if (message.url == null) return;
          openInBrowserTarget({
            href: message.url,
            hostId: message.hostId,
            initiator: message.initiator,
            openTarget: "external-browser",
            source: message.source,
          });
      }
    },
    [browserSidebarEnabled, routeScope],
  );
  return null;
}
