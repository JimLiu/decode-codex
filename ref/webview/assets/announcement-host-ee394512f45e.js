import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  FG as t,
  GJt as n,
  GMt as r,
  HMt as i,
  KJt as a,
  L7t as o,
  PG as s,
  Pkt as c,
  WMt as l,
  _7t as u,
  cfn as d,
  cft as f,
  eln as p,
  f7t as m,
  fOt as h,
  iOt as g,
  jkt as _,
  oft as v,
  sfn as y,
  y7t as b,
} from "./app-shared-122c56612a72.js";
import {
  B0t as x,
  V0t as S,
  jX as C,
  kX as w,
} from "./app-initial-69cd8dbddec5.js";
import {
  a as T,
  d as E,
  l as D,
  n as O,
  o as k,
  s as A,
  t as j,
  u as M,
} from "./workspace-discovery-a1f3cdfe0ae8.js";
function N(e) {
  let n = (0, R.c)(4),
    { children: r } = e,
    { authMethod: i, userId: a, accountId: o } = t();
  if (i !== `chatgpt` || a == null || o == null) return r;
  let s;
  return (
    n[0] !== o || n[1] !== r || n[2] !== a
      ? ((s = (0, B.jsx)(P, { userId: a, accountId: o, children: r }, a)),
        (n[0] = o),
        (n[1] = r),
        (n[2] = a),
        (n[3] = s))
      : (s = n[3]),
    s
  );
}
function P(e) {
  let t = (0, R.c)(4),
    { userId: n, accountId: r, children: i } = e;
  if (!u(V, n)) return i;
  let a;
  return (
    t[0] !== r || t[1] !== i || t[2] !== n
      ? ((a = (0, B.jsx)(F, { userId: n, accountId: r, children: i }, r)),
        (t[0] = r),
        (t[1] = i),
        (t[2] = n),
        (t[3] = a))
      : (a = t[3]),
    a
  );
}
function F(e) {
  let t = (0, R.c)(8),
    { userId: n, accountId: r, children: i } = e,
    [a, o] = (0, z.useState)(null),
    s;
  t[0] !== r || t[1] !== n
    ? ((s = { accountId: r, userId: n }), (t[0] = r), (t[1] = n), (t[2] = s))
    : (s = t[2]);
  let { data: c, isError: l } = u(w, s),
    { data: d, isError: f } = b(v),
    { data: p, isError: m } = S();
  if (a != null) {
    let e;
    return (
      t[3] !== i || t[4] !== a || t[5] !== c?.email || t[6] !== n
        ? ((e = a
            ? (0, B.jsx)(
                L,
                { userId: n, email: c?.email ?? null, children: i },
                c?.email,
              )
            : i),
          (t[3] = i),
          (t[4] = a),
          (t[5] = c?.email),
          (t[6] = n),
          (t[7] = e))
        : (e = t[7]),
      e
    );
  }
  return l || f || m
    ? i
    : (c == null ||
        d == null ||
        p == null ||
        o(
          D(c) &&
            !!d.eligibleAnnouncements?.includes(
              `oai/apps/hasSeenWorkspaceDiscoveryFirstLogin`,
            ) &&
            !p.accounts?.some(I),
        ),
      null);
}
function I(e) {
  return h(e.plan_type);
}
function L(e) {
  let n = (0, R.c)(11),
    { userId: i, email: a, children: o } = e,
    { accountId: s } = t(),
    c = l(`3491636949`),
    d = r(`3491636949`),
    [f, p] = (0, z.useState)(null),
    m = !d && !c,
    h;
  n[0] === m ? (h = n[1]) : ((h = { enabled: m }), (n[0] = m), (n[1] = h));
  let { data: g, isPending: _, isFetching: v, isError: y } = u(T, i, h),
    b;
  n[2] !== a || n[3] !== i
    ? ((b = { userId: i, email: a, query: `` }),
      (n[2] = a),
      (n[3] = i),
      (n[4] = b))
    : (b = n[4]);
  let x = !d && c,
    S;
  n[5] === x ? (S = n[6]) : ((S = { enabled: x }), (n[5] = x), (n[6] = S));
  let { data: C, isPending: w, isError: E } = u(A, b, S);
  if (f != null) {
    let e;
    return (
      n[7] !== s || n[8] !== o || n[9] !== f
        ? ((e = f ? (0, B.jsx)(j, {}, s) : o),
          (n[7] = s),
          (n[8] = o),
          (n[9] = f),
          (n[10] = e))
        : (e = n[10]),
      e
    );
  }
  if (d || (c ? w : _ || v)) return null;
  let D = C?.pages[0];
  return (
    p(
      c
        ? !E &&
            D != null &&
            (D.workspaces.length > 0 || D.completion === `more`)
        : !y && g != null && g.workspaces.length > 0,
    ),
    null
  );
}
var R, z, B, V;
function H() {
  return (H = e(() => {
    ((R = y()),
      m(),
      (z = d()),
      c(),
      s(),
      C(),
      f(),
      x(),
      a(),
      i(),
      g(),
      M(),
      k(),
      O(),
      (B = p()),
      (V = o(n, (e) => E(_()?.accessToken, Date.now()), {
        getServerSnapshot: () => !1,
      })));
  }))();
}
H();
export { N as WorkspaceDiscoveryAnnouncementHost };
//# sourceMappingURL=announcement-host-ee394512f45e.js.map
