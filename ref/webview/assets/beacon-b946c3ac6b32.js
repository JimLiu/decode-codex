import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  GJt as t,
  KJt as n,
  KT as r,
  Nin as i,
  Oin as a,
  Qcn as o,
  Y5t as s,
  cfn as c,
  eln as l,
  f7t as u,
  ikt as d,
  m7t as ee,
  mDt as te,
  mkt as f,
  n7t as ne,
  pDt as p,
  qT as re,
  sfn as m,
  y7t as ie,
} from "./app-shared-122c56612a72.js";
import {
  CV as ae,
  MX as h,
  NX as g,
  OFt as _,
  PX as v,
  SB as y,
  SV as b,
  TZt as x,
  aFt as S,
  bV as oe,
  iFt as C,
  kFt as se,
  mln as w,
  nh as ce,
  rh as T,
  vV as le,
  vln as ue,
  wZt as E,
  xB as de,
  xV as fe,
  yV as D,
} from "./app-initial-69cd8dbddec5.js";
import {
  By as pe,
  Uy as O,
  Vy as me,
  Wy as he,
} from "./app-primary-1a9a7a89414a.js";
function k(e) {
  let n = (0, A.c)(68),
    {
      accountId: r,
      analyticsContext: a,
      beacon: o,
      isPreview: s,
      onActionComplete: c,
      onDismiss: l,
    } = e,
    u;
  n[0] === a
    ? (u = n[1])
    : ((u =
        a === void 0
          ? {
              placement: `homepage`,
              productExperience: `chat`,
              treatment: `tooltip`,
            }
          : a),
      (n[0] = a),
      (n[1] = u));
  let f = u,
    p = s !== void 0 && s,
    m = ee(t),
    g = ue(),
    _ = ne(),
    y = re(`(min-width: 768px)`),
    b = (0, j.useId)(),
    [C, w] = (0, j.useState)(!1),
    T = ie(ae),
    E;
  n[2] !== T || n[3] !== C || n[4] !== p || n[5] !== _
    ? ((E = !C && (p || (!te(_.search) && T.some(ve)))),
      (n[2] = T),
      (n[3] = C),
      (n[4] = p),
      (n[5] = _),
      (n[6] = E))
    : (E = n[6]);
  let D = E,
    [O, k] = (0, j.useState)(null),
    P = (0, j.useSyncExternalStore)(v, h, h),
    F;
  n[7] !== r ||
  n[8] !== f ||
  n[9] !== o ||
  n[10] !== D ||
  n[11] !== p ||
  n[12] !== m
    ? ((F = () => {
        !p &&
          D &&
          m.get(d) === r &&
          he(m, r, o) &&
          S(m, { beacon: o, action: `impression`, ...f });
      }),
      (n[7] = r),
      (n[8] = f),
      (n[9] = o),
      (n[10] = D),
      (n[11] = p),
      (n[12] = m),
      (n[13] = F))
    : (F = n[13]);
  let I = (0, j.useEffectEvent)(F),
    L,
    R;
  (n[14] !== P || n[15] !== D
    ? ((L = () => {
        if (!D) return;
        let e = new Set(),
          t = new IntersectionObserver(
            (t) => {
              for (let n of t)
                n.target instanceof HTMLElement &&
                  (n.isIntersecting && n.intersectionRatio >= 0.5
                    ? e.add(n.target)
                    : e.delete(n.target));
              let n = Array.from(e).find(_e) ?? null;
              k(n);
            },
            { threshold: 0.5 },
          );
        for (let e of P) t.observe(e);
        return () => {
          t.disconnect();
        };
      }),
      (R = [P, D]),
      (n[14] = P),
      (n[15] = D),
      (n[16] = L),
      (n[17] = R))
    : ((L = n[16]), (R = n[17])),
    (0, j.useEffect)(L, R));
  let z;
  n[18] !== O || n[19] !== D || n[20] !== I
    ? ((z = () => {
        if (!D || O == null) return;
        let e = requestAnimationFrame(() => {
          e = requestAnimationFrame(() => I());
        });
        return () => cancelAnimationFrame(e);
      }),
      (n[18] = O),
      (n[19] = D),
      (n[20] = I),
      (n[21] = z))
    : (z = n[21]);
  let B;
  (n[22] !== O || n[23] !== D
    ? ((B = [O, D]), (n[22] = O), (n[23] = D), (n[24] = B))
    : (B = n[24]),
    (0, j.useEffect)(z, B));
  let V;
  n[25] !== r ||
  n[26] !== f ||
  n[27] !== o ||
  n[28] !== C ||
  n[29] !== p ||
  n[30] !== c ||
  n[31] !== m
    ? ((V = () => {
        if (C || m.get(d) !== r) return null;
        let e = o.action_items[0];
        if (e?.action_v2.action_enum !== `open_local_url`) return null;
        if ((w(!0), !p)) {
          let t = le(m, r);
          (m.set(oe, t),
            fe(m, t, `entrypoint`),
            S(m, {
              beacon: o,
              action: `click`,
              actionId: e.id,
              destinationAction: `open_local_url`,
              ...f,
            }),
            se({
              beacon: o,
              eventType: `click`,
              eventCtaId: e.id,
              accountId: r,
            }),
            pe(m, r, o));
        }
        return (c?.(e), e.action_v2.web_url);
      }),
      (n[25] = r),
      (n[26] = f),
      (n[27] = o),
      (n[28] = C),
      (n[29] = p),
      (n[30] = c),
      (n[31] = m),
      (n[32] = V))
    : (V = n[32]);
  let H = (0, j.useEffectEvent)(V),
    U;
  n[33] !== O || n[34] !== D || n[35] !== H || n[36] !== m || n[37] !== b
    ? ((U = () => {
        if (O == null || !D) return;
        let e = { activate: () => H() };
        m.set(x, e);
        let t = O.getAttribute(`aria-describedby`);
        return (
          O.setAttribute(`aria-describedby`, [t, b].filter(Boolean).join(` `)),
          () => {
            (m.get(x) === e && m.set(x, null),
              t == null
                ? O.removeAttribute(`aria-describedby`)
                : O.setAttribute(`aria-describedby`, t));
          }
        );
      }),
      (n[33] = O),
      (n[34] = D),
      (n[35] = H),
      (n[36] = m),
      (n[37] = b),
      (n[38] = U))
    : (U = n[38]);
  let W;
  if (
    (n[39] !== O || n[40] !== D || n[41] !== m || n[42] !== b
      ? ((W = [O, D, m, b]),
        (n[39] = O),
        (n[40] = D),
        (n[41] = m),
        (n[42] = b),
        (n[43] = W))
      : (W = n[43]),
    (0, j.useEffect)(U, W),
    !D || O == null || !O.isConnected)
  )
    return null;
  let G;
  n[44] !== r ||
  n[45] !== f ||
  n[46] !== o ||
  n[47] !== C ||
  n[48] !== p ||
  n[49] !== l ||
  n[50] !== m
    ? ((G = () => {
        C ||
          m.get(d) !== r ||
          (w(!0),
          p || (S(m, { beacon: o, action: `dismiss`, ...f }), me(m, r, o)),
          l?.());
      }),
      (n[44] = r),
      (n[45] = f),
      (n[46] = o),
      (n[47] = C),
      (n[48] = p),
      (n[49] = l),
      (n[50] = m),
      (n[51] = G))
    : (G = n[51]);
  let K = G,
    q;
  n[52] !== O || n[53] !== T
    ? ((q =
        O.hasAttribute(`data-library-onboarding-logo-anchor`) &&
        (0, M.createPortal)((0, N.jsx)(de, { providers: T.map(ge) }), O)),
      (n[52] = O),
      (n[53] = T),
      (n[54] = q))
    : (q = n[54]);
  let J = y ? `center` : `start`,
    Y = y ? `end` : `bottom`,
    X;
  n[55] === g
    ? (X = n[56])
    : ((X = g
        ? (0, N.jsx)(i, {
            id: `libraryOnboarding.beacon.title.space`,
            defaultMessage: `Find files from your apps in Space`,
            description: `Title of the coachmark pointing to Space, where users can find files from connected storage apps. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
          })
        : (0, N.jsx)(i, {
            id: `libraryOnboarding.beacon.title`,
            defaultMessage: `Find files from your apps in Library`,
            description: `Title of the coachmark pointing to Library, where users can find files from connected storage apps`,
          })),
      (n[55] = g),
      (n[56] = X));
  let Z;
  n[57] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Z = (0, N.jsx)(i, {
        id: `libraryOnboarding.beacon.description`,
        defaultMessage: `Open files from your connected apps`,
        description: `Description of the Library connected-apps coachmark`,
      })),
      (n[57] = Z))
    : (Z = n[57]);
  let Q;
  n[58] !== O ||
  n[59] !== K ||
  n[60] !== J ||
  n[61] !== Y ||
  n[62] !== X ||
  n[63] !== b
    ? ((Q = (0, N.jsx)(ce, {
        id: b,
        align: J,
        anchor: O,
        onDismiss: K,
        side: Y,
        size: `wide`,
        title: X,
        body: Z,
      })),
      (n[58] = O),
      (n[59] = K),
      (n[60] = J),
      (n[61] = Y),
      (n[62] = X),
      (n[63] = b),
      (n[64] = Q))
    : (Q = n[64]);
  let $;
  return (
    n[65] !== q || n[66] !== Q
      ? (($ = (0, N.jsxs)(N.Fragment, { children: [q, Q] })),
        (n[65] = q),
        (n[66] = Q),
        (n[67] = $))
      : ($ = n[67]),
    $
  );
}
function ge(e) {
  let { provider: t } = e;
  return t;
}
function _e(e) {
  return e.isConnected;
}
function ve(e) {
  let { state: t } = e;
  return t === `connected` || t === `connectable` || t === `reconnectable`;
}
var A, j, M, N;
function P() {
  return (P = e(() => {
    ((A = m()),
      u(),
      (j = c()),
      (M = o()),
      a(),
      s(),
      f(),
      _(),
      C(),
      T(),
      p(),
      O(),
      r(),
      w(),
      n(),
      g(),
      y(),
      b(),
      E(),
      D(),
      (N = l()));
  }))();
}
P();
export { k as LibraryOnboardingBeacon };
//# sourceMappingURL=beacon-b946c3ac6b32.js.map
