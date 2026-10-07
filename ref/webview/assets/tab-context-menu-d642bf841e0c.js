import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  D4 as t,
  Ein as n,
  F4 as r,
  N4 as i,
  Oin as a,
  vtt as o,
} from "./app-shared-122c56612a72.js";
import {
  BPn as s,
  Cin as c,
  Din as l,
  EFn as u,
  ELn as d,
  _Gt as f,
  _Ln as p,
  bKt as m,
  ban as h,
  gGt as g,
  gan as _,
  iFn as v,
  irt as y,
  kLn as b,
  kin as x,
  nrt as S,
  pan as C,
  rrt as w,
  wFn as T,
  xKt as E,
} from "./app-initial-69cd8dbddec5.js";
function D(e) {
  let t = e.get(d);
  return t?.isVisible !== !0 || t.mode !== `split` ? [] : O(e, e.get(E).chat);
}
function O(e, a, o = h) {
  let c = e.get(h.activeTab$),
    d = e.get(l),
    p = null;
  o === C
    ? (p = `bottom`)
    : d.mode === `split` &&
      (e.get(b)
        ? ((p = d.contentSide),
          a.kind === `content` &&
            a.tab.tabId === e.get(x) &&
            (p = d.contentSide === `left` ? `right` : `left`))
        : a.kind === `chat`
          ? (p = d.contentSide === `left` ? `right` : `left`)
          : a.tab.tabId === c?.tabId && (p = d.contentSide));
  let m = e.get(u) && (a.kind === `content` || c != null),
    g = [
      {
        enabled: m && p !== `left` && S(a, `left`),
        id: `unified-workspace-move-left`,
        icon: i,
        message: n({
          id: `threadWorkspace.contextMenu.moveToLeftPane`,
          defaultMessage: `Move to left pane`,
          description: `Context menu action that presents the selected task tab in the left workspace pane`,
        }),
        onSelect: () => f(e, `context_menu`, () => y(e, a, `left`, o)),
      },
      {
        enabled: m && p !== `right` && S(a, `right`),
        id: `unified-workspace-move-right`,
        icon: r,
        message: n({
          id: `threadWorkspace.contextMenu.moveToRightPane`,
          defaultMessage: `Move to right pane`,
          description: `Context menu action that presents the selected task tab in the right workspace pane`,
        }),
        onSelect: () => f(e, `context_menu`, () => y(e, a, `right`, o)),
      },
    ];
  return (
    o !== C &&
      e.get(s) &&
      S(a, `bottom`) &&
      g.push({
        id: `unified-workspace-move-bottom`,
        icon: t,
        message: n({
          id: `threadWorkspace.contextMenu.moveToBottomPane`,
          defaultMessage: `Move to bottom pane`,
          description: `Context menu action that moves an existing Terminal task tab into the bottom utility pane`,
        }),
        onSelect: () => f(e, `context_menu`, () => y(e, a, `bottom`, o)),
      }),
    g.filter((e) => e.enabled !== !1)
  );
}
function k() {
  return (k = e(() => {
    (a(), p(), _(), v(), o(), g(), w(), T(), c(), m());
  }))();
}
export { O as n, k as r, D as t };
//# sourceMappingURL=tab-context-menu-d642bf841e0c.js.map
