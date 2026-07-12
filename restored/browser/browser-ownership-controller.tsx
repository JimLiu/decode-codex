// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js (j1/hUe/gUe/N1/P1).
// Reconciles host browser requests with the route-owned side-panel browser tabs.
import { useCallback, useLayoutEffect, useSyncExternalStore } from "react";
import {
  appScopeO as useAppScopeStore,
  useAppScopeValue,
} from "../boundaries/app-scope";
import { vscodeApiF as browserHostBridge } from "../boundaries/vscode-api";
import {
  bottomAppShellTabController as bottomController,
  rightAppShellTabController as rightController,
} from "../app-shell/app-shell-tab-controller";
import {
  bottomPanelOpenSignal,
  rightPanelOpenSignal,
} from "../app-shell/app-shell-state";
import {
  currentRouteSignal,
  type RouteScope,
} from "../conversations/current-route-signal";
import { isCurrentCompactWindow } from "../features/is-compact-window-context";
import { useHostMessageSubscription } from "../runtime/app-main-host-runtime";
import { useCommandHandler } from "../utils/keyboard-shortcuts-runtime";
import { useStore } from "../boundaries/onboarding-commons-externals.facade";
import {
  browserHostIdAtom,
  browserSidebarTabManager,
  multiBrowserTabsEnabledAtom,
} from "./browser-tab-runtime";
import { isBrowserSidebarEnabledSignal } from "./browser-tab-state-runtime/atoms";
import {
  getBrowserTabPlacement,
  getDefaultBrowserTabId,
  toBrowserTabId,
} from "./browser-tab-runtime";
import { openOrCreateBrowserTab } from "./side-panel-browser-tab-commands";
import {
  clearQueuedBrowserSidebarTab,
  consumeBrowserSidebarTabSources,
  queueBrowserSidebarTab,
  upsertBrowserSidebarTabSource,
} from "./browser-sidebar-open-source";
import {
  getRouteConversationId,
  shouldOpenDedicatedBrowserTab,
  type BrowserClearPendingRequest,
  type BrowserCloseRequest,
  type BrowserOpenRequest,
} from "./browser-ownership-model";

export function BrowserOwnershipController(): null {
  const appStore = useAppScopeStore();
  const routeScope = useStore(currentRouteSignal) as RouteScope;
  const enabled =
    useAppScopeValue<boolean>(isBrowserSidebarEnabledSignal) &&
    !isCurrentCompactWindow();
  const conversationId = getRouteConversationId(routeScope);
  const multiBrowserTabsEnabled = appStore.get<boolean>(
    multiBrowserTabsEnabledAtom,
  );
  const browserStateKey = useSyncExternalStore(
    browserSidebarTabManager.subscribe,
    () =>
      conversationId == null
        ? ""
        : `${browserSidebarTabManager.getBrowserUseBrowserTabIdsKey(conversationId)}\0${browserSidebarTabManager.getBrowserUseActiveBrowserTabId(conversationId) ?? ""}`,
    () => "",
  );

  useCommandHandler("toggleBrowserPanel", () => {
    if (!enabled) return;
    browserHostBridge.dispatchHostMessage({
      type: "toggle-browser-panel",
      source: "manual",
      initiator: "toggle_browser_command",
    });
  });

  useLayoutEffect(() => {
    if (!enabled || conversationId == null) return;
    browserHostBridge.dispatchMessage("browser-sidebar-owner-sync", {
      annotationModeEnabled:
        routeScope.value.routeKind === "chatgpt-thread" ? false : undefined,
      browserTabId:
        browserSidebarTabManager.getBrowserUseActiveBrowserTabId(
          conversationId,
        ) ?? undefined,
      conversationId,
      multiTabBrowserUseEnabled: multiBrowserTabsEnabled,
      ownerRoutePath: `${routeScope.value.pathname ?? ""}${routeScope.value.search ?? ""}`,
    });
  }, [
    browserStateKey,
    conversationId,
    enabled,
    multiBrowserTabsEnabled,
    routeScope,
  ]);

  const openRequest = useCallback(
    (request: BrowserOpenRequest) => {
      if (!enabled) return;
      const targetConversationId = request.conversationId ?? conversationId;
      if (targetConversationId == null) return;
      const dedicatedTab =
        request.dedicatedTab ??
        shouldOpenDedicatedBrowserTab({
          adoptedWebContentsId: request.adoptedWebContentsId,
          adoptionLease: request.adoptionLease,
          initialUrl: request.initialUrl ?? request.url,
          multiBrowserTabsEnabled,
        });
      const requestedTabId =
        request.browserTabId ??
        (multiBrowserTabsEnabled || dedicatedTab
          ? toBrowserTabId(crypto.randomUUID())
          : getDefaultBrowserTabId(targetConversationId));
      if (targetConversationId !== conversationId) {
        upsertBrowserSidebarTabSource(targetConversationId, {
          active: request.active,
          adoptionLease: dedicatedTab ? request.adoptionLease : undefined,
          adoptedWebContentsId: dedicatedTab
            ? request.adoptedWebContentsId
            : undefined,
          browserTabId: requestedTabId,
          initialUrl: request.initialUrl ?? request.url ?? undefined,
          initiator: request.initiator,
          insertToRightOfTabId: request.insertToRightOfTabId,
          source: request.source,
          target: "right",
        });
        return requestedTabId;
      }
      return openOrCreateBrowserTab(routeScope, {
        active: request.active,
        adoptionLease: dedicatedTab ? request.adoptionLease : undefined,
        adoptedWebContentsId: dedicatedTab
          ? request.adoptedWebContentsId
          : undefined,
        browserConversationId: targetConversationId,
        browserTabId: requestedTabId,
        hostId: request.hostId ?? appStore.get<string>(browserHostIdAtom),
        initialUrl: request.initialUrl ?? request.url ?? undefined,
        initiator: request.initiator,
        insertAfterTabId: request.insertToRightOfTabId,
        source: request.source,
        target: "right",
      });
    },
    [appStore, conversationId, enabled, multiBrowserTabsEnabled, routeScope],
  );

  useLayoutEffect(() => {
    if (!enabled || conversationId == null) return;
    for (const pending of consumeBrowserSidebarTabSources(conversationId)) {
      openRequest({
        active: pending.active as boolean | undefined,
        adoptionLease: pending.adoptionLease,
        adoptedWebContentsId: pending.adoptedWebContentsId as
          | number
          | null
          | undefined,
        browserTabId: String(pending.browserTabId),
        conversationId,
        initialUrl: pending.initialUrl as string | undefined,
        initiator: pending.initiator as string | undefined,
        insertToRightOfTabId: pending.insertToRightOfTabId as
          | string
          | undefined,
        source: pending.source as string | undefined,
      });
    }
  }, [browserStateKey, conversationId, enabled, openRequest]);

  useHostMessageSubscription(
    "browser-sidebar-browser-use-page-released",
    (rawMessage) => {
      const message = rawMessage as BrowserCloseRequest;
      if (message.conversationId === conversationId) {
        openRequest({
          active: false,
          browserTabId: message.browserTabId,
          conversationId: message.conversationId,
        });
      } else {
        queueBrowserSidebarTab(message.conversationId, message.browserTabId);
      }
    },
    [conversationId, openRequest],
  );
  useHostMessageSubscription(
    "open-browser-tab",
    (message) => openRequest(message as BrowserOpenRequest),
    [openRequest],
  );
  useHostMessageSubscription(
    "browser-sidebar-open-panel-without-animation",
    (message) => openRequest(message as BrowserOpenRequest),
    [openRequest],
  );
  useHostMessageSubscription(
    "toggle-browser-panel",
    (rawMessage) => {
      const message = rawMessage as BrowserOpenRequest;
      if (!enabled) return;
      const targetConversationId = message.conversationId ?? conversationId;
      const targetTabId =
        message.browserTabId ??
        (targetConversationId == null
          ? null
          : browserSidebarTabManager.getBrowserUseActiveBrowserTabId(
              targetConversationId,
            ));
      const placement =
        targetConversationId == null || targetTabId == null
          ? null
          : getBrowserTabPlacement(
              routeScope,
              targetConversationId,
              targetTabId,
            );
      const panelOpen =
        placement?.target === "bottom"
          ? routeScope.get<boolean>(bottomPanelOpenSignal)
          : routeScope.get<boolean>(rightPanelOpenSignal);
      if (
        message.open === false ||
        (message.open == null && message.url == null && panelOpen)
      ) {
        routeScope.set(
          placement?.target === "bottom"
            ? bottomPanelOpenSignal
            : rightPanelOpenSignal,
          false,
        );
        return;
      }
      openRequest(message);
    },
    [conversationId, enabled, openRequest, routeScope],
  );
  useHostMessageSubscription(
    "close-browser-tab",
    (rawMessage) => {
      if (!enabled) return;
      const message = rawMessage as BrowserCloseRequest;
      const targetConversationId = message.conversationId;
      browserSidebarTabManager.removeTab(
        targetConversationId,
        message.browserTabId,
      );
      const placement = getBrowserTabPlacement(
        routeScope,
        targetConversationId,
        message.browserTabId,
      );
      if (placement != null) {
        const controller =
          placement.target === "bottom" ? bottomController : rightController;
        controller.closeTab(routeScope, placement.tab.tabId);
      }
    },
    [enabled, routeScope],
  );
  useHostMessageSubscription(
    "browser-sidebar-clear-pending-panel-open",
    (rawMessage) => {
      const message = rawMessage as BrowserClearPendingRequest;
      clearQueuedBrowserSidebarTab(
        message.conversationId,
        message.browserTabId,
      );
    },
    [],
  );

  return null;
}
