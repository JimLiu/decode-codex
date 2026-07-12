// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js
import { useEffect, useState, type ReactNode } from "react";
import { Navigate, useLocation } from "../vendor/react-router";
import { initialRouteAtom } from "../utils/initial-route-atom";

export interface InitialRouteRedirectProps {
  children: ReactNode;
}

function isHotkeyWindow(): boolean {
  return document.documentElement.dataset.codexWindowType === "hotkey-window";
}

function isHotkeyWindowRoute(route: string): boolean {
  return route === "/hotkey-window" || route.startsWith("/hotkey-window/");
}

/** xqe: performs the one-shot initial-route redirect without remounting after arrival. */
export function InitialRouteRedirect({
  children,
}: InitialRouteRedirectProps): React.ReactNode {
  const [didRedirect, setDidRedirect] = useState(false);
  const location = useLocation();
  const initialRoute =
    isHotkeyWindow() &&
    initialRouteAtom != null &&
    !isHotkeyWindowRoute(initialRouteAtom)
      ? null
      : initialRouteAtom;
  const isAtInitialRoute =
    initialRoute === `${location.pathname}${location.search}`;

  useEffect(() => {
    if (initialRoute && !didRedirect && isAtInitialRoute) setDidRedirect(true);
  }, [didRedirect, initialRoute, isAtInitialRoute]);

  if (!initialRoute || didRedirect || isAtInitialRoute) return children;
  return <Navigate to={initialRoute} replace />;
}
