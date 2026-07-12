// Restored from ref/webview/assets/app-initial~app-main~automations-page-Bc0ZtIBr.js
// Electron Codex application root shell and global headless-effect tree.
import { type ReactNode } from "react";
import { AppAuthProvider } from "../auth/app-auth-provider";
import { AppServerFatalErrorBoundary } from "../app-server/app-server-fatal-error-boundary";
import { AppServerFatalErrorMessageEffect } from "../app-server/app-server-fatal-error-message-effect";
import { HeartbeatAutomationsEnabledEffect } from "../automation/heartbeat-automations-enabled-effect";
import { ConversationManagerProvider } from "../conversations/conversation-manager-provider";
import { HostQueryInvalidationEffects } from "../host/host-query-invalidation-effects";
import { HostComposerFocusEffect } from "../host/host-composer-focus-effect";
import { AppStateSnapshotMessageEffect } from "../host/app-state-snapshot-message-effect";
import { ThreadFollowerMessageEffects } from "../host/thread-follower-message-effects";
import { AppServerLifecycleMessageEffects } from "../host/app-server-lifecycle-message-effects";
import { McpMessageEffects } from "../host/mcp-message-effects";
import { ConnectorOAuthCallbackMessageEffect } from "../host/connector-oauth-callback-message-effect";
import { DynamicToolsMessageEffect } from "../host/dynamic-tools-message-effect";
import { UiSettingsMessageEffects } from "../host/ui-settings-message-effects";
import { ThreadTitleMessageEffect } from "../host/thread-title-message-effect";
import { CommandAndAuthMessageEffects } from "../host/command-and-auth-message-effects";
import { DynamicToolCallMessageEffect } from "../host/dynamic-tool-call-message-effect";
import { ElectronAppBadge } from "../notifications/app-badge";
import { PowerSaveBlockerController } from "../notifications/power-save-blocker";
import { SlingshotGateBridge } from "../remote-connections/slingshot-gate-bridge";
import { WslFeatureBridge } from "../remote-connections/wsl-feature-bridge";
import { PrimaryRuntimeInstallProgressListener } from "../runtime/primary-runtime-install-progress-listener";
import { PersistedStateProvider } from "../runtime/persisted-state-provider";
import { SettingsPreloadGate } from "../settings/settings-preload-gate";
import { TitlebarTintEffect } from "../runtime/theme-appearance-runtime";
import { KeyboardLayoutMapListener } from "../runtime/keyboard-layout-map-runtime";
import { CodexStatsigProvider } from "../statsig/codex-statsig-provider";
import {
  LocaleDocumentSyncEffect,
  LocaleProvider,
} from "../runtime/locale-provider";
import { HistorySwipeNavigationEffect } from "../thread/history-swipe-navigation-effect";
import { ToastViewportHost } from "../ui/toast-viewport-host";
import { once } from "../runtime/commonjs-interop";
import { AppShellShortcutStateBridge } from "./app-shell-shortcut-state-bridge";
import { AppRouterProvider } from "./app-router-provider";
import { AppRouteLifecycleEffects } from "./app-route-lifecycle";
import { AppRootStoreProviders } from "./app-root-store-providers";
import { AppRoutes } from "./app-routes";
import { CodexAppCommandSuite } from "./codex-app-command-suite";
import { CodexAppDebugRouteEffects } from "./codex-app-debug-route-effects";
import { RouteStatePanelActivationEffect } from "./route-state-panel-activation-effect";
import { CodexRouteScopeHost } from "./codex-route-scope-host";
import { AppPrefetchGate } from "./app-prefetch-gate";
import { AvatarOverlayOpenStateBridge } from "./avatar-overlay-open-state-bridge";
import { FeatureOverridesSyncEffect } from "./feature-overrides-sync-effect";
import { ElectronWindowFocusStateEffect } from "./electron-window-focus-state-effect";
import { HotkeyWindowCurtain } from "./hotkey-window-curtain";
import { HotkeyWindowAuthGate } from "./hotkey-window-auth-gate";
import { InitialRouteRedirect } from "./initial-route-redirect";
import { NavigationHistoryTracker } from "./navigation-history-tracker";
import { PlatformGate } from "./platform-gate";
import { ReducedMotionMediaQueryEffect } from "./reduced-motion-media-query-effect";
import { TelemetryUserEffect } from "./telemetry-user-effect";
import { ViewFocusedEffect } from "./view-focused-effect";
import { WindowThemeAndZoomProvider } from "./window-theme-and-zoom-provider";
import { SentinelHeartbeatEffect } from "./sentinel-heartbeat-effect";
import {
  RemoteHostedPipStreamStateListener,
  RemoteHostedPipHiddenThreadsController,
} from "../conversations/remote-hosted-pip/state";
import { CompactWindowBrowserPanelEffect } from "../browser/compact-window-browser-panel-effect";
import { DebugEvalControlListener } from "../plugins/eval-control/debug-eval-control-listener";
import { ActiveConversationPresence } from "../threads/interrupted-turn-state";

export type CodexAppProps = {
  children?: ReactNode;
};

export function CodexApp({ children }: CodexAppProps = {}) {
  return (
    <PersistedStateProvider>
      <AppRootStoreProviders>
        <WslFeatureBridge />
        <SettingsPreloadGate>
          <AppRouterProvider>
            <NavigationHistoryTracker />
            <HotkeyWindowCurtain>
              <AppAuthProvider>
                <ReducedMotionMediaQueryEffect />
                <AppServerFatalErrorMessageEffect />
                <HostQueryInvalidationEffects />
                <HostComposerFocusEffect />
                <AppStateSnapshotMessageEffect />
                <ThreadFollowerMessageEffects />
                <AppServerLifecycleMessageEffects />
                <McpMessageEffects />
                <ConnectorOAuthCallbackMessageEffect />
                <DynamicToolsMessageEffect />
                <UiSettingsMessageEffects />
                <ThreadTitleMessageEffect />
                <CommandAndAuthMessageEffects />
                <DynamicToolCallMessageEffect />
                <CodexStatsigProvider>
                  <CodexAppGlobalEffects />
                  <LocaleProvider>
                    <LocaleDocumentSyncEffect />
                    <WindowThemeAndZoomProvider>
                      <ToastViewportHost>
                        <ConversationManagerProvider>
                          <AppServerFatalErrorBoundary>
                            <HotkeyWindowAuthGate>
                              <InitialRouteRedirect>
                                <CodexRouteScopeHost>
                                  <CodexAppRouteEffects />
                                  {children ?? <AppRoutes />}
                                  <AppRouteLifecycleEffects />
                                </CodexRouteScopeHost>
                              </InitialRouteRedirect>
                            </HotkeyWindowAuthGate>
                          </AppServerFatalErrorBoundary>
                        </ConversationManagerProvider>
                      </ToastViewportHost>
                    </WindowThemeAndZoomProvider>
                  </LocaleProvider>
                </CodexStatsigProvider>
              </AppAuthProvider>
            </HotkeyWindowCurtain>
          </AppRouterProvider>
        </SettingsPreloadGate>
      </AppRootStoreProviders>
    </PersistedStateProvider>
  );
}

export function CodexAppGlobalEffects() {
  return (
    <>
      <PlatformGate electron>
        <HistorySwipeNavigationEffect />
      </PlatformGate>
      <FeatureOverridesSyncEffect />
      <AppPrefetchGate />
      <KeyboardLayoutMapListener />
      <RemoteHostedPipStreamStateListener />
      <RemoteHostedPipHiddenThreadsController />
      <PlatformGate electron>
        <ElectronWindowFocusStateEffect />
        <SentinelHeartbeatEffect />
        <SlingshotGateBridge />
        <PrimaryRuntimeInstallProgressListener />
        <HeartbeatAutomationsEnabledEffect />
      </PlatformGate>
      <TelemetryUserEffect />
      <PlatformGate electron>
        <ElectronAppBadge />
        <TitlebarTintEffect />
        <PowerSaveBlockerController />
      </PlatformGate>
    </>
  );
}

/** Headless nodes mounted by the S1e route host rather than the outer provider tree. */
export function CodexAppRouteEffects() {
  return (
    <>
      <ViewFocusedEffect />
      <ActiveConversationPresence />
      <DebugEvalControlListener />
      <PlatformGate electron>
        <RouteStatePanelActivationEffect />
        <CompactWindowBrowserPanelEffect />
      </PlatformGate>
      <CodexAppCommandSuite />
      <PlatformGate electron>
        <CodexAppDebugRouteEffects />
        <AvatarOverlayOpenStateBridge />
        <AppShellShortcutStateBridge />
      </PlatformGate>
    </>
  );
}

export const initAutomationsRuntimeChunk = once(() => {});
export const initAutomationsStateChunk = once(() => {});
export const initCodexAppChunk = once(() => {});
