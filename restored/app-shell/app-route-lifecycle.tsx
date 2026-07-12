// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js
import { useEffect, useRef } from "react";
import { useLocation } from "../vendor/react-router";
import { _appScopeO as getAppScopeStore } from "../boundaries/app-scope";
import { vscodeApiF as vscodeBridge } from "../boundaries/vscode-api";
import { emitRemoteHostedPipActiveThreadChanged } from "../conversations/remote-hosted-pip/state";
import { settingsReturnRouteSignal } from "../settings/settings-navigation/settings-return-route";
import { parseRouteLocation } from "../runtime/persisted-signal";
import {
  getPerformanceRouteThreadId,
  getLocalConversationIdFromPathname,
  shouldRememberAsSettingsReturnRoute,
} from "./app-route-lifecycle-model";
import { reportPerformanceRouteChanged } from "./route-performance-trackers";

export function AppRouteLifecycleEffects(): null {
  const location = useLocation();
  const didDispatchReadyRef = useRef(false);
  const store = getAppScopeStore();

  useEffect(() => {
    const route = parseRouteLocation({
      pathname: location.pathname,
      routeTemplate: location.pathname,
      search: location.search,
    });
    reportPerformanceRouteChanged(getPerformanceRouteThreadId(route));
  }, [location.pathname, location.search]);

  useEffect(() => {
    emitRemoteHostedPipActiveThreadChanged(
      getLocalConversationIdFromPathname(location.pathname),
    );
  }, [location.pathname]);

  useEffect(() => {
    if (!shouldRememberAsSettingsReturnRoute(location.pathname)) return;
    store.set(
      settingsReturnRouteSignal,
      `${location.pathname}${location.search}${location.hash}`,
    );
  }, [location.hash, location.pathname, location.search, store]);

  useEffect(() => {
    if (didDispatchReadyRef.current) return;
    didDispatchReadyRef.current = true;
    vscodeBridge.dispatchMessage("log-message", {
      level: "info",
      message: `[startup][renderer] app routes mounted after ${Math.round(performance.now())}ms`,
    });
    vscodeBridge.dispatchMessage("ready", {});
  }, []);

  return null;
}
