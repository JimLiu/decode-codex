import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  CE as t,
  GJt as n,
  KJt as r,
  LE as i,
  ME as a,
  Nin as o,
  Oin as s,
  PE as c,
  QT as l,
  RE as u,
  Rin as d,
  SE as f,
  UPt as p,
  XT as m,
  YPt as h,
  _7t as g,
  aS as _,
  bs as v,
  cfn as y,
  cft as b,
  eln as x,
  f7t as S,
  gC as C,
  m7t as w,
  mC as T,
  oS as E,
  oft as D,
  pft as O,
  rS as k,
  sfn as A,
  t8 as j,
  tS as M,
  vtt as N,
  y7t as P,
  ys as F,
} from "./app-shared-122c56612a72.js";
import { LKt as I, PKt as L } from "./app-initial-69cd8dbddec5.js";
function R(e) {
  let t = (0, z.c)(45),
    { side: r } = e,
    s = w(n),
    c = d(),
    l = (0, B.useId)(),
    u = (0, B.useId)(),
    { data: p } = P(D),
    y = P(O),
    b = g(L, `composer.submitInBackground`),
    x = p?.workQuickSendByDefault === !0,
    S;
  t[0] === c
    ? (S = t[1])
    : ((S = c.formatMessage({
        id: `lighthouseHome.quickSend.settings`,
        defaultMessage: `Quick send settings`,
        description: `Tooltip and accessible name of the button that opens the saved background-send preference in the Work home composer footer.`,
      })),
      (t[0] = c),
      (t[1] = S));
  let C = S,
    E = x ? `composerSmLabel` : `composerSm`,
    A;
  t[2] === x
    ? (A = t[3])
    : ((A = x
        ? (0, V.jsxs)(V.Fragment, {
            children: [
              (0, V.jsx)(i, { asset: v }),
              (0, V.jsx)(o, {
                id: `lighthouseHome.quickSend.button`,
                defaultMessage: `Quick send`,
                description: `Compact label in the Work home composer footer when background sending is enabled. Opens the sending preference.`,
              }),
            ],
          })
        : (0, V.jsx)(j, {})),
      (t[2] = x),
      (t[3] = A));
  let N;
  t[4] !== E || t[5] !== A || t[6] !== C
    ? ((N = (0, V.jsx)(_, {
        asChild: !0,
        children: (0, V.jsx)(a, {
          "aria-label": C,
          color: `ghostSecondary`,
          size: E,
          children: A,
        }),
      })),
      (t[4] = E),
      (t[5] = A),
      (t[6] = C),
      (t[7] = N))
    : (N = t[7]);
  let F;
  t[8] !== N || t[9] !== C
    ? ((F = (0, V.jsx)(m, {
        cloneCustomTrigger: !0,
        tooltipContent: C,
        children: N,
      })),
      (t[8] = N),
      (t[9] = C),
      (t[10] = F))
    : (F = t[10]);
  let I;
  t[11] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((I = (0, V.jsx)(o, {
        id: `lighthouseHome.quickSend.label`,
        defaultMessage: `Quick send`,
        description: `Switch label. When enabled, normal sends start new Work tasks in the background without leaving Work home.`,
      })),
      (t[11] = I))
    : (I = t[11]);
  let R;
  t[12] === l
    ? (R = t[13])
    : ((R = (0, V.jsx)(`span`, {
        id: l,
        className: `text-sm text-default`,
        children: I,
      })),
      (t[12] = l),
      (t[13] = R));
  let H;
  t[14] === b
    ? (H = t[15])
    : ((H =
        b == null
          ? null
          : (0, V.jsx)(f, { className: `text-tertiary`, keysLabel: b })),
      (t[14] = b),
      (t[15] = H));
  let U;
  t[16] !== R || t[17] !== H
    ? ((U = (0, V.jsxs)(`div`, {
        className: `flex min-w-0 items-center gap-2`,
        children: [R, H],
      })),
      (t[16] = R),
      (t[17] = H),
      (t[18] = U))
    : (U = t[18]);
  let W = p == null || y.isPending,
    G;
  t[19] !== c || t[20] !== y || t[21] !== s
    ? ((G = (e) =>
        y.mutate(e, {
          onError: () => {
            s.get(h).warning(
              c.formatMessage({
                id: `lighthouseHome.quickSend.saveError`,
                defaultMessage: `Couldn't update Quick send. Please try again`,
                description: `Error toast when saving the Work home background-send preference fails.`,
              }),
            );
          },
        })),
      (t[19] = c),
      (t[20] = y),
      (t[21] = s),
      (t[22] = G))
    : (G = t[22]);
  let K;
  t[23] !== u || t[24] !== x || t[25] !== l || t[26] !== W || t[27] !== G
    ? ((K = (0, V.jsx)(T, {
        "aria-describedby": u,
        "aria-labelledby": l,
        checked: x,
        disabled: W,
        onChange: G,
        size: `sm`,
      })),
      (t[23] = u),
      (t[24] = x),
      (t[25] = l),
      (t[26] = W),
      (t[27] = G),
      (t[28] = K))
    : (K = t[28]);
  let q;
  t[29] !== K || t[30] !== U
    ? ((q = (0, V.jsxs)(`div`, {
        className: `flex items-center justify-between gap-3`,
        children: [U, K],
      })),
      (t[29] = K),
      (t[30] = U),
      (t[31] = q))
    : (q = t[31]);
  let J;
  t[32] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((J = (0, V.jsx)(o, {
        id: `lighthouseHome.quickSend.description`,
        defaultMessage: `Send in the background. Stay on this page.`,
        description: `Explains that new tasks start without leaving Work home when Quick send is enabled.`,
      })),
      (t[32] = J))
    : (J = t[32]);
  let Y;
  t[33] === u
    ? (Y = t[34])
    : ((Y = (0, V.jsx)(`span`, {
        id: u,
        className: `text-xs text-secondary`,
        children: J,
      })),
      (t[33] = u),
      (t[34] = Y));
  let X;
  t[35] !== q || t[36] !== Y
    ? ((X = (0, V.jsxs)(`div`, {
        className: `flex flex-col gap-1 p-2`,
        children: [q, Y],
      })),
      (t[35] = q),
      (t[36] = Y),
      (t[37] = X))
    : (X = t[37]);
  let Z;
  t[38] !== l || t[39] !== r || t[40] !== X
    ? ((Z = (0, V.jsx)(k, {
        align: `end`,
        "aria-labelledby": l,
        side: r,
        size: `menuWide`,
        children: X,
      })),
      (t[38] = l),
      (t[39] = r),
      (t[40] = X),
      (t[41] = Z))
    : (Z = t[41]);
  let Q;
  return (
    t[42] !== Z || t[43] !== F
      ? ((Q = (0, V.jsxs)(M, { children: [F, Z] })),
        (t[42] = Z),
        (t[43] = F),
        (t[44] = Q))
      : (Q = t[44]),
    Q
  );
}
var z, B, V;
function H() {
  return (H = e(() => {
    ((z = A()),
      F(),
      S(),
      (B = y()),
      s(),
      b(),
      I(),
      c(),
      u(),
      N(),
      t(),
      E(),
      p(),
      C(),
      l(),
      r(),
      (V = x()));
  }))();
}
H();
export { R as LighthouseQuickSendSettings };
//# sourceMappingURL=quick-send-settings-69a321b71a35.js.map
