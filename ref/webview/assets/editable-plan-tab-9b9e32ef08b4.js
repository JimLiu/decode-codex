import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  D$ as t,
  E$ as n,
  GJt as r,
  Jy as i,
  KJt as a,
  L7t as o,
  LE as s,
  P$ as c,
  P7t as l,
  RE as u,
  T$ as d,
  W7t as f,
  Yy as p,
  eln as m,
  f7t as h,
} from "./app-shared-122c56612a72.js";
import { Gin as g, Uin as _, Win as v } from "./app-initial-69cd8dbddec5.js";
var y, b, x;
function S() {
  return (S = e(() => {
    (h(),
      a(),
      c(),
      (y = f(t, null)),
      (b = o(r, (e) => null)),
      (x = l(r, (e, { get: t }) => t(b, e)?.content ?? null)));
  }))();
}
function C(
  e,
  {
    revealAndFocus: t,
    content: n,
    conversationId: r,
    hostId: i,
    insertPosition: a,
    key: o,
    path: c,
    syncOpenTabs: l,
    target: u,
    title: f,
  },
  m,
) {
  let h = `${i}:${r}:${o}`;
  return (
    e.set(b, h, { content: n, path: c, save: null }),
    m(e, c, {
      revealAndFocus: t,
      hostId: i,
      insertPosition: a,
      onContentChange: (t) => {
        e.set(b, h, (e) => (e?.path === c ? { ...e, content: t } : e));
      },
      onSaveChange: (t) => {
        e.set(b, h, (e) => (e?.path === c ? { ...e, save: t } : e));
      },
      plan: { conversationId: r, key: o, title: f },
      syncOpenTabs: l,
      tabId: d.PLAN,
      target: u,
    })
      ? (_(v(e, d.PLAN) ?? `right`).updateTab(e, d.PLAN, {
          icon: (0, w.jsx)(s, { className: `shrink-0`, asset: p }),
          title: f,
        }),
        e.set(y, { key: o, tabId: d.PLAN }),
        !0)
      : !1
  );
}
var w;
function T() {
  return (T = e(() => {
    (i(), u(), g(), n(), S(), (w = m()));
  }))();
}
export { x as a, b as i, C as n, S as o, y as r, T as t };
//# sourceMappingURL=editable-plan-tab-9b9e32ef08b4.js.map
