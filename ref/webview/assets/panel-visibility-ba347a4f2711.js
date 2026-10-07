import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  C$ as t,
  S$ as n,
  w$ as r,
  y$ as i,
} from "./app-shared-122c56612a72.js";
import {
  BUt as a,
  Bin as o,
  FUt as s,
  Fft as c,
  GPn as l,
  Gin as u,
  HPn as d,
  Ift as f,
  KPn as p,
  Vin as m,
  _Ln as h,
  _Ut as g,
  ban as _,
  drt as v,
  gUt as y,
  gan as b,
  iFn as x,
  lrt as S,
  pan as C,
  sLn as w,
  urt as T,
  yUt as E,
  zft as D,
} from "./app-initial-69cd8dbddec5.js";
import { ag as O, ng as k, rg as A } from "./app-primary-1a9a7a89414a.js";
function j(e, { browserTabId: t, initiator: s, open: u, source: h }) {
  let g = i(e),
    b = g != null && t != null ? S(t) : void 0,
    x = g != null && b != null ? f(e, b) : null,
    T = e.get(C.activeTab$),
    D = e.get(_.activeTab$),
    O =
      g != null && b == null
        ? k(
            e.get(w),
            { bottom: T, right: D },
            { bottom: e.get(d), right: e.get(l) && e.get(p) },
          )
        : null,
    j =
      x?.target ??
      O ??
      (g != null && b == null ? A(e.get(w), { bottom: T, right: D }) : null),
    N = j === `bottom` ? e.get(d) && r(T) : e.get(l) && e.get(p) && r(D);
  if (u === !1 || (u == null && N)) {
    (m(e, j ?? `right`), g != null && E(g, b));
    return;
  }
  if (j === `bottom`) {
    let t = x?.browserTabId ?? n(T),
      r = x?.tab.tabId ?? T?.tabId;
    if (t == null || r == null) return;
    (!N && g != null && a(g, t, { initiator: s, source: h }),
      o(e, `bottom`, r));
    return;
  }
  let P = e.get(_.tabs$),
    F = M(P, b),
    I = g == null ? null : y.getBrowserUseActiveBrowserTabId(g),
    L = null;
  if (
    (g != null &&
      (L =
        F == null
          ? S(b ?? I ?? void 0)
          : n(P.find((e) => e.tabId === F) ?? { tabId: F })),
    F == null)
  ) {
    let t = v(e, { browserTabId: L ?? void 0 }),
      n = g == null ? L : (c(e, g) ?? L);
    t && g != null && n != null && !N && a(g, n, { initiator: s, source: h });
    return;
  }
  (g != null && L != null && !N && a(g, L, { initiator: s, source: h }),
    o(e, `right`, F));
}
function M(e, t) {
  if (t != null) return e.some((e) => e.tabId === t) ? t : null;
  for (let t = e.length - 1; t >= 0; --t)
    if (r(e[t])) return e[t]?.tabId ?? null;
  return null;
}
function N() {
  return (N = e(() => {
    (h(), b(), x(), g(), s(), u(), T(), D(), t(), O());
  }))();
}
export { j as n, N as t };
//# sourceMappingURL=panel-visibility-ba347a4f2711.js.map
