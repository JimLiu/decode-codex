import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  GJt as n,
  HMt as r,
  KJt as i,
  KT as a,
  Oin as o,
  PE as s,
  Rin as c,
  VMt as l,
  WMt as u,
  Y5t as d,
  YMt as f,
  ZRt as p,
  _7t as m,
  cfn as h,
  dYt as g,
  eln as _,
  f7t as v,
  fOt as y,
  i7t as b,
  iOt as x,
  lkt as S,
  m7t as C,
  mkt as w,
  okt as ee,
  qMt as te,
  qT as ne,
  sfn as T,
  uYt as re,
  ukt as E,
  y7t as D,
} from "./app-shared-122c56612a72.js";
import { JLn as ie, YLn as O, nRn as ae } from "./app-initial-69cd8dbddec5.js";
import {
  E as oe,
  O as k,
  T as se,
  cb as A,
  k as ce,
  lb as j,
  mb as le,
  ob as M,
  pb as ue,
} from "./app-primary-1a9a7a89414a.js";
import { n as de, t as N } from "./actions-8e17a2020b24.js";
import { O as P, c as F, o as I, s as L } from "./chatgpt_tpp-f471c7c8ab7d.js";
import { o as R, t as z } from "./work-onboarding-1d4e3ac4461e.js";
import { a as B, c as V, i as H, r as U } from "./state-56fce5fd92b1.js";
import {
  a as W,
  i as fe,
  n as pe,
  o as G,
  r as me,
  t as he,
} from "./nux-prefetch-ac706d55bc76.js";
import { c as ge, u as _e } from "./queries-64056a1ae58a.js";
import { r as ve, t as ye } from "./recommendations-ae7db02f80e5.js";
function be(e, t, n) {
  let r = e.get(j);
  if (r == null || !n) return;
  let i = l(t, `131701769`, { disableExposureLog: !0 });
  e.set(
    e.get(V, r),
    e.get(B) && e.get(ie) === `chat` && i.get(`show_work_discovery_badge`, !1),
  );
}
function K() {
  return (K = e(() => {
    (O(), r(), U());
  }))();
}
function xe(e) {
  let r = (0, q.c)(10),
    i = C(n),
    a = b(),
    o;
  r[0] === e.enterprisePresentation
    ? (o = r[1])
    : ((o = (t) => {
        if (e.enterprisePresentation)
          return t.type === `secondary`
            ? G.enterpriseSecondaryAction
            : G.enterprisePrimaryAction;
      }),
      (r[0] = e.enterprisePresentation),
      (r[1] = o));
  let s;
  r[2] !== a || r[3] !== e || r[4] !== i
    ? ((s = (n) =>
        n.type === `primary`
          ? () => {
              let n = i.get(E);
              return (
                e.analyticsContext?.suppressLifecycle !== !0 &&
                  t(
                    i,
                    I,
                    n.status === `allowed` && `plan` in n && H(n.plan)
                      ? { source: `beacon`, nuxPresentation: `modal` }
                      : { source: `beacon` },
                  ),
                i.set(R, null),
                ae(i, `work`),
                n.status === `allowed` && `plan` in n && A(n.plan) && _e(i, !1),
                a(`/`),
                !0
              );
            }
          : e.getActionOverride?.(n)),
      (r[2] = a),
      (r[3] = e),
      (r[4] = i),
      (r[5] = s))
    : (s = r[5]);
  let c;
  return (
    r[6] !== e || r[7] !== o || r[8] !== s
      ? ((c = (0, J.jsx)(N, {
          ...e,
          actionItems: e.beacon.action_items,
          onActionComplete: e.onResolve,
          useExternalBrowser: !0,
          variant: `workNux`,
          getActionButtonClassName: o,
          getActionOverride: s,
        })),
        (r[6] = e),
        (r[7] = o),
        (r[8] = s),
        (r[9] = c))
      : (c = r[9]),
    c
  );
}
var q, J;
function Y() {
  return (Y = e(() => {
    ((q = T()),
      P(),
      v(),
      d(),
      z(),
      w(),
      de(),
      O(),
      M(),
      p(),
      i(),
      ge(),
      U(),
      W(),
      (J = _()));
  }))();
}
function Se(e) {
  let t = (0, X.c)(8),
    { children: n } = e,
    r = f(`131701769`).get(`show_nux`, !1),
    i = u(`3856252093`),
    a = D(E),
    o = D(S),
    s = D(ee),
    c = a.status === `allowed` && !(`debugOverride` in a) ? a : null,
    l = r && i && c != null && y(c.plan) && o != null && s != null,
    { data: d, isPending: p } = g(
      ue({
        authMethod: `chatgpt`,
        enabled: l,
        userId: o,
        workspaceId: c?.accountId,
      }),
    );
  if (!r || (i && a.status === `loading`) || (l && (d?.enabled ?? p)))
    return null;
  let m;
  t[0] !== c?.accountId || t[1] !== o
    ? ((m = JSON.stringify([o, c?.accountId])),
      (t[0] = c?.accountId),
      (t[1] = o),
      (t[2] = m))
    : (m = t[2]);
  let h;
  t[3] === n ? (h = t[4]) : ((h = n(Ce)), (t[3] = n), (t[4] = h));
  let _;
  return (
    t[5] !== m || t[6] !== h
      ? ((_ = (0, Q.jsx)(Z.Fragment, { children: h }, m)),
        (t[5] = m),
        (t[6] = h),
        (t[7] = _))
      : (_ = t[7]),
    _
  );
}
function Ce(e) {
  let r = (0, X.c)(29),
    i = C(n),
    a = D(E),
    o = te(),
    s = ne(`(min-width: 768px)`),
    c;
  r[0] === a
    ? (c = r[1])
    : ((c = a.status === `allowed` && `plan` in a && A(a.plan)),
      (r[0] = a),
      (r[1] = c));
  let l = c,
    u = (0, Z.useRef)(!1),
    d = (0, Z.useRef)(!1),
    f =
      e.analyticsContext?.suppressLifecycle === !0 ||
      e.eventMetadata?.suppressLifecycle === !0,
    p;
  r[2] === e.analyticsContext?.suppressLifecycle
    ? (p = r[3])
    : ((p = e.analyticsContext?.suppressLifecycle !== !0 && (0, Q.jsx)(we, {})),
      (r[2] = e.analyticsContext?.suppressLifecycle),
      (r[3] = p));
  let m;
  r[4] === l
    ? (m = r[5])
    : ((m = l ? (0, Q.jsx)(he, { beacon: !0 }) : null), (r[4] = l), (r[5] = m));
  let h;
  r[6] !== i || r[7] !== f
    ? ((h = (e) => {
        e != null &&
          !f &&
          !u.current &&
          ((u.current = !0),
          t(i, F, { source: `beacon`, nuxPresentation: `modal` }));
      }),
      (r[6] = i),
      (r[7] = f),
      (r[8] = h))
    : (h = r[8]);
  let g;
  r[9] !== o || r[10] !== s || r[11] !== e || r[12] !== i || r[13] !== f
    ? ((g = () => {
        (!f &&
          !d.current &&
          ((d.current = !0),
          t(i, L, {
            source: `beacon`,
            nuxPresentation: `modal`,
            dismissReason: void 0,
          })),
          e.analyticsContext?.suppressLifecycle !== !0 &&
            e.eventAccountId === i.get(j)?.accountId &&
            be(i, o, s),
          e.onDismiss());
      }),
      (r[9] = o),
      (r[10] = s),
      (r[11] = e),
      (r[12] = i),
      (r[13] = f),
      (r[14] = g))
    : (g = r[14]);
  let _;
  r[15] !== l || r[16] !== e
    ? ((_ = (0, Q.jsx)(xe, { ...e, enterprisePresentation: l })),
      (r[15] = l),
      (r[16] = e),
      (r[17] = _))
    : (_ = r[17]);
  let v;
  r[18] !== l ||
  r[19] !== e.allowRemoteImages ||
  r[20] !== e.onOpen ||
  r[21] !== h ||
  r[22] !== g ||
  r[23] !== _
    ? ((v = (0, Q.jsx)(me, {
        allowRemoteImages: e.allowRemoteImages,
        enterprisePresentation: l,
        contentRef: h,
        onClose: g,
        onOpen: e.onOpen,
        action: _,
      })),
      (r[18] = l),
      (r[19] = e.allowRemoteImages),
      (r[20] = e.onOpen),
      (r[21] = h),
      (r[22] = g),
      (r[23] = _),
      (r[24] = v))
    : (v = r[24]);
  let y;
  return (
    r[25] !== p || r[26] !== m || r[27] !== v
      ? ((y = (0, Q.jsxs)(Q.Fragment, { children: [p, m, v] })),
        (r[25] = p),
        (r[26] = m),
        (r[27] = v),
        (r[28] = y))
      : (y = r[28]),
    y
  );
}
function we() {
  let e = (0, X.c)(3),
    t = D(j),
    n = D(k),
    r;
  return (
    e[0] !== n || e[1] !== t
      ? ((r = n && t != null ? (0, Q.jsx)(Te, { identity: t }) : null),
        (e[0] = n),
        (e[1] = t),
        (e[2] = r))
      : (r = e[2]),
    r
  );
}
function Te(e) {
  let t = (0, X.c)(15),
    { identity: n } = e,
    r = c(),
    i;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((i = { disableExposureLog: !0 }), (t[0] = i))
    : (i = t[0]);
  let a = f(`3133640912`, i),
    o;
  t[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = { disableExposureLog: !0 }), (t[1] = o))
    : (o = t[1]);
  let s = f(`2619337129`, o),
    l = u(`3696110188`),
    d;
  t[2] !== l || t[3] !== a || t[4] !== s
    ? ((d = l && s.get(`version`, 3) !== 0 && a.get(`enabled`, !1)),
      (t[2] = l),
      (t[3] = a),
      (t[4] = s),
      (t[5] = d))
    : (d = t[5]);
  let p = d,
    h;
  t[6] === p ? (h = t[7]) : ((h = { enabled: p }), (t[6] = p), (t[7] = h));
  let { data: _, isPending: v } = m(oe, n, h),
    y = _ ?? null,
    b;
  t[8] !== n || t[9] !== r.locale || t[10] !== y
    ? ((b = ve({
        ...n,
        source: `temporal`,
        providerId: `enterprise-work-task-tiles`,
        locale: r.locale,
        role: y,
      })),
      (t[8] = n),
      (t[9] = r.locale),
      (t[10] = y),
      (t[11] = b))
    : (b = t[11]);
  let x = p && !v,
    S;
  return (
    t[12] !== b || t[13] !== x
      ? ((S = { ...b, enabled: x, staleTime: 6e4, refetchInterval: !1 }),
        (t[12] = b),
        (t[13] = x),
        (t[14] = S))
      : (S = t[14]),
    g(S),
    null
  );
}
var X, Z, Q;
function $() {
  return ($ = e(() => {
    ((X = T()),
      P(),
      re(),
      v(),
      (Z = h()),
      o(),
      w(),
      O(),
      s(),
      le(),
      ce(),
      se(),
      M(),
      a(),
      p(),
      i(),
      r(),
      x(),
      K(),
      pe(),
      Y(),
      fe(),
      ye(),
      U(),
      (Q = _()));
  }))();
}
$();
export { Se as WorkOnboardingNuxGate };
//# sourceMappingURL=nux-7b5116c24645.js.map
