// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js
import { DebugModalHotkeys } from "../debug/toggle-debug-modal-hotkey";
import { DebugWindowOriginConversationEffect } from "../debug/debug-window-origin-effect";
import {
  AppBuildChannel,
  getAppBuildChannel,
} from "../boundaries/onboarding-commons-externals.facade";
import type { ReactElement } from "react";

/** FKe plus the debug-build-only RKe route publisher. */
export function CodexAppDebugRouteEffects(): ReactElement {
  const isDebugMenuAllowed =
    AppBuildChannel.allowDebugMenu(getAppBuildChannel());
  return (
    <>
      <DebugModalHotkeys />
      {isDebugMenuAllowed ? <DebugWindowOriginConversationEffect /> : null}
    </>
  );
}
