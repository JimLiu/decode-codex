// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js
import { useEffect, type ReactNode } from "react";
import { useAuth } from "../auth/use-auth";
import { useLocation } from "../vendor/react-router";

export interface HotkeyWindowAuthGateProps {
  children: ReactNode;
}

function isHotkeyWindow(): boolean {
  return document.documentElement.dataset.codexWindowType === "hotkey-window";
}

function isHotkeyRoute(pathname: string): boolean {
  return (
    pathname === "/hotkey-window" || pathname.startsWith("/hotkey-window/")
  );
}

/** gqe: suppresses and dismisses a hotkey window outside its route/auth envelope. */
export function HotkeyWindowAuthGate({
  children,
}: HotkeyWindowAuthGateProps): React.ReactNode {
  const { authMethod, isLoading, requiresAuth } = useAuth();
  const location = useLocation();
  const isAllowedRoute =
    isHotkeyRoute(location.pathname) || location.pathname === "/";
  const shouldDismiss =
    isHotkeyWindow() &&
    (!isAllowedRoute || (!isLoading && requiresAuth && authMethod == null));

  useEffect(() => {
    if (shouldDismiss) window.electronBridge?.hotkeyWindowHotkeys?.dismiss?.();
  }, [shouldDismiss]);

  return shouldDismiss ? null : children;
}
