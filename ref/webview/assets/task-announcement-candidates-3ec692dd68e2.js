import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  GJt as t,
  HMt as n,
  IG as r,
  KJt as i,
  Nin as a,
  Oin as o,
  PG as s,
  WMt as c,
  _7t as l,
  cfn as u,
  eln as d,
  f7t as f,
  m7t as p,
  sfn as m,
} from "./app-shared-122c56612a72.js";
import {
  Czt as h,
  FBt as ee,
  NBt as g,
  Szt as _,
  Tzt as v,
  _Ht as y,
  bzt as b,
  gHt as x,
  i_n as S,
  nZt as C,
  n_n as w,
  oHt as T,
  tZt as E,
  wzt as D,
} from "./app-initial-69cd8dbddec5.js";
import {
  Cy as O,
  Sy as k,
  _g as A,
  by as j,
  fg as M,
  gg as te,
  mg as ne,
  og as re,
  pg as ie,
  sg as ae,
  xy as N,
} from "./app-primary-1a9a7a89414a.js";
import { n as oe, t as P } from "./workspace-renewal-payment-d17da5ff2ad7.js";
import { n as F, r as I, t as L } from "./state-ad95ae934717.js";
function R(e) {
  let n = (0, z.c)(54),
    { conversationId: i, turnId: a, suppressed: o } = e,
    s = c(o !== void 0 && o ? !1 : `3410379651`),
    u = p(t),
    { hostId: d } = l(S, i),
    f = r(d),
    { modelSettings: m, setModelAndReasoningEffortForNextTurn: g } = _(i),
    v = m.model,
    b;
  n[0] === v ? (b = n[1]) : ((b = new Set([v])), (n[0] = v), (n[1] = b));
  let x = s && f?.authMethod === `chatgpt`,
    C;
  n[2] !== d || n[3] !== b || n[4] !== x
    ? ((C = { additionalAvailableModels: b, enabled: x, hostId: d }),
      (n[2] = d),
      (n[3] = b),
      (n[4] = x),
      (n[5] = C))
    : (C = n[5]);
  let { data: w } = ee(C),
    E = l(ie, v),
    O = l(ne, v),
    [k, j] = (0, B.useState)(!1),
    [M, ae] = (0, B.useState)(null),
    [N, oe] = (0, B.useState)(ce),
    P,
    F,
    I,
    L,
    R,
    V,
    H;
  n[6] !== v ||
  n[7] !== M ||
  n[8] !== w ||
  n[9] !== m.reasoningEffort ||
  n[10] !== N
    ? ((P = h(w?.models, v)),
      (R = P?.upgradeInfo?.retirementAt ?? null),
      (V = R == null ? null : R * 1e3),
      (I = V != null && V <= N),
      (F = M?.model === v && M.wasRetired === I),
      (L = P?.upgradeInfo == null ? void 0 : h(w?.models, P.upgradeInfo.model)),
      (H = D({
        userSavedModelString: L?.model ?? null,
        userSavedReasoningEffort: m.reasoningEffort,
        listModelsData: w,
      })),
      (n[6] = v),
      (n[7] = M),
      (n[8] = w),
      (n[9] = m.reasoningEffort),
      (n[10] = N),
      (n[11] = P),
      (n[12] = F),
      (n[13] = I),
      (n[14] = L),
      (n[15] = R),
      (n[16] = V),
      (n[17] = H))
    : ((P = n[11]),
      (F = n[12]),
      (I = n[13]),
      (L = n[14]),
      (R = n[15]),
      (V = n[16]),
      (H = n[17]));
  let U = H.reasoningEffort,
    W;
  (n[18] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((W = () => {
        oe(Date.now());
      }),
      (n[18] = W))
    : (W = n[18]),
    y(W, V != null && !I ? Math.min(V - N, 2147483647) : null));
  let G =
      s &&
      f?.authMethod === `chatgpt` &&
      !m.isLoading &&
      (E === `switched` || I) &&
      L != null &&
      L.model !== v &&
      !F
        ? v
        : null,
    K;
  n[19] !== i ||
  n[20] !== v ||
  n[21] !== P ||
  n[22] !== I ||
  n[23] !== L ||
  n[24] !== U ||
  n[25] !== R ||
  n[26] !== u ||
  n[27] !== g ||
  n[28] !== a
    ? ((K = () => {
        L != null &&
          g(L.model, U)
            .then(() => {
              (I && A(u, v, `switched`),
                a != null &&
                  P != null &&
                  te(u, {
                    conversationId: i,
                    replacementModelName: T(L.displayName),
                    retiringModelName: T(P.displayName),
                    turnId: a,
                    wasRetired: R == null || I,
                  }));
            })
            .catch(() => {
              ae({ model: v, wasRetired: I });
            });
      }),
      (n[19] = i),
      (n[20] = v),
      (n[21] = P),
      (n[22] = I),
      (n[23] = L),
      (n[24] = U),
      (n[25] = R),
      (n[26] = u),
      (n[27] = g),
      (n[28] = a),
      (n[29] = K))
    : (K = n[29]);
  let q = (0, B.useEffectEvent)(K),
    J;
  n[30] !== G || n[31] !== q
    ? ((J = () => {
        G != null && q();
      }),
      (n[30] = G),
      (n[31] = q),
      (n[32] = J))
    : (J = n[32]);
  let Y;
  if (
    (n[33] === G ? (Y = n[34]) : ((Y = [G]), (n[33] = G), (n[34] = Y)),
    (0, B.useEffect)(J, Y),
    !s ||
      f?.authMethod !== `chatgpt` ||
      m.isLoading ||
      P == null ||
      L == null ||
      L.model === v ||
      (!I && (E === `dismissed` || (E === `override` && O))) ||
      ((E === `switched` || I) && !F))
  )
    return null;
  let X;
  n[35] !== v || n[36] !== u
    ? ((X = () => {
        A(u, v, `dismissed`);
      }),
      (n[35] = v),
      (n[36] = u),
      (n[37] = X))
    : (X = n[37]);
  let Z;
  n[38] !== v || n[39] !== L.model || n[40] !== U || n[41] !== u || n[42] !== g
    ? ((Z = () => {
        (j(!0),
          g(L.model, U)
            .then(() => {
              A(u, v, `switched`);
            })
            .catch(se)
            .finally(() => {
              j(!1);
            }));
      }),
      (n[38] = v),
      (n[39] = L.model),
      (n[40] = U),
      (n[41] = u),
      (n[42] = g),
      (n[43] = Z))
    : (Z = n[43]);
  let Q;
  n[44] === L.displayName
    ? (Q = n[45])
    : ((Q = T(L.displayName)), (n[44] = L.displayName), (n[45] = Q));
  let $;
  return (
    n[46] !== P ||
    n[47] !== I ||
    n[48] !== k ||
    n[49] !== R ||
    n[50] !== X ||
    n[51] !== Z ||
    n[52] !== Q
      ? (($ = (0, le.jsx)(re, {
          currentModel: P,
          hasRetired: I,
          isSwitching: k,
          onDismiss: X,
          onSwitch: Z,
          replacementModel: Q,
          retirementAt: R,
        })),
        (n[46] = P),
        (n[47] = I),
        (n[48] = k),
        (n[49] = R),
        (n[50] = X),
        (n[51] = Z),
        (n[52] = Q),
        (n[53] = $))
      : ($ = n[53]),
    $
  );
}
function se() {}
function ce() {
  return Date.now();
}
var z, B, le;
function V() {
  return (V = e(() => {
    ((z = m()),
      f(),
      (B = u()),
      s(),
      ae(),
      M(),
      b(),
      w(),
      g(),
      i(),
      n(),
      v(),
      x(),
      (le = d()));
  }))();
}
function H(e) {
  let n = (0, G.c)(27),
    { conversationId: r, hostId: i } = e,
    o;
  n[0] !== r || n[1] !== i
    ? ((o = { conversationId: r, hostId: i }),
      (n[0] = r),
      (n[1] = i),
      (n[2] = o))
    : (o = n[2]);
  let s = l(I, o),
    c = p(t),
    { modelSettings: u, setModelAndReasoningEffort: d } = _(r),
    f;
  n[3] === u.model
    ? (f = n[4])
    : ((f = new Set([u.model])), (n[3] = u.model), (n[4] = f));
  let m;
  n[5] !== i || n[6] !== f
    ? ((m = { hostId: i, additionalAvailableModels: f }),
      (n[5] = i),
      (n[6] = f),
      (n[7] = m))
    : (m = n[7]);
  let { data: h } = ee(m),
    [g, v] = (0, K.useState)(!1),
    y;
  n[8] === c
    ? (y = n[9])
    : ((y = () => {
        c.set(F, W);
      }),
      (n[8] = c),
      (n[9] = y));
  let b = y;
  if (
    s == null ||
    u.isLoading ||
    u.reasoningEffort == null ||
    [`none`, `minimal`, `low`].includes(u.reasoningEffort) ||
    !h?.models
      .find((e) => {
        let { model: t } = e;
        return t === u.model;
      })
      ?.supportedReasoningEfforts.some(U)
  )
    return null;
  let x;
  n[10] !== c || n[11] !== s
    ? ((x = (e) => {
        e != null &&
          c.set(F, (e) =>
            e == null || e.lastSessionId === s
              ? e
              : { ...e, impressions: e.impressions + 1, lastSessionId: s },
          );
      }),
      (n[10] = c),
      (n[11] = s),
      (n[12] = x))
    : (x = n[12]);
  let S, C, w;
  n[13] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((S = (0, q.jsx)(a, {
        id: `realtimeVoice.reasoningNotice.description`,
        defaultMessage: `Switch to Light for faster Voice replies`,
        description: `Voice chat notice recommending lower reasoning for faster spoken replies`,
      })),
      (C = (0, q.jsx)(a, {
        id: `realtimeVoice.reasoningNotice.useLight`,
        defaultMessage: `Use Light`,
        description: `Button that changes the current Voice task to Light reasoning`,
      })),
      (w = (0, q.jsx)(a, {
        id: `realtimeVoice.reasoningNotice.dismiss`,
        defaultMessage: `Got it`,
        description: `Button that permanently dismisses the Voice reasoning notice`,
      })),
      (n[13] = S),
      (n[14] = C),
      (n[15] = w))
    : ((S = n[13]), (C = n[14]), (w = n[15]));
  let T;
  n[16] !== b || n[17] !== u.model || n[18] !== d
    ? ((T = () => {
        (v(!0),
          d(u.model, `low`).then((e) => {
            (e && b(), v(!1));
          }));
      }),
      (n[16] = b),
      (n[17] = u.model),
      (n[18] = d),
      (n[19] = T))
    : (T = n[19]);
  let D;
  n[20] !== b || n[21] !== g || n[22] !== T
    ? ((D = (0, q.jsx)(`div`, {
        className: `select-none`,
        "data-realtime-voice-reasoning-notice": !0,
        children: (0, q.jsx)(E, {
          density: `compact`,
          layout: `inline`,
          content: S,
          primaryCtaText: C,
          secondaryCtaText: w,
          isPrimaryCtaDisabled: g,
          onPrimaryCtaClick: T,
          onSecondaryCtaClick: b,
        }),
      })),
      (n[20] = b),
      (n[21] = g),
      (n[22] = T),
      (n[23] = D))
    : (D = n[23]);
  let O;
  return (
    n[24] !== D || n[25] !== x
      ? ((O = (0, q.jsx)(`div`, { ref: x, children: D })),
        (n[24] = D),
        (n[25] = x),
        (n[26] = O))
      : (O = n[26]),
    O
  );
}
function U(e) {
  let { reasoningEffort: t } = e;
  return t === `low`;
}
function W(e) {
  return e == null ? e : { ...e, dismissed: !0 };
}
var G, K, q;
function J() {
  return (J = e(() => {
    ((G = m()), f(), (K = u()), o(), C(), b(), g(), L(), i(), (q = d()));
  }))();
}
function Y(e) {
  let t = (0, Q.c)(17),
    { conversationId: n, hostId: r, turnId: i, candidates: a } = e,
    o;
  t[0] === a ? (o = t[1]) : ((o = a.some(Z)), (t[0] = a), (t[1] = o));
  let s;
  t[2] !== n || t[3] !== o || t[4] !== i
    ? ((s = { conversationId: n, turnId: i, suppressed: o }),
      (t[2] = n),
      (t[3] = o),
      (t[4] = i),
      (t[5] = s))
    : (s = t[5]);
  let c = R(s),
    l;
  t[6] !== n || t[7] !== r
    ? ((l = { conversationId: n, hostId: r }),
      (t[6] = n),
      (t[7] = r),
      (t[8] = l))
    : (l = t[8]);
  let u = H(l),
    d;
  t[9] === c
    ? (d = t[10])
    : ((d = k(`model-upgrade`, c)), (t[9] = c), (t[10] = d));
  let f;
  t[11] === u
    ? (f = t[12])
    : ((f = k(`voice-reasoning`, u)), (t[11] = u), (t[12] = f));
  let p;
  return (
    t[13] !== a || t[14] !== d || t[15] !== f
      ? ((p = (0, $.jsx)(P, { entries: [...a, d, f], renderSlot: X })),
        (t[13] = a),
        (t[14] = d),
        (t[15] = f),
        (t[16] = p))
      : (p = t[16]),
    p
  );
}
function X(e) {
  return (0, $.jsx)(j, { area: `task`, candidates: e });
}
function Z(e) {
  return (
    (e.id === `cyber-safety` || e.id === `misalignment-policy`) && e.isEligible
  );
}
var Q, $;
function ue() {
  return (ue = e(() => {
    ((Q = m()), V(), J(), oe(), O(), N(), ($ = d()));
  }))();
}
ue();
export { Y as TaskAnnouncementCandidates };
//# sourceMappingURL=task-announcement-candidates-3ec692dd68e2.js.map
