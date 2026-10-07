import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  FG as t,
  HMt as n,
  PG as r,
  YMt as i,
  ajt as a,
  cjt as o,
  dYt as s,
  sfn as c,
  uYt as l,
} from "./app-shared-122c56612a72.js";
import {
  B0t as u,
  eyn as d,
  nyn as f,
  q0t as p,
  tyn as m,
} from "./app-initial-69cd8dbddec5.js";
function h(e, t) {
  let n = t === void 0 ? g : `${g}?entry_point=${t}`;
  if (e === void 0) {
    f({ href: n, initiator: `open_in_browser_bridge` });
    return;
  }
  m({ event: e, href: n, initiator: `open_in_browser_bridge` });
}
var g;
function _() {
  return (_ = e(() => {
    (d(), (g = `https://chatgpt.com/gifts/credits`));
  }))();
}
function v() {
  let e = (0, S.c)(2),
    t = b(),
    n = i(C);
  if (!t) return !1;
  let r;
  return (
    e[0] === n ? (r = e[1]) : ((r = n.get(w, !1)), (e[0] = n), (e[1] = r)),
    r
  );
}
function y(e) {
  let t = (0, S.c)(6),
    n;
  t[0] === e
    ? (n = t[1])
    : ((n = e === void 0 ? {} : e), (t[0] = e), (t[1] = n));
  let { enabled: r } = n,
    a = b(r === void 0 || r),
    o = i(C);
  if (a !== !0) return a;
  let s;
  t[2] === o ? (s = t[3]) : ((s = o.get(w, !1)), (t[2] = o), (t[3] = s));
  let c = s,
    l;
  return (
    t[4] === o ? (l = t[5]) : ((l = o.get(T, !1)), (t[4] = o), (t[5] = l)),
    c && l
  );
}
function b(e) {
  let n = (0, S.c)(6),
    r = e === void 0 || e,
    { authMethod: i, hasChatGptToken: a, isLoading: o } = t(),
    { data: c, isLoading: l } = p(),
    u = i === `chatgpt` && a === !0 && c != null,
    d = r && u,
    f = c?.id,
    m = c?.plan_type,
    h;
  n[0] !== f || n[1] !== m
    ? ((h = [`gift-credits`, `sender-eligibility`, f, m]),
      (n[0] = f),
      (n[1] = m),
      (n[2] = h))
    : (h = n[2]);
  let g;
  n[3] !== d || n[4] !== h
    ? ((g = { enabled: d, queryFn: x, queryKey: h, retry: !1, staleTime: 6e4 }),
      (n[3] = d),
      (n[4] = h),
      (n[5] = g))
    : (g = n[5]);
  let { data: _, isLoading: v } = s(g);
  if (!r) return !1;
  if (!(o || l || v)) return u && _?.eligible === !0;
}
function x() {
  return a.safeGet(`/gift-credits/senders/eligibility`);
}
var S, C, w, T;
function E() {
  return (E = e(() => {
    ((S = c()),
      l(),
      r(),
      u(),
      n(),
      o(),
      (C = `3116837080`),
      (w = `purchase_flow_enabled`),
      (T = `desktop_beacon_enabled`));
  }))();
}
export { h as a, _ as i, y as n, v as r, E as t };
//# sourceMappingURL=entry-point-availability-4561ccbdd7c0.js.map
