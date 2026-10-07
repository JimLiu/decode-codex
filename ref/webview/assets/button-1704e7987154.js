import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Mt as t,
  Ev as n,
  GJt as r,
  KJt as i,
  LE as a,
  ME as o,
  M_ as s,
  Nin as c,
  Oin as l,
  PE as u,
  QMt as d,
  QT as f,
  RE as p,
  Rin as m,
  Vj as h,
  XT as g,
  ZA as _,
  _7t as v,
  eln as y,
  ex as b,
  f7t as x,
  j_ as S,
  m7t as C,
  sfn as w,
  vtt as T,
  w7 as E,
} from "./app-shared-122c56612a72.js";
import {
  Dhn as D,
  Ehn as O,
  Fhn as k,
  Ihn as A,
  Mhn as j,
  Nhn as M,
  OU as N,
  Phn as P,
  TU as F,
  jU as I,
  khn as L,
  xU as R,
} from "./app-initial-69cd8dbddec5.js";
import { a as z, i as B } from "./activity-state-label-88289f2702a1.js";
function V(e) {
  let n = (0, U.c)(43),
    { conversationId: i, mode: l, alwaysVisible: u, onStart: d } = e,
    f = l === void 0 ? `toolbar` : l,
    p = u !== void 0 && u,
    _ = C(r),
    y = m(),
    x = v(t, `548063743`),
    S = v(h, i),
    w;
  n[0] !== i || n[1] !== S
    ? ((w = { hostId: S, threadId: i }), (n[0] = i), (n[1] = S), (n[2] = w))
    : (w = n[2]);
  let T = v(P, w),
    D;
  n[3] !== i || n[4] !== S
    ? ((D = { conversationId: i, hostId: S }),
      (n[3] = i),
      (n[4] = S),
      (n[5] = D))
    : (D = n[5]);
  let O = v(N, D),
    k;
  n[6] !== i || n[7] !== S
    ? ((k = { conversationId: i, hostId: S }),
      (n[6] = i),
      (n[7] = S),
      (n[8] = k))
    : (k = n[8]);
  let A = v(R, k),
    j = O !== `inactive`,
    M = O === `starting`,
    F;
  n[9] !== i || n[10] !== S || n[11] !== d || n[12] !== _
    ? ((F = () => {
        (d?.(), I(_, { conversationId: i, hostId: S }));
      }),
      (n[9] = i),
      (n[10] = S),
      (n[11] = d),
      (n[12] = _),
      (n[13] = F))
    : (F = n[13]);
  let L = F,
    z;
  n[14] === y
    ? (z = n[15])
    : ((z = y.formatMessage({
        id: `restricted.orbit.voiceCall.start`,
        defaultMessage: `Start call`,
        description: `Start a voice call with this dot`,
      })),
      (n[14] = y),
      (n[15] = z));
  let V = z;
  if (!p && (!T || !x)) return null;
  if (f === `setup`) {
    let e = !A || j,
      t;
    n[16] === i
      ? (t = n[17])
      : ((t = (0, W.jsx)(H, { conversationId: i })), (n[16] = i), (n[17] = t));
    let r;
    return (
      n[18] !== M || n[19] !== L || n[20] !== e || n[21] !== t
        ? ((r = (0, W.jsx)(o, {
            className: `w-full justify-center`,
            color: `primary`,
            size: `detailAction`,
            disabled: e,
            loading: M,
            onClick: L,
            children: t,
          })),
          (n[18] = M),
          (n[19] = L),
          (n[20] = e),
          (n[21] = t),
          (n[22] = r))
        : (r = n[22]),
      r
    );
  }
  if (f === `shortcut`) {
    let e;
    n[23] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, W.jsx)(E, {})), (n[23] = e))
      : (e = n[23]);
    let t = !A || j,
      r;
    n[24] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((r = (0, W.jsx)(c, {
          id: `restricted.orbit.voiceCall.shortcut`,
          defaultMessage: `Call`,
          description: `Button starting a voice call with the dot from its profile`,
        })),
        (n[24] = r))
      : (r = n[24]);
    let i;
    return (
      n[25] !== j || n[26] !== M || n[27] !== V || n[28] !== L || n[29] !== t
        ? ((i = (0, W.jsx)(B, {
            mode: `shortcut`,
            icon: e,
            "aria-label": V,
            "aria-pressed": j,
            "aria-busy": M,
            disabled: t,
            loading: M,
            onClick: L,
            children: r,
          })),
          (n[25] = j),
          (n[26] = M),
          (n[27] = V),
          (n[28] = L),
          (n[29] = t),
          (n[30] = i))
        : (i = n[30]),
      i
    );
  }
  let G = !A || j,
    K;
  n[31] !== j || n[32] !== V || n[33] !== L || n[34] !== G
    ? ((K = {
        uniform: !0,
        "aria-label": V,
        "aria-pressed": j,
        disabled: G,
        onClick: L,
      }),
      (n[31] = j),
      (n[32] = V),
      (n[33] = L),
      (n[34] = G),
      (n[35] = K))
    : (K = n[35]);
  let q = K,
    J;
  n[36] !== q || n[37] !== j || n[38] !== f
    ? ((J =
        f === `floating`
          ? (0, W.jsx)(b, { ...q, children: (0, W.jsx)(a, { asset: s }) })
          : (0, W.jsx)(o, {
              color: j ? `secondary` : `ghost`,
              size: `toolbar`,
              ...q,
              children: (0, W.jsx)(E, {}),
            })),
      (n[36] = q),
      (n[37] = j),
      (n[38] = f),
      (n[39] = J))
    : (J = n[39]);
  let Y;
  return (
    n[40] !== V || n[41] !== J
      ? ((Y = (0, W.jsx)(g, { tooltipContent: V, children: J })),
        (n[40] = V),
        (n[41] = J),
        (n[42] = Y))
      : (Y = n[42]),
    Y
  );
}
function H(e) {
  let t = (0, U.c)(5),
    { conversationId: n } = e,
    r = v(D, n),
    i = v(L, n) ?? r,
    a;
  t[0] === i ? (a = t[1]) : ((a = A(i)), (t[0] = i), (t[1] = a));
  let o = !a,
    s;
  return (
    t[2] !== r || t[3] !== o
      ? ((s = (0, W.jsx)(c, {
          id: `restricted.orbit.voiceCall.setupWithName.dot`,
          defaultMessage: `Call {hasName, select, true {{name}} other {your dot}}`,
          description: `Primary action starting a voice call from contact setup. Use the dot's custom name when present; dot is the untranslated term for the user's agent.`,
          values: { name: r, hasName: o },
        })),
        (t[2] = r),
        (t[3] = o),
        (t[4] = s))
      : (s = t[4]),
    s
  );
}
var U, W;
function G() {
  return (G = e(() => {
    ((U = w()),
      S(),
      x(),
      l(),
      _(),
      u(),
      p(),
      T(),
      f(),
      O(),
      j(),
      i(),
      d(),
      n(),
      k(),
      z(),
      M(),
      F(),
      (W = y()));
  }))();
}
export { G as n, V as t };
//# sourceMappingURL=button-1704e7987154.js.map
