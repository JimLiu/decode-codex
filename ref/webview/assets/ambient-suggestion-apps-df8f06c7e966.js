import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  D2 as t,
  FG as n,
  GJt as r,
  KJt as i,
  KNt as a,
  P7t as o,
  PG as s,
  S2 as c,
  _7t as l,
  f7t as u,
  sfn as d,
} from "./app-shared-122c56612a72.js";
import {
  Gjn as f,
  bMn as p,
  eMn as m,
  yMn as h,
} from "./app-initial-69cd8dbddec5.js";
function g(e) {
  let t = new Map();
  for (let n of e) {
    let e = [n.id, b(n.id), b(n.name), ...(n.pluginDisplayNames ?? []).map(b)];
    n.id.startsWith(`connector_`) && e.push(b(n.id.slice(10)));
    for (let r of e) r.length > 0 && !t.has(r) && t.set(r, n);
  }
  return t;
}
function _(e, t) {
  let n = new Set();
  for (let r of t) {
    let t = e.get(r) ?? e.get(b(r));
    t != null && n.add(t);
  }
  return Array.from(n);
}
function v(e) {
  let t = (0, x.c)(7),
    { appIds: r, enabled: i, hostId: a } = e,
    o = i === void 0 || i,
    s = a ?? `local`,
    c = n(),
    u;
  t[0] === s ? (u = t[1]) : ((u = { hostId: s }), (t[0] = s), (t[1] = u));
  let d = p(u),
    f = o && d && !c.isLoading && c.userId != null,
    m;
  t[2] === f ? (m = t[3]) : ((m = { enabled: f }), (t[2] = f), (t[3] = m));
  let h = l(r.length > 0 ? S : void 0, s, m);
  if (h == null) return;
  let g;
  return (
    t[4] !== h || t[5] !== r
      ? ((g = _(h, r)), (t[4] = h), (t[5] = r), (t[6] = g))
      : (g = t[6]),
    g
  );
}
function y(e) {
  for (let t of e) return c(t) == null;
  return !1;
}
function b(e) {
  return e
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, `-`);
}
var x, S;
function C() {
  return (C = e(() => {
    ((x = d()),
      u(),
      t(),
      m(),
      s(),
      h(),
      i(),
      a(),
      (S = o(r, (e, { get: t }) => {
        let n = t(f, e).data;
        return n == null ? void 0 : g(n);
      })));
  }))();
}
export { v as a, y as i, _ as n, C as r, g as t };
//# sourceMappingURL=ambient-suggestion-apps-df8f06c7e966.js.map
