// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js
import { useLayoutEffect, useState, type ReactNode } from "react";
import {
  appScopeO as useAppScopeStore,
  useAppScopeValue,
} from "../boundaries/app-scope";
import {
  vscodeApiF as hostBridge,
  vscodeApiP as useHostMessage,
} from "../boundaries/vscode-api";
import {
  applyChromeThemeToElement,
  resolveChromeTheme,
} from "../runtime/chrome-theme-runtime";
import { createPersistedSignal } from "../runtime/persisted-signal";
import {
  toThemeVariant,
  useThemePreference,
} from "../runtime/theme-preference-runtime";
import { SettingKeys } from "../settings/settings-keys-runtime";
import { useSettingValue } from "../settings/setting-storage";
import { windowZoomContext } from "../utils/window-zoom-context";

const windowZoomSignal = createPersistedSignal("electron:window-zoom", 1);

export interface WindowThemeAndZoomProviderProps {
  children: ReactNode;
}

interface OpaqueSurfaceMessage {
  opaqueWindowSurfaceEnabled?: boolean;
}

/** VHe: synchronizes chrome theme, UI typography, opaque surface and window zoom. */
export function WindowThemeAndZoomProvider({
  children,
}: WindowThemeAndZoomProviderProps): React.ReactElement {
  const store = useAppScopeStore();
  const windowZoom = useAppScopeValue<number>(windowZoomSignal) ?? 1;
  const [opaqueSurfaceEnabled, setOpaqueSurfaceEnabled] = useState(false);
  const themeVariant = toThemeVariant(useThemePreference());
  const lightTheme = useSettingValue(SettingKeys.lightChromeTheme);
  const darkTheme = useSettingValue(SettingKeys.darkChromeTheme);
  const sansFontSize = useSettingValue(SettingKeys.sansFontSize) ?? 14;
  const codeFontSize = useSettingValue(SettingKeys.codeFontSize) ?? 12;
  const useFontSmoothing =
    useSettingValue(SettingKeys.useFontSmoothing) ?? true;
  const usePointerCursors = useSettingValue(SettingKeys.usePointerCursors);

  useHostMessage<OpaqueSurfaceMessage>(
    "electron-window-opaque-surface-changed",
    (message) => {
      setOpaqueSurfaceEnabled(message.opaqueWindowSurfaceEnabled === true);
    },
  );

  useHostMessage<{ windowZoom?: number }>(
    "electron-window-zoom-state-changed",
    (message) => {
      if (typeof message.windowZoom === "number") {
        store.set(windowZoomSignal, message.windowZoom);
      }
    },
    [store],
  );

  useLayoutEffect(() => {
    const root = document.documentElement;
    hostBridge.dispatchMessage("electron-window-zoom-changed", { windowZoom });
    if (windowZoom === 1) root.style.removeProperty("--codex-window-zoom");
    else root.style.setProperty("--codex-window-zoom", String(windowZoom));
  }, [windowZoom]);

  useLayoutEffect(() => {
    const root = document.documentElement;
    const body = document.body;
    const cssVariables = {
      "--cursor-interaction":
        usePointerCursors === true ? "pointer" : "default",
      "--vscode-editor-font-size": `${codeFontSize}px`,
      "--vscode-font-size": `${sansFontSize}px`,
      "-webkit-font-smoothing":
        root.dataset.codexOs === "darwin" && useFontSmoothing
          ? "antialiased"
          : undefined,
    };
    for (const [property, value] of Object.entries(cssVariables)) {
      if (value == null) {
        root.style.removeProperty(property);
        body.style.removeProperty(property);
      } else {
        root.style.setProperty(property, value);
        body.style.setProperty(property, value);
      }
    }

    let cancelled = false;
    void Promise.resolve(
      resolveChromeTheme(
        themeVariant === "light" ? lightTheme : darkTheme,
        themeVariant,
      ),
    ).then((theme) => {
      if (!cancelled) applyChromeThemeToElement(root, theme, themeVariant);
    });
    return () => {
      cancelled = true;
    };
  }, [
    codeFontSize,
    darkTheme,
    lightTheme,
    sansFontSize,
    themeVariant,
    useFontSmoothing,
    usePointerCursors,
  ]);

  useLayoutEffect(() => {
    const electronRoot = document.querySelector(
      '[data-codex-window-type="electron"]',
    );
    electronRoot?.classList.toggle("electron-opaque", opaqueSurfaceEnabled);
  }, [opaqueSurfaceEnabled]);

  return (
    <windowZoomContext.Provider value={windowZoom}>
      {children}
    </windowZoomContext.Provider>
  );
}
