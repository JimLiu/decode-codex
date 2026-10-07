import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  HE as n,
  KT as r,
  ME as i,
  Nin as a,
  Oin as o,
  PE as s,
  Qh as c,
  R7t as l,
  VE as u,
  Y5t as d,
  Y8 as f,
  ZRt as p,
  cOt as m,
  eg as h,
  eln as g,
  f7t as _,
  iOt as v,
  m7t as y,
  mDt as b,
  n7t as x,
  pDt as S,
  qT as C,
  sfn as w,
  vtt as T,
  y7t as E,
} from "./app-shared-122c56612a72.js";
import {
  $In as D,
  B0t as O,
  Bbn as k,
  CIt as A,
  Cbt as j,
  HIn as M,
  Mcn as N,
  SIt as P,
  Sbt as F,
  Ubn as I,
  Ucn as L,
  q0t as R,
  wIt as z,
  wbt as B,
} from "./app-initial-69cd8dbddec5.js";
import { n as V, r as H } from "./chatgpt_cme-e22df8417c88.js";
function U() {
  let e = (0, G.c)(8),
    n = y(M),
    r = j(),
    o = B(r, W),
    { data: s } = R(),
    c = E(q),
    { search: l } = x();
  if (C(`(width < 48rem)`) || !m(s?.plan_type) || !c || !o || b(l)) return null;
  let u;
  e[0] !== r || e[1] !== s?.id || e[2] !== n
    ? ((u = () => {
        let e = n.queryClient.getQueryData([`accounts`, `check`]);
        n.get(q) &&
          e?.account_ordering?.[0] === s?.id &&
          (z(n, n.get(P), [`cme`]), r.focus(), t(n, V, {}));
      }),
      (e[0] = r),
      (e[1] = s?.id),
      (e[2] = n),
      (e[3] = u))
    : (u = e[3]);
  let d = u,
    p,
    h;
  e[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((p = (0, K.jsx)(f, {})),
      (h = (0, K.jsx)(a, {
        id: `chatgpt.composer.connector_pill.cme.button.label`,
        defaultMessage: `Try Continuing Medical Education (CME)`,
        description: `Button below the new-chat composer in a clinician workspace. Selects the Continuing Medical Education tool without sending a message.`,
      })),
      (e[4] = p),
      (e[5] = h))
    : ((p = e[4]), (h = e[5]));
  let g;
  return (
    e[6] === d
      ? (g = e[7])
      : ((g = (0, K.jsx)(`div`, {
          className: `mt-11 flex justify-center max-md:hidden`,
          children: (0, K.jsxs)(i, {
            color: `outlineGhost`,
            radius: `full`,
            size: `large`,
            onClick: d,
            children: [p, h],
          }),
        })),
        (e[6] = d),
        (e[7] = g)),
    g
  );
}
function W(e) {
  return !e.hasText() && c.getState(e.view.state)?.active !== !0;
}
var G, K, q;
function J() {
  return (J = e(() => {
    ((G = w()),
      H(),
      _(),
      o(),
      d(),
      n(),
      L(),
      I(),
      A(),
      S(),
      O(),
      h(),
      F(),
      s(),
      T(),
      r(),
      p(),
      D(),
      v(),
      (K = g()),
      (q = l(
        M,
        ({ get: e }) =>
          e(u, { name: `chatgpt.cme` }).isCapable &&
          e(N, e(P)).length === 0 &&
          e(k).data?.some((e) => e.system_hint === `cme`) === !0,
      )));
  }))();
}
J();
export { U as CmeHomeEntryPoint };
//# sourceMappingURL=home-entry-point-c6ed8be99cf7.js.map
