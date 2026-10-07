import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $M as t,
  B7t as n,
  GJt as r,
  KJt as i,
  R7t as a,
  Wj as o,
  XNt as s,
  ZA as c,
  ZM as l,
  ZNt as u,
  _7t as d,
  f7t as f,
  iq as p,
  jM as m,
  l0 as h,
  m0 as g,
  m7t as _,
  nq as v,
  rq as y,
  sfn as b,
  y7t as x,
} from "./app-shared-122c56612a72.js";
import { C2t as S, S2t as C, T2t as w } from "./app-initial-69cd8dbddec5.js";
function T({ cache: e, storedModelComments: t, turns: n, workspaceRoots: r }) {
  if (n == null || n.length === 0) return t;
  let i = new Set(t.map(h)),
    a = [...t],
    o = !1;
  for (let t of n)
    if (t.status === `completed`)
      for (let n of E(t, r, e)) {
        let e = h(n);
        i.has(e) || (i.add(e), a.push(n), (o = !0));
      }
  return o ? a : t;
}
function E(e, n, r) {
  let i = r?.get(e);
  if (i?.items === e.items && i.workspaceRoots === n) return i.comments;
  let a = [];
  for (let r of e.items)
    r.type === `agentMessage` &&
      r.phase !== `commentary` &&
      a.push(...t(r.text, e.params.cwd ?? null, n));
  return (r?.set(e, { comments: a, items: e.items, workspaceRoots: n }), a);
}
function D() {
  return (D = e(() => {
    (l(), g());
  }))();
}
function O(e, t, n) {
  let i = (0, j.c)(16),
    a = n === void 0 ? e : n,
    o = _(r),
    s;
  i[0] === a
    ? (s = i[1])
    : ((s = { conversationId: a, path: null, pullRequestReviewKey: null }),
      (i[0] = a),
      (i[1] = s));
  let c = d(S, s),
    [l] = u(`diff_comments_from_model`),
    f = x(v),
    m = d(N, t),
    h;
  if (i[2] !== f || i[3] !== e || i[4] !== l || i[5] !== m) {
    let t;
    (i[7] === f ? (t = i[8]) : ((t = (e) => !p(f, e)), (i[7] = f), (i[8] = t)),
      (h = k({ storedModelComments: l?.[e] ?? M, turnModelComments: m }).filter(
        t,
      )),
      (i[2] = f),
      (i[3] = e),
      (i[4] = l),
      (i[5] = m),
      (i[6] = h));
  } else h = i[6];
  let g = h,
    y;
  i[9] !== a || i[10] !== o
    ? ((y = (e) => {
        w(o, { conversationId: a, path: null, pullRequestReviewKey: null }, e);
      }),
      (i[9] = a),
      (i[10] = o),
      (i[11] = y))
    : (y = i[11]);
  let b = y,
    C;
  return (
    i[12] !== c || i[13] !== g || i[14] !== b
      ? ((C = { comments: c, modelComments: g, setComments: b }),
        (i[12] = c),
        (i[13] = g),
        (i[14] = b),
        (i[15] = C))
      : (C = i[15]),
    C
  );
}
function k({ storedModelComments: e, turnModelComments: t }) {
  if (t.length === 0) return e;
  let n = new Set(e.map(h)),
    r = [...e],
    i = !1;
  for (let e of t) {
    let t = h(e);
    n.has(t) || (n.add(t), r.push(e), (i = !0));
  }
  return i ? r : e;
}
function A(e, t) {
  return (
    e.length === t.length &&
    e.every((e, n) => {
      let r = t[n];
      return r != null && h(e) === h(r);
    })
  );
}
var j, M, N;
function P() {
  return (P = e(() => {
    ((j = b()),
      f(),
      c(),
      C(),
      i(),
      s(),
      D(),
      g(),
      y(),
      (M = []),
      (N = n(r, (e) => {
        let t = new WeakMap();
        return a(
          r,
          ({ get: n }) =>
            T({
              cache: t,
              storedModelComments: M,
              turns: n(m, e),
              workspaceRoots: n(o, e),
            }),
          { isEqual: A },
        );
      })));
  }))();
}
export { O as n, P as t };
//# sourceMappingURL=use-conversation-diff-comments-fb3ae03ffe9c.js.map
