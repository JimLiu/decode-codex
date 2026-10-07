import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  D$ as t,
  FE as n,
  Fst as r,
  Gst as i,
  Hcn as a,
  IE as o,
  Kst as s,
  Mit as c,
  Nit as l,
  OS as u,
  Oin as d,
  Om as f,
  P$ as p,
  Pst as m,
  Rin as h,
  Rot as g,
  Ucn as _,
  Wst as v,
  _7t as y,
  _E as b,
  dl as x,
  eln as S,
  f7t as C,
  fl as w,
  hE as T,
  kS as E,
  km as D,
  ll as O,
  m7t as k,
  qst as A,
  sfn as j,
  ul as M,
  zot as N,
} from "./app-shared-122c56612a72.js";
import {
  Hp as P,
  JY as F,
  Qhn as I,
  Up as L,
  YY as R,
  Zhn as z,
} from "./app-initial-69cd8dbddec5.js";
import { n as B, t as V } from "./state-e7ded9175cc2.js";
function H(e) {
  let r = (0, W.c)(50),
    i,
    o,
    c,
    u,
    d;
  r[0] === e
    ? ((i = r[1]), (o = r[2]), (c = r[3]), (u = r[4]), (d = r[5]))
    : (({ compact: c, profile: u, kind: d, onSelect: o, ...i } = e),
      (r[0] = e),
      (r[1] = i),
      (r[2] = o),
      (r[3] = c),
      (r[4] = u),
      (r[5] = d));
  let f = c !== void 0 && c,
    p = u !== void 0 && u,
    _ = d === void 0 ? `agent` : d,
    b = k(t),
    S = h(),
    C = y(B, i),
    w = y(p ? I : !1, i),
    E,
    A,
    j;
  if (
    r[6] !== S ||
    r[7] !== _ ||
    r[8] !== p ||
    r[9] !== C.status ||
    r[10] !== C.title
  ) {
    j =
      C.title ??
      S.formatMessage({
        id: `restricted.aeon.topOfMind.untitledTask`,
        defaultMessage: `Created task`,
        description: `Fallback title for a dot task whose name has not loaded yet`,
      });
    let e = null;
    if (C.status === `completed` && _ === `agent`) {
      let t;
      (r[14] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((t = { 16: m, 20: x }), (r[14] = t))
        : (t = r[14]),
        (e = t));
    } else if (C.status === `failed` || C.status === `needsInput`) {
      let t;
      (r[15] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((t = { 16: g, 20: O }), (r[15] = t))
        : (t = r[15]),
        (e = t));
    } else if (C.status === `interrupted`) {
      let t;
      (r[16] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((t = { 16: l, 20: D }), (r[16] = t))
        : (t = r[16]),
        (e = t));
    }
    if (((E = null), C.status === `loading` || C.status === `inProgress`)) {
      let e = p && C.status === `inProgress` ? `rays` : `default`,
        t = p && `icon-sm text-tertiary`,
        i = !p && C.status === `inProgress` && `text-orange`,
        o;
      r[17] !== t || r[18] !== i
        ? ((o = a(t, i)), (r[17] = t), (r[18] = i), (r[19] = o))
        : (o = r[19]);
      let s = p ? void 0 : U,
        c;
      (r[20] !== e || r[21] !== o || r[22] !== s
        ? ((c = (0, G.jsx)(n, {
            variant: e,
            className: o,
            as: `span`,
            Icon: s,
          })),
          (r[20] = e),
          (r[21] = o),
          (r[22] = s),
          (r[23] = c))
        : (c = r[23]),
        (E = c));
    } else if (e != null) {
      let t = p ? `text-tertiary` : void 0,
        n;
      r[24] === e
        ? (n = r[25])
        : ((n = { assets: e }), (r[24] = e), (r[25] = n));
      let i;
      (r[26] !== t || r[27] !== n
        ? ((i = (0, G.jsx)(T, { className: t, icon: n, size: `secondary` })),
          (r[26] = t),
          (r[27] = n),
          (r[28] = i))
        : (i = r[28]),
        (E = i));
    }
    ((A = S.formatMessage(
      {
        id: `restricted.aeon.topOfMind.taskLabel`,
        defaultMessage: `{title}, {status, select, loading {Loading} unavailable {Status unavailable} completed {Completed} failed {Failed} interrupted {Stopped} needsInput {Needs input} thinking {Starting} other {Active}}`,
        description: `Accessible label for opening a dot task. Title is the task's name and status describes its current execution state.`,
      },
      { title: j, status: C.status },
    )),
      (r[6] = S),
      (r[7] = _),
      (r[8] = p),
      (r[9] = C.status),
      (r[10] = C.title),
      (r[11] = E),
      (r[12] = A),
      (r[13] = j));
  } else ((E = r[11]), (A = r[12]), (j = r[13]));
  let M = A,
    N;
  r[29] !== i || r[30] !== o || r[31] !== b || r[32] !== j
    ? ((N = () => {
        o == null ? L(b, i, j) : o(i, j);
      }),
      (r[29] = i),
      (r[30] = o),
      (r[31] = b),
      (r[32] = j),
      (r[33] = N))
    : (N = r[33]);
  let P = N,
    R =
      !p && (C.status === `loading` || C.status === `unavailable`)
        ? `muted`
        : `default`,
    z;
  r[34] !== p || r[35] !== E
    ? ((z =
        E ??
        (p
          ? (0, G.jsx)(T, {
              className: `text-tertiary`,
              icon: { assets: { 16: s, 20: v } },
              size: `secondary`,
            })
          : null)),
      (r[34] = p),
      (r[35] = E),
      (r[36] = z))
    : (z = r[36]);
  let V;
  r[37] === z
    ? (V = r[38])
    : ((V = (0, G.jsx)(F.ItemLeading, {
        variant: `custom`,
        "aria-hidden": !0,
        children: z,
      })),
      (r[37] = z),
      (r[38] = V));
  let H = f ? `leading-5` : void 0,
    K;
  r[39] !== H || r[40] !== j
    ? ((K = (0, G.jsx)(F.ItemLabel, { className: H, children: j })),
      (r[39] = H),
      (r[40] = j),
      (r[41] = K))
    : (K = r[41]);
  let q;
  return (
    r[42] !== M ||
    r[43] !== P ||
    r[44] !== K ||
    r[45] !== R ||
    r[46] !== V ||
    r[47] !== j ||
    r[48] !== w
      ? ((q = (0, G.jsxs)(F.ItemButton, {
          className: `select-none`,
          "aria-label": M,
          unread: w,
          title: j,
          tone: R,
          onClick: P,
          children: [V, K],
        })),
        (r[42] = M),
        (r[43] = P),
        (r[44] = K),
        (r[45] = R),
        (r[46] = V),
        (r[47] = j),
        (r[48] = w),
        (r[49] = q))
      : (q = r[49]),
    q
  );
}
function U(e) {
  let t = (0, W.c)(2),
    { className: n } = e,
    r;
  return (
    t[0] === n
      ? (r = t[1])
      : ((r = (0, G.jsx)(u, {
          className: n,
          percent: 75,
          reducedMotion: !0,
          size: 16,
        })),
        (t[0] = n),
        (t[1] = r)),
    r
  );
}
var W, G;
function K() {
  return (K = e(() => {
    ((W = j()),
      A(),
      i(),
      r(),
      w(),
      N(),
      M(),
      c(),
      f(),
      _(),
      C(),
      d(),
      z(),
      E(),
      o(),
      b(),
      p(),
      R(),
      P(),
      V(),
      (G = S()));
  }))();
}
export { K as n, H as t };
//# sourceMappingURL=row-5bd2cd2ba10b.js.map
