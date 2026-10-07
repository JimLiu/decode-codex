import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  B7t as n,
  GJt as r,
  KJt as i,
  L7t as a,
  W7t as o,
  ZRt as s,
  f7t as c,
  oA as l,
  sA as u,
} from "./app-shared-122c56612a72.js";
import { O as d, o as f } from "./chatgpt_tpp-f471c7c8ab7d.js";
function p(e, t, n) {
  let r = { identity: t, conversationId: n };
  e.get(_, r) ||
    (e.set(_, r, !0),
    e.get(l).count(`default`, `tpp_onboarding_entered`, {
      entry: `initial`,
      experience: `welcome`,
    }));
}
function m(e, n) {
  let r = e.get(h);
  (e.set(h, null),
    r?.accountId === n.accountId &&
      r.userId === n.userId &&
      t(e, f, { source: `toggle` }));
}
var h, g, _, v;
function y() {
  return (y = e(() => {
    (d(),
      c(),
      u(),
      s(),
      i(),
      (h = o(r, () => null)),
      (g = a(r, (e) => void 0)),
      (_ = a(r, (e) => !1)),
      (v = n(r, (e, { signal: t }) =>
        e == null
          ? null
          : { sourceAttributionId: crypto.randomUUID(), engaged$: t(!1) },
      )));
  }))();
}
export { v as a, g as i, p as n, h as o, m as r, y as t };
//# sourceMappingURL=work-onboarding-1d4e3ac4461e.js.map
