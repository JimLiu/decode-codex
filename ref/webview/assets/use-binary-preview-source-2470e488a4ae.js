import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  DOt as t,
  Dqt as n,
  EOt as r,
  FE as i,
  Hcn as a,
  IE as o,
  KNt as s,
  Mw as c,
  Nin as l,
  Oin as u,
  Ucn as d,
  eln as f,
  m0 as p,
  sfn as m,
} from "./app-shared-122c56612a72.js";
function h(e) {
  let t = (0, g.c)(14),
    { className: n, showAfterOnly: r, after: i, before: o } = e,
    s;
  t[0] === n
    ? (s = t[1])
    : ((s = a(`relative overflow-auto`, n)), (t[0] = n), (t[1] = s));
  let c = r ? `grid-cols-1` : `grid-cols-2`,
    l;
  t[2] === c ? (l = t[3]) : ((l = a(`grid gap-px`, c)), (t[2] = c), (t[3] = l));
  let u;
  t[4] !== i || t[5] !== o || t[6] !== r
    ? ((u = r ? i : (0, _.jsxs)(_.Fragment, { children: [o, i] })),
      (t[4] = i),
      (t[5] = o),
      (t[6] = r),
      (t[7] = u))
    : (u = t[7]);
  let d;
  t[8] !== l || t[9] !== u
    ? ((d = (0, _.jsx)(`div`, { className: l, children: u })),
      (t[8] = l),
      (t[9] = u),
      (t[10] = d))
    : (d = t[10]);
  let f;
  return (
    t[11] !== s || t[12] !== d
      ? ((f = (0, _.jsx)(`div`, { className: s, children: d })),
        (t[11] = s),
        (t[12] = d),
        (t[13] = f))
      : (f = t[13]),
    f
  );
}
var g, _;
function v() {
  return (v = e(() => {
    ((g = m()), d(), (_ = f()));
  }))();
}
function y(e) {
  let t = (0, x.c)(6),
    { className: n } = e,
    r;
  t[0] === n
    ? (r = t[1])
    : ((r = a(`text-secondary flex items-center gap-2`, n)),
      (t[0] = n),
      (t[1] = r));
  let o, s;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = (0, S.jsx)(i, { className: `icon-xs text-tertiary` })),
      (s = (0, S.jsx)(l, {
        id: `codex.diffView.richPreviewLoading`,
        defaultMessage: `Loading preview…`,
        description: `Loading label while rich preview renders in the diff view`,
      })),
      (t[2] = o),
      (t[3] = s))
    : ((o = t[2]), (s = t[3]));
  let c;
  return (
    t[4] === r
      ? (c = t[5])
      : ((c = (0, S.jsxs)(`div`, { className: r, children: [o, s] })),
        (t[4] = r),
        (t[5] = c)),
    c
  );
}
function b(e) {
  let t = (0, x.c)(2),
    { children: n } = e,
    r;
  return (
    t[0] === n
      ? (r = t[1])
      : ((r = (0, S.jsx)(`div`, {
          className: `flex min-h-40 flex-col`,
          children: (0, S.jsx)(`div`, {
            className: `flex flex-1 items-center justify-center overflow-auto p-3 text-sm`,
            children: n,
          }),
        })),
        (t[0] = n),
        (t[1] = r)),
    r
  );
}
var x, S;
function C() {
  return (C = e(() => {
    ((x = m()), d(), u(), o(), (S = f()));
  }))();
}
function w(e) {
  let r = (0, T.c)(33),
    i = e?.kind === `git`,
    a = e?.kind === `worktree` ? e : null,
    o = e?.path ?? ``,
    s = o.length > 0 && o !== `/dev/null`,
    c = i ? (e?.cwd ?? null) : null,
    l = i ? (e?.hostId ?? `local`) : n,
    u = i ? o : ``,
    d = i ? (e?.ref ?? `head`) : `head`,
    f;
  r[0] !== c || r[1] !== l || r[2] !== u || r[3] !== d
    ? ((f = { cwd: c, hostId: l, path: u, ref: d }),
      (r[0] = c),
      (r[1] = l),
      (r[2] = u),
      (r[3] = d),
      (r[4] = f))
    : (f = r[4]);
  let p = i && s,
    m;
  r[5] === p ? (m = r[6]) : ((m = { enabled: p }), (r[5] = p), (r[6] = m));
  let h;
  r[7] !== f || r[8] !== m
    ? ((h = { params: f, queryConfig: m }), (r[7] = f), (r[8] = m), (r[9] = h))
    : (h = r[9]);
  let { data: g, isLoading: _, isError: v } = t(`read-git-file-binary`, h),
    y = i ? `` : o,
    b = a?.hostId ?? `local`,
    x = a?.conversationId,
    S = a?.environmentId,
    C;
  r[10] !== x || r[11] !== S || r[12] !== y || r[13] !== b
    ? ((C = { path: y, hostId: b, conversationId: x, environmentId: S }),
      (r[10] = x),
      (r[11] = S),
      (r[12] = y),
      (r[13] = b),
      (r[14] = C))
    : (C = r[14]);
  let w;
  r[15] === a
    ? (w = r[16])
    : ((w = a?.environmentId == null ? void 0 : [a.hostId, a.environmentId]),
      (r[15] = a),
      (r[16] = w));
  let D = !i && s,
    O;
  r[17] !== w || r[18] !== D
    ? ((O = { cacheKey: w, enabled: D }), (r[17] = w), (r[18] = D), (r[19] = O))
    : (O = r[19]);
  let k;
  r[20] !== C || r[21] !== O
    ? ((k = { params: C, queryConfig: O }),
      (r[20] = C),
      (r[21] = O),
      (r[22] = k))
    : (k = r[22]);
  let { data: A, isLoading: j, isError: M } = t(`read-file-binary`, k);
  if (!s) {
    let e;
    return (
      r[23] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = { dataUrl: null, isLoading: !1, isError: !1 }), (r[23] = e))
        : (e = r[23]),
      e
    );
  }
  let N = i ? g?.contentsBase64 : A?.contentsBase64,
    P = i ? g?.mimeType : A?.mimeType,
    F;
  r[24] === o
    ? (F = r[25])
    : ((F = o ? (0, E.lookup)(o) : !1), (r[24] = o), (r[25] = F));
  let I = F,
    L = P ?? (typeof I == `string` ? I : `application/octet-stream`);
  if (!N) {
    let e = i ? _ : j,
      t = i ? v : M,
      n;
    return (
      r[26] !== e || r[27] !== t
        ? ((n = { dataUrl: null, isLoading: e, isError: t }),
          (r[26] = e),
          (r[27] = t),
          (r[28] = n))
        : (n = r[28]),
      n
    );
  }
  let R = `data:${L};base64,${N}`,
    z = i ? _ : j,
    B = i ? v : M,
    V;
  return (
    r[29] !== R || r[30] !== z || r[31] !== B
      ? ((V = { dataUrl: R, isLoading: z, isError: B }),
        (r[29] = R),
        (r[30] = z),
        (r[31] = B),
        (r[32] = V))
      : (V = r[32]),
    V
  );
}
var T, E;
function D() {
  return (D = e(() => {
    ((T = m()), (E = c()), s(), r(), p());
  }))();
}
export { C as a, b as i, w as n, h as o, y as r, v as s, D as t };
//# sourceMappingURL=use-binary-preview-source-2470e488a4ae.js.map
