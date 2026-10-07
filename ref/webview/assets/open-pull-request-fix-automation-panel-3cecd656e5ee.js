import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  UJt as t,
  Vj as n,
  WJt as r,
  ZA as i,
  cfn as a,
  iwt as o,
  qA as s,
  rwt as c,
  vtt as l,
  x6 as u,
} from "./app-shared-122c56612a72.js";
import {
  $I as d,
  Gin as f,
  QI as p,
  Win as m,
  XI as h,
  ZI as g,
  dhn as _,
  gan as v,
  lgn as y,
  ugn as b,
  uhn as x,
  van as S,
} from "./app-initial-69cd8dbddec5.js";
function C(
  e,
  { automationId: t, targetConversationId: n, title: r },
  {
    revealAndFocus: i = !0,
    insertPosition: a,
    tabId: o,
    target: s = `right`,
  } = {},
) {
  let c = o ?? `pull-request-auto-fix:${n}`,
    l = m(e, c) ?? s;
  return S(e, E, {
    revealAndFocus: i,
    durableRoute:
      t.trim() === `` || n.trim() === ``
        ? void 0
        : {
            kind: p,
            params: { automationId: t, targetConversationId: n },
            payloadVersion: 1,
          },
    icon: (0, T.createElement)(u, { "aria-hidden": !1 }),
    id: c,
    insertPosition: a,
    props: { conversationId: n },
    target: l,
    title: r,
    tooltip: r,
  });
}
async function w(
  e,
  { automationId: r, targetConversationId: i },
  { revealAndFocus: a, insertPosition: c, tabId: l, target: u },
) {
  if (e.value.routeKind !== `local-thread`) return !1;
  let d = e.get(n, e.value.conversationId);
  if (!o(d)) return !1;
  try {
    let { items: o } = await e.query.getOrFetch(b),
      f = o.find(({ id: e }) => e === r);
    return f == null ||
      f.status === `DELETED` ||
      !_(f) ||
      f.targetThreadId !== i ||
      (!e.get(s, i) &&
        (await t(e, d).hydrateBackgroundThreads([i]), !e.get(s, i))) ||
      e.get(n, i) !== d
      ? !1
      : C(
          e,
          { automationId: r, targetConversationId: i, title: f.name },
          { revealAndFocus: a, insertPosition: c, tabId: l, target: u },
        ) === l;
  } catch {
    return !1;
  }
}
var T, E;
function D() {
  return (D = e(() => {
    ((T = a()),
      r(),
      i(),
      v(),
      c(),
      y(),
      l(),
      h(),
      f(),
      x(),
      d(),
      (E = g({ open: C, restore: w })));
  }))();
}
export { C as n, w as r, D as t };
//# sourceMappingURL=open-pull-request-fix-automation-panel-3cecd656e5ee.js.map
