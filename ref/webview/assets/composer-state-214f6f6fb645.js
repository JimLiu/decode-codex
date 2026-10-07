import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  D$ as t,
  G7t as n,
  JH as r,
  P$ as i,
  R7t as a,
  Rk as o,
  Vj as s,
  W7t as c,
  YH as l,
  ZA as u,
  ZH as d,
  f7t as f,
  zk as p,
} from "./app-shared-122c56612a72.js";
import {
  $In as m,
  A1t as h,
  Ggn as g,
  HIn as _,
  ZIn as v,
  e_n as y,
  j1t as b,
} from "./app-initial-69cd8dbddec5.js";
import { i as x, r as S } from "./hosted-template-catalog-f7b775a076c7.js";
import { a as C, o as w, r as T, s as E } from "./policy-7a95f76d2f92.js";
import {
  a as D,
  c as O,
  d as k,
  n as A,
  s as j,
  u as M,
} from "./state-e2a682c3e7b0.js";
async function N(e, t, i, a, s) {
  let c = n(e, _, v(t));
  c?.set(P, !1);
  let l = h(a);
  if (l.length === 0) return (await s()) !== !1;
  if (c == null) return !1;
  let u = c.get(k),
    f = l
      .filter(
        (e) => e.accountId === u?.accountId && e.userId === (u?.userId ?? null),
      )
      .map((e) => e.id);
  if (u == null || f.length !== l.length) return (await s([])) !== !1;
  let p = c.get(F),
    m =
      i === `tpp` &&
      d(p) &&
      c.get(o, p).data?.find((e) => e.name === `plugins`)?.enabled !== !1,
    [g, y] = await Promise.allSettled([
      c.get(j) === !0 ? c.query.getOrFetch(M, `installed`) : [],
      m
        ? r(c, { accountId: u.accountId, hostId: p, roots: void 0 }, `composer`)
        : [],
    ]);
  if (c.get(k)?.accountId !== u.accountId || c.get(k)?.userId !== u.userId)
    return !1;
  let b = c.get(D),
    x = c.get(O),
    w = new Set([
      ...S(y.status === `fulfilled` ? y.value : []).map(
        ({ skill: e }) => e.plugin_release_skill_id,
      ),
      ...(g.status === `fulfilled` ? g.value : [])
        .filter(
          (e) =>
            c.get(j) === !0 &&
            e.enabled &&
            e.permissions?.can_read !== !1 &&
            E(e, i) &&
            T(e, x) &&
            C(e, b) == null,
        )
        .map((e) => e.id),
    ]);
  return (g.status === `rejected` || y.status === `rejected`) &&
    f.some((e) => !w.has(e))
    ? (c.set(P, !0), !1)
    : (await s([...new Set(f.filter((e) => w.has(e)))])) !== !1;
}
var P, F;
function I() {
  return (I = e(() => {
    (f(),
      u(),
      x(),
      b(),
      l(),
      p(),
      m(),
      i(),
      g(),
      w(),
      A(),
      (P = c(_, !1)),
      (F = a(t, ({ get: e, scope: t }) =>
        t.value.routeKind === `other` ? e(s, null) : e(y),
      )));
  }))();
}
export { N as i, I as n, P as r, F as t };
//# sourceMappingURL=composer-state-214f6f6fb645.js.map
