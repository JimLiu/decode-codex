// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js
// Maps the initial desktop pathname to the startup performance route category.

export type StartupRouteKind = "home" | "remote_thread" | "thread";

export function getStartupRouteKind(pathname: string): StartupRouteKind | null {
  if (
    pathname === "/" ||
    pathname === "/index.html" ||
    pathname === "/extension/panel/new"
  ) {
    return "home";
  }
  if (pathname.startsWith("/local/")) return "thread";
  if (pathname.startsWith("/remote/")) return "remote_thread";
  return null;
}
