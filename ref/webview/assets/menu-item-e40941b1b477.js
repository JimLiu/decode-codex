import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  GJt as t,
  KF as n,
  KJt as r,
  Nin as i,
  Oin as a,
  Rin as o,
  WF as s,
  _7t as c,
  cC as l,
  cfn as u,
  eln as d,
  f7t as f,
  fz as p,
  ikt as m,
  m7t as h,
  mkt as g,
  pC as _,
  rz as v,
  sfn as y,
  y7t as b,
} from "./app-shared-122c56612a72.js";
import {
  HX as x,
  UX as S,
  VX as C,
  WX as w,
  c6 as T,
  d6 as E,
  dgn as D,
  fgn as O,
  ggn as k,
  l6 as A,
  mgn as j,
  pgn as M,
  s6 as N,
  u6 as P,
} from "./app-initial-69cd8dbddec5.js";
function F(e) {
  let r = (0, I.c)(44),
    { featureId: a, pinLabel: s, unpinLabel: u } = e,
    d = h(t),
    f = o(),
    g = b(m),
    _ = b(n),
    v = (0, L.useContext)(C),
    y = b(_ ? p : void 0),
    x = b(_ ? k : void 0),
    S = b(!_ && T),
    M;
  r[0] === S ? (M = r[1]) : ((M = { enabled: S }), (r[0] = S), (r[1] = M));
  let { data: P, isError: F, refetch: z } = c(A, g, M),
    B = c(N, g);
  if (_) {
    if (g == null || v == null) return null;
    let e, t, n, i, o;
    if (
      r[2] !== g ||
      r[3] !== v.availableDestinations ||
      r[4] !== a ||
      r[5] !== y ||
      r[6] !== x
    ) {
      o = Symbol.for(`react.early_return_sentinel`);
      bb0: {
        ({ exploreDestinations: t } = w(
          v.availableDestinations,
          y === `disabled`,
        ));
        let s;
        if (
          (r[12] === a
            ? (s = r[13])
            : ((s = (e) => {
                let { id: t } = e;
                return t === D[a];
              }),
              (r[12] = a),
              (r[13] = s)),
          (e = t.find(s)),
          e == null)
        ) {
          o = null;
          break bb0;
        }
        ((n = O({ accountId: g, eligibleDestinations: t, state: x })),
          (i = n.includes(e.id)));
      }
      ((r[2] = g),
        (r[3] = v.availableDestinations),
        (r[4] = a),
        (r[5] = y),
        (r[6] = x),
        (r[7] = e),
        (r[8] = t),
        (r[9] = n),
        (r[10] = i),
        (r[11] = o));
    } else ((e = r[7]), (t = r[8]), (n = r[9]), (i = r[10]), (o = r[11]));
    if (o !== Symbol.for(`react.early_return_sentinel`)) return o;
    let c = i,
      p = !c && n.length >= 8,
      m;
    r[14] !== p || r[15] !== f
      ? ((m = p
          ? f.formatMessage(
              {
                id: `sidebarCustomization.pinLimitReached`,
                defaultMessage: `Up to {limit} pins allowed`,
                description: `Explains why adding another pinned sidebar destination is unavailable when the pin limit has been reached`,
              },
              { limit: 8 },
            )
          : void 0),
        (r[14] = p),
        (r[15] = f),
        (r[16] = m))
      : (m = r[16]);
    let h;
    r[17] !== g || r[18] !== e || r[19] !== t || r[20] !== d
      ? ((h = () => {
          j(d, g, t, e);
        }),
        (r[17] = g),
        (r[18] = e),
        (r[19] = t),
        (r[20] = d),
        (r[21] = h))
      : (h = r[21]);
    let _ = c ? u : s,
      b;
    return (
      r[22] !== p || r[23] !== m || r[24] !== h || r[25] !== _
        ? ((b = (0, R.jsx)(l.Item, {
            disabled: p,
            tooltipText: m,
            onClick: h,
            children: _,
          })),
          (r[22] = p),
          (r[23] = m),
          (r[24] = h),
          (r[25] = _),
          (r[26] = b))
        : (b = r[26]),
      b
    );
  }
  if (!S || g == null) return null;
  let V;
  r[27] !== a || r[28] !== P
    ? ((V = P?.some((e) => e.item.id === a)),
      (r[27] = a),
      (r[28] = P),
      (r[29] = V))
    : (V = r[29]);
  let H = V,
    U = B || (!F && P == null),
    W;
  r[30] !== g ||
  r[31] !== a ||
  r[32] !== F ||
  r[33] !== H ||
  r[34] !== z ||
  r[35] !== d
    ? ((W = () => {
        F ? z() : E(d, g, a, !H);
      }),
      (r[30] = g),
      (r[31] = a),
      (r[32] = F),
      (r[33] = H),
      (r[34] = z),
      (r[35] = d),
      (r[36] = W))
    : (W = r[36]);
  let G;
  r[37] === F
    ? (G = r[38])
    : ((G =
        F &&
        (0, R.jsx)(i, {
          id: `sidebar.featurePins.retry`,
          defaultMessage: `Try again`,
          description: `Menu action to retry loading whether a feature is pinned in the sidebar`,
        })),
      (r[37] = F),
      (r[38] = G));
  let K = !F && (H ? u : s),
    q;
  return (
    r[39] !== U || r[40] !== W || r[41] !== G || r[42] !== K
      ? ((q = (0, R.jsxs)(l.Item, {
          disabled: U,
          onClick: W,
          children: [G, K],
        })),
        (r[39] = U),
        (r[40] = W),
        (r[41] = G),
        (r[42] = K),
        (r[43] = q))
      : (q = r[43]),
    q
  );
}
var I, L, R;
function z() {
  return (z = e(() => {
    ((I = y()),
      f(),
      (L = u()),
      a(),
      g(),
      _(),
      v(),
      r(),
      s(),
      S(),
      x(),
      M(),
      P(),
      (R = d()));
  }))();
}
export { z as n, F as t };
//# sourceMappingURL=menu-item-e40941b1b477.js.map
