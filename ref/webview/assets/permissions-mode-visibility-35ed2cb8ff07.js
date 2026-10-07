import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { DCt as t, OCt as n } from "./app-shared-122c56612a72.js";
function r(e) {
  return typeof e == `boolean` ? e : (e?.[`full-access`] ?? !0);
}
function i({
  canShowDefaultPermissions: e,
  canSelectGuardianMode: t,
  canShowConfigCustom: n,
  canShowConfigFullAccess: r,
  canShowGuardianOption: i,
  selectionAgentModes: a,
  visibleAgentModes: o,
}) {
  let s = r && o.includes(`full-access`),
    c = n && a.includes(`custom`),
    l = i;
  return {
    canShowCustom: c,
    canShowFullAccess: s,
    optionCount: +!!e + (l && t ? 1 : 0) + +!!s + +!!c,
    showGuardianOption: l,
  };
}
function a({ availableAgentModes: e, showFullAccessInComposer: t }) {
  return e.filter((e) => {
    switch (e) {
      case `full-access`:
        return t;
      case `custom`:
        return !1;
      case `auto`:
      case `granular`:
      case `guardian-approvals`:
      case `read-only`:
        return !0;
    }
  });
}
function o({ availableAgentModes: e, visibleAgentModes: t }) {
  return e.includes(`custom`) ? [...t, `custom`] : t;
}
var s;
function c() {
  return (c = e(() => {
    (t(), (s = n(`composer-permission-mode-visibility`, !0)));
  }))();
}
export { c as a, a as i, o as n, s as o, r, i as t };
//# sourceMappingURL=permissions-mode-visibility-35ed2cb8ff07.js.map
