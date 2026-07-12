// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js
import type { ReactNode, Ref } from "react";
import {
  buildClassName,
  SettingsSplitView,
  settingsSplitLeftPanelVisibleSignal,
  useAppScopeValue,
} from "./runtime";

export type SettingsPageShellProps = {
  children: ReactNode;
  legacyContentRef?: Ref<HTMLDivElement>;
  sidebar: ReactNode;
};

/** Shared split-view/legacy outer shell used by the settings route. */
export function SettingsPageShell({
  children,
  legacyContentRef,
  sidebar,
}: SettingsPageShellProps) {
  const showSplitLeftPanel = useAppScopeValue<boolean>(
    settingsSplitLeftPanelVisibleSignal,
  );
  if (SettingsSplitView()) {
    return (
      <SettingsSplitView.Root>
        {showSplitLeftPanel ? (
          <SettingsSplitView.LeftPanel>
            <div className="flex h-full min-h-0 flex-col overflow-hidden [&>nav]:pt-2">
              {sidebar}
            </div>
          </SettingsSplitView.LeftPanel>
        ) : null}
        <div className="h-full min-w-0 overflow-visible">{children}</div>
      </SettingsSplitView.Root>
    );
  }
  const zoomAdjustedShellStyle = {
    width: "calc(100vw / var(--codex-window-zoom))",
    height: "calc(100vh / var(--codex-window-zoom))",
    zoom: "var(--codex-window-zoom)",
  } as const;
  const sidebarClassName = buildClassName(
    "app-shell-left-panel relative flex min-h-0 shrink-0 flex-col overflow-hidden",
    "w-token-sidebar",
  );
  return (
    <div className="flex h-full min-h-0" style={zoomAdjustedShellStyle}>
      <div className={sidebarClassName}>
        <div className="draggable h-toolbar w-full shrink-0" />
        {sidebar}
      </div>
      <div
        ref={legacyContentRef}
        className="relative isolate min-w-0 flex-1 overflow-visible"
      >
        {children}
      </div>
    </div>
  );
}

export function initSettingsPageShellChunk(): void {}
