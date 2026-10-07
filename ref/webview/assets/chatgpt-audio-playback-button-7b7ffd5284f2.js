import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  FE as t,
  GJt as ee,
  Hcn as n,
  IE as r,
  KJt as i,
  ME as te,
  PE as a,
  QT as o,
  UPt as s,
  Ucn as c,
  XT as l,
  YPt as ne,
  _7t as re,
  cC as u,
  cfn as d,
  eln as f,
  f7t as p,
  m7t as ie,
  pC as m,
  sfn as h,
} from "./app-shared-122c56612a72.js";
import { Bn as g, Wn as _, zn as ae } from "./app-primary-1a9a7a89414a.js";
import { n as v, t as oe } from "./sound-on-117fb73ae3d7.js";
var y, b;
function x() {
  return (x = e(() => {
    (d(),
      (y = f()),
      (b = (e) =>
        (0, y.jsx)(`svg`, {
          width: 20,
          height: 20,
          viewBox: `0 0 20 20`,
          fill: `currentColor`,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: (0, y.jsx)(`path`, {
            fillRule: `evenodd`,
            clipRule: `evenodd`,
            d: `M10 2.08496C14.3713 2.08496 17.915 5.62867 17.915 10C17.915 14.3713 14.3713 17.915 10 17.915C5.62867 17.915 2.08496 14.3713 2.08496 10C2.08496 5.62867 5.62867 2.08496 10 2.08496ZM8.25 7.25C7.69772 7.25 7.25 7.69772 7.25 8.25V11.75C7.25 12.3023 7.69772 12.75 8.25 12.75H11.75C12.3023 12.75 12.75 12.3023 12.75 11.75V8.25C12.75 7.69772 12.3023 7.25 11.75 7.25H8.25Z`,
          }),
        })));
  }))();
}
function S(e) {
  let r = (0, C.c)(53),
    {
      className: i,
      buttonColor: a,
      buttonRadius: o,
      buttonSize: s,
      cacheAudio: c,
      children: d,
      errorMessage: f,
      disabled: p,
      hideWhenIdle: m,
      iconClassName: h,
      labels: g,
      menuItem: v,
      onError: y,
      onStatusChange: x,
      onTogglePlayback: S,
      playbackId: T,
      showTooltip: E,
      synthesizeAudio: D,
      visibleLabels: O,
    } = e,
    k = c !== void 0 && c,
    A = p !== void 0 && p,
    j = m !== void 0 && m,
    M = h === void 0 ? `icon-xs` : h,
    N = v !== void 0 && v,
    P = E === void 0 || E,
    F = ie(ee),
    I = re(ae, T);
  if (j && I === `idle`) return null;
  let L, R, z;
  if (r[0] !== M || r[1] !== g || r[2] !== I || r[3] !== O?.loading) {
    bb0: switch (I) {
      case `idle`: {
        let e;
        (r[7] === M
          ? (e = r[8])
          : ((e = (0, w.jsx)(oe, { className: M })), (r[7] = M), (r[8] = e)),
          (L = e),
          (R = g.play),
          (z = `play`));
        break bb0;
      }
      case `loading`: {
        let e;
        (r[9] === M
          ? (e = r[10])
          : ((e = (0, w.jsx)(t, { className: M })), (r[9] = M), (r[10] = e)),
          (L = e),
          (R = g.loading),
          (z = O?.loading == null ? `play` : `loading`));
        break bb0;
      }
      case `playing`: {
        let e;
        (r[11] === M
          ? (e = r[12])
          : ((e = (0, w.jsx)(b, { className: M })), (r[11] = M), (r[12] = e)),
          (L = e),
          (R = g.stop),
          (z = `stop`));
      }
    }
    ((r[0] = M),
      (r[1] = g),
      (r[2] = I),
      (r[3] = O?.loading),
      (r[4] = z),
      (r[5] = L),
      (r[6] = R));
  } else ((z = r[4]), (L = r[5]), (R = r[6]));
  let B;
  r[13] !== k ||
  r[14] !== f ||
  r[15] !== y ||
  r[16] !== x ||
  r[17] !== S ||
  r[18] !== T ||
  r[19] !== F ||
  r[20] !== D
    ? ((B = () => {
        (S?.(),
          D != null &&
            _(
              F,
              y == null
                ? {
                    cacheAudio: k,
                    errorMessage: f,
                    onStatusChange: x,
                    playbackId: T,
                    synthesizeAudio: D,
                  }
                : {
                    cacheAudio: k,
                    onError: (e, t) => {
                      (F.get(ne).danger(f, {
                        errorAnalytics: {
                          toastId: `useVoiceReadAloudAudio_onStreamingError`,
                        },
                      }),
                        y(e, t));
                    },
                    onStatusChange: x,
                    playbackId: T,
                    synthesizeAudio: D,
                  },
            ));
      }),
      (r[13] = k),
      (r[14] = f),
      (r[15] = y),
      (r[16] = x),
      (r[17] = S),
      (r[18] = T),
      (r[19] = F),
      (r[20] = D),
      (r[21] = B))
    : (B = r[21]);
  let V = B;
  if (N) {
    let e = A || I === `loading`,
      t;
    return (
      r[22] !== L || r[23] !== R || r[24] !== e || r[25] !== V
        ? ((t = (0, w.jsx)(u.Item, {
            disabled: e,
            leftIcon: L,
            onSelect: V,
            children: R,
          })),
          (r[22] = L),
          (r[23] = R),
          (r[24] = e),
          (r[25] = V),
          (r[26] = t))
        : (t = r[26]),
      t
    );
  }
  let H = I === `loading` || void 0,
    se = R,
    U = I === `playing`,
    W = a ?? (d == null && O == null ? `ghost` : `ghostActive`),
    G = d == null && O == null ? void 0 : `content`,
    K = A || I === `loading`,
    q = s ?? (d == null && O == null ? `icon` : `inline`),
    J;
  r[27] === M
    ? (J = r[28])
    : ((J = n(`inline-flex shrink-0 items-center justify-center`, M)),
      (r[27] = M),
      (r[28] = J));
  let Y;
  r[29] !== L || r[30] !== J
    ? ((Y = (0, w.jsx)(`span`, {
        "aria-hidden": `true`,
        className: J,
        children: L,
      })),
      (r[29] = L),
      (r[30] = J),
      (r[31] = Y))
    : (Y = r[31]);
  let X;
  r[32] !== z || r[33] !== O
    ? ((X =
        O == null
          ? null
          : (0, w.jsx)(`span`, {
              "aria-hidden": `true`,
              className: `grid`,
              children: [`play`, `loading`, `stop`].map((e) =>
                O[e] == null
                  ? null
                  : (0, w.jsx)(
                      `span`,
                      {
                        className: n(
                          `col-start-1 row-start-1`,
                          e !== z && `invisible`,
                        ),
                        children: O[e],
                      },
                      e,
                    ),
              ),
            })),
      (r[32] = z),
      (r[33] = O),
      (r[34] = X))
    : (X = r[34]);
  let Z;
  r[35] !== o ||
  r[36] !== d ||
  r[37] !== i ||
  r[38] !== R ||
  r[39] !== U ||
  r[40] !== W ||
  r[41] !== G ||
  r[42] !== K ||
  r[43] !== q ||
  r[44] !== Y ||
  r[45] !== X ||
  r[46] !== H ||
  r[47] !== V
    ? ((Z = (0, w.jsxs)(te, {
        "aria-busy": H,
        "aria-label": se,
        "aria-pressed": U,
        className: i,
        color: W,
        "data-turn-action-width": G,
        disabled: K,
        onClick: V,
        radius: o,
        size: q,
        children: [Y, d, X],
      })),
      (r[35] = o),
      (r[36] = d),
      (r[37] = i),
      (r[38] = R),
      (r[39] = U),
      (r[40] = W),
      (r[41] = G),
      (r[42] = K),
      (r[43] = q),
      (r[44] = Y),
      (r[45] = X),
      (r[46] = H),
      (r[47] = V),
      (r[48] = Z))
    : (Z = r[48]);
  let Q = Z,
    $;
  return (
    r[49] !== Q || r[50] !== R || r[51] !== P
      ? (($ = P ? (0, w.jsx)(l, { tooltipContent: R, children: Q }) : Q),
        (r[49] = Q),
        (r[50] = R),
        (r[51] = P),
        (r[52] = $))
      : ($ = r[52]),
    $
  );
}
var C, w;
function T() {
  return (T = e(() => {
    ((C = h()),
      c(),
      p(),
      a(),
      m(),
      r(),
      s(),
      o(),
      v(),
      x(),
      i(),
      g(),
      (w = f()));
  }))();
}
export { T as n, S as t };
//# sourceMappingURL=chatgpt-audio-playback-button-7b7ffd5284f2.js.map
