// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js
export function getLocalConversationIdFromPathname(
  pathname: string,
): string | null {
  const match = pathname.match(/^\/local\/([^/?#]+)/);
  if (match == null) return null;
  try {
    return decodeURIComponent(match[1]);
  } catch {
    return match[1];
  }
}

export function shouldRememberAsSettingsReturnRoute(pathname: string): boolean {
  return (
    !pathname.startsWith("/settings") &&
    pathname !== "/pricing-plan" &&
    pathname !== "/checkout/web"
  );
}

export function getPerformanceRouteThreadId(
  route: RouteLocation,
): string | null {
  return route.routeKind === "client-local-thread" ||
    route.routeKind === "local-thread" ||
    route.routeKind === "remote-thread"
    ? getRouteThreadId(route)
    : null;
}
import { getRouteThreadId } from "../runtime/persisted-signal";
import type { RouteLocation } from "../runtime/persisted-signal";
