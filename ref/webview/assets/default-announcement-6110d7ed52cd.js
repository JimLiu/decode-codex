import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  ADt as n,
  FDt as r,
  GJt as i,
  HMt as a,
  KJt as o,
  MDt as ee,
  Nin as s,
  Oin as c,
  WMt as l,
  Y5t as u,
  YMt as d,
  ZRt as f,
  eln as p,
  f7t as m,
  i7t as h,
  iOt as g,
  m7t as _,
  mkt as v,
  n7t as te,
  sMt as ne,
  sfn as y,
  ukt as re,
  y7t as b,
} from "./app-shared-122c56612a72.js";
import { YLn as x, nRn as S } from "./app-initial-69cd8dbddec5.js";
import {
  A as C,
  D as w,
  cb as T,
  k as E,
  lb as ie,
  ob as D,
  sb as O,
} from "./app-primary-1a9a7a89414a.js";
import { n as k, t as A } from "./actions-8e17a2020b24.js";
import { n as j, t as M } from "./modal-431ab587c3f8.js";
import {
  D as ae,
  E as oe,
  O as N,
  o as P,
} from "./chatgpt_tpp-f471c7c8ab7d.js";
import { r as F } from "./state-56fce5fd92b1.js";
import {
  a as I,
  i as L,
  n as R,
  o as z,
  r as B,
  t as V,
} from "./nux-prefetch-ac706d55bc76.js";
import { n as H, r as U } from "./sheep-kickoff-83bcda67ad4c.js";
import { c as W, u as G } from "./queries-64056a1ae58a.js";
function K(e) {
  let n = (0, q.c)(49),
    a = _(i),
    o = h(),
    { search: c } = te(),
    u = b(re),
    f = b(ee),
    p = l(`1625797156`),
    m = l(`3033586454`),
    g = l(`3857987738`),
    v;
  n[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((v = { disableExposureLog: !0 }), (n[0] = v))
    : (v = n[0]);
  let y = d(`2912878776`, v),
    x = d(`1139999823`),
    E;
  n[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((E = { disableExposureLog: !0 }), (n[1] = E))
    : (E = n[1]);
  let D = d(`2619337129`, E),
    k = u.status === `allowed` && `plan` in u ? u.plan : null,
    j;
  n[2] === k ? (j = n[3]) : ((j = T(k)), (n[2] = k), (n[3] = j));
  let N = j;
  if (!N) {
    let t;
    return (
      n[4] === e
        ? (t = n[5])
        : ((t = (0, J.jsx)(M, { ...e })), (n[4] = e), (n[5] = t)),
      t
    );
  }
  let F;
  n[6] !== y || n[7] !== k || n[8] !== p
    ? ((F = p && k !== ne.QUORUM && y.get(`enabled`, !1)),
      (n[6] = y),
      (n[7] = k),
      (n[8] = p),
      (n[9] = F))
    : (F = n[9]);
  let I = F,
    L = m || g,
    R;
  n[10] !== x ||
  n[11] !== D ||
  n[12] !== L ||
  n[13] !== g ||
  n[14] !== k ||
  n[15] !== I ||
  n[16] !== f
    ? ((R =
        I &&
        L &&
        T(k) &&
        !f &&
        (g || D.get(`version`, 3) !== 0) &&
        x.get(`direct_personalization`, !1)),
      (n[10] = x),
      (n[11] = D),
      (n[12] = L),
      (n[13] = g),
      (n[14] = k),
      (n[15] = I),
      (n[16] = f),
      (n[17] = R))
    : (R = n[17]);
  let H = R,
    W;
  if (H) {
    let e;
    (n[18] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, J.jsx)(s, {
          id: `chatgpt.tpp.nux_modal.setup_work.button.label`,
          defaultMessage: `Setup Work`,
          description: `Primary button in the Work-default announcement that starts Enterprise Work personalization`,
        })),
        (n[18] = e))
      : (e = n[18]),
      (W = e));
  } else (I || !L) && (W = e.beacon.action_items.find(le)?.text);
  let K;
  n[19] !== N || n[20] !== I
    ? ((K = N
        ? (0, J.jsx)(V, { beacon: !0, showWorkDefaultAnnouncement: I })
        : null),
      (n[19] = N),
      (n[20] = I),
      (n[21] = K))
    : (K = n[21]);
  let Y;
  n[22] === N
    ? (Y = n[23])
    : ((Y = (e) => {
        if (N)
          return e.type === `secondary`
            ? z.enterpriseSecondaryAction
            : z.enterprisePrimaryAction;
      }),
      (n[22] = N),
      (n[23] = Y));
  let X;
  n[24] !== y ||
  n[25] !== H ||
  n[26] !== o ||
  n[27] !== L ||
  n[28] !== k ||
  n[29] !== e ||
  n[30] !== a ||
  n[31] !== c ||
  n[32] !== I
    ? ((X = (n) =>
        n.type !== `primary` || !L
          ? e.getActionOverride?.(n)
          : async () => {
              if (
                I &&
                (e.analyticsContext?.suppressLifecycle !== !0 &&
                  t(a, oe, {
                    action:
                      ae.CHATGPT_TPP_WORK_MODE_NUX_ACTION_WORK_DEFAULT_CONTINUE_CLICKED,
                  }),
                !H)
              )
                return !0;
              if (
                (e.analyticsContext?.suppressLifecycle !== !0 &&
                  t(a, P, { source: `beacon` }),
                S(a, `work`),
                H &&
                  a.get(r).status === `allowed` &&
                  y.get(`flow_work_setup`, !1))
              ) {
                let e = a.get(ie);
                if (e == null) return !0;
                let t = await C(a).then(ce, se);
                if (!O(a, e)) return !0;
                if (t && a.get(r).status === `allowed` && a.get(w) === `flow`) {
                  let e = await U(a, {
                    flowId: `work_setup`,
                    search: c,
                    navigate: o,
                  });
                  if (e !== `legacy`) return e === `started`;
                }
              }
              return (T(k) && G(a, H), o(`/`), !0);
            }),
      (n[24] = y),
      (n[25] = H),
      (n[26] = o),
      (n[27] = L),
      (n[28] = k),
      (n[29] = e),
      (n[30] = a),
      (n[31] = c),
      (n[32] = I),
      (n[33] = X))
    : (X = n[33]);
  let Z;
  n[34] !== W || n[35] !== e || n[36] !== Y || n[37] !== X
    ? ((Z = (0, J.jsx)(A, {
        ...e,
        actionItems: e.beacon.action_items,
        onActionComplete: e.onResolve,
        useExternalBrowser: !0,
        variant: `workNux`,
        primaryActionLabel: W,
        getActionButtonClassName: Y,
        getActionOverride: X,
      })),
      (n[34] = W),
      (n[35] = e),
      (n[36] = Y),
      (n[37] = X),
      (n[38] = Z))
    : (Z = n[38]);
  let Q;
  n[39] !== N ||
  n[40] !== e.allowRemoteImages ||
  n[41] !== e.onDismiss ||
  n[42] !== e.onOpen ||
  n[43] !== I ||
  n[44] !== Z
    ? ((Q = (0, J.jsx)(B, {
        allowRemoteImages: e.allowRemoteImages,
        enterprisePresentation: N,
        showWorkDefaultAnnouncement: I,
        onClose: e.onDismiss,
        onOpen: e.onOpen,
        action: Z,
      })),
      (n[39] = N),
      (n[40] = e.allowRemoteImages),
      (n[41] = e.onDismiss),
      (n[42] = e.onOpen),
      (n[43] = I),
      (n[44] = Z),
      (n[45] = Q))
    : (Q = n[45]);
  let $;
  return (
    n[46] !== K || n[47] !== Q
      ? (($ = (0, J.jsxs)(J.Fragment, { children: [K, Q] })),
        (n[46] = K),
        (n[47] = Q),
        (n[48] = $))
      : ($ = n[48]),
    $
  );
}
function se() {
  return !1;
}
function ce() {
  return !0;
}
function le(e) {
  return e.type === `primary`;
}
var q, J;
function Y() {
  return (Y = e(() => {
    ((q = y()),
      N(),
      m(),
      c(),
      u(),
      v(),
      n(),
      k(),
      j(),
      x(),
      E(),
      D(),
      f(),
      o(),
      a(),
      g(),
      L(),
      H(),
      F(),
      W(),
      R(),
      I(),
      (J = p()));
  }))();
}
Y();
export { K as WorkDefaultAnnouncementModal };
//# sourceMappingURL=default-announcement-6110d7ed52cd.js.map
