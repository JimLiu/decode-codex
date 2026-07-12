// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js
import { useMemo, type ReactNode } from "react";
import { parseRouteLocation } from "../runtime/persisted-signal";
import { RouteScopeProvider } from "../runtime/route-scope-provider";
import { useLocation } from "../vendor/react-router";

function resolveRouteTemplate(pathname: string): string {
  if (/^\/local\/[^/]+$/.test(pathname)) return "/local/:conversationId";
  if (/^\/remote\/[^/]+$/.test(pathname)) return "/remote/:taskId";
  if (/^\/hotkey-window\/thread\/[^/]+$/.test(pathname)) {
    return "/hotkey-window/thread/:conversationId";
  }
  if (/^\/hotkey-window\/remote\/[^/]+$/.test(pathname)) {
    return "/hotkey-window/remote/:taskId";
  }
  if (/^\/settings\/connections\/[^/]+\/[^/]+$/.test(pathname)) {
    return "/settings/connections/:connectionsTab/:connectionsAction";
  }
  if (/^\/settings\/connections\/[^/]+$/.test(pathname)) {
    return "/settings/connections/:connectionsTab";
  }
  return pathname;
}

export function CodexRouteScopeHost({ children }: { children: ReactNode }) {
  const location = useLocation();
  const route = useMemo(
    () =>
      parseRouteLocation({
        pathname: location.pathname,
        routeTemplate: resolveRouteTemplate(location.pathname),
        search: location.search,
      }),
    [location.pathname, location.search],
  );
  return <RouteScopeProvider route={route}>{children}</RouteScopeProvider>;
}
