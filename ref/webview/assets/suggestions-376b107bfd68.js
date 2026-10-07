import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  AE as n,
  B2 as r,
  BPt as i,
  BT as a,
  G2 as o,
  G5 as s,
  GJt as c,
  HMt as l,
  Hcn as u,
  J2 as d,
  KJt as f,
  KT as p,
  ME as m,
  Nin as h,
  Oin as g,
  P7t as _,
  PE as v,
  QMt as y,
  Qpt as b,
  R2 as x,
  R5t as S,
  Rin as C,
  UPt as w,
  Ucn as T,
  V2 as E,
  W2 as D,
  X2 as O,
  Y2 as k,
  Y5t as A,
  YMt as j,
  YPt as M,
  Z2 as N,
  ZRt as P,
  _7t as F,
  ajt as I,
  c6 as L,
  cfn as R,
  cft as z,
  cjt as B,
  d6 as V,
  dDt as H,
  eln as U,
  f7t as W,
  g6 as ee,
  g7t as G,
  gtt as te,
  i7t as ne,
  iOt as K,
  k7t as re,
  lOt as ie,
  ltn as ae,
  m7t as oe,
  mDt as q,
  mkt as se,
  n7t as ce,
  nMt as le,
  oA as ue,
  oft as de,
  pDt as fe,
  qG as pe,
  qT as me,
  sA as J,
  sfn as he,
  tNt as ge,
  ukt as _e,
  utn as ve,
  vW as ye,
  vtt as be,
  y7t as xe,
  yW as Se,
  z2 as Ce,
  zPt as we,
  zT as Te,
} from "./app-shared-122c56612a72.js";
import {
  CIt as Ee,
  Cbt as De,
  FEt as Oe,
  Lxn as ke,
  MEt as Ae,
  SIt as je,
  Sbt as Me,
  Ubn as Ne,
  Ucn as Pe,
  bxt as Fe,
  kCn as Ie,
  vcn as Le,
  wbt as Re,
  yxt as ze,
} from "./app-initial-69cd8dbddec5.js";
import {
  E as Be,
  O as Ve,
  T as He,
  db as Ue,
  hy as We,
  k as Ge,
  lb as Ke,
  sb as qe,
} from "./app-primary-1a9a7a89414a.js";
import { n as Je, t as Ye } from "./color-icon-df7618180f72.js";
import {
  C as Xe,
  O as Ze,
  S as Qe,
  v as $e,
  w as et,
  x as tt,
} from "./chatgpt_tpp-f471c7c8ab7d.js";
import { n as nt, t as rt } from "./connector-logo-stack-57890c28e654.js";
import {
  a as it,
  i as at,
  n as ot,
  r as st,
  t as ct,
} from "./work-onboarding-1d4e3ac4461e.js";
import { n as lt, o as ut, r as dt, s as ft } from "./state-56fce5fd92b1.js";
import {
  a as pt,
  i as mt,
  n as ht,
  t as gt,
} from "./sheep-kickoff-83bcda67ad4c.js";
import { n as _t, o as vt, r as yt, t as bt } from "./cards-459201b8271a.js";
import { i as xt, n as St, t as Ct } from "./recommendations-ae7db02f80e5.js";
import { n as wt, t as Tt } from "./microsoft-outlook-e70ffb7e03a3.js";
import { n as Et, t as Dt } from "./fallback-cards-6576df3a85a7.js";
import { n as Ot, t as kt } from "./microsoft-teams-6b573688e7d8.js";
function At(e, n, r, i, a, o) {
  let s =
    n === `clicked` && r.kind === `prompt`
      ? (r.taskId ?? r.taskKey)
      : r.taskKey;
  (t(e, n === `clicked` ? tt : Qe, {
    cardId: r.id,
    cardLayout: `tiles`,
    category: r.category,
    flow: `showcase`,
    position: le(i),
    source: r.source,
    sourceAttributionId: a,
    taskKey: s,
    ...(n === `clicked`
      ? { providerId: o?.providerId, role: o?.role ?? void 0 }
      : {}),
  }),
    e
      .get(ue)
      .count(
        `default`,
        n === `clicked`
          ? `tpp_onboarding_suggestion_clicked`
          : `tpp_onboarding_suggestion_impression`,
        { ...jt(r, i), task_key: s ?? `none`, surface: `onboarding` },
      ));
}
function jt(e, t) {
  return {
    action: e.kind === `native_action` ? e.id : `submit_prompt`,
    card_id: e.id,
    category: e.category,
    position: String(t),
    section: `general`,
    source: e.source,
    task_key: e.taskKey ?? `none`,
    task_type: `none`,
  };
}
function Mt() {
  return (Mt = e(() => {
    (b(), Ze(), J(), P());
  }))();
}
function Nt(e) {
  let t = e.release.app_templates ?? [],
    n = [
      ...(e.release.app_ids ?? []),
      ...t.flatMap((e) =>
        (e.instances ?? []).filter((e) => e.scope === `USER`).map((e) => e.id),
      ),
    ];
  return (
    n.length === 0 && e.canonical_app_id != null && n.push(e.canonical_app_id),
    [
      ...n,
      ...t.flatMap((e) =>
        e.materialized_app_ids?.length
          ? e.materialized_app_ids
          : [e.template_id],
      ),
    ]
  );
}
var Pt, Ft, It, Lt, Rt;
function zt() {
  return (zt = e(() => {
    (W(),
      Fe(),
      se(),
      Se(),
      f(),
      B(),
      K(),
      (Pt = [
        `plugin_connector_1p_95d39881713c8191931482a62d6edff9`,
        `plugin_connector_1p_f8509de903288191b14a160c6c5d20b0`,
        `plugin_asdk_app_69a1d78e929881919bba0dbda1f6436d`,
        `plugin_connector_1p_ab21a553bfbc81919ea8fd1858e3ffa7`,
        `plugin_connector_1p_1a69035c238881919c4190932b2df699`,
        `plugin_connector_1p_6bcb5879c73c819196abc70016166099`,
        `plugin_connector_1p_fd0f4f41caa88191a9456514bbffa06d`,
        `plugin_connector_1p_eba8b52fe53881918408d4b46b957644`,
        `plugin_connector_1p_dca009ae2c848191ae14df3a47c5e7fd`,
      ]),
      (Ft = _(c, ({ accountId: e, userId: t }, { get: n }) => !1)),
      (It = re(c, (e, { get: t }) => {
        let n = t(_e);
        return {
          queryKey: [`plugins`, `work-onboarding`, e],
          enabled: n.status === `allowed` && `plan` in n && ie(n.plan),
          staleTime: 6e5,
          retry: !1,
          queryFn: async ({ signal: t }) => {
            let { results: n } = await I.safePost(`/ps/plugins/batch`, {
              surface: `onboarding`,
              additionalHeaders: {
                ...ye(`chatgpt`),
                "ChatGPT-Account-ID": e.accountId,
              },
              requestBody: { plugin_ids: Pt },
              signal: t,
            });
            return n
              .map(({ plugin: e }) => e)
              .filter(
                (e) =>
                  e.status !== `DISABLED_BY_ADMIN` &&
                  e.installation_policy !== `NOT_AVAILABLE`,
              );
          },
        };
      })),
      (Lt = re(c, (e, { get: t }) => {
        let { data: n } = t(It, e);
        return ze({
          userId: e.userId,
          accountId: e.accountId,
          appIds: [...new Set(n?.flatMap(Nt))],
          enabled: n != null,
        });
      })),
      (Rt = _(c, (e, { get: t }) => {
        let { data: n } = t(It, e);
        if (n == null) return null;
        let { data: r } = t(Lt, e),
          i = 0;
        for (let e of n) {
          let t = Nt(e),
            n = t.map((e) => r?.find((t) => pe(t.id) === pe(e)));
          if (
            t.length === 0 ||
            n.some(
              (e) =>
                e != null &&
                e.status !== `DISABLED_BY_ADMIN` &&
                e.disabled_reason !== `disabled_by_admin` &&
                (e.installed || e.available || e.can_install),
            )
          )
            i++;
          else if (n.some((e) => e == null)) return null;
        }
        return i;
      })));
  }))();
}
async function Bt(
  e,
  {
    card: n,
    cards: r,
    personalized: a,
    identity: o,
    sourceAttributionId: s,
    position: c,
    navigate: l,
    search: u,
    recommendation: d,
  },
) {
  if (!qe(e, o) || e.get(ut, o) != null) return;
  let f = e.get(i),
    p = e.get(ge);
  if (n.kind === `native_action` && q(u)) return;
  let m = yt(f, n),
    h = e.get(Ue, o),
    g = new AbortController(),
    _ = () => !g.signal.aborted && qe(e, o) && e.get(Ue, o) === h;
  e.set(ut, o, m);
  let v = e.watch((e) => {
      (!qe(e, o) || e.get(Ue, o) !== h) && g.abort();
    }),
    y = {
      cardId: n.id,
      cardLayout: `tiles`,
      category: n.category,
      flow: `showcase`,
      position: le(c),
      source: n.source,
      sourceAttributionId: s,
      taskKey: n.taskKey,
    };
  At(e, `clicked`, n, c, s, d);
  try {
    let i = await e.query.getOrFetch(Ie);
    if (!_()) return;
    let c = {
        startupSignal: g.signal,
        requireDispatchAcceptance: !0,
        onClientThreadIdChange: (e) => {
          _() && n.kind === `prompt` && l(H(e));
        },
        onServerThreadIdChange: (r) => {
          g.signal.aborted ||
            e.get(Ue, o) !== h ||
            (e.set(e.get(ft, o), (e) => ({ ...e, [m]: r })),
            d?.providerId === `work-onboarding-task-tiles` &&
              e.set(at, { identity: o, conversationId: r }, s),
            _() &&
              t(e, Xe, {
                cardId: n.id,
                taskKey: n.taskKey,
                sourceAttributionId: s,
                conversationId: r,
              }));
        },
      },
      u;
    if (n.kind === `native_action`) {
      let t = gt(e, `work_setup`);
      if (
        ((u = await pt(e, {
          ...t,
          completion: {
            ...t.completion,
            ...c,
            messageMetadata: {
              ...t.completion.messageMetadata,
              starter_prompt_id: `tpp-onboarding-${n.id}`,
            },
          },
        })),
        _())
      ) {
        if (u == null) throw Error(`Work onboarding dispatch was not accepted`);
        l(H(u.serverConversationId ?? u.conversationId));
      }
    } else {
      let t = p?.getDynamicConfig(`1655736916`),
        r = t?.get(`baseInstructions`, ``).trim() ?? ``,
        a;
      (p?.checkGate(`3142691021`) &&
        (a =
          r === ``
            ? t?.get(`onboardingInstructions`, ``)
            : [
                r,
                ...Vt[n.instructionProfile]
                  .map((e) => t?.get(e, ``).trim())
                  .filter((e) => !!e),
              ].join(`

`)),
        (u = await Oe(e, {
          ...c,
          conversationOrigin: `tpp`,
          prompt: _t(f, n.prompt),
          model: i.defaultModelSlug,
          thinkingEffort: n.thinkingEffort,
          extraDeveloperInstructions: [a, n.developerInstructions].filter(
            (e) => !!e,
          ),
          messageMetadata: { starter_prompt_id: `tpp-onboarding-${n.id}` },
          enableMessageFollowups: !0,
        })));
    }
    if (u == null || !_()) return;
    if (
      ((n.kind === `prompt` || u.serverConversationId != null) &&
        e.set(e.get(ft, o), (e) =>
          Object.fromEntries(
            Object.entries({ ...e, [m]: e[m] ?? u.serverConversationId }).slice(
              -64,
            ),
          ),
        ),
      t(e, et, y),
      a)
    ) {
      let t = r.map((e) => yt(f, e));
      _() &&
        t.every((t) => e.get(e.get(ft, o))[t] !== void 0) &&
        (await e.get(lt).mutateAsync({
          identity: o,
          sourceAttributionId: s,
          dismissed: !1,
          generation: h,
        }));
    }
  } catch (e) {
    if (!g.signal.aborted) throw e;
  } finally {
    (v(), e.get(Ue, o) === h && e.get(ut, o) === m && e.set(ut, o, null));
  }
}
var Vt;
function Ht() {
  return (Ht = e(() => {
    (b(),
      Ze(),
      ct(),
      Ne(),
      mt(),
      Ae(),
      fe(),
      we(),
      P(),
      y(),
      vt(),
      Mt(),
      ht(),
      dt(),
      (Vt = {
        base: [],
        app_connection: [`appConnectionInstructions`],
        artifact: [`artifactInstructions`],
        browser: [`browserInstructions`],
        daily_briefing: [
          `appConnectionInstructions`,
          `emailMessagingInstructions`,
          `dailyBriefingInstructions`,
        ],
        email_messaging: [
          `appConnectionInstructions`,
          `emailMessagingInstructions`,
        ],
        skill: [`skillInstructions`],
        website: [`websiteInstructions`],
      }));
  }))();
}
function Ut(e) {
  return Object.prototype.toString.call(e) === `[object Object]`;
}
function Wt(e) {
  return Ut(e) || Array.isArray(e);
}
function Gt() {
  return !!(
    typeof window < `u` &&
    window.document &&
    window.document.createElement
  );
}
function Kt(e, t) {
  let n = Object.keys(e),
    r = Object.keys(t);
  return n.length !== r.length ||
    JSON.stringify(Object.keys(e.breakpoints || {})) !==
      JSON.stringify(Object.keys(t.breakpoints || {}))
    ? !1
    : n.every((n) => {
        let r = e[n],
          i = t[n];
        return typeof r == `function`
          ? `${r}` == `${i}`
          : !Wt(r) || !Wt(i)
            ? r === i
            : Kt(r, i);
      });
}
function qt(e) {
  return e
    .concat()
    .sort((e, t) => (e.name > t.name ? 1 : -1))
    .map((e) => e.options);
}
function Jt(e, t) {
  if (e.length !== t.length) return !1;
  let n = qt(e),
    r = qt(t);
  return n.every((e, t) => {
    let n = r[t];
    return Kt(e, n);
  });
}
function Yt(e) {
  return typeof e == `number`;
}
function Xt(e) {
  return typeof e == `string`;
}
function Zt(e) {
  return typeof e == `boolean`;
}
function Qt(e) {
  return Object.prototype.toString.call(e) === `[object Object]`;
}
function Y(e) {
  return Math.abs(e);
}
function $t(e) {
  return Math.sign(e);
}
function en(e, t) {
  return Y(e - t);
}
function tn(e, t) {
  return e === 0 || t === 0 || Y(e) <= Y(t) ? 0 : Y(en(Y(e), Y(t)) / e);
}
function nn(e) {
  return Math.round(e * 100) / 100;
}
function rn(e) {
  return cn(e).map(Number);
}
function X(e) {
  return e[an(e)];
}
function an(e) {
  return Math.max(0, e.length - 1);
}
function on(e, t) {
  return t === an(e);
}
function sn(e, t = 0) {
  return Array.from(Array(e), (e, n) => t + n);
}
function cn(e) {
  return Object.keys(e);
}
function ln(e, t) {
  return [e, t].reduce(
    (e, t) => (
      cn(t).forEach((n) => {
        let r = e[n],
          i = t[n];
        e[n] = Qt(r) && Qt(i) ? ln(r, i) : i;
      }),
      e
    ),
    {},
  );
}
function un(e, t) {
  return t.MouseEvent !== void 0 && e instanceof t.MouseEvent;
}
function dn(e, t) {
  let n = { start: r, center: i, end: a };
  function r() {
    return 0;
  }
  function i(e) {
    return a(e) / 2;
  }
  function a(e) {
    return t - e;
  }
  function o(r, i) {
    return Xt(e) ? n[e](r) : e(t, r, i);
  }
  return { measure: o };
}
function fn() {
  let e = [];
  function t(t, n, i, a = { passive: !0 }) {
    let o;
    if (`addEventListener` in t)
      (t.addEventListener(n, i, a), (o = () => t.removeEventListener(n, i, a)));
    else {
      let e = t;
      (e.addListener(i), (o = () => e.removeListener(i)));
    }
    return (e.push(o), r);
  }
  function n() {
    e = e.filter((e) => e());
  }
  let r = { add: t, clear: n };
  return r;
}
function pn(e, t, n, r) {
  let i = fn(),
    a = 1e3 / 60,
    o = null,
    s = 0,
    c = 0;
  function l() {
    i.add(e, `visibilitychange`, () => {
      e.hidden && m();
    });
  }
  function u() {
    (p(), i.clear());
  }
  function d(e) {
    if (!c) return;
    o || ((o = e), n(), n());
    let i = e - o;
    for (o = e, s += i; s >= a; ) (n(), (s -= a));
    (r(s / a), (c &&= t.requestAnimationFrame(d)));
  }
  function f() {
    c ||= t.requestAnimationFrame(d);
  }
  function p() {
    (t.cancelAnimationFrame(c), (o = null), (s = 0), (c = 0));
  }
  function m() {
    ((o = null), (s = 0));
  }
  return { init: l, destroy: u, start: f, stop: p, update: n, render: r };
}
function mn(e, t) {
  let n = t === `rtl`,
    r = e === `y`,
    i = r ? `y` : `x`,
    a = r ? `x` : `y`,
    o = !r && n ? -1 : 1,
    s = u(),
    c = d();
  function l(e) {
    let { height: t, width: n } = e;
    return r ? t : n;
  }
  function u() {
    return r ? `top` : n ? `right` : `left`;
  }
  function d() {
    return r ? `bottom` : n ? `left` : `right`;
  }
  function f(e) {
    return e * o;
  }
  return {
    scroll: i,
    cross: a,
    startEdge: s,
    endEdge: c,
    measureSize: l,
    direction: f,
  };
}
function hn(e = 0, t = 0) {
  let n = Y(e - t);
  function r(t) {
    return t < e;
  }
  function i(e) {
    return e > t;
  }
  function a(e) {
    return r(e) || i(e);
  }
  function o(n) {
    return a(n) ? (r(n) ? e : t) : n;
  }
  function s(e) {
    return n ? e - n * Math.ceil((e - t) / n) : e;
  }
  return {
    length: n,
    max: t,
    min: e,
    constrain: o,
    reachedAny: a,
    reachedMax: i,
    reachedMin: r,
    removeOffset: s,
  };
}
function gn(e, t, n) {
  let { constrain: r } = hn(0, e),
    i = e + 1,
    a = o(t);
  function o(e) {
    return n ? Y((i + e) % i) : r(e);
  }
  function s() {
    return a;
  }
  function c(e) {
    return ((a = o(e)), d);
  }
  function l(e) {
    return u().set(s() + e);
  }
  function u() {
    return gn(e, s(), n);
  }
  let d = { get: s, set: c, add: l, clone: u };
  return d;
}
function _n(e, t, n, r, i, a, o, s, c, l, u, d, f, p, m, h, g, _, v) {
  let { cross: y, direction: b } = e,
    x = [`INPUT`, `SELECT`, `TEXTAREA`],
    S = { passive: !1 },
    C = fn(),
    w = fn(),
    T = hn(50, 225).constrain(p.measure(20)),
    E = { mouse: 300, touch: 400 },
    D = { mouse: 500, touch: 600 },
    O = m ? 43 : 25,
    k = !1,
    A = 0,
    j = 0,
    M = !1,
    N = !1,
    P = !1,
    F = !1;
  function I(e) {
    if (!v) return;
    function n(t) {
      (Zt(v) || v(e, t)) && H(t);
    }
    let r = t;
    C.add(r, `dragstart`, (e) => e.preventDefault(), S)
      .add(r, `touchmove`, () => void 0, S)
      .add(r, `touchend`, () => void 0)
      .add(r, `touchstart`, n)
      .add(r, `mousedown`, n)
      .add(r, `touchcancel`, W)
      .add(r, `contextmenu`, W)
      .add(r, `click`, ee, !0);
  }
  function L() {
    (C.clear(), w.clear());
  }
  function R() {
    let e = F ? n : t;
    w.add(e, `touchmove`, U, S)
      .add(e, `touchend`, W)
      .add(e, `mousemove`, U, S)
      .add(e, `mouseup`, W);
  }
  function z(e) {
    let t = e.nodeName || ``;
    return x.includes(t);
  }
  function B() {
    return (m ? D : E)[F ? `mouse` : `touch`];
  }
  function V(e, t) {
    let n = d.add($t(e) * -1),
      r = u.byDistance(e, !m).distance;
    return m || Y(e) < T
      ? r
      : g && t
        ? r * 0.5
        : u.byIndex(n.get(), 0).distance;
  }
  function H(e) {
    let t = un(e, r);
    ((F = t),
      (P = m && t && !e.buttons && k),
      (k = en(i.get(), o.get()) >= 2),
      !(t && e.button !== 0) &&
        (z(e.target) ||
          ((M = !0),
          a.pointerDown(e),
          l.useFriction(0).useDuration(0),
          i.set(o),
          R(),
          (A = a.readPoint(e)),
          (j = a.readPoint(e, y)),
          f.emit(`pointerDown`))));
  }
  function U(e) {
    if (!un(e, r) && e.touches.length >= 2) return W(e);
    let t = a.readPoint(e),
      n = a.readPoint(e, y),
      o = en(t, A),
      c = en(n, j);
    if (!N && !F && (!e.cancelable || ((N = o > c), !N))) return W(e);
    let u = a.pointerMove(e);
    (o > h && (P = !0),
      l.useFriction(0.3).useDuration(0.75),
      s.start(),
      i.add(b(u)),
      e.preventDefault());
  }
  function W(e) {
    let t = u.byDistance(0, !1).index !== d.get(),
      n = a.pointerUp(e) * B(),
      r = V(b(n), t),
      i = tn(n, r),
      o = O - 10 * i,
      s = _ + i / 50;
    ((N = !1),
      (M = !1),
      w.clear(),
      l.useDuration(o).useFriction(s),
      c.distance(r, !m),
      (F = !1),
      f.emit(`pointerUp`));
  }
  function ee(e) {
    P &&= (e.stopPropagation(), e.preventDefault(), !1);
  }
  function G() {
    return M;
  }
  return { init: I, destroy: L, pointerDown: G };
}
function vn(e, t) {
  let n, r;
  function i(e) {
    return e.timeStamp;
  }
  function a(n, r) {
    let i = `client${(r || e.scroll) === `x` ? `X` : `Y`}`;
    return (un(n, t) ? n : n.touches[0])[i];
  }
  function o(e) {
    return ((n = e), (r = e), a(e));
  }
  function s(e) {
    let t = a(e) - a(r),
      o = i(e) - i(n) > 170;
    return ((r = e), o && (n = e), t);
  }
  function c(e) {
    if (!n || !r) return 0;
    let t = a(r) - a(n),
      o = i(e) - i(n),
      s = i(e) - i(r) > 170,
      c = t / o;
    return o && !s && Y(c) > 0.1 ? c : 0;
  }
  return { pointerDown: o, pointerMove: s, pointerUp: c, readPoint: a };
}
function yn() {
  function e(e) {
    let { offsetTop: t, offsetLeft: n, offsetWidth: r, offsetHeight: i } = e;
    return {
      top: t,
      right: n + r,
      bottom: t + i,
      left: n,
      width: r,
      height: i,
    };
  }
  return { measure: e };
}
function bn(e) {
  function t(t) {
    return (t / 100) * e;
  }
  return { measure: t };
}
function xn(e, t, n, r, i, a, o) {
  let s = [e].concat(r),
    c,
    l,
    u = [],
    d = !1;
  function f(e) {
    return i.measureSize(o.measure(e));
  }
  function p(i) {
    if (!a) return;
    ((l = f(e)), (u = r.map(f)));
    function o(n) {
      for (let a of n) {
        if (d) return;
        let n = a.target === e,
          o = r.indexOf(a.target),
          s = n ? l : u[o];
        if (Y(f(n ? e : r[o]) - s) >= 0.5) {
          (i.reInit(), t.emit(`resize`));
          break;
        }
      }
    }
    ((c = new ResizeObserver((e) => {
      (Zt(a) || a(i, e)) && o(e);
    })),
      n.requestAnimationFrame(() => {
        s.forEach((e) => c.observe(e));
      }));
  }
  function m() {
    ((d = !0), c && c.disconnect());
  }
  return { init: p, destroy: m };
}
function Sn(e, t, n, r, i, a) {
  let o = 0,
    s = 0,
    c = i,
    l = a,
    u = e.get(),
    d = 0;
  function f() {
    let t = r.get() - e.get(),
      i = !c,
      a = 0;
    return (
      i
        ? ((o = 0), n.set(r), e.set(r), (a = t))
        : (n.set(e), (o += t / c), (o *= l), (u += o), e.add(o), (a = u - d)),
      (s = $t(a)),
      (d = u),
      x
    );
  }
  function p() {
    return Y(r.get() - t.get()) < 0.001;
  }
  function m() {
    return c;
  }
  function h() {
    return s;
  }
  function g() {
    return o;
  }
  function _() {
    return y(i);
  }
  function v() {
    return b(a);
  }
  function y(e) {
    return ((c = e), x);
  }
  function b(e) {
    return ((l = e), x);
  }
  let x = {
    direction: h,
    duration: m,
    velocity: g,
    seek: f,
    settled: p,
    useBaseFriction: v,
    useBaseDuration: _,
    useFriction: b,
    useDuration: y,
  };
  return x;
}
function Cn(e, t, n, r, i) {
  let a = i.measure(10),
    o = i.measure(50),
    s = hn(0.1, 0.99),
    c = !1;
  function l() {
    return !(c || !e.reachedAny(n.get()) || !e.reachedAny(t.get()));
  }
  function u(i) {
    if (!l()) return;
    let c = Y(e[e.reachedMin(t.get()) ? `min` : `max`] - t.get()),
      u = n.get() - t.get(),
      d = s.constrain(c / o);
    (n.subtract(u * d),
      !i &&
        Y(u) < a &&
        (n.set(e.constrain(n.get())), r.useDuration(25).useBaseFriction()));
  }
  function d(e) {
    c = !e;
  }
  return { shouldConstrain: l, constrain: u, toggleActive: d };
}
function wn(e, t, n, r, i) {
  let a = hn(-t + e, 0),
    o = d(),
    s = u(),
    c = f();
  function l(e, t) {
    return en(e, t) <= 1;
  }
  function u() {
    let e = o[0],
      t = X(o);
    return hn(o.lastIndexOf(e), o.indexOf(t) + 1);
  }
  function d() {
    return n
      .map((e, t) => {
        let { min: r, max: i } = a,
          o = a.constrain(e),
          s = !t,
          c = on(n, t);
        return s ? i : c || l(r, o) ? r : l(i, o) ? i : o;
      })
      .map((e) => parseFloat(e.toFixed(3)));
  }
  function f() {
    if (t <= e + i) return [a.max];
    if (r === `keepSnaps`) return o;
    let { min: n, max: c } = s;
    return o.slice(n, c);
  }
  return { snapsContained: c, scrollContainLimit: s };
}
function Tn(e, t, n) {
  let r = t[0];
  return { limit: hn(n ? r - e : X(t), r) };
}
function En(e, t, n, r) {
  let i = 0.1,
    { reachedMin: a, reachedMax: o } = hn(t.min + i, t.max + i);
  function s(e) {
    return e === 1 ? o(n.get()) : e === -1 && a(n.get());
  }
  function c(t) {
    if (!s(t)) return;
    let n = t * -1 * e;
    r.forEach((e) => e.add(n));
  }
  return { loop: c };
}
function Dn(e) {
  let { max: t, length: n } = e;
  function r(e) {
    let r = e - t;
    return n ? r / -n : 0;
  }
  return { get: r };
}
function On(e, t, n, r, i) {
  let { startEdge: a, endEdge: o } = e,
    { groupSlides: s } = i,
    c = d().map(t.measure),
    l = f(),
    u = p();
  function d() {
    return s(r)
      .map((e) => X(e)[o] - e[0][a])
      .map(Y);
  }
  function f() {
    return r.map((e) => n[a] - e[a]).map((e) => -Y(e));
  }
  function p() {
    return s(l)
      .map((e) => e[0])
      .map((e, t) => e + c[t]);
  }
  return { snaps: l, snapsAligned: u };
}
function kn(e, t, n, r, i, a) {
  let { groupSlides: o } = i,
    { min: s, max: c } = r,
    l = u();
  function u() {
    let r = o(a),
      i = !e || t === `keepSnaps`;
    return n.length === 1
      ? [a]
      : i
        ? r
        : r.slice(s, c).map((e, t, n) => {
            let r = !t,
              i = on(n, t);
            return r
              ? sn(X(n[0]) + 1)
              : i
                ? sn(an(a) - X(n)[0] + 1, X(n)[0])
                : e;
          });
  }
  return { slideRegistry: l };
}
function An(e, t, n, r, i) {
  let { reachedAny: a, removeOffset: o, constrain: s } = r;
  function c(e) {
    return e.concat().sort((e, t) => Y(e) - Y(t))[0];
  }
  function l(n) {
    let r = e ? o(n) : s(n),
      { index: i } = t
        .map((e, t) => ({ diff: u(e - r, 0), index: t }))
        .sort((e, t) => Y(e.diff) - Y(t.diff))[0];
    return { index: i, distance: r };
  }
  function u(t, r) {
    let i = [t, t + n, t - n];
    if (!e) return t;
    if (!r) return c(i);
    let a = i.filter((e) => $t(e) === r);
    return a.length ? c(a) : X(i) - n;
  }
  function d(e, n) {
    return { index: e, distance: u(t[e] - i.get(), n) };
  }
  function f(n, r) {
    let o = i.get() + n,
      { index: s, distance: c } = l(o),
      d = !e && a(o);
    return !r || d
      ? { index: s, distance: n }
      : { index: s, distance: n + u(t[s] - c, 0) };
  }
  return { byDistance: f, byIndex: d, shortcut: u };
}
function jn(e, t, n, r, i, a, o) {
  function s(i) {
    let s = i.distance,
      c = i.index !== t.get();
    (a.add(s),
      s && (r.duration() ? e.start() : (e.update(), e.render(1), e.update())),
      c && (n.set(t.get()), t.set(i.index), o.emit(`select`)));
  }
  function c(e, t) {
    s(i.byDistance(e, t));
  }
  function l(e, n) {
    let r = t.clone().set(e);
    s(i.byIndex(r.get(), n));
  }
  return { distance: c, index: l };
}
function Mn(e, t, n, r, i, a, o, s) {
  let c = { passive: !0, capture: !0 },
    l = 0;
  function u(u) {
    if (!s) return;
    function f(t) {
      if (new Date().getTime() - l > 10) return;
      (o.emit(`slideFocusStart`), (e.scrollLeft = 0));
      let a = n.findIndex((e) => e.includes(t));
      Yt(a) && (i.useDuration(0), r.index(a, 0), o.emit(`slideFocus`));
    }
    (a.add(document, `keydown`, d, !1),
      t.forEach((e, t) => {
        a.add(
          e,
          `focus`,
          (e) => {
            (Zt(s) || s(u, e)) && f(t);
          },
          c,
        );
      }));
  }
  function d(e) {
    e.code === `Tab` && (l = new Date().getTime());
  }
  return { init: u };
}
function Nn(e) {
  let t = e;
  function n() {
    return t;
  }
  function r(e) {
    t = o(e);
  }
  function i(e) {
    t += o(e);
  }
  function a(e) {
    t -= o(e);
  }
  function o(e) {
    return Yt(e) ? e : e.get();
  }
  return { get: n, set: r, add: i, subtract: a };
}
function Pn(e, t) {
  let n = e.scroll === `x` ? o : s,
    r = t.style,
    i = null,
    a = !1;
  function o(e) {
    return `translate3d(${e}px,0px,0px)`;
  }
  function s(e) {
    return `translate3d(0px,${e}px,0px)`;
  }
  function c(t) {
    if (a) return;
    let o = nn(e.direction(t));
    o !== i && ((r.transform = n(o)), (i = o));
  }
  function l(e) {
    a = !e;
  }
  function u() {
    a ||
      ((r.transform = ``),
      t.getAttribute(`style`) || t.removeAttribute(`style`));
  }
  return { clear: u, to: c, toggleActive: l };
}
function Fn(e, t, n, r, i, a, o, s, c) {
  let l = 0.5,
    u = rn(i),
    d = rn(i).reverse(),
    f = _().concat(v());
  function p(e, t) {
    return e.reduce((e, t) => e - i[t], t);
  }
  function m(e, t) {
    return e.reduce((e, n) => (p(e, t) > 0 ? e.concat([n]) : e), []);
  }
  function h(e) {
    return a.map((n, i) => ({ start: n - r[i] + l + e, end: n + t - l + e }));
  }
  function g(t, r, i) {
    let a = h(r);
    return t.map((t) => {
      let r = i ? 0 : -n,
        o = i ? n : 0,
        l = i ? `end` : `start`,
        u = a[t][l];
      return {
        index: t,
        loopPoint: u,
        slideLocation: Nn(-1),
        translate: Pn(e, c[t]),
        target: () => (s.get() > u ? r : o),
      };
    });
  }
  function _() {
    let e = o[0];
    return g(m(d, e), n, !1);
  }
  function v() {
    let e = t - o[0] - 1;
    return g(m(u, e), -n, !0);
  }
  function y() {
    return f.every(
      ({ index: e }) =>
        p(
          u.filter((t) => t !== e),
          t,
        ) <= 0.1,
    );
  }
  function b() {
    f.forEach((e) => {
      let { target: t, translate: n, slideLocation: r } = e,
        i = t();
      i !== r.get() && (n.to(i), r.set(i));
    });
  }
  function x() {
    f.forEach((e) => e.translate.clear());
  }
  return { canLoop: y, clear: x, loop: b, loopPoints: f };
}
function In(e, t, n) {
  let r,
    i = !1;
  function a(a) {
    if (!n) return;
    function o(e) {
      for (let n of e)
        if (n.type === `childList`) {
          (a.reInit(), t.emit(`slidesChanged`));
          break;
        }
    }
    ((r = new MutationObserver((e) => {
      i || ((Zt(n) || n(a, e)) && o(e));
    })),
      r.observe(e, { childList: !0 }));
  }
  function o() {
    (r && r.disconnect(), (i = !0));
  }
  return { init: a, destroy: o };
}
function Ln(e, t, n, r) {
  let i = {},
    a = null,
    o = null,
    s,
    c = !1;
  function l() {
    ((s = new IntersectionObserver(
      (e) => {
        c ||
          (e.forEach((e) => {
            let n = t.indexOf(e.target);
            i[n] = e;
          }),
          (a = null),
          (o = null),
          n.emit(`slidesInView`));
      },
      { root: e.parentElement, threshold: r },
    )),
      t.forEach((e) => s.observe(e)));
  }
  function u() {
    (s && s.disconnect(), (c = !0));
  }
  function d(e) {
    return cn(i).reduce((t, n) => {
      let r = parseInt(n),
        { isIntersecting: a } = i[r];
      return (((e && a) || (!e && !a)) && t.push(r), t);
    }, []);
  }
  function f(e = !0) {
    if (e && a) return a;
    if (!e && o) return o;
    let t = d(e);
    return (e && (a = t), e || (o = t), t);
  }
  return { init: l, destroy: u, get: f };
}
function Rn(e, t, n, r, i, a) {
  let { measureSize: o, startEdge: s, endEdge: c } = e,
    l = n[0] && i,
    u = m(),
    d = h(),
    f = n.map(o),
    p = g();
  function m() {
    if (!l) return 0;
    let e = n[0];
    return Y(t[s] - e[s]);
  }
  function h() {
    if (!l) return 0;
    let e = a.getComputedStyle(X(r));
    return parseFloat(e.getPropertyValue(`margin-${c}`));
  }
  function g() {
    return n
      .map((e, t, n) => {
        let r = !t,
          i = on(n, t);
        return r ? f[t] + u : i ? f[t] + d : n[t + 1][s] - e[s];
      })
      .map(Y);
  }
  return { slideSizes: f, slideSizesWithGaps: p, startGap: u, endGap: d };
}
function zn(e, t, n, r, i, a, o, s, c) {
  let { startEdge: l, endEdge: u, direction: d } = e,
    f = Yt(n);
  function p(e, t) {
    return rn(e)
      .filter((e) => e % t === 0)
      .map((n) => e.slice(n, n + t));
  }
  function m(e) {
    return e.length
      ? rn(e)
          .reduce((n, f, p) => {
            let m = X(n) || 0,
              h = m === 0,
              g = f === an(e),
              _ = i[l] - a[m][l],
              v = i[l] - a[f][u],
              y = !r && h ? d(o) : 0,
              b = Y(v - (!r && g ? d(s) : 0) - (_ + y));
            return (p && b > t + c && n.push(f), g && n.push(e.length), n);
          }, [])
          .map((t, n, r) => {
            let i = Math.max(r[n - 1] || 0);
            return e.slice(i, t);
          })
      : [];
  }
  function h(e) {
    return f ? p(e, n) : m(e);
  }
  return { groupSlides: h };
}
function Bn(e, t, n, r, i, a, o) {
  let {
      align: s,
      axis: c,
      direction: l,
      startIndex: u,
      loop: d,
      duration: f,
      dragFree: p,
      dragThreshold: m,
      inViewThreshold: h,
      slidesToScroll: g,
      skipSnaps: _,
      containScroll: v,
      watchResize: y,
      watchSlides: b,
      watchDrag: x,
      watchFocus: S,
    } = a,
    C = yn(),
    w = C.measure(t),
    T = n.map(C.measure),
    E = mn(c, l),
    D = E.measureSize(w),
    O = bn(D),
    k = dn(s, D),
    A = !d && !!v,
    {
      slideSizes: j,
      slideSizesWithGaps: M,
      startGap: N,
      endGap: P,
    } = Rn(E, w, T, n, d || !!v, i),
    F = zn(E, D, g, d, w, T, N, P, 2),
    { snaps: I, snapsAligned: L } = On(E, k, w, T, F),
    R = -X(I) + X(M),
    { snapsContained: z, scrollContainLimit: B } = wn(D, R, L, v, 2),
    V = A ? z : L,
    { limit: H } = Tn(R, V, d),
    U = gn(an(V), u, d),
    W = U.clone(),
    ee = rn(n),
    G = ({
      dragHandler: e,
      scrollBody: t,
      scrollBounds: n,
      options: { loop: r },
    }) => {
      (r || n.constrain(e.pointerDown()), t.seek());
    },
    te = (
      {
        scrollBody: e,
        translate: t,
        location: n,
        offsetLocation: r,
        previousLocation: i,
        scrollLooper: a,
        slideLooper: o,
        dragHandler: s,
        animation: c,
        eventHandler: l,
        scrollBounds: u,
        options: { loop: d },
      },
      f,
    ) => {
      let p = e.settled(),
        m = !u.shouldConstrain(),
        h = d ? p : p && m,
        g = h && !s.pointerDown();
      g && c.stop();
      let _ = n.get() * f + i.get() * (1 - f);
      (r.set(_),
        d && (a.loop(e.direction()), o.loop()),
        t.to(r.get()),
        g && l.emit(`settle`),
        h || l.emit(`scroll`));
    },
    ne = pn(
      r,
      i,
      () => G(J),
      (e) => te(J, e),
    ),
    K = 0.68,
    re = V[U.get()],
    ie = Nn(re),
    ae = Nn(re),
    oe = Nn(re),
    q = Nn(re),
    se = Sn(ie, oe, ae, q, f, K),
    ce = An(d, V, R, H, q),
    le = jn(ne, U, W, se, ce, q, o),
    ue = Dn(H),
    de = fn(),
    fe = Ln(t, n, o, h),
    { slideRegistry: pe } = kn(A, v, V, B, F, ee),
    me = Mn(e, n, pe, le, se, de, o, S),
    J = {
      ownerDocument: r,
      ownerWindow: i,
      eventHandler: o,
      containerRect: w,
      slideRects: T,
      animation: ne,
      axis: E,
      dragHandler: _n(
        E,
        e,
        r,
        i,
        q,
        vn(E, i),
        ie,
        ne,
        le,
        se,
        ce,
        U,
        o,
        O,
        p,
        m,
        _,
        K,
        x,
      ),
      eventStore: de,
      percentOfView: O,
      index: U,
      indexPrevious: W,
      limit: H,
      location: ie,
      offsetLocation: oe,
      previousLocation: ae,
      options: a,
      resizeHandler: xn(t, o, i, n, E, y, C),
      scrollBody: se,
      scrollBounds: Cn(H, oe, q, se, O),
      scrollLooper: En(R, H, oe, [ie, oe, ae, q]),
      scrollProgress: ue,
      scrollSnapList: V.map(ue.get),
      scrollSnaps: V,
      scrollTarget: ce,
      scrollTo: le,
      slideLooper: Fn(E, D, R, j, M, I, V, oe, n),
      slideFocus: me,
      slidesHandler: In(t, o, b),
      slidesInView: fe,
      slideIndexes: ee,
      slideRegistry: pe,
      slidesToScroll: F,
      target: q,
      translate: Pn(E, t),
    };
  return J;
}
function Vn() {
  let e = {},
    t;
  function n(e) {
    t = e;
  }
  function r(t) {
    return e[t] || [];
  }
  function i(e) {
    return (r(e).forEach((n) => n(t, e)), c);
  }
  function a(t, n) {
    return ((e[t] = r(t).concat([n])), c);
  }
  function o(t, n) {
    return ((e[t] = r(t).filter((e) => e !== n)), c);
  }
  function s() {
    e = {};
  }
  let c = { init: n, emit: i, off: o, on: a, clear: s };
  return c;
}
function Hn(e) {
  function t(e, t) {
    return ln(e, t || {});
  }
  function n(n) {
    let r = n.breakpoints || {};
    return t(
      n,
      cn(r)
        .filter((t) => e.matchMedia(t).matches)
        .map((e) => r[e])
        .reduce((e, n) => t(e, n), {}),
    );
  }
  function r(t) {
    return t
      .map((e) => cn(e.breakpoints || {}))
      .reduce((e, t) => e.concat(t), [])
      .map(e.matchMedia);
  }
  return { mergeOptions: t, optionsAtMedia: n, optionsMediaQueries: r };
}
function Un(e) {
  let t = [];
  function n(n, r) {
    return (
      (t = r.filter(({ options: t }) => e.optionsAtMedia(t).active !== !1)),
      t.forEach((t) => t.init(n, e)),
      r.reduce((e, t) => Object.assign(e, { [t.name]: t }), {})
    );
  }
  function r() {
    t = t.filter((e) => e.destroy());
  }
  return { init: n, destroy: r };
}
function Wn(e, t, n) {
  let r = e.ownerDocument,
    i = r.defaultView,
    a = Hn(i),
    o = Un(a),
    s = fn(),
    c = Vn(),
    { mergeOptions: l, optionsAtMedia: u, optionsMediaQueries: d } = a,
    { on: f, off: p, emit: m } = c,
    h = D,
    g = !1,
    _,
    v = l(Gn, Wn.globalOptions),
    y = l(v),
    b = [],
    x,
    S,
    C;
  function w() {
    let { container: t, slides: n } = y;
    S = (Xt(t) ? e.querySelector(t) : t) || e.children[0];
    let r = Xt(n) ? S.querySelectorAll(n) : n;
    C = [].slice.call(r || S.children);
  }
  function T(t) {
    let n = Bn(e, S, C, r, i, t, c);
    return t.loop && !n.slideLooper.canLoop()
      ? T(Object.assign({}, t, { loop: !1 }))
      : n;
  }
  function E(e, t) {
    g ||
      ((v = l(v, e)),
      (y = u(v)),
      (b = t || b),
      w(),
      (_ = T(y)),
      d([v, ...b.map(({ options: e }) => e)]).forEach((e) =>
        s.add(e, `change`, D),
      ),
      y.active &&
        (_.translate.to(_.location.get()),
        _.animation.init(),
        _.slidesInView.init(),
        _.slideFocus.init(G),
        _.eventHandler.init(G),
        _.resizeHandler.init(G),
        _.slidesHandler.init(G),
        _.options.loop && _.slideLooper.loop(),
        S.offsetParent && C.length && _.dragHandler.init(G),
        (x = o.init(G, b))));
  }
  function D(e, t) {
    let n = L();
    (O(), E(l({ startIndex: n }, e), t), c.emit(`reInit`));
  }
  function O() {
    (_.dragHandler.destroy(),
      _.eventStore.clear(),
      _.translate.clear(),
      _.slideLooper.clear(),
      _.resizeHandler.destroy(),
      _.slidesHandler.destroy(),
      _.slidesInView.destroy(),
      _.animation.destroy(),
      o.destroy(),
      s.clear());
  }
  function k() {
    g || ((g = !0), s.clear(), O(), c.emit(`destroy`), c.clear());
  }
  function A(e, t, n) {
    y.active &&
      !g &&
      (_.scrollBody.useBaseFriction().useDuration(t === !0 ? 0 : y.duration),
      _.scrollTo.index(e, n || 0));
  }
  function j(e) {
    A(_.index.add(1).get(), e, -1);
  }
  function M(e) {
    A(_.index.add(-1).get(), e, 1);
  }
  function N() {
    return _.index.add(1).get() !== L();
  }
  function P() {
    return _.index.add(-1).get() !== L();
  }
  function F() {
    return _.scrollSnapList;
  }
  function I() {
    return _.scrollProgress.get(_.offsetLocation.get());
  }
  function L() {
    return _.index.get();
  }
  function R() {
    return _.indexPrevious.get();
  }
  function z() {
    return _.slidesInView.get();
  }
  function B() {
    return _.slidesInView.get(!1);
  }
  function V() {
    return x;
  }
  function H() {
    return _;
  }
  function U() {
    return e;
  }
  function W() {
    return S;
  }
  function ee() {
    return C;
  }
  let G = {
    canScrollNext: N,
    canScrollPrev: P,
    containerNode: W,
    internalEngine: H,
    destroy: k,
    off: p,
    on: f,
    emit: m,
    plugins: V,
    previousScrollSnap: R,
    reInit: h,
    rootNode: U,
    scrollNext: j,
    scrollPrev: M,
    scrollProgress: I,
    scrollSnapList: F,
    scrollTo: A,
    selectedScrollSnap: L,
    slideNodes: ee,
    slidesInView: z,
    slidesNotInView: B,
  };
  return (E(t, n), setTimeout(() => c.emit(`init`), 0), G);
}
var Gn;
function Kn() {
  return (Kn = e(() => {
    ((Gn = {
      align: `center`,
      axis: `x`,
      container: null,
      slides: null,
      containScroll: `trimSnaps`,
      direction: `ltr`,
      slidesToScroll: 1,
      inViewThreshold: 0,
      breakpoints: {},
      dragFree: !1,
      dragThreshold: 10,
      loop: !1,
      skipSnaps: !1,
      duration: 25,
      startIndex: 0,
      active: !0,
      watchDrag: !0,
      watchResize: !0,
      watchSlides: !0,
      watchFocus: !0,
    }),
      (Wn.globalOptions = void 0));
  }))();
}
function qn(e = {}, t = []) {
  let n = (0, Z.useRef)(e),
    r = (0, Z.useRef)(t),
    [i, a] = (0, Z.useState)(),
    [o, s] = (0, Z.useState)(),
    c = (0, Z.useCallback)(() => {
      i && i.reInit(n.current, r.current);
    }, [i]);
  return (
    (0, Z.useEffect)(() => {
      Kt(n.current, e) || ((n.current = e), c());
    }, [e, c]),
    (0, Z.useEffect)(() => {
      Jt(r.current, t) || ((r.current = t), c());
    }, [t, c]),
    (0, Z.useEffect)(() => {
      if (Gt() && o) {
        Wn.globalOptions = qn.globalOptions;
        let e = Wn(o, n.current, r.current);
        return (a(e), () => e.destroy());
      }
      a(void 0);
    }, [o, a]),
    [s, i]
  );
}
var Z;
function Jn() {
  return (Jn = e(() => {
    ((Z = R()), Kn(), (qn.globalOptions = void 0));
  }))();
}
function Yn(e, { isMobile: t, reduceMotion: n, onVisibleIndexes: r }) {
  let i = null,
    a = !1,
    o = !1,
    s = e.selectedScrollSnap(),
    c = new Map(),
    l = () => {
      i = null;
      let a = e.rootNode().getBoundingClientRect(),
        s = e.slideNodes().map((e) => {
          let t = e.getBoundingClientRect(),
            n = Math.min(t.right, a.right) - Math.max(t.left, a.left);
          return {
            node: e,
            visibility: t.width > 0 ? Math.max(0, Math.min(1, n / t.width)) : 0,
          };
        });
      for (let { node: e, visibility: r } of s) {
        let i = c.get(e);
        if (t || i == null || n || o) {
          i?.animation?.stop();
          let a = Number(r > 0);
          (t ? (a = 1) : o && !n && (a = r),
            (e.style.opacity = String(a)),
            e.style.setProperty(
              `--work-task-scale`,
              String(t || n ? 1 : 0.95 + 0.05 * a),
            ),
            c.set(e, { visibility: r, phase: r > 0 ? `visible` : `hidden` }));
          continue;
        }
        if (r === 0)
          (i.animation?.stop(),
            (e.style.opacity = `0`),
            e.style.setProperty(`--work-task-scale`, `0.95`),
            (i.phase = `hidden`),
            (i.animation = void 0));
        else {
          let t = r - i.visibility,
            n = t > 1e-4 && i.phase !== `entering`,
            a = t < -1e-4 && i.phase !== `exiting`;
          (n || a) &&
            (i.animation?.stop(),
            (i.phase = n ? `entering` : `exiting`),
            (i.animation = ae(
              e,
              { opacity: +!!n, "--work-task-scale": n ? [0.95, 1] : 0.95 },
              {
                duration: n ? 0.2 : 0.075,
                delay: n ? 0.08 : 0,
                ease: n ? `easeInOut` : `easeOut`,
              },
            )));
        }
        i.visibility = r;
      }
      r(s.flatMap(({ visibility: e }, t) => (e >= 0.6 ? [t] : [])));
    },
    u = () => {
      ((a = !0), (s = e.selectedScrollSnap()), (o = !0));
    },
    d = () => {
      a = !1;
    },
    f = (t) => {
      t.detail === 0 || t.defaultPrevented || e.scrollTo(s, !0);
    },
    p = () => {
      a || (o = !1);
    },
    m = () => {
      i ??= requestAnimationFrame(l);
    },
    h = () => {
      ((a = !1),
        (o = !1),
        c.forEach((e) => e.animation?.stop()),
        c.clear(),
        m());
    };
  l();
  let g = e.rootNode();
  return (
    !t && !n && g.addEventListener(`click`, f),
    e
      .on(`pointerDown`, u)
      .on(`pointerUp`, d)
      .on(`select`, p)
      .on(`scroll`, m)
      .on(`reInit`, h)
      .on(`settle`, h),
    () => {
      (g.removeEventListener(`click`, f),
        i != null && cancelAnimationFrame(i),
        c.forEach((e, t) => {
          (e.animation?.stop(),
            t.style.removeProperty(`opacity`),
            t.style.removeProperty(`--work-task-scale`));
        }),
        e
          .off(`pointerDown`, u)
          .off(`pointerUp`, d)
          .off(`select`, p)
          .off(`scroll`, m)
          .off(`reInit`, h)
          .off(`settle`, h));
    }
  );
}
function Xn() {
  return (Xn = e(() => {
    ve();
  }))();
}
var Zn, Qn, $n, er, tr, nr;
function rr() {
  return (rr = e(() => {
    ((Zn = `_tile_1mda5_2`),
      (Qn = `_taskAction_1mda5_2`),
      ($n = `_controls_1mda5_2`),
      (er = `_carousel_1mda5_2`),
      (tr = `_slide_1mda5_2`),
      (nr = {
        tile: Zn,
        taskAction: Qn,
        controls: $n,
        carousel: er,
        slide: tr,
      }));
  }))();
}
function ir(e) {
  let t = (0, lr.c)(47),
    { tiles: r, loading: i, mailProvider: o, onDismiss: s } = e,
    c = i !== void 0 && i,
    l = C(),
    d = (0, ur.useId)(),
    f = a(),
    p = me(`(width < 640px)`),
    g;
  t[0] === l.locale
    ? (g = t[1])
    : ((g = n(l.locale)), (t[0] = l.locale), (t[1] = g));
  let _ = f ? 0 : 20,
    v = p || !f,
    y;
  t[2] !== g || t[3] !== _ || t[4] !== v
    ? ((y = {
        align: `start`,
        containScroll: `trimSnaps`,
        loop: !0,
        slidesToScroll: 1,
        direction: g,
        duration: _,
        watchDrag: v,
      }),
      (t[2] = g),
      (t[3] = _),
      (t[4] = v),
      (t[5] = y))
    : (y = t[5]);
  let [b, x] = qn(y),
    S;
  t[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((S = [0, 1, 2]), (t[6] = S))
    : (S = t[6]);
  let [w, T] = (0, ur.useState)(S),
    E,
    D;
  (t[7] !== x || t[8] !== p || t[9] !== f
    ? ((E = () => {
        if (x != null)
          return Yn(x, {
            isMobile: p,
            reduceMotion: f,
            onVisibleIndexes: (e) =>
              T((t) =>
                t.length === e.length && t.every((t, n) => t === e[n]) ? t : e,
              ),
          });
      }),
      (D = [x, p, f]),
      (t[7] = x),
      (t[8] = p),
      (t[9] = f),
      (t[10] = E),
      (t[11] = D))
    : ((E = t[10]), (D = t[11])),
    (0, ur.useLayoutEffect)(E, D));
  let O;
  t[12] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((O = u(
        `@container/work-tasks mx-(--home-composer-inline-inset) flex min-w-0 flex-col select-none`,
        nr.carousel,
      )),
      (t[12] = O))
    : (O = t[12]);
  let k;
  t[13] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((k = (0, Q.jsx)(Ye, {
        className: `size-5 shrink-0`,
        name: `lightbulb`,
      })),
      (t[13] = k))
    : (k = t[13]);
  let A;
  t[14] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((A = (0, Q.jsx)(h, {
        id: `chatgpt.tpp.work_discovery.tasks.heading`,
        defaultMessage: `See what Work can do`,
        description: `Heading above starter task tiles on the Work welcome screen; Work is the product mode name`,
      })),
      (t[14] = A))
    : (A = t[14]);
  let j;
  t[15] === d
    ? (j = t[16])
    : ((j = (0, Q.jsxs)(`div`, {
        className: `flex min-w-0 items-center gap-2`,
        children: [
          k,
          (0, Q.jsx)(`h2`, {
            id: d,
            className: `text-sm leading-5 font-medium text-default`,
            children: A,
          }),
        ],
      })),
      (t[15] = d),
      (t[16] = j));
  let M;
  t[17] !== x || t[18] !== l || t[19] !== c || t[20] !== s || t[21] !== f
    ? ((M =
        !c &&
        (0, Q.jsxs)(`div`, {
          className: u(`flex shrink-0 items-center`, nr.controls),
          children: [
            (0, Q.jsx)(m, {
              color: `ghostSecondary`,
              size: `inputIcon`,
              radius: `full`,
              "aria-label": l.formatMessage({
                id: `workOnboarding.previous`,
                defaultMessage: `Previous tasks`,
                description: `Accessible label for the previous button in the Work onboarding task carousel`,
              }),
              onClick: () => x?.scrollPrev(f),
              children: (0, Q.jsx)(L, { className: `rtl:rotate-180` }),
            }),
            (0, Q.jsx)(m, {
              color: `ghostSecondary`,
              size: `inputIcon`,
              radius: `full`,
              "aria-label": l.formatMessage({
                id: `workOnboarding.next`,
                defaultMessage: `Next tasks`,
                description: `Accessible label for the next button in the Work onboarding task carousel`,
              }),
              onClick: () => x?.scrollNext(f),
              children: (0, Q.jsx)(V, { className: `rtl:rotate-180` }),
            }),
            s &&
              (0, Q.jsx)(m, {
                color: `ghostSecondary`,
                size: `inputIcon`,
                radius: `full`,
                "aria-label": l.formatMessage({
                  id: `workOnboarding.dismiss`,
                  defaultMessage: `Dismiss Work suggestions`,
                  description: `Closes the Work starter tasks and completes onboarding`,
                }),
                onClick: s,
                children: (0, Q.jsx)(te, {}),
              }),
          ],
        })),
      (t[17] = x),
      (t[18] = l),
      (t[19] = c),
      (t[20] = s),
      (t[21] = f),
      (t[22] = M))
    : (M = t[22]);
  let N;
  t[23] !== j || t[24] !== M
    ? ((N = (0, Q.jsxs)(`div`, {
        className: `flex min-h-10 items-center justify-between gap-2 py-0.5 ps-3 max-sm:mb-1 sm:min-h-12 sm:py-1.5`,
        children: [j, M],
      })),
      (t[23] = j),
      (t[24] = M),
      (t[25] = N))
    : (N = t[25]);
  let P;
  t[26] === c
    ? (P = t[27])
    : ((P =
        c &&
        (0, Q.jsx)(`span`, {
          className: `sr-only`,
          role: `status`,
          children: (0, Q.jsx)(h, {
            id: `workOnboarding.loading`,
            defaultMessage: `Finding tasks for you…`,
            description: `Loading status while personalized Work starter tasks are being fetched`,
          }),
        })),
      (t[26] = c),
      (t[27] = P));
  let F = x == null && `sm:overflow-hidden`,
    I;
  t[28] === F
    ? (I = t[29])
    : ((I = u(`-m-1 overflow-visible p-1`, F)), (t[28] = F), (t[29] = I));
  let R;
  t[30] !== c || t[31] !== o || t[32] !== r || t[33] !== w
    ? ((R = c
        ? [0, 1, 2].map(ar)
        : r.map((e, t) =>
            (0, Q.jsx)(
              `div`,
              {
                className: nr.slide,
                inert: !w.includes(t),
                "aria-hidden": !w.includes(t),
                children: (0, Q.jsx)(or, { tile: e, mailProvider: o }),
              },
              e.id,
            ),
          )),
      (t[30] = c),
      (t[31] = o),
      (t[32] = r),
      (t[33] = w),
      (t[34] = R))
    : (R = t[34]);
  let z;
  t[35] === R
    ? (z = t[36])
    : ((z = (0, Q.jsx)(`div`, {
        className: `flex touch-pan-y touch-pinch-zoom items-stretch gap-3`,
        children: R,
      })),
      (t[35] = R),
      (t[36] = z));
  let B;
  t[37] !== I || t[38] !== z || t[39] !== b
    ? ((B = (0, Q.jsx)(`div`, {
        ref: b,
        className: I,
        "aria-live": `polite`,
        children: z,
      })),
      (t[37] = I),
      (t[38] = z),
      (t[39] = b),
      (t[40] = B))
    : (B = t[40]);
  let H;
  return (
    t[41] !== d || t[42] !== c || t[43] !== N || t[44] !== P || t[45] !== B
      ? ((H = (0, Q.jsxs)(`section`, {
          className: O,
          "aria-labelledby": d,
          "aria-busy": c,
          "data-work-onboarding-carousel": !0,
          children: [N, P, B],
        })),
        (t[41] = d),
        (t[42] = c),
        (t[43] = N),
        (t[44] = P),
        (t[45] = B),
        (t[46] = H))
      : (H = t[46]),
    H
  );
}
function ar(e) {
  return (0, Q.jsx)(
    `div`,
    {
      className: nr.slide,
      "aria-hidden": !0,
      children: (0, Q.jsxs)(`div`, {
        className: u(nr.tile, `motion-safe:animate-pulse`),
        children: [
          (0, Q.jsxs)(`div`, {
            className: `flex items-center justify-between gap-2`,
            children: [
              (0, Q.jsx)(`span`, { className: `size-6 rounded-md bg-text/10` }),
              (0, Q.jsx)(`span`, {
                className: `h-7 w-11 rounded-full bg-text/10`,
              }),
            ],
          }),
          (0, Q.jsxs)(`div`, {
            className: `flex flex-col gap-1`,
            children: [
              (0, Q.jsx)(`span`, {
                className: `h-5 w-4/5 rounded-md bg-text/10`,
              }),
              (0, Q.jsxs)(`span`, {
                className: `flex h-10 flex-col justify-between`,
                children: [
                  (0, Q.jsx)(`span`, {
                    className: `h-4 w-full rounded-md bg-text/10`,
                  }),
                  (0, Q.jsx)(`span`, {
                    className: `h-4 w-3/4 rounded-md bg-text/10`,
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
    },
    e,
  );
}
function or(e) {
  let t = (0, lr.c)(48),
    { tile: n, mailProvider: r } = e,
    i = C(),
    [a, o] = (0, ur.useState)(null),
    s = (0, ur.useRef)(!1),
    c;
  t[0] === n
    ? (c = t[1])
    : ((c = () => n.onImpression?.()), (t[0] = n), (t[1] = c));
  let l = (0, ur.useEffectEvent)(c),
    d = n.onImpression != null,
    f;
  t[2] !== a || t[3] !== l || t[4] !== d
    ? ((f = () => {
        if (a == null || !d) return;
        let e = new IntersectionObserver(
          (e) => {
            !s.current && e.some(sr) && ((s.current = !0), l());
          },
          { threshold: 0.5 },
        );
        return (e.observe(a), () => e.disconnect());
      }),
      (t[2] = a),
      (t[3] = l),
      (t[4] = d),
      (t[5] = f))
    : (f = t[5]);
  let p;
  (t[6] !== a || t[7] !== d
    ? ((p = [a, d]), (t[6] = a), (t[7] = d), (t[8] = p))
    : (p = t[8]),
    (0, ur.useEffect)(f, p));
  let g = n.tried && `opacity-50`,
    _;
  t[9] === g
    ? (_ = t[10])
    : ((_ = u(`flex h-6 min-w-6 shrink-0 items-center justify-center`, g)),
      (t[9] = g),
      (t[10] = _));
  let v;
  t[11] !== r || t[12] !== n.icon
    ? ((v = (0, Q.jsx)(cr, { category: n.icon, mailProvider: r })),
      (t[11] = r),
      (t[12] = n.icon),
      (t[13] = v))
    : (v = t[13]);
  let y;
  t[14] !== _ || t[15] !== v
    ? ((y = (0, Q.jsx)(`span`, { className: _, children: v })),
      (t[14] = _),
      (t[15] = v),
      (t[16] = y))
    : (y = t[16]);
  let b;
  t[17] !== i ||
  t[18] !== n.onSelect ||
  t[19] !== n.pending ||
  t[20] !== n.tried
    ? ((b = n.tried
        ? (0, Q.jsx)(`span`, {
            className: `flex h-6 items-center`,
            children: (0, Q.jsx)(ee, {
              className: `text-success`,
              "aria-label": i.formatMessage({
                id: `workOnboarding.tried`,
                defaultMessage: `Tried`,
                description: `The user has started this onboarding task; the task itself may still be running`,
              }),
            }),
          })
        : (0, Q.jsx)(m, {
            className: nr.taskAction,
            color: `cardAction`,
            size: `cardAction`,
            focusRing: `none`,
            disabled: n.pending,
            onClick: n.onSelect,
            children: (0, Q.jsx)(h, {
              id: `workOnboarding.try`,
              defaultMessage: `Try`,
              description: `Starts the selected Work onboarding task in a new conversation`,
            }),
          })),
      (t[17] = i),
      (t[18] = n.onSelect),
      (t[19] = n.pending),
      (t[20] = n.tried),
      (t[21] = b))
    : (b = t[21]);
  let x;
  t[22] !== y || t[23] !== b
    ? ((x = (0, Q.jsxs)(`div`, {
        className: `flex flex-wrap items-center justify-between gap-2`,
        children: [y, b],
      })),
      (t[22] = y),
      (t[23] = b),
      (t[24] = x))
    : (x = t[24]);
  let w = n.tried ? `text-tertiary` : `text-default`,
    T;
  t[25] === w
    ? (T = t[26])
    : ((T = u(`flex flex-col gap-1 text-sm leading-5`, w)),
      (t[25] = w),
      (t[26] = T));
  let E;
  t[27] !== n.title || t[28] !== n.tried
    ? ((E = n.tried ? (0, Q.jsx)(`s`, { children: n.title }) : n.title),
      (t[27] = n.title),
      (t[28] = n.tried),
      (t[29] = E))
    : (E = t[29]);
  let D;
  t[30] === E
    ? (D = t[31])
    : ((D = (0, Q.jsx)(`h3`, {
        className: `line-clamp-2 font-normal`,
        children: E,
      })),
      (t[30] = E),
      (t[31] = D));
  let O = n.tried ? `text-tertiary opacity-50` : `text-secondary`,
    k;
  t[32] === O
    ? (k = t[33])
    : ((k = u(`line-clamp-2`, O)), (t[32] = O), (t[33] = k));
  let A;
  t[34] !== k || t[35] !== n.description
    ? ((A = (0, Q.jsx)(`p`, { className: k, children: n.description })),
      (t[34] = k),
      (t[35] = n.description),
      (t[36] = A))
    : (A = t[36]);
  let j;
  t[37] !== T || t[38] !== D || t[39] !== A
    ? ((j = (0, Q.jsxs)(`div`, { className: T, children: [D, A] })),
      (t[37] = T),
      (t[38] = D),
      (t[39] = A),
      (t[40] = j))
    : (j = t[40]);
  let M;
  t[41] !== n.href || t[42] !== n.title
    ? ((M =
        n.href &&
        (0, Q.jsx)(S, {
          className: `absolute inset-0 rounded-3xl focus-visible:outline-hidden`,
          to: n.href,
          children: (0, Q.jsx)(`span`, {
            className: `sr-only`,
            children: (0, Q.jsx)(h, {
              id: `workOnboarding.openConversation`,
              defaultMessage: `Open conversation for {task}`,
              description: `Accessible link on a tried Work task tile; task is its title`,
              values: { task: n.title },
            }),
          }),
        })),
      (t[41] = n.href),
      (t[42] = n.title),
      (t[43] = M))
    : (M = t[43]);
  let N;
  return (
    t[44] !== j || t[45] !== M || t[46] !== x
      ? ((N = (0, Q.jsxs)(`article`, {
          ref: o,
          className: nr.tile,
          children: [x, j, M],
        })),
        (t[44] = j),
        (t[45] = M),
        (t[46] = x),
        (t[47] = N))
      : (N = t[47]),
    N
  );
}
function sr(e) {
  return e.isIntersecting && e.intersectionRatio >= 0.5;
}
function cr(e) {
  let t = (0, lr.c)(16),
    { category: n, mailProvider: i } = e;
  if (n === `apps` || n === `messaging`) {
    let e;
    t[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Q.jsx)(D, { className: `size-5`, "aria-hidden": !0 })),
        (t[0] = e))
      : (e = t[0]);
    let n = e;
    if (i === `microsoft`) {
      let e;
      (t[1] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Q.jsx)(kt, { className: `size-5`, "aria-hidden": !0 })),
          (t[1] = e))
        : (e = t[1]),
        (n = e));
    } else if (i === `google`) {
      let e;
      (t[2] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Q.jsx)(x, { className: `size-5`, "aria-hidden": !0 })),
          (t[2] = e))
        : (e = t[2]),
        (n = e));
    }
    let r, a;
    t[3] === i
      ? ((r = t[4]), (a = t[5]))
      : ((r =
          i === `microsoft`
            ? (0, Q.jsx)(Tt, { className: `size-5`, "aria-hidden": !0 })
            : (0, Q.jsx)(O, { className: `size-5`, "aria-hidden": !0 })),
        (a =
          i === `microsoft`
            ? (0, Q.jsx)(s, {})
            : (0, Q.jsx)(d, { className: `size-5`, "aria-hidden": !0 })),
        (t[3] = i),
        (t[4] = r),
        (t[5] = a));
    let o;
    return (
      t[6] !== n || t[7] !== r || t[8] !== a
        ? ((o = (0, Q.jsxs)(rt, {
            size: `medium`,
            surface: `white`,
            children: [r, a, n],
          })),
          (t[6] = n),
          (t[7] = r),
          (t[8] = a),
          (t[9] = o))
        : (o = t[9]),
      o
    );
  }
  if (n === `email`) {
    let e;
    return (
      t[10] === i
        ? (e = t[11])
        : ((e =
            i === `microsoft`
              ? (0, Q.jsx)(Tt, { className: `size-6`, "aria-hidden": !0 })
              : (0, Q.jsx)(O, { className: `size-6`, "aria-hidden": !0 })),
          (t[10] = i),
          (t[11] = e)),
      e
    );
  }
  if (n === `website`) {
    let e;
    return (
      t[12] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Q.jsx)(r, { className: `size-6`, "aria-hidden": !0 })),
          (t[12] = e))
        : (e = t[12]),
      e
    );
  }
  let a;
  t[13] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = {
        artifact: `text-document`,
        presentation: `ppt-document`,
        message: `bubble-on-bubble`,
        calendar: `calendar`,
        document: `text-document`,
        chart: `bar-chart`,
        browser: `pointer`,
        automation: `checkmark-circle`,
        skill: `block-stack, skills`,
        other: `bubble-on-bubble`,
      }),
      (t[13] = a))
    : (a = t[13]);
  let o = a[n],
    c;
  return (
    t[14] === o
      ? (c = t[15])
      : ((c = (0, Q.jsx)(Ye, { className: `size-6`, name: o })),
        (t[14] = o),
        (t[15] = c)),
    c
  );
}
var lr, ur, Q;
function dr() {
  return (dr = e(() => {
    ((lr = he()),
      T(),
      Jn(),
      (ur = R()),
      g(),
      A(),
      Je(),
      nt(),
      v(),
      be(),
      p(),
      Te(),
      N(),
      k(),
      wt(),
      Ot(),
      o(),
      E(),
      Ce(),
      Xn(),
      rr(),
      (Q = U()));
  }))();
}
function fr(e) {
  let t = (0, br.c)(2),
    { children: n } = e,
    r;
  return (
    t[0] === n
      ? (r = t[1])
      : ((r = (0, $.jsxs)($.Fragment, {
          children: [
            null,
            (0, $.jsx)($.Fragment, {
              children: (0, $.jsx)(pr, { children: n }),
            }),
          ],
        })),
        (t[0] = n),
        (t[1] = r)),
    r
  );
}
function pr(e) {
  let t = (0, br.c)(5),
    { children: n } = e,
    r = xe(Ke);
  if (xe(Ve) && r != null) {
    let e;
    return (
      t[0] !== n || t[1] !== r
        ? ((e = (0, $.jsx)(mr, { identity: r, children: n })),
          (t[0] = n),
          (t[1] = r),
          (t[2] = e))
        : (e = t[2]),
      e
    );
  }
  let i;
  return (
    t[3] === n
      ? (i = t[4])
      : ((i = (0, $.jsxs)($.Fragment, {
          children: [null, (0, $.jsx)($.Fragment, { children: n })],
        })),
        (t[3] = n),
        (t[4] = i)),
    i
  );
}
function mr(e) {
  let t = (0, br.c)(6),
    { children: n, identity: r } = e,
    i;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((i = { disableExposureLog: !0 }), (t[0] = i))
    : (i = t[0]);
  let a = j(`2619337129`, i),
    o = j(`3133640912`);
  if (a.get(`version`, 3) === 0 || !o.get(`enabled`, !1)) {
    let e;
    return (
      t[1] === n
        ? (e = t[2])
        : ((e = (0, $.jsx)($.Fragment, { children: n })),
          (t[1] = n),
          (t[2] = e)),
      e
    );
  }
  let s;
  return (
    t[3] !== n || t[4] !== r
      ? ((s = (0, $.jsx)(hr, {
          identity: r,
          source: `temporal`,
          providerId: `enterprise-work-task-tiles`,
          children: n,
        })),
        (t[3] = n),
        (t[4] = r),
        (t[5] = s))
      : (s = t[5]),
    s
  );
}
function hr(e) {
  let t = (0, br.c)(8),
    { children: n, identity: r, source: i, providerId: a } = e,
    { data: o, isPending: s } = xe(de),
    c = xe(je),
    l = F(Le, c),
    u = xe(ke),
    d = De(),
    f = Re(d, gr, `document`);
  if (s) {
    let e;
    return (
      t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)(ir, { tiles: [], loading: !0 })), (t[0] = e))
        : (e = t[0]),
      e
    );
  }
  if (
    o?.seenAnnouncements?.[`oai/apps/hasCompletedTppOnboarding`] != null ||
    !o?.eligibleAnnouncements?.includes(`oai/apps/hasCompletedTppOnboarding`)
  ) {
    let e;
    return (
      t[1] === n
        ? (e = t[2])
        : ((e = (0, $.jsx)($.Fragment, { children: n })),
          (t[1] = n),
          (t[2] = e)),
      e
    );
  }
  if (!f || u || l.length > 0) return null;
  let p = `${r.accountId}:${r.userId}:${i}:${a}`,
    m;
  return (
    t[3] !== r || t[4] !== a || t[5] !== i || t[6] !== p
      ? ((m = (0, $.jsx)(_r, { identity: r, source: i, providerId: a }, p)),
        (t[3] = r),
        (t[4] = a),
        (t[5] = i),
        (t[6] = p),
        (t[7] = m))
      : (m = t[7]),
    m
  );
}
function gr(e) {
  return !e.hasText();
}
function _r(e) {
  let n = (0, br.c)(47),
    { identity: r, source: i, providerId: a } = e,
    o = oe(c),
    s = C(),
    l = ne(),
    { search: u } = ce(),
    [d] = (0, xr.useState)(yr),
    f = (0, xr.useRef)(!1),
    p = a === `enterprise-work-task-tiles`,
    g = xe(je),
    _;
  n[0] !== g || n[1] !== p || n[2] !== r
    ? ((_ = p ? null : { identity: r, conversationId: g }),
      (n[0] = g),
      (n[1] = p),
      (n[2] = r),
      (n[3] = _))
    : (_ = n[3]);
  let v = G(it, _),
    y = v?.sourceAttributionId ?? d,
    { data: b, isPending: x } = F(Be, p ? r : null),
    S = p && x,
    w = p ? (b ?? null) : void 0,
    T;
  n[4] !== r || n[5] !== s.locale || n[6] !== a || n[7] !== i || n[8] !== w
    ? ((T = { ...r, source: i, providerId: a, locale: s.locale, role: w }),
      (n[4] = r),
      (n[5] = s.locale),
      (n[6] = a),
      (n[7] = i),
      (n[8] = w),
      (n[9] = T))
    : (T = n[9]);
  let E = T,
    D = !S,
    O;
  n[10] === D ? (O = n[11]) : ((O = { enabled: D }), (n[10] = D), (n[11] = O));
  let { data: k, isError: A, isFetching: N } = F(xt, E, O),
    { data: P, isFetching: I } = F(St, r),
    L = F(ft, r),
    R = F(ut, r),
    z = F(Ue, r),
    { mutate: B, variables: V, isPending: U, isError: W } = xe(lt),
    ee =
      V?.identity.accountId === r.accountId &&
      V.identity.userId === r.userId &&
      V.generation === z,
    te = ee && U,
    K = ee && W,
    re = F(Rt, r),
    ie = F(Ft, r),
    ae = j(`131701769`),
    se = k?.status === `pending` ? Dt : k?.cards,
    le = S ? void 0 : se?.filter((e) => e.kind === `prompt` || !q(u)),
    de =
      le == null
        ? void 0
        : bt(
            le,
            ie || (re != null && re <= ae.get(`low_connector_max_plugins`, 0)),
            a,
          ),
    fe = S || k == null || (k.status === `ready` && k.cards.length === 0),
    pe,
    me;
  (n[12] !== g || n[13] !== p || n[14] !== r || n[15] !== o
    ? ((pe = () => {
        p || (ot(o, r, g), st(o, r));
      }),
      (me = [o, r, g, p]),
      (n[12] = g),
      (n[13] = p),
      (n[14] = r),
      (n[15] = o),
      (n[16] = pe),
      (n[17] = me))
    : ((pe = n[16]), (me = n[17])),
    (0, xr.useEffect)(pe, me));
  let J, he;
  (n[18] !== o || n[19] !== y
    ? ((J = () => {
        t(o, $e, {
          onboardingPresentation: `task_tiles`,
          sourceAttributionId: y,
        });
      }),
      (he = [o, y]),
      (n[18] = o),
      (n[19] = y),
      (n[20] = J),
      (n[21] = he))
    : ((J = n[20]), (he = n[21])),
    (0, xr.useEffect)(J, he));
  let ge = !S && k?.status === `ready` && !N && !I,
    _e =
      ge &&
      de != null &&
      de.length > 0 &&
      de.every((e) => L[yt(s, e)] !== void 0);
  (0, xr.useEffect)(() => {
    _e &&
      R == null &&
      !te &&
      !K &&
      B({ identity: r, generation: z, sourceAttributionId: y, dismissed: !1 });
  }, [_e, R, te, K, B, r, z, y]);
  let ve;
  n[22] !== s || n[23] !== o
    ? ((ve = () => {
        o.get(M).warning(
          s.formatMessage({
            id: `workOnboarding.submitError`,
            defaultMessage: `Couldn't start task. Please try again`,
            description: `Toast when a Work starter task fails before submission`,
          }),
        );
      }),
      (n[22] = s),
      (n[23] = o),
      (n[24] = ve))
    : (ve = n[24]);
  let ye = ve,
    be = ir,
    Se = P?.mx_provider,
    Ce;
  n[25] !== B || n[26] !== te || n[27] !== z || n[28] !== r || n[29] !== y
    ? ((Ce = te
        ? void 0
        : () =>
            B({
              identity: r,
              sourceAttributionId: y,
              dismissed: !0,
              generation: z,
            })),
      (n[25] = B),
      (n[26] = te),
      (n[27] = z),
      (n[28] = r),
      (n[29] = y),
      (n[30] = Ce))
    : (Ce = n[30]);
  let we = (de ?? []).map((e, t) => {
      let n = yt(s, e),
        i = L[n],
        a = e.description ?? (e.kind === `prompt` ? e.prompt : void 0);
      return {
        id: e.id,
        title: _t(s, e.label),
        description: a == null ? void 0 : _t(s, a),
        icon:
          e.category === `artifact` && e.source === `static`
            ? `presentation`
            : e.category,
        tried: i !== void 0,
        href: i == null ? void 0 : H(i),
        pending: R != null,
        onImpression: () => {
          At(o, `impression`, e, t + 1, y);
        },
        onSelect: () => {
          ((v == null ? !f.current : !o.get(v.engaged$)) &&
            (v == null ? (f.current = !0) : o.set(v.engaged$, !0),
            o.get(ue).count(`default`, `tpp_onboarding_engaged`, jt(e, t + 1))),
            Bt(o, {
              card: e,
              cards: de ?? [],
              personalized: ge,
              identity: r,
              sourceAttributionId: y,
              position: t + 1,
              navigate: l,
              search: u,
              recommendation: E,
            }).catch(ye));
        },
      };
    }),
    Te;
  n[31] !== be || n[32] !== fe || n[33] !== Se || n[34] !== Ce || n[35] !== we
    ? ((Te = (0, $.jsx)(be, {
        loading: fe,
        mailProvider: Se,
        onDismiss: Ce,
        tiles: we,
      })),
      (n[31] = be),
      (n[32] = fe),
      (n[33] = Se),
      (n[34] = Ce),
      (n[35] = we),
      (n[36] = Te))
    : (Te = n[36]);
  let Ee;
  n[37] !== B ||
  n[38] !== V ||
  n[39] !== K ||
  n[40] !== A ||
  n[41] !== E ||
  n[42] !== o
    ? ((Ee =
        (A || K) &&
        (0, $.jsxs)(`div`, {
          role: `alert`,
          className: `flex items-center gap-2 text-sm text-secondary`,
          children: [
            (0, $.jsx)(h, {
              id: `workOnboarding.loadError`,
              defaultMessage: `Something went wrong. Please try again`,
              description: `Recoverable error while loading or dismissing Work onboarding task tiles`,
            }),
            (0, $.jsx)(m, {
              color: `secondary`,
              onClick: () => {
                (K && V != null && B(V),
                  A && (o.query.setData(xt, E, vr), o.query.invalidate(xt, E)));
              },
              children: (0, $.jsx)(h, {
                id: `workOnboarding.retry`,
                defaultMessage: `Retry`,
                description: `Retries loading Work onboarding suggestions after an error`,
              }),
            }),
          ],
        })),
      (n[37] = B),
      (n[38] = V),
      (n[39] = K),
      (n[40] = A),
      (n[41] = E),
      (n[42] = o),
      (n[43] = Ee))
    : (Ee = n[43]);
  let De;
  return (
    n[44] !== Te || n[45] !== Ee
      ? ((De = (0, $.jsxs)(`div`, {
          className: `flex flex-col gap-3`,
          children: [Te, Ee],
        })),
        (n[44] = Te),
        (n[45] = Ee),
        (n[46] = De))
      : (De = n[46]),
    De
  );
}
function vr(e) {
  return e == null ? e : { ...e, startedAt: Date.now() };
}
function yr() {
  return crypto.randomUUID();
}
var br, xr, $;
function Sr() {
  return (Sr = e(() => {
    ((br = he()),
      Ze(),
      W(),
      (xr = R()),
      g(),
      A(),
      J(),
      ct(),
      Pe(),
      Ee(),
      z(),
      fe(),
      Me(),
      v(),
      w(),
      Ge(),
      He(),
      P(),
      We(),
      f(),
      l(),
      vt(),
      Et(),
      Mt(),
      zt(),
      Ct(),
      dt(),
      Ht(),
      dr(),
      ($ = U()));
  }))();
}
Sr();
export { fr as WorkOnboardingSuggestions };
//# sourceMappingURL=suggestions-376b107bfd68.js.map
