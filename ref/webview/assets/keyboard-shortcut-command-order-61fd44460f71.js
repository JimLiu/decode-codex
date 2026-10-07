import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  KKt as t,
  UKt as n,
  WKt as r,
  XKt as i,
  nqt as a,
  sqt as o,
} from "./app-initial-69cd8dbddec5.js";
function s(
  e,
  {
    allowDebugMenu: t,
    browserEnabled: n,
    commandAccess: r,
    fileLanguageFeaturesEnabled: o,
    isAutomationsEnabled: s,
    isGlobalDictationEnabled: l,
    isHotkeyWindowEnabled: u,
    isPriorityFilterEnabled: d,
    isRealtimeVoiceCommandEnabled: f,
    isUnifiedTabStripEnabled: p,
    isSidebarCollapsible: m,
    modeSwitchAvailable: h,
    platform: g,
  },
) {
  let _ = i(e);
  return (_ != null && !a(_, r)) ||
    !c(e, {
      allowDebugMenu: t,
      fileLanguageFeaturesEnabled: o,
      isAutomationsEnabled: s,
      isGlobalDictationEnabled: l,
      isHotkeyWindowEnabled: u,
      isPriorityFilterEnabled: d,
      isRealtimeVoiceCommandEnabled: f,
      isUnifiedTabStripEnabled: p,
      isSidebarCollapsible: m,
      modeSwitchAvailable: h,
    })
    ? !1
    : e === `copyConversationPath`
      ? g === `macOS`
      : e === `stepWorkspaceLayout`
        ? p || n
        : e === `hardReloadBrowserPage` ||
            e === `openBrowserTab` ||
            e === `reloadBrowserPage`
          ? n
          : e !== `toggleTraceRecording`;
}
function c(
  e,
  {
    allowDebugMenu: n,
    fileLanguageFeaturesEnabled: r,
    isAutomationsEnabled: i,
    isGlobalDictationEnabled: a,
    isHotkeyWindowEnabled: s,
    isPriorityFilterEnabled: c,
    isRealtimeVoiceCommandEnabled: l,
    isUnifiedTabStripEnabled: u,
    isSidebarCollapsible: d,
    modeSwitchAvailable: f,
  },
) {
  return e === `showWorkspaceTabView` || t.some((t) => t === e)
    ? u
    : e === `toggleSidebar`
      ? d
      : e === `toggleDebugModal`
        ? n === !0
        : !r &&
            (e === `file.goToDefinition` ||
              e === `file.navigateBack` ||
              e === `file.navigateForward`)
          ? !1
          : e === `hotkeyWindow`
            ? s
            : e === `manageTasks`
              ? i
              : e === `switchToMode1` ||
                  e === `switchToMode2` ||
                  e === `switchToMode3`
                ? f
                : e === `togglePriorityFilter`
                  ? c
                  : o(e)
                    ? l
                    : e === `globalDictationHold` ||
                        e === `globalDictationSingleTap`
                      ? a
                      : !0;
}
function l(e, t) {
  return e.id === `personalitySettings` || !a(e, t)
    ? !1
    : e.id === `toggleSidebar` || c(e.id, t);
}
function u() {
  return (u = e(() => {
    n();
  }))();
}
function d(e, t) {
  let n = p(e) - p(t);
  if (n !== 0) return n;
  let r = f(e.id) - f(t.id);
  return r === 0 ? e.id.localeCompare(t.id) : r;
}
function f(e) {
  let t = m.indexOf(e);
  return t === -1 ? m.length : t;
}
function p(e) {
  return e.kind !== `webview` || e.commandMenuGroupKey == null
    ? r.length
    : r.indexOf(e.commandMenuGroupKey);
}
var m;
function h() {
  return (h = e(() => {
    (n(),
      (m = [
        `newTask`,
        `temporaryChat`,
        `quickChat`,
        `archiveThread`,
        `newProjectlessTask`,
        `openSideChat`,
      ]));
  }))();
}
export { l as a, s as i, h as n, u as r, d as t };
//# sourceMappingURL=keyboard-shortcut-command-order-61fd44460f71.js.map
