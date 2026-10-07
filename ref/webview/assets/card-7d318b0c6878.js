const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./wallet-card-f1157966958b.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./status-8681de474177.js",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
    ]),
) => i.map((i) => d[i]);
import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as n,
  Bdn as r,
  CW as i,
  D$ as a,
  DW as o,
  Dqt as s,
  F$ as c,
  FE as l,
  FW as u,
  GJt as d,
  Hcn as f,
  Hdn as p,
  Hft as m,
  I1t as h,
  IE as g,
  J7 as _,
  JJt as v,
  Jht as y,
  KH as ee,
  KJt as b,
  Lun as te,
  ME as ne,
  Ndn as re,
  Nin as x,
  O5t as ie,
  Oin as S,
  P$ as C,
  PE as w,
  QJt as ae,
  Qht as oe,
  Qun as T,
  Rdn as E,
  Rft as D,
  Rln as se,
  Sdn as O,
  TE as k,
  UPt as A,
  Ucn as ce,
  Vdn as le,
  Vft as j,
  XG as ue,
  YH as M,
  YPt as de,
  Z3 as fe,
  ZH as N,
  ZJt as P,
  ZS as F,
  Zht as I,
  _Rt as pe,
  _Yt as me,
  _dn as L,
  aun as R,
  cfn as z,
  cft as he,
  dYt as ge,
  eC as _e,
  eln as B,
  eut as V,
  f7t as H,
  gYt as U,
  gut as W,
  ikt as ve,
  iut as ye,
  jdn as G,
  k5t as be,
  kqt as xe,
  lkt as Se,
  lut as Ce,
  m7t as we,
  mkt as Te,
  oft as Ee,
  qG as K,
  qJt as q,
  rut as De,
  sfn as Oe,
  tC as ke,
  tut as Ae,
  uYt as J,
  udn as je,
  uut as Y,
  vNt as Me,
  vYt as X,
  vtt as Ne,
  wE as Pe,
  y7t as Fe,
  zln as Ie,
} from "./app-shared-122c56612a72.js";
import {
  $p as Z,
  BMn as Le,
  Cd as Re,
  DB as ze,
  FTt as Be,
  GMn as Ve,
  ITt as He,
  J6 as Ue,
  MB as We,
  OLt as Ge,
  SMn as Ke,
  Sd as qe,
  T as Je,
  Tt as Ye,
  Umt as Xe,
  Wmt as Ze,
  Xp as Qe,
  Zp as $e,
  _ as et,
  avn as tt,
  b as nt,
  brn as rt,
  em as it,
  g as at,
  h as ot,
  hF as st,
  hPn as ct,
  iE as lt,
  kLt as ut,
  m as dt,
  mF as ft,
  pPn as pt,
  q6 as mt,
  rE as ht,
  tvn as gt,
  v as _t,
  w as vt,
  wMn as yt,
  wt as bt,
  x as xt,
  y as St,
  yrn as Ct,
} from "./app-initial-69cd8dbddec5.js";
import {
  a as wt,
  c as Tt,
  o as Et,
  s as Dt,
} from "./mcp-plugin-logo-3b208023b9f0.js";
import { i as Ot, n as kt, r as At, t as jt } from "./panel-77b2492ffc7c.js";
import {
  i as Mt,
  n as Nt,
  r as Pt,
  t as Ft,
} from "./request-panel-de0ffa965fae.js";
import { n as It, t as Lt } from "./browser-auth-header-da2fe16d3287.js";
import { n as Rt, t as zt } from "./status-8681de474177.js";
function Bt(e) {
  if (!Yt.test(e) || e.length % 4 == 1) return !1;
  try {
    let t = `=`.repeat((4 - (e.length % 4)) % 4),
      n = oe(`${e.replaceAll(`-`, `+`).replaceAll(`_`, `/`)}${t}`);
    return n.byteLength >= 1 && n.byteLength <= 4096 && y(n) === e;
  } catch {
    return !1;
  }
}
function Vt(e) {
  if (
    typeof e.request_id != `string` ||
    !e.request_id.trim() ||
    !e.thread_id.trim() ||
    (e.turn_id != null && !e.turn_id.trim()) ||
    e.params.threadId !== e.thread_id ||
    (e.params.turnId != null && e.params.turnId !== e.turn_id)
  )
    return null;
  let t = E({ "openai/location": G() }).safeParse(e.params._meta);
  if (t.success) {
    let n = Gt.safeParse(e.params);
    return n.success && le({}).safeParse(t.data[`openai/location`]).success
      ? { kind: `location`, message: n.data.message }
      : null;
  }
  if (e.params.mode === `openai/userVerification`) {
    let t = Jt.safeParse(e.params);
    return t.success
      ? V({
          ...t.data,
          turnId: t.data.turnId ?? null,
          _meta: t.data._meta ?? null,
        })
      : null;
  }
  if (
    e.params.mode === `url` ||
    e.params.mode === `openaiForm` ||
    e.params.mode === `openai/form`
  ) {
    let t =
      e.params.mode === `url` ? Kt.safeParse(e.params) : qt.safeParse(e.params);
    return t.success
      ? V({
          ...t.data,
          turnId: t.data.turnId ?? null,
          _meta: t.data._meta ?? null,
        })
      : null;
  }
  let n = Gt.safeParse(e.params);
  if (!n.success) return null;
  let r = n.data,
    i = E({ codex_approval_kind: p() }).safeParse(r._meta);
  if (i.success && i.data.codex_approval_kind === `wallet_enrollment`) {
    let e = r.requestedSchema;
    return r.serverName === `codex_apps` &&
      Object.keys(e.properties).length === 1 &&
      e.properties.registration_id?.type === `string` &&
      e.required?.length === 1 &&
      e.required[0] === `registration_id`
      ? { kind: `walletEnrollment` }
      : null;
  }
  if (
    i.success &&
    [`tool_suggestion`, `mcp_tool_call`].includes(i.data.codex_approval_kind) &&
    (Object.keys(r.requestedSchema.properties).length !== 0 ||
      (r.requestedSchema.required?.length ?? 0) !== 0)
  )
    return null;
  let a = V({
    ...r,
    turnId: r.turnId ?? null,
    mode: `form`,
    _meta: r._meta ?? null,
    requestedSchema: {
      ...r.requestedSchema,
      properties: Object.fromEntries(
        Object.entries(r.requestedSchema.properties).map(([e, t]) => [
          e,
          t.type === `array`
            ? {
                ...t,
                minItems: t.minItems == null ? void 0 : BigInt(t.minItems),
                maxItems: t.maxItems == null ? void 0 : BigInt(t.maxItems),
              }
            : t,
        ]),
      ),
    },
  });
  if (a?.kind === `formElicitation`) {
    if (i.success) return null;
    if (
      Object.keys(r.requestedSchema.properties).length === 0 &&
      (r.requestedSchema.required?.length ?? 0) === 0
    )
      return r.message.trim()
        ? {
            ...a,
            kind: `generic`,
            metadata: r._meta ?? null,
            requestedSchema: r.requestedSchema,
            toolParams: null,
          }
        : null;
  }
  return a;
}
function Ht(e, t) {
  let n = t == null ? null : Vt(t);
  if (n?.kind === `legacyOpenAIForm`) {
    let e = Object.values(n.schema.properties);
    if (e.length === 1 && e[0]?.type === `openai/imagePicker`) return !1;
  }
  return (
    (n?.kind === `browserAuth` ||
      n?.kind === `location` ||
      n?.kind === `formElicitation` ||
      n?.kind === `openaiForm` ||
      n?.kind === `legacyOpenAIForm`) &&
    n.message === e
  );
}
function Ut(e) {
  if (e.suggest_type !== `install`) return null;
  if (e.tool_type === `connector`)
    return e.tool_id.trim()
      ? { connectorIds: [e.tool_id], pluginId: null }
      : null;
  let t = E({
    remote_plugin_id: p().trim().min(1),
    app_connector_ids: O(p().trim().min(1)).min(1),
  }).safeParse(e);
  return t.success
    ? {
        connectorIds: [...new Set(t.data.app_connector_ids)],
        pluginId: t.data.remote_plugin_id,
      }
    : null;
}
var Wt, Gt, Kt, qt, Jt, Yt;
function Xt() {
  return (Xt = e(() => {
    (R(),
      je(),
      Ae(),
      I(),
      (Wt = {
        threadId: p(),
        turnId: p().nullish(),
        serverName: p(),
        _meta: G().nullish(),
      }),
      (Gt = se
        .extend(Wt)
        .refine(({ requestedSchema: e }) =>
          Object.values(e.properties).every(
            (e) =>
              e.type !== `array` ||
              [e.minItems, e.maxItems].every(
                (e) => e == null || (Number.isSafeInteger(e) && e >= 0),
              ),
          ),
        )),
      (Kt = Ie.extend(Wt)),
      (qt = se.extend({
        ...Wt,
        mode: L([`openaiForm`, `openai/form`]),
        requestedSchema: G(),
      })),
      (Jt = E({
        threadId: Wt.threadId,
        turnId: Wt.turnId,
        serverName: re(`codex_apps`),
        mode: re(`openai/userVerification`),
        _meta: Wt._meta,
        title: p().min(1),
        description: p(),
        challenge: p().refine(Bt),
      })),
      (Yt = /^[A-Za-z0-9_-]+$/u));
  }))();
}
function Zt(e) {
  let t = (0, Qt.c)(6),
    n = we(d),
    r;
  t[0] !== e || t[1] !== n.queryClient
    ? ((r = nt(e, n.queryClient)),
      (t[0] = e),
      (t[1] = n.queryClient),
      (t[2] = r))
    : (r = t[2]);
  let i = r,
    { data: a } = ge(i.availability, n.queryClient),
    o = i.candidates.enabled && a?.available === !0 && a.reuse_enabled,
    s;
  return (
    t[3] !== i.candidates || t[4] !== o
      ? ((s = { ...i.candidates, staleTime: 3e4, enabled: o }),
        (t[3] = i.candidates),
        (t[4] = o),
        (t[5] = s))
      : (s = t[5]),
    v(s, n.queryClient),
    null
  );
}
var Qt;
function $t() {
  return ($t = e(() => {
    ((Qt = Oe()), J(), q(), H(), b(), xt());
  }))();
}
var en, tn;
function nn() {
  return (nn = e(() => {
    (z(),
      (en = B()),
      (tn = (e) =>
        (0, en.jsxs)(`svg`, {
          width: 20,
          height: 20,
          viewBox: `0 0 20 20`,
          fill: `none`,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: [
            (0, en.jsx)(`path`, {
              fillRule: `evenodd`,
              clipRule: `evenodd`,
              d: `M9.93164 1.71875C12.8109 1.71875 14.8478 3.8104 14.9276 6.80664C16.4338 7.13884 17.4316 8.38385 17.4316 10.0521V15.0627C17.4316 17.0209 16.0566 18.396 14.0983 18.396H5.76497C3.80668 18.396 2.43169 17.0209 2.43164 15.0627V10.0521C2.43166 8.38413 3.42909 7.1391 4.9349 6.80664C5.01464 3.81039 7.05241 1.71875 9.93164 1.71875ZM9.93164 3.38542C8.05806 3.38542 6.7197 4.74898 6.60726 6.71875H13.256C13.1436 4.74898 11.8052 3.38542 9.93164 3.38542Z`,
              fill: `#8B72E5`,
            }),
            (0, en.jsx)(`path`, {
              d: `M9.94206 10.0521C10.8586 10.0522 11.6087 10.8022 11.6087 11.7187C11.6087 12.3366 11.2677 12.8787 10.7648 13.1665V14.2187C10.7648 14.677 10.3898 15.052 9.93148 15.0521C9.47314 15.0521 9.09814 14.6771 9.09814 14.2187V13.1543C8.6067 12.8636 8.27539 12.3281 8.27539 11.7187C8.27542 10.8021 9.02541 10.0521 9.94206 10.0521Z`,
              fill: `#CCCBFF`,
            }),
          ],
        })));
  }))();
}
function rn(e) {
  let t = (0, an.c)(19),
    {
      inCard: n,
      client: r,
      context: i,
      operation: a,
      onReconcile: o,
      onInspectBrowser: s,
      onSkip: c,
    } = e,
    l = n !== void 0 && n,
    [u, d] = (0, on.useState)(a),
    [f, p] = (0, on.useState)(!1),
    m;
  t[0] !== f || t[1] !== r || t[2] !== i || t[3] !== o || t[4] !== u
    ? ((m = async () => {
        if (!f) {
          p(!0);
          try {
            let e = await r.reconcile(i, u);
            (d(e), await o?.(e));
          } catch {}
          p(!1);
        }
      }),
      (t[0] = f),
      (t[1] = r),
      (t[2] = i),
      (t[3] = o),
      (t[4] = u),
      (t[5] = m))
    : (m = t[5]);
  let h = m,
    g =
      u.fill_status === `submitted` || u.fill_status === `unknown`
        ? u.fill_status
        : `not_submitted`,
    _;
  t[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_ = (0, sn.jsx)(x, {
        id: `browserAuth.savedCredentials.outcome.skipUnknownManual`,
        defaultMessage: `Not now`,
        description: `Declines an uncertain manual website sign-in request and resumes the task without resending credentials.`,
      })),
      (t[6] = _))
    : (_ = t[6]);
  let v;
  t[7] !== h || t[8] !== u.fill_status || t[9] !== u.statusAvailable
    ? ((v =
        u.fill_status === `unknown` || u.statusAvailable === !1
          ? void 0
          : () => void h()),
      (t[7] = h),
      (t[8] = u.fill_status),
      (t[9] = u.statusAvailable),
      (t[10] = v))
    : (v = t[10]);
  let y;
  return (
    t[11] !== f ||
    t[12] !== l ||
    t[13] !== s ||
    t[14] !== c ||
    t[15] !== u.save_status ||
    t[16] !== g ||
    t[17] !== v
      ? ((y = (0, sn.jsx)(dt, {
          inCard: l,
          fillStatus: g,
          saveStatus: u.save_status,
          checking: f,
          onInspectBrowser: s,
          onDone: c,
          doneLabel: _,
          onCheckStatus: v,
        })),
        (t[11] = f),
        (t[12] = l),
        (t[13] = s),
        (t[14] = c),
        (t[15] = u.save_status),
        (t[16] = g),
        (t[17] = v),
        (t[18] = y))
      : (y = t[18]),
    y
  );
}
var an, on, sn;
function cn() {
  return (cn = e(() => {
    ((an = Oe()), (on = z()), S(), ot(), (sn = B()));
  }))();
}
function ln(e) {
  let t = (0, dn.c)(213),
    {
      client: n,
      elicitations: r,
      accountId: i,
      userId: o,
      hostId: s,
      roomId: l,
      messageId: u,
      request: d,
      auth: f,
      presentation: p,
    } = e,
    m = p === void 0 ? `message` : p,
    h = we(a),
    g = Fe($e),
    v = Fe(c),
    y = Fe(gt),
    ee;
  t[0] !== i || t[1] !== u || t[2] !== d.status || t[3] !== l || t[4] !== o
    ? ((ee = [`messaging-browser-auth`, i, o, l, u, d.status]),
      (t[0] = i),
      (t[1] = u),
      (t[2] = d.status),
      (t[3] = l),
      (t[4] = o),
      (t[5] = ee))
    : (ee = t[5]);
  let b;
  t[6] !== r || t[7] !== u || t[8] !== l
    ? ((b = (e) => {
        let { signal: t } = e;
        return r.read(l, u, t);
      }),
      (t[6] = r),
      (t[7] = u),
      (t[8] = l),
      (t[9] = b))
    : (b = t[9]);
  let te = d.status !== `resolved` && d.status !== `expired`,
    re;
  t[10] !== ee || t[11] !== b || t[12] !== te
    ? ((re = {
        queryKey: ee,
        queryFn: b,
        enabled: te,
        staleTime: 0,
        retry: !1,
      }),
      (t[10] = ee),
      (t[11] = b),
      (t[12] = te),
      (t[13] = re))
    : (re = t[13]);
  let { data: S, isFetching: C, isError: w, refetch: ae } = ge(re),
    oe;
  t[14] !== i ||
  t[15] !== f.challengeId ||
  t[16] !== s ||
  t[17] !== d.thread_id ||
  t[18] !== o
    ? ((oe = {
        accountId: i,
        userId: o,
        hostId: s,
        conversationId: d.thread_id,
        challengeId: f.challengeId,
      }),
      (t[14] = i),
      (t[15] = f.challengeId),
      (t[16] = s),
      (t[17] = d.thread_id),
      (t[18] = o),
      (t[19] = oe))
    : (oe = t[19]);
  let T = oe,
    E;
  t[20] === T
    ? (E = t[21])
    : ((E = [`messaging-browser-auth-operation`, T]), (t[20] = T), (t[21] = E));
  let D;
  t[22] !== n || t[23] !== T
    ? ((D = () => n.readOperation(T)), (t[22] = n), (t[23] = T), (t[24] = D))
    : (D = t[24]);
  let se;
  t[25] !== E || t[26] !== D
    ? ((se = { queryKey: E, queryFn: D, staleTime: 0, gcTime: 0, retry: !1 }),
      (t[25] = E),
      (t[26] = D),
      (t[27] = se))
    : (se = t[27]);
  let { data: O, isPending: k, isError: A } = ge(se),
    [ce, le] = (0, fn.useState)(),
    j = ce ?? O,
    ue = (0, fn.useRef)(!1),
    M = (0, fn.useRef)(0),
    N = (0, fn.useRef)(`ready`),
    P = (0, fn.useRef)(null),
    [I, pe] = (0, fn.useState)(!1),
    me = (0, fn.useRef)(!1),
    [L, R] = (0, fn.useState)(`ready`),
    z;
  t[28] === S
    ? (z = t[29])
    : ((z = S == null ? null : Vt(S.elicitation)), (t[28] = S), (t[29] = z));
  let he = z,
    B = he?.kind === `browserAuth` ? he : null,
    V =
      !w &&
      S?.can_respond === !0 &&
      S.runtime_status === `pending` &&
      B != null &&
      S.elicitation.request_id === d.request_id &&
      S.elicitation.thread_id === d.thread_id &&
      (S.elicitation.turn_id ?? null) === (d.turn_id ?? null) &&
      B.challengeId === f.challengeId,
    H;
  t[30] !== f.targetTabId ||
  t[31] !== V ||
  t[32] !== d.thread_id ||
  t[33] !== h ||
  t[34] !== B
    ? ((H = (e) => {
        let t = e !== void 0 && e,
          n = V ? B.targetTabId : f.targetTabId;
        return it(h, void 0, {
          takeOver: t,
          handoff:
            n == null
              ? void 0
              : {
                  requestId: crypto.randomUUID(),
                  threadId: ie(d.thread_id),
                  tabId: n,
                },
        });
      }),
      (t[30] = f.targetTabId),
      (t[31] = V),
      (t[32] = d.thread_id),
      (t[33] = h),
      (t[34] = B),
      (t[35] = H))
    : (H = t[35]);
  let U = H,
    W =
      d.status === `resolved` ||
      d.status === `expired` ||
      S?.runtime_status === `resolved` ||
      S?.runtime_status === `expired`,
    ve,
    ye;
  (t[36] !== i ||
  t[37] !== f.challengeId ||
  t[38] !== W ||
  t[39] !== d.thread_id ||
  t[40] !== h.queryClient ||
  t[41] !== o
    ? ((ve = () => {
        W && ft(h.queryClient, o, i, d.thread_id, f.challengeId);
      }),
      (ye = [W, h.queryClient, o, i, d.thread_id, f.challengeId]),
      (t[36] = i),
      (t[37] = f.challengeId),
      (t[38] = W),
      (t[39] = d.thread_id),
      (t[40] = h.queryClient),
      (t[41] = o),
      (t[42] = ve),
      (t[43] = ye))
    : ((ve = t[42]), (ye = t[43])),
    (0, fn.useEffect)(ve, ye));
  let G;
  t[44] !== n || t[45] !== T || t[46] !== h
    ? ((G = (e) => {
        ((me.current = !0),
          h.get(de).info(
            (0, Q.jsx)(rn, {
              client: n,
              context: T,
              operation: e,
              onReconcile: async (e) => G(e),
            }),
            {
              id: `browser-auth-credential:${e.operation_id}`,
              duration:
                e.fill_status === `unknown` || e.save_status === `unknown`
                  ? 1 / 0
                  : void 0,
            },
          ));
      }),
      (t[44] = n),
      (t[45] = T),
      (t[46] = h),
      (t[47] = G))
    : (G = t[47]);
  let be;
  t[48] === G
    ? (be = t[49])
    : ((be = (e) => {
        me.current || G(e);
      }),
      (t[48] = G),
      (t[49] = be));
  let xe = (0, fn.useEffectEvent)(be),
    Se;
  t[50] !== W || t[51] !== j || t[52] !== xe
    ? ((Se = () => {
        W &&
          j?.fill_status === `submitted` &&
          j.save_status === `unknown` &&
          xe(j);
      }),
      (t[50] = W),
      (t[51] = j),
      (t[52] = xe),
      (t[53] = Se))
    : (Se = t[53]);
  let Ce;
  (t[54] !== W || t[55] !== j
    ? ((Ce = [W, j]), (t[54] = W), (t[55] = j), (t[56] = Ce))
    : (Ce = t[56]),
    (0, fn.useEffect)(Se, Ce));
  let Te;
  t[57] !== r ||
  t[58] !== W ||
  t[59] !== u ||
  t[60] !== j ||
  t[61] !== l ||
  t[62] !== G ||
  t[63] !== S
    ? ((Te = async (e, t, n) => {
        let i = t === void 0 ? j : t,
          a = n !== void 0 && n;
        if (!(S == null || W || P.current == null)) {
          i?.fill_status === `submitted` && (G(i), R(`submitting`));
          try {
            let t = await r.reply(l, u, {
              request_fingerprint: S.request_fingerprint,
              result: a
                ? { action: e, _meta: { "openai/user_took_over": !0 } }
                : { action: e },
            });
            if (P.current == null) return;
            t.status === `applied`
              ? (i != null && i.fill_status !== `submitted` && G(i),
                R(e === `accept` ? `sent` : `declined`))
              : R(`unconfirmed`);
          } catch {
            R(`unconfirmed`);
          }
        }
      }),
      (t[57] = r),
      (t[58] = W),
      (t[59] = u),
      (t[60] = j),
      (t[61] = l),
      (t[62] = G),
      (t[63] = S),
      (t[64] = Te))
    : (Te = t[64]);
  let K = Te,
    q;
  t[65] !== i ||
  t[66] !== K ||
  t[67] !== f.challengeId ||
  t[68] !== V ||
  t[69] !== n ||
  t[70] !== T ||
  t[71] !== j ||
  t[72] !== A ||
  t[73] !== d.thread_id ||
  t[74] !== k ||
  t[75] !== h ||
  t[76] !== L ||
  t[77] !== o
    ? ((q = async (e, t, r, a) => {
        if (
          !(
            !V ||
            (e == null
              ? (L !== `ready` && L !== `preparing` && L !== `manual`) ||
                (ue.current &&
                  N.current !== `preparing` &&
                  N.current !== `manual`)
              : ue.current || L !== `ready`)
          ) &&
          (e == null ||
            (!k &&
              !A &&
              j == null &&
              h.query.getData(Ee)?.lockdownModeEnabled === !1))
        ) {
          if (((ue.current = !0), e == null)) {
            let e = N.current === `manual`;
            ((N.current = `ended`),
              ft(h.queryClient, o, i, d.thread_id, f.challengeId),
              R(`submitting`),
              e && Qe(h),
              await K(`decline`, j, e));
          } else {
            let i = (M.current += 1);
            ((N.current = `preparing`), R(`preparing`));
            try {
              let o = await n.fill(
                T,
                e,
                () =>
                  P.current != null &&
                  N.current === `preparing` &&
                  M.current === i &&
                  h.query.getData(Ee)?.lockdownModeEnabled === !1,
                () => {
                  ((N.current = `submitting`), R(`submitting`));
                },
                t,
                r,
                a,
              );
              if (M.current !== i) return;
              if (o == null) {
                if (P.current != null && N.current === `preparing`) {
                  let e = await n.readOperation(T);
                  if (M.current !== i) return;
                  P.current != null &&
                    N.current === `preparing` &&
                    (le(e ?? void 0), (N.current = `ready`), R(`ready`));
                }
              } else
                P.current != null &&
                  ((N.current = `ended`),
                  le(o),
                  o.fill_status === `unknown`
                    ? R(`unconfirmed`)
                    : await K(
                        o.fill_status === `submitted` ? `accept` : `decline`,
                        o,
                      ));
            } catch {
              if (M.current !== i) return;
              P.current != null &&
                ![`manual`, `ended`].includes(N.current) &&
                (R(N.current === `preparing` ? `failed` : `unconfirmed`),
                (N.current = `ended`));
            }
          }
          ue.current = !1;
        }
      }),
      (t[65] = i),
      (t[66] = K),
      (t[67] = f.challengeId),
      (t[68] = V),
      (t[69] = n),
      (t[70] = T),
      (t[71] = j),
      (t[72] = A),
      (t[73] = d.thread_id),
      (t[74] = k),
      (t[75] = h),
      (t[76] = L),
      (t[77] = o),
      (t[78] = q))
    : (q = t[78]);
  let De = q,
    Oe =
      L === `sent` ||
      L === `declined` ||
      (j == null &&
        (d.status === `resolved` || S?.runtime_status === `resolved`)) ||
      (W && j?.fill_status === `submitted`),
    ke = L === `submitting` && j?.fill_status === `submitted`;
  if (Oe && m === `page`) {
    if (L === `declined` && j != null) {
      let e;
      t[79] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = async (e) => le(e)), (t[79] = e))
        : (e = t[79]);
      let r;
      return (
        t[80] !== n || t[81] !== T || t[82] !== j
          ? ((r = (0, Q.jsx)(`div`, {
              className: `my-auto`,
              children: (0, Q.jsx)(rn, {
                client: n,
                context: T,
                operation: j,
                onReconcile: e,
              }),
            })),
            (t[80] = n),
            (t[81] = T),
            (t[82] = j),
            (t[83] = r))
          : (r = t[83]),
        r
      );
    }
    let e;
    return (
      t[84] !== f.browserAuth || t[85] !== y || t[86] !== L
        ? ((e =
            L === `sent` || L === `declined`
              ? (0, Q.jsx)(`div`, {
                  role: `status`,
                  className: `my-auto`,
                  children: (0, Q.jsx)(Lt, {
                    browserAuth: f.browserAuth,
                    status: L === `sent` ? `accepted` : `declined`,
                    loadRemote: y === `disabled`,
                  }),
                })
              : (0, Q.jsx)(zt, { status: `unavailable` })),
          (t[84] = f.browserAuth),
          (t[85] = y),
          (t[86] = L),
          (t[87] = e))
        : (e = t[87]),
      e
    );
  }
  if (ke && m === `page`) {
    let e;
    return (
      t[88] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Q.jsx)(`div`, { ref: P })), (t[88] = e))
        : (e = t[88]),
      e
    );
  }
  let Ae;
  t[89] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ae = () => {
        ((M.current += 1),
          (ue.current = !1),
          (N.current = `ready`),
          R(`ready`));
      }),
      (t[89] = Ae))
    : (Ae = t[89]);
  let J = Ae,
    je = L === `manual` && V && !W,
    Y;
  if (
    t[90] !== i ||
    t[91] !== K ||
    t[92] !== ke ||
    t[93] !== f.browserAuth ||
    t[94] !== f.challengeId ||
    t[95] !== V ||
    t[96] !== n ||
    t[97] !== Oe ||
    t[98] !== g ||
    t[99] !== T ||
    t[100] !== W ||
    t[101] !== v ||
    t[102] !== w ||
    t[103] !== C ||
    t[104] !== y ||
    t[105] !== I ||
    t[106] !== U ||
    t[107] !== j ||
    t[108] !== m ||
    t[109] !== A ||
    t[110] !== ae ||
    t[111] !== d.thread_id ||
    t[112] !== De ||
    t[113] !== k ||
    t[114] !== S ||
    t[115] !== L ||
    t[116] !== o ||
    t[117] !== B ||
    t[118] !== je
  ) {
    if (Oe || ke) Y = null;
    else if (j != null) {
      let e;
      t[120] !== V ||
      t[121] !== W ||
      t[122] !== C ||
      t[123] !== j.fill_status ||
      t[124] !== j.statusAvailable ||
      t[125] !== ae ||
      t[126] !== L
        ? ((e =
            ((L === `unconfirmed` && j.fill_status !== `unknown`) ||
              (!V &&
                j.fill_status === `unknown` &&
                j.statusAvailable === !1)) &&
            !W
              ? (0, Q.jsx)(ne, {
                  color: `secondary`,
                  size: `dialog`,
                  type: `button`,
                  disabled: C,
                  onClick: () => void ae(),
                  children: (0, Q.jsx)(x, {
                    id: `aeon.messaging.browserAuth.inspect`,
                    defaultMessage: `Check status`,
                    description: `Reads the status of the existing sign-in request without sending credentials or a response again`,
                  }),
                })
              : null),
          (t[120] = V),
          (t[121] = W),
          (t[122] = C),
          (t[123] = j.fill_status),
          (t[124] = j.statusAvailable),
          (t[125] = ae),
          (t[126] = L),
          (t[127] = e))
        : (e = t[127]);
      let r;
      t[128] !== g || t[129] !== v || t[130] !== y || t[131] !== U
        ? ((r =
            g && !v && y === `disabled`
              ? () => {
                  U();
                }
              : void 0),
          (t[128] = g),
          (t[129] = v),
          (t[130] = y),
          (t[131] = U),
          (t[132] = r))
        : (r = t[132]);
      let i;
      t[133] !== K || t[134] !== V || t[135] !== j.fill_status || t[136] !== L
        ? ((i =
            V && j.fill_status === `unknown` && L !== `submitting`
              ? () => {
                  (R(`submitting`), K(`decline`));
                }
              : void 0),
          (t[133] = K),
          (t[134] = V),
          (t[135] = j.fill_status),
          (t[136] = L),
          (t[137] = i))
        : (i = t[137]);
      let a;
      t[138] !== K || t[139] !== j.fill_status
        ? ((a = async (e) => {
            (le(e),
              j.fill_status === `unknown` &&
                e.fill_status !== `unknown` &&
                (await K(
                  e.fill_status === `submitted` ? `accept` : `decline`,
                  e,
                )));
          }),
          (t[138] = K),
          (t[139] = j.fill_status),
          (t[140] = a))
        : (a = t[140]);
      let o;
      t[141] !== n ||
      t[142] !== T ||
      t[143] !== j ||
      t[144] !== r ||
      t[145] !== i ||
      t[146] !== a
        ? ((o = (0, Q.jsx)(
            rn,
            {
              inCard: !0,
              client: n,
              context: T,
              operation: j,
              onInspectBrowser: r,
              onSkip: i,
              onReconcile: a,
            },
            j.operation_id,
          )),
          (t[141] = n),
          (t[142] = T),
          (t[143] = j),
          (t[144] = r),
          (t[145] = i),
          (t[146] = a),
          (t[147] = o))
        : (o = t[147]);
      let s;
      t[148] !== K || t[149] !== V || t[150] !== j.fill_status || t[151] !== L
        ? ((s =
            V && L === `ready` && j.fill_status !== `unknown`
              ? (0, Q.jsx)(ne, {
                  size: `dialog`,
                  type: `button`,
                  onClick: () => {
                    (R(`submitting`),
                      K(j.fill_status === `submitted` ? `accept` : `decline`));
                  },
                  children: (0, Q.jsx)(x, {
                    id: `aeon.messaging.browserAuth.resume`,
                    defaultMessage: `Continue task`,
                    description: `Acknowledges a recovered credential operation without submitting its credentials again`,
                  }),
                })
              : null),
          (t[148] = K),
          (t[149] = V),
          (t[150] = j.fill_status),
          (t[151] = L),
          (t[152] = s))
        : (s = t[152]);
      let c;
      (t[153] !== W || t[154] !== C || t[155] !== j.fill_status || t[156] !== L
        ? ((c =
            L === `unconfirmed` && j.fill_status !== `unknown` && !W
              ? (0, Q.jsx)(un, { state: L, ended: W, isFetching: C })
              : null),
          (t[153] = W),
          (t[154] = C),
          (t[155] = j.fill_status),
          (t[156] = L),
          (t[157] = c))
        : (c = t[157]),
        (Y = (0, Q.jsxs)(vt, {
          origin: f.browserAuth.origin,
          loadRemote: y === `disabled`,
          description: null,
          actions: e,
          children: [o, s, c],
        })));
    } else if (je) {
      let e, n;
      (t[158] === De
        ? ((e = t[159]), (n = t[160]))
        : ((e = () => void De()),
          (n = () => void De()),
          (t[158] = De),
          (t[159] = e),
          (t[160] = n)),
        (Y = (0, Q.jsx)(at, {
          browserAuth: B.browserAuth,
          disabled: y !== `disabled`,
          onBack: m === `message` && I ? J : void 0,
          onSkip: e,
          onDone: n,
        })));
    } else if (
      V &&
      !W &&
      (L === `ready` || L === `preparing` || L === `submitting`)
    ) {
      let e;
      t[161] === De
        ? (e = t[162])
        : ((e = () => void De()), (t[161] = De), (t[162] = e));
      let r;
      (t[163] !== g || t[164] !== v || t[165] !== U
        ? ((r =
            !g || v
              ? void 0
              : () => {
                  (N.current !== `ready` && N.current !== `preparing`) ||
                    !U(!0) ||
                    ((M.current += 1),
                    (N.current = `manual`),
                    R(`manual`),
                    pe(!1));
                }),
          (t[163] = g),
          (t[164] = v),
          (t[165] = U),
          (t[166] = r))
        : (r = t[166]),
        (Y = (0, Q.jsx)(
          _t,
          {
            client: n,
            accountId: i,
            userId: o,
            threadId: d.thread_id,
            challengeId: f.challengeId,
            browserAuth: B.browserAuth,
            busy: L === `submitting`,
            preparing: L === `preparing`,
            disabled: y !== `disabled`,
            submissionDisabled: k || A || L === `preparing`,
            recoveryUnavailable: A,
            openHelpExternally: m === `message`,
            onSubmit: De,
            onDecline: e,
            onManualSignIn: r,
          },
          S.request_fingerprint,
        )));
    } else {
      let e;
      t[167] !== W || t[168] !== C || t[169] !== L
        ? ((e = (0, Q.jsx)(un, { state: L, ended: W, isFetching: C })),
          (t[167] = W),
          (t[168] = C),
          (t[169] = L),
          (t[170] = e))
        : (e = t[170]);
      let n;
      t[171] !== W || t[172] !== C || t[173] !== ae
        ? ((n = W
            ? null
            : (0, Q.jsx)(ne, {
                color: `secondary`,
                size: `dialog`,
                type: `button`,
                disabled: C,
                onClick: () => void ae(),
                children: (0, Q.jsx)(x, {
                  id: `aeon.messaging.browserAuth.inspect`,
                  defaultMessage: `Check status`,
                  description: `Reads the status of the existing sign-in request without sending credentials or a response again`,
                }),
              })),
          (t[171] = W),
          (t[172] = C),
          (t[173] = ae),
          (t[174] = n))
        : (n = t[174]);
      let r;
      (t[175] === w
        ? (r = t[176])
        : ((r = w
            ? (0, Q.jsx)(x, {
                id: `aeon.messaging.browserAuth.inspectError`,
                defaultMessage: `Couldn’t check this request`,
                description: `An error while reading the status of a Messaging sign-in request`,
              })
            : void 0),
          (t[175] = w),
          (t[176] = r)),
        (Y = (0, Q.jsx)(vt, {
          origin: f.browserAuth.origin,
          loadRemote: y === `disabled`,
          description: e,
          actions: n,
          error: r,
        })));
    }
    ((t[90] = i),
      (t[91] = K),
      (t[92] = ke),
      (t[93] = f.browserAuth),
      (t[94] = f.challengeId),
      (t[95] = V),
      (t[96] = n),
      (t[97] = Oe),
      (t[98] = g),
      (t[99] = T),
      (t[100] = W),
      (t[101] = v),
      (t[102] = w),
      (t[103] = C),
      (t[104] = y),
      (t[105] = I),
      (t[106] = U),
      (t[107] = j),
      (t[108] = m),
      (t[109] = A),
      (t[110] = ae),
      (t[111] = d.thread_id),
      (t[112] = De),
      (t[113] = k),
      (t[114] = S),
      (t[115] = L),
      (t[116] = o),
      (t[117] = B),
      (t[118] = je),
      (t[119] = Y));
  } else Y = t[119];
  let Me;
  if (j?.fill_status === `submitted`) {
    let e;
    (t[177] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Q.jsx)(x, {
          id: `aeon.messaging.browserAuth.entered`,
          defaultMessage: `Sign-in details entered`,
          description: `Persistent sign-in receipt confirming the browser entered the credentials, without claiming successful website authentication`,
        })),
        (t[177] = e))
      : (e = t[177]),
      (Me = e));
  } else if (Oe || W) {
    let e;
    (t[178] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Q.jsx)(x, {
          id: `aeon.messaging.browserAuth.closed`,
          defaultMessage: `Sign-in request closed`,
          description: `Persistent receipt for a website sign-in request that was answered or resolved elsewhere. Does not imply successful website authentication.`,
        })),
        (t[178] = e))
      : (e = t[178]),
      (Me = e));
  } else {
    let e;
    t[179] === f.browserAuth.origin
      ? (e = t[180])
      : ((e = new URL(f.browserAuth.origin)),
        (t[179] = f.browserAuth.origin),
        (t[180] = e));
    let n;
    (t[181] === e.hostname
      ? (n = t[182])
      : ((n = (0, Q.jsx)(x, {
          id: `aeon.messaging.browserAuth.open`,
          defaultMessage: `Sign in to {site}`,
          description: `Pill opening a private website sign-in form. {site} is the website hostname, such as resy.com.`,
          values: { site: e.hostname },
        })),
        (t[181] = e.hostname),
        (t[182] = n)),
      (Me = n));
  }
  let X;
  t[183] !== i ||
  t[184] !== f.challengeId ||
  t[185] !== V ||
  t[186] !== n ||
  t[187] !== W ||
  t[188] !== y ||
  t[189] !== j ||
  t[190] !== m ||
  t[191] !== A ||
  t[192] !== d.thread_id ||
  t[193] !== k ||
  t[194] !== L ||
  t[195] !== o
    ? ((X =
        m === `message` &&
        V &&
        !W &&
        L === `ready` &&
        !k &&
        !A &&
        j == null &&
        y === `disabled` &&
        (0, Q.jsx)(Zt, {
          client: n,
          accountId: i,
          userId: o,
          threadId: d.thread_id,
          challengeId: f.challengeId,
        })),
      (t[183] = i),
      (t[184] = f.challengeId),
      (t[185] = V),
      (t[186] = n),
      (t[187] = W),
      (t[188] = y),
      (t[189] = j),
      (t[190] = m),
      (t[191] = A),
      (t[192] = d.thread_id),
      (t[193] = k),
      (t[194] = L),
      (t[195] = o),
      (t[196] = X))
    : (X = t[196]);
  let Ne;
  t[197] !== f.browserAuth ||
  t[198] !== Y ||
  t[199] !== Me ||
  t[200] !== I ||
  t[201] !== j?.fill_status ||
  t[202] !== m
    ? ((Ne =
        m === `page`
          ? Y
          : (0, Q.jsxs)(F, {
              open: I && Y != null,
              onOpenChange: (e) => {
                N.current !== `preparing` && pe(e && Y != null);
              },
              size: `large`,
              contentClassName: `[--browser-auth-card-width:100%]`,
              variant: `form`,
              contentPosition: `scrollable`,
              contentProps: { "aria-describedby": void 0 },
              triggerContent: (0, Q.jsxs)(ne, {
                className: `max-w-full`,
                color: `conversationAccentSubtle`,
                size: `actionChipWithIcon`,
                radius: `full`,
                type: `button`,
                "aria-disabled": Y == null,
                disabledAppearance: `unchanged`,
                children: [
                  (0, Q.jsx)(`span`, {
                    className: `flex shrink-0 items-center justify-center rounded-full bg-white p-1.5`,
                    children: (0, Q.jsx)(tn, { "aria-hidden": `true` }),
                  }),
                  (0, Q.jsx)(`span`, {
                    className: `min-w-0 break-words whitespace-normal`,
                    "aria-live": `polite`,
                    children: Me,
                  }),
                  j?.fill_status === `submitted` && (0, Q.jsx)(fe, {}),
                  j?.fill_status !== `submitted` &&
                    Y != null &&
                    (0, Q.jsx)(_, {}),
                ],
              }),
              children: [
                (0, Q.jsx)(_e, {
                  className: `sr-only`,
                  children: f.browserAuth.reason,
                }),
                Y,
              ],
            })),
      (t[197] = f.browserAuth),
      (t[198] = Y),
      (t[199] = Me),
      (t[200] = I),
      (t[201] = j?.fill_status),
      (t[202] = m),
      (t[203] = Ne))
    : (Ne = t[203]);
  let Pe;
  t[204] !== Y || t[205] !== I || t[206] !== m || t[207] !== je
    ? ((Pe =
        m === `message` &&
        je &&
        !I &&
        (0, Q.jsx)(`div`, { className: `mt-2`, children: Y })),
      (t[204] = Y),
      (t[205] = I),
      (t[206] = m),
      (t[207] = je),
      (t[208] = Pe))
    : (Pe = t[208]);
  let Ie;
  return (
    t[209] !== X || t[210] !== Ne || t[211] !== Pe
      ? ((Ie = (0, Q.jsxs)(`div`, {
          ref: P,
          className: `w-full max-w-lg min-w-0 py-2`,
          children: [X, Ne, Pe],
        })),
        (t[209] = X),
        (t[210] = Ne),
        (t[211] = Pe),
        (t[212] = Ie))
      : (Ie = t[212]),
    Ie
  );
}
function un(e) {
  let t = (0, dn.c)(5),
    { state: n, ended: r, isFetching: i } = e;
  if (r) {
    let e;
    return (
      t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Q.jsx)(x, {
            id: `aeon.messaging.browserAuth.ended`,
            defaultMessage: `This sign-in request is no longer available`,
            description: `A credential request expired or was resolved; its outcome is unknown`,
          })),
          (t[0] = e))
        : (e = t[0]),
      e
    );
  }
  if (n === `unconfirmed`) {
    let e;
    return (
      t[1] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Q.jsx)(x, {
            id: `aeon.messaging.browserAuth.unconfirmed`,
            defaultMessage: `Couldn’t confirm the response. Check its status before continuing.`,
            description: `A private submission or response may have reached the server and must not be replayed`,
          })),
          (t[1] = e))
        : (e = t[1]),
      e
    );
  }
  if (n === `failed`) {
    let e;
    return (
      t[2] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Q.jsx)(x, {
            id: `aeon.messaging.browserAuth.failed`,
            defaultMessage: `Couldn’t start secure sign-in. Request a new sign-in to try again.`,
            description: `A durable operation could not be started, so this form remains closed without replaying private values`,
          })),
          (t[2] = e))
        : (e = t[2]),
      e
    );
  }
  if (i) {
    let e;
    return (
      t[3] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Q.jsx)(x, {
            id: `aeon.messaging.browserAuth.loading`,
            defaultMessage: `Checking sign-in request…`,
            description: `Verifying that the credential request is still pending in its original task`,
          })),
          (t[3] = e))
        : (e = t[3]),
      e
    );
  }
  let a;
  return (
    t[4] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((a = (0, Q.jsx)(x, {
          id: `aeon.messaging.browserAuth.unavailable`,
          defaultMessage: `This sign-in request is unavailable right now`,
          description: `The credential request could not be verified for this account`,
        })),
        (t[4] = a))
      : (a = t[4]),
    a
  );
}
var dn, fn, Q;
function pn() {
  return (pn = e(() => {
    ((dn = Oe()),
      J(),
      H(),
      X(),
      (fn = z()),
      S(),
      St(),
      $t(),
      Je(),
      et(),
      st(),
      he(),
      tt(),
      w(),
      ke(),
      Ne(),
      A(),
      It(),
      Rt(),
      nn(),
      Z(),
      C(),
      Xt(),
      cn(),
      (Q = B()));
  }))();
}
function mn(e) {
  let t = (0, vn.c)(16),
    { elicitation: n, conversationId: r, requestId: i, onReply: a } = e,
    o = n.kind === `mcpToolCall`,
    s = o ? hn : gn,
    c;
  t[0] !== a || t[1] !== o
    ? ((c = (e) => a(o && e.action === `decline` ? pe(`cancel`) : e)),
      (t[0] = a),
      (t[1] = o),
      (t[2] = c))
    : (c = t[2]);
  let l;
  t[3] !== r || t[4] !== n || t[5] !== i || t[6] !== s || t[7] !== c
    ? ((l = (0, yn.jsx)(At, {
        ApprovalCard: s,
        conversationId: r,
        hostId: h,
        requestId: i,
        elicitation: n,
        onReply: c,
      })),
      (t[3] = r),
      (t[4] = n),
      (t[5] = i),
      (t[6] = s),
      (t[7] = c),
      (t[8] = l))
    : (l = t[8]);
  let u;
  t[9] !== n.approval || t[10] !== a || t[11] !== o
    ? ((u = o
        ? (0, yn.jsxs)(`details`, {
            children: [
              (0, yn.jsx)(`summary`, {
                className: `cursor-interaction text-sm text-secondary select-none`,
                children: (0, yn.jsx)(x, {
                  id: `restricted.aeon.messaging.elicitation.fullParameters`,
                  defaultMessage: `Full parameters`,
                  description: `Expand the complete raw tool parameters alongside the formatted approval details`,
                }),
              }),
              (0, yn.jsx)(`pre`, {
                className: `overflow-auto text-sm break-words whitespace-pre-wrap`,
                children: JSON.stringify(n.approval.tool_params, null, 2),
              }),
            ],
          })
        : (0, yn.jsx)(ne, {
            color: `secondary`,
            onClick: () => void a(pe(`cancel`)),
            children: (0, yn.jsx)(_n, {}),
          })),
      (t[9] = n.approval),
      (t[10] = a),
      (t[11] = o),
      (t[12] = u))
    : (u = t[12]);
  let d;
  return (
    t[13] !== l || t[14] !== u
      ? ((d = (0, yn.jsxs)(`div`, {
          className: `flex min-w-0 flex-col gap-2`,
          children: [l, u],
        })),
        (t[13] = l),
        (t[14] = u),
        (t[15] = d))
      : (d = t[15]),
    d
  );
}
function hn(e) {
  let t = (0, vn.c)(6),
    n;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((n = (0, yn.jsx)(_n, {})), (t[0] = n))
    : (n = t[0]);
  let r;
  t[1] === e.actions
    ? (r = t[2])
    : ((r = { ...e.actions, denyLabel: n }), (t[1] = e.actions), (t[2] = r));
  let i;
  return (
    t[3] !== e || t[4] !== r
      ? ((i = (0, yn.jsx)(bt, { ...e, actions: r })),
        (t[3] = e),
        (t[4] = r),
        (t[5] = i))
      : (i = t[5]),
    i
  );
}
function gn(e) {
  let t = (0, vn.c)(6),
    n;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((n = (0, yn.jsx)(x, {
        id: `restricted.aeon.messaging.elicitation.allow`,
        defaultMessage: `Allow`,
        description: `Allow the action described by this confirmation request`,
      })),
      (t[0] = n))
    : (n = t[0]);
  let r;
  t[1] === e.actions
    ? (r = t[2])
    : ((r = { ...e.actions, approveLabel: n }), (t[1] = e.actions), (t[2] = r));
  let i;
  return (
    t[3] !== e || t[4] !== r
      ? ((i = (0, yn.jsx)(bt, { ...e, actions: r })),
        (t[3] = e),
        (t[4] = r),
        (t[5] = i))
      : (i = t[5]),
    i
  );
}
function _n() {
  let e = (0, vn.c)(1),
    t;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, yn.jsx)(x, {
          id: `restricted.aeon.messaging.elicitation.cancel`,
          defaultMessage: `Cancel`,
          description: `Cancel this request without approving or denying the proposed action`,
        })),
        (e[0] = t))
      : (t = e[0]),
    t
  );
}
var vn, yn;
function bn() {
  return (bn = e(() => {
    ((vn = Oe()), X(), Me(), S(), Ye(), w(), Ot(), (yn = B()));
  }))();
}
function xn(e, t) {
  let n = t.map((t) =>
    e
      .filter((e) => ue(e, t))
      .map((e) => e.owner_profile?.email?.trim().toLowerCase())
      .filter((e) => !!e),
  );
  return n.length > 0 && n[0].some((e) => n.every((t) => t.includes(e)));
}
var Sn;
function Cn() {
  return (Cn = e(() => {
    (Ve(),
      We(),
      (Sn = [
        Le.filter(
          ({ kind: e }) => e === `gmail` || e === `google-calendar`,
        ).map(({ connectorId: e }) => e),
        ze
          .filter(
            ({ kind: e }) => e === `outlook-email` || e === `outlook-calendar`,
          )
          .map(({ connectorId: e }) => e),
      ]));
  }))();
}
function wn(e) {
  let t = (0, En.c)(77),
    { connection: n, disabled: r, canRespond: a, onReply: c } = e,
    u = we(d),
    f = Fe(ve),
    p = Fe(Se),
    m = me(),
    [g, _] = (0, Dn.useState)(!1),
    [v, y] = (0, Dn.useState)(!1),
    [b, te] = (0, Dn.useState)(!1),
    re = (0, Dn.useRef)(null),
    ie;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ie = new Map()), (t[0] = ie))
    : (ie = t[0]);
  let S = (0, Dn.useRef)(ie),
    C = (0, Dn.useRef)(!0),
    w = (0, Dn.useRef)(!1),
    ae,
    oe;
  (t[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ae = () => (
        (C.current = !0),
        () => {
          ((C.current = !1), re.current?.abort());
        }
      )),
      (oe = []),
      (t[1] = ae),
      (t[2] = oe))
    : ((ae = t[1]), (oe = t[2])),
    (0, Dn.useEffect)(ae, oe));
  let T;
  t[3] !== f || t[4] !== u || t[5] !== p
    ? ((T = () => C.current && u.get(ve) === f && u.get(Se) === p),
      (t[3] = f),
      (t[4] = u),
      (t[5] = p),
      (t[6] = T))
    : (T = t[6]);
  let E = T,
    D;
  t[7] !== f || t[8] !== n || t[9] !== p
    ? ((D = [`messaging-connection-services`, f, p, n]),
      (t[7] = f),
      (t[8] = n),
      (t[9] = p),
      (t[10] = D))
    : (D = t[10]);
  let se;
  t[11] !== f ||
  t[12] !== n.connectorIds ||
  t[13] !== n.pluginId ||
  t[14] !== E ||
  t[15] !== m
    ? ((se = () =>
        Promise.all(
          n.connectorIds.map(async (e) => {
            let [t, r] = await Promise.all([
              m.fetchQuery({ ...i(e), staleTime: 0 }),
              n.pluginId == null
                ? null
                : m.fetchQuery({ ...mt(e, f), staleTime: 0 }),
            ]);
            if (
              !E() ||
              !t.name.trim() ||
              t.status === `DISABLED_BY_ADMIN` ||
              K(t.id) !== K(e) ||
              (n.pluginId != null && r?.plugin_id !== n.pluginId)
            )
              throw Error(
                `Requested services do not match their catalog entries`,
              );
            return t;
          }),
        )),
      (t[11] = f),
      (t[12] = n.connectorIds),
      (t[13] = n.pluginId),
      (t[14] = E),
      (t[15] = m),
      (t[16] = se))
    : (se = t[16]);
  let O;
  t[17] !== D || t[18] !== se
    ? ((O = { queryKey: D, queryFn: se, staleTime: 0, retry: !1 }),
      (t[17] = D),
      (t[18] = se),
      (t[19] = O))
    : (O = t[19]);
  let { data: k, isError: A, refetch: ce } = ge(O),
    le;
  t[20] !== f ||
  t[21] !== n.connectorIds ||
  t[22] !== E ||
  t[23] !== m ||
  t[24] !== p
    ? ((le = async () => {
        let e = await m.fetchQuery({
          ...Ke({ accountId: f, userId: p }),
          staleTime: 0,
        });
        if (!E()) throw Error(`Messaging account changed`);
        for (let [t, n] of S.current)
          if (!e.some((e) => e.id === n && ue(e, t)))
            throw Error(`A consented connection could not be verified`);
        for (let t of Sn) {
          if (!t.every((e) => n.connectorIds.some((t) => K(t) === e))) continue;
          let r = e.filter((e) => {
            let t = S.current.get(K(e.connector_id));
            return t == null || t === e.id;
          });
          if (t.every((t) => e.some((e) => ue(e, t))) && !xn(r, t))
            throw Error(`Email and calendar must use the same account`);
        }
        return e;
      }),
      (t[20] = f),
      (t[21] = n.connectorIds),
      (t[22] = E),
      (t[23] = m),
      (t[24] = p),
      (t[25] = le))
    : (le = t[25]);
  let j = le,
    M;
  t[26] !== n.pluginId || t[27] !== u
    ? ((M = async () =>
        n.pluginId == null ||
        (
          await ee(u, {
            productContext: o() === `CODEX` ? `codex` : `chatgpt`,
            surface: `connector_setup`,
          })
        ).some(
          (e) =>
            e.plugin.remotePluginId === n.pluginId &&
            e.plugin.installed &&
            e.plugin.enabled,
        )),
      (t[26] = n.pluginId),
      (t[27] = u),
      (t[28] = M))
    : (M = t[28]);
  let de = M,
    fe;
  t[29] !== a ||
  t[30] !== n.connectorIds ||
  t[31] !== E ||
  t[32] !== de ||
  t[33] !== c ||
  t[34] !== j
    ? ((fe = async () => {
        if (!E() || !(await a())) return;
        let e = await j();
        if (!n.connectorIds.every((t) => e.some((e) => ue(e, t))))
          throw Error(`Requested connections are not ready`);
        if (!(await de()))
          throw Error(`Requested plugin is not installed and enabled`);
        E() && (await c(pe(`accept`)));
      }),
      (t[29] = a),
      (t[30] = n.connectorIds),
      (t[31] = E),
      (t[32] = de),
      (t[33] = c),
      (t[34] = j),
      (t[35] = fe))
    : (fe = t[35]);
  let P = fe,
    F;
  t[36] !== f ||
  t[37] !== a ||
  t[38] !== n.pluginId ||
  t[39] !== r ||
  t[40] !== P ||
  t[41] !== E ||
  t[42] !== de ||
  t[43] !== j ||
  t[44] !== ce ||
  t[45] !== u
    ? ((F = async () => {
        r ||
          w.current ||
          !E() ||
          ((w.current = !0),
          _(!0),
          y(!1),
          await (async () => {
            if (!(await a())) return;
            let { data: e } = await ce({ throwOnError: !0 });
            if (e == null || !E()) return;
            let t = await j();
            te(!0);
            for (let n of e) {
              if (t.some((e) => ue(e, n.id))) continue;
              if (!E() || !(await a())) return;
              let e = t.find(
                  (e) =>
                    K(e.connector_id) === K(n.id) &&
                    !e.id.startsWith(`implicit_link::`) &&
                    e.visibility !== `HIDDEN` &&
                    e.auth_status === `REAUTH_REQUIRED`,
                ),
                r = new AbortController();
              re.current = r;
              let i = await ct(u, {
                connectorId: n.id,
                hostId: h,
                payload: { reauthLinkId: e?.id },
                signal: r.signal,
                beforeConnect: a,
              });
              if (!i.didConnect || !E()) return;
              if (i.linkId == null) throw Error(`Missing consented connection`);
              (S.current.set(K(n.id), i.linkId), (t = await j()));
            }
            if (n.pluginId != null && !(await de())) {
              if (!E() || !(await a())) return;
              let t = [h, s].find(N);
              if (t == null)
                throw Error(`Hosted plugin installation is unavailable`);
              if (
                !rt(
                  u,
                  {
                    displayName: e[0].name,
                    remotePluginId: n.pluginId,
                    remoteMarketplaceName: `openai-curated-remote`,
                  },
                  {
                    hostId: t,
                    hostedAccountId: f ?? void 0,
                    origin: `in_conversation_elicitation`,
                    elicitationOwnsConnectorRefresh: !0,
                    onSuccess: () =>
                      P().catch(() => {
                        E() && y(!0);
                      }),
                  },
                )
              )
                throw Error(`Another plugin installation is already open`);
            } else await P();
          })()
            .catch(() => {
              E() && y(!0);
            })
            .finally(() => {
              ((w.current = !1), E() && _(!1));
            }));
      }),
      (t[36] = f),
      (t[37] = a),
      (t[38] = n.pluginId),
      (t[39] = r),
      (t[40] = P),
      (t[41] = E),
      (t[42] = de),
      (t[43] = j),
      (t[44] = ce),
      (t[45] = u),
      (t[46] = F))
    : (F = t[46]);
  let I = F;
  if (k == null) {
    let e;
    return (
      t[47] !== A || t[48] !== ce
        ? ((e = A
            ? (0, On.jsx)(ne, {
                color: `secondary`,
                onClick: () => void ce(),
                children: (0, On.jsx)(x, {
                  id: `restricted.aeon.messaging.elicitation.retryServices`,
                  defaultMessage: `Retry loading services`,
                  description: `Retry loading verified catalog information for a requested app or plugin`,
                }),
              })
            : (0, On.jsx)(l, {})),
          (t[47] = A),
          (t[48] = ce),
          (t[49] = e))
        : (e = t[49]),
      e
    );
  }
  let L;
  t[50] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((L = (0, On.jsx)(`span`, {})), (t[50] = L))
    : (L = t[50]);
  let R;
  t[51] !== k[0].id ||
  t[52] !== k[0].logo_url ||
  t[53] !== k[0].logo_url_dark ||
  t[54] !== k[0].name
    ? ((R = (0, On.jsx)(Ge, {
        fallback: L,
        alt: k[0].name,
        className: `icon-md rounded-sm object-contain`,
        knownAppId: k[0].id,
        logoUrl: k[0].logo_url,
        logoDarkUrl: k[0].logo_url_dark,
      })),
      (t[51] = k[0].id),
      (t[52] = k[0].logo_url),
      (t[53] = k[0].logo_url_dark),
      (t[54] = k[0].name),
      (t[55] = R))
    : (R = t[55]);
  let z;
  t[56] === k
    ? (z = t[57])
    : ((z = k.map(Tn).join(`, `)), (t[56] = k), (t[57] = z));
  let he;
  t[58] === b
    ? (he = t[59])
    : ((he = b
        ? (0, On.jsx)(x, {
            id: `restricted.aeon.messaging.elicitation.continueConnect`,
            defaultMessage: `Continue`,
            description: `Recheck all requested connections and finish the request`,
          })
        : (0, On.jsx)(x, {
            id: `restricted.aeon.messaging.elicitation.connect`,
            defaultMessage: `Connect`,
            description: `Start the shared consent flow for the requested services`,
          })),
      (t[58] = b),
      (t[59] = he));
  let _e;
  t[60] !== r || t[61] !== c
    ? ((_e = () => {
        r || c(pe(`decline`));
      }),
      (t[60] = r),
      (t[61] = c),
      (t[62] = _e))
    : (_e = t[62]);
  let B;
  t[63] === I ? (B = t[64]) : ((B = () => void I()), (t[63] = I), (t[64] = B));
  let V;
  t[65] !== g ||
  t[66] !== R ||
  t[67] !== z ||
  t[68] !== he ||
  t[69] !== _e ||
  t[70] !== B
    ? ((V = (0, On.jsx)(Dt, {
        icon: R,
        title: z,
        primaryActionLabel: he,
        isPrimaryActionLoading: g,
        onDecline: _e,
        onSubmit: B,
      })),
      (t[65] = g),
      (t[66] = R),
      (t[67] = z),
      (t[68] = he),
      (t[69] = _e),
      (t[70] = B),
      (t[71] = V))
    : (V = t[71]);
  let H;
  t[72] === v
    ? (H = t[73])
    : ((H = v
        ? (0, On.jsx)(`p`, {
            role: `status`,
            className: `text-sm text-secondary`,
            children: (0, On.jsx)(x, {
              id: `restricted.aeon.messaging.elicitation.connectionFailed`,
              defaultMessage: `Couldn’t verify all requested connections. Finish connecting the services, then continue`,
              description: `Connection verification failed; continuing checks all requested services again`,
            }),
          })
        : null),
      (t[72] = v),
      (t[73] = H));
  let U;
  return (
    t[74] !== V || t[75] !== H
      ? ((U = (0, On.jsxs)(On.Fragment, { children: [V, H] })),
        (t[74] = V),
        (t[75] = H),
        (t[76] = U))
      : (U = t[76]),
    U
  );
}
function Tn(e) {
  return e.name;
}
var En, Dn, On;
function kn() {
  return (kn = e(() => {
    ((En = Oe()),
      J(),
      U(),
      H(),
      X(),
      Me(),
      (Dn = z()),
      S(),
      u(),
      pt(),
      yt(),
      Te(),
      ut(),
      w(),
      g(),
      Tt(),
      Ct(),
      Ue(),
      M(),
      b(),
      xe(),
      Cn(),
      (On = B()));
  }))();
}
async function An(e) {
  return Fn(e);
}
async function jn(e, t) {
  await Fn(e, (e) => {
    if (
      e != null &&
      (e.walletEnrollment == null ||
        e.walletEnrollment.fingerprint !== t.fingerprint ||
        e.walletEnrollment.registrationId !== t.registrationId)
    )
      throw Error(`Messaging request already has a response`);
    return e ?? { acknowledgement: null, walletEnrollment: t };
  });
}
async function Mn(e, t) {
  let n = !1;
  return (
    await Fn(e, (e) =>
      e != null &&
      (t == null ||
        e.walletEnrollment?.fingerprint !== t.fingerprint ||
        e.walletEnrollment.registrationId !== t.registrationId)
        ? e
        : ((n = !0), { acknowledgement: null }),
    ),
    n
  );
}
async function Nn(e, t) {
  await Fn(e, (e) => {
    if (e == null || e.acknowledgement != null || e.walletEnrollment != null)
      throw Error(`Missing unsent elicitation response claim`);
    return t == null ? null : { acknowledgement: null, walletEnrollment: t };
  });
}
async function Pn(e, t) {
  await Fn(e, (e) => {
    if (e == null || e.walletEnrollment != null)
      throw Error(`Missing elicitation response attempt`);
    return { acknowledgement: e.acknowledgement ?? t };
  });
}
async function Fn(e, t) {
  let n = await new Promise((e, t) => {
    let n = !1,
      r = indexedDB.open(`codex-orbit-elicitation-responses`, 1);
    ((r.onupgradeneeded = () => {
      r.result.createObjectStore(`responses`);
    }),
      (r.onerror = () =>
        t(r.error ?? Error(`Elicitation history is unavailable`))),
      (r.onblocked = () => {
        ((n = !0), t(Error(`Elicitation history is unavailable`)));
      }),
      (r.onsuccess = () => {
        n ? r.result.close() : e(r.result);
      }));
  });
  try {
    return await new Promise((r, i) => {
      let a = n.transaction(`responses`, t == null ? `readonly` : `readwrite`, {
          durability: `strict`,
        }),
        o = a.objectStore(`responses`),
        s = o.get(e),
        c = null;
      ((a.oncomplete = () => r(c)),
        (a.onabort = () =>
          i(a.error ?? Error(`Elicitation history could not be saved`))),
        (a.onerror = () =>
          i(a.error ?? Error(`Elicitation history transaction failed`))),
        (s.onsuccess = () => {
          try {
            ((c = s.result === void 0 ? null : In.parse(s.result)),
              t != null && ((c = t(c)), c == null ? o.delete(e) : o.put(c, e)));
          } catch (e) {
            (a.abort(),
              i(e instanceof Error ? e : Error(`Invalid elicitation history`)));
          }
        }));
    });
  } finally {
    n.close();
  }
}
var In;
function Ln() {
  return (Ln = e(() => {
    (je(),
      (In = E({
        acknowledgement: E({
          fingerprint: p(),
          action: L([`accept`, `decline`, `cancel`]),
          persist: L([`session`, `always`]).nullable(),
        }).nullable(),
        walletEnrollment: E({
          fingerprint: p().min(1),
          registrationId: p().min(1),
        }).optional(),
      }).refine(
        (e) => e.walletEnrollment == null || e.acknowledgement == null,
      )));
  }))();
}
function Rn(e) {
  let t = (0, zn.c)(24),
    { message: n, disabled: r, isCurrent: i, onReply: a } = e,
    o = we(d),
    { enabled: s } = Fe(lt),
    c = (0, Bn.useRef)(null),
    l;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = () => {
        let e = () => {
          document.visibilityState === `hidden` && c.current?.abort();
        };
        return (
          document.addEventListener(`visibilitychange`, e),
          () => {
            (c.current?.abort(),
              document.removeEventListener(`visibilitychange`, e));
          }
        );
      }),
      (t[0] = l))
    : (l = t[0]);
  let u;
  (t[1] === s ? (u = t[2]) : ((u = [s]), (t[1] = s), (t[2] = u)),
    (0, Bn.useEffect)(l, u));
  let f;
  t[3] !== i || t[4] !== a || t[5] !== o
    ? ((f = {
        mutationFn: async () => {
          let e = new AbortController(),
            t = D();
          c.current = e;
          let n = () =>
            !e.signal.aborted &&
            D() === t &&
            i() &&
            document.visibilityState !== `hidden` &&
            o.get(lt).enabled;
          if (!(await He(n))) {
            if (!e.signal.aborted) throw Error(`Device location unavailable`);
            return;
          }
          let r = m();
          r != null &&
            n() &&
            (await a(pe(`accept`), {
              location: r,
              signal: e.signal,
              isCurrent: n,
            }));
        },
        retry: !1,
      }),
      (t[3] = i),
      (t[4] = a),
      (t[5] = o),
      (t[6] = f))
    : (f = t[6]);
  let { mutate: p, isPending: h, isError: g } = ae(f),
    _;
  t[7] !== s || t[8] !== g
    ? ((_ =
        (g || !s) &&
        (0, Vn.jsx)(x, {
          id: `restricted.aeon.messaging.location.failed`,
          defaultMessage: `Couldn’t get your location. Check your settings or try again`,
          description: `Device location is unavailable because of current settings or a failed location request`,
        })),
      (t[7] = s),
      (t[8] = g),
      (t[9] = _))
    : (_ = t[9]);
  let v = r || !s || h,
    y,
    ee;
  t[10] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((y = (0, Vn.jsx)(x, {
        id: `restricted.aeon.messaging.location.share`,
        defaultMessage: `Share location`,
        description: `Share a fresh device location with this conversation`,
      })),
      (ee = (0, Vn.jsx)(x, {
        id: `restricted.aeon.messaging.location.cancel`,
        defaultMessage: `Not now`,
        description: `Cancel the location request without sharing a location`,
      })),
      (t[10] = y),
      (t[11] = ee))
    : ((y = t[10]), (ee = t[11]));
  let b;
  t[12] === p ? (b = t[13]) : ((b = () => p()), (t[12] = p), (t[13] = b));
  let te;
  t[14] === a
    ? (te = t[15])
    : ((te = () => {
        (c.current?.abort(), a(pe(`cancel`)));
      }),
      (t[14] = a),
      (t[15] = te));
  let ne;
  t[16] !== v || t[17] !== b || t[18] !== te
    ? ((ne = {
        disableHotkeys: !0,
        approveDisabled: v,
        approveLabel: y,
        denyLabel: ee,
        onApprove: b,
        onDeny: te,
      }),
      (t[16] = v),
      (t[17] = b),
      (t[18] = te),
      (t[19] = ne))
    : (ne = t[19]);
  let re;
  return (
    t[20] !== n || t[21] !== ne || t[22] !== _
      ? ((re = (0, Vn.jsx)(bt, {
          headerContent: null,
          title: n,
          subtitle: _,
          actions: ne,
        })),
        (t[20] = n),
        (t[21] = ne),
        (t[22] = _),
        (t[23] = re))
      : (re = t[23]),
    re
  );
}
var zn, Bn, Vn;
function Hn() {
  return (Hn = e(() => {
    ((zn = Oe()),
      P(),
      H(),
      Me(),
      (Bn = z()),
      S(),
      ht(),
      Ye(),
      j(),
      Be(),
      b(),
      (Vn = B()));
  }))();
}
function Un(e) {
  let t = (0, Qn.c)(16),
    n = Fe(ve),
    r = Fe(Se),
    { request: i, roomId: a, messageId: o } = e,
    s,
    c,
    l;
  t[0] !== n ||
  t[1] !== o ||
  t[2] !== i.params ||
  t[3] !== i.request_id ||
  t[4] !== i.thread_id ||
  t[5] !== i.turn_id ||
  t[6] !== a ||
  t[7] !== r
    ? ((c = JSON.stringify([n, r, a, i.thread_id, i.turn_id, i.request_id])),
      (s = Wn),
      (l = JSON.stringify([o, c, i.params])),
      (t[0] = n),
      (t[1] = o),
      (t[2] = i.params),
      (t[3] = i.request_id),
      (t[4] = i.thread_id),
      (t[5] = i.turn_id),
      (t[6] = a),
      (t[7] = r),
      (t[8] = s),
      (t[9] = c),
      (t[10] = l))
    : ((s = t[8]), (c = t[9]), (l = t[10]));
  let u;
  return (
    t[11] !== s || t[12] !== c || t[13] !== e || t[14] !== l
      ? ((u = (0, $.jsx)(s, { ...e, historyKey: c }, l)),
        (t[11] = s),
        (t[12] = c),
        (t[13] = e),
        (t[14] = l),
        (t[15] = u))
      : (u = t[15]),
    u
  );
}
function Wn(e) {
  let t = (0, Qn.c)(140),
    {
      client: n,
      roomId: r,
      messageId: i,
      request: a,
      historyKey: o,
      fallback: s,
      isMessageContent: c,
    } = e,
    u = c !== void 0 && c,
    m = we(d),
    g = Fe(ve),
    _ = Fe(Se),
    v = me(),
    y = Vt(a),
    ee = (0, er.useRef)(!1),
    b = (0, er.useRef)(null),
    te;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((te = new AbortController()), (t[0] = te))
    : (te = t[0]);
  let re = (0, er.useRef)(te),
    S,
    C;
  (t[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((S = () => {
        let e = new AbortController();
        return ((re.current = e), () => e.abort());
      }),
      (C = []),
      (t[1] = S),
      (t[2] = C))
    : ((S = t[1]), (C = t[2])),
    (0, er.useEffect)(S, C));
  let w;
  t[3] !== o || t[4] !== i || t[5] !== a.params
    ? ((w = [`messaging-elicitation`, o, i, a.params]),
      (t[3] = o),
      (t[4] = i),
      (t[5] = a.params),
      (t[6] = w))
    : (w = t[6]);
  let oe = w,
    T;
  t[7] === o
    ? (T = t[8])
    : ((T = [`messaging-elicitation-history`, o]), (t[7] = o), (t[8] = T));
  let E = T,
    D;
  t[9] === o ? (D = t[10]) : ((D = () => An(o)), (t[9] = o), (t[10] = D));
  let se;
  t[11] !== E || t[12] !== D
    ? ((se = { queryKey: E, queryFn: D, staleTime: 0, retry: !1 }),
      (t[11] = E),
      (t[12] = D),
      (t[13] = se))
    : (se = t[13]);
  let { data: O, isError: k, refetch: A } = ge(se),
    ce;
  t[14] !== n || t[15] !== i || t[16] !== r
    ? ((ce = (e) => {
        let { signal: t } = e;
        return n.read(r, i, t);
      }),
      (t[14] = n),
      (t[15] = i),
      (t[16] = r),
      (t[17] = ce))
    : (ce = t[17]);
  let le;
  t[18] !== oe || t[19] !== ce
    ? ((le = {
        queryKey: oe,
        queryFn: ce,
        staleTime: 0,
        retry: !1,
        refetchOnMount: `always`,
      }),
      (t[18] = oe),
      (t[19] = ce),
      (t[20] = le))
    : (le = t[20]);
  let { data: j, isError: ue, isFetching: M, refetch: de } = ge(le),
    fe;
  if (t[21] !== g || t[22] !== m || t[23] !== _) {
    let e = () => m.get(ve) === g && m.get(Se) === _;
    ((fe = () => !re.current.signal.aborted && e()),
      (t[21] = g),
      (t[22] = m),
      (t[23] = _),
      (t[24] = fe));
  } else fe = t[24];
  let N = fe,
    P;
  t[25] !== a.params ||
  t[26] !== a.request_id ||
  t[27] !== a.thread_id ||
  t[28] !== a.turn_id
    ? ((P = (e) =>
        e.request_id === a.request_id &&
        e.thread_id === a.thread_id &&
        (e.turn_id ?? null) === (a.turn_id ?? null) &&
        (0, $n.default)(e.params, a.params)),
      (t[25] = a.params),
      (t[26] = a.request_id),
      (t[27] = a.thread_id),
      (t[28] = a.turn_id),
      (t[29] = P))
    : (P = t[29]);
  let F = P,
    I;
  t[30] !== n ||
  t[31] !== N ||
  t[32] !== F ||
  t[33] !== i ||
  t[34] !== v ||
  t[35] !== oe ||
  t[36] !== r
    ? ((I = async () => {
        if (!N()) throw Error(`Messaging account or request changed`);
        let e = await n.read(r, i, re.current.signal);
        if (!N() || !F(e.elicitation) || !e.request_fingerprint)
          throw Error(`Messaging request changed`);
        return (v.setQueryData(oe, e), e);
      }),
      (t[30] = n),
      (t[31] = N),
      (t[32] = F),
      (t[33] = i),
      (t[34] = v),
      (t[35] = oe),
      (t[36] = r),
      (t[37] = I))
    : (I = t[37]);
  let R = I,
    z;
  t[38] !== o || t[39] !== R || t[40] !== N
    ? ((z = async () => {
        let e = await R();
        return (
          e.can_respond &&
          e.runtime_status === `pending` &&
          (await An(o)) == null &&
          N()
        );
      }),
      (t[38] = o),
      (t[39] = R),
      (t[40] = N),
      (t[41] = z))
    : (z = t[41]);
  let he = z,
    _e;
  t[42] !== o ||
  t[43] !== N ||
  t[44] !== F ||
  t[45] !== i ||
  t[46] !== r ||
  t[47] !== j
    ? ((_e = async () => {
        try {
          return !N() ||
            j == null ||
            !F(j.elicitation) ||
            j.request_fingerprint !== b.current ||
            !(await Mn(o))
            ? !1
            : N()
              ? {
                  roomId: r,
                  messageId: i,
                  requestFingerprint: j.request_fingerprint,
                }
              : !1;
        } catch {
          return !1;
        }
      }),
      (t[42] = o),
      (t[43] = N),
      (t[44] = F),
      (t[45] = i),
      (t[46] = r),
      (t[47] = j),
      (t[48] = _e))
    : (_e = t[48]);
  let B = _e,
    V;
  t[49] !== o || t[50] !== E || t[51] !== v || t[52] !== de || t[53] !== A
    ? ((V = async (e) => {
        let t = b.current;
        if (e === `accepted` && t != null) {
          let e = { fingerprint: t, action: `accept`, persist: null };
          (v.setQueryData(E, { acknowledgement: null }),
            await Pn(o, e)
              .then(() => {
                v.setQueryData(E, { acknowledgement: e });
              })
              .catch(Yn));
          return;
        }
        await Promise.allSettled([de(), A()]);
      }),
      (t[49] = o),
      (t[50] = E),
      (t[51] = v),
      (t[52] = de),
      (t[53] = A),
      (t[54] = V))
    : (V = t[54]);
  let H = V,
    {
      data: U,
      isError: ye,
      isPending: G,
      mutateAsync: xe,
      reset: Ce,
    } = ae({
      mutationFn: async (e) => {
        let { result: t, location: a } = e,
          s = nr.parse(t),
          c =
            y?.kind === `walletEnrollment` && s.action === `accept`
              ? {
                  fingerprint: j?.request_fingerprint ?? ``,
                  registrationId: p().min(1).parse(s.content?.registration_id),
                }
              : void 0;
        if (c != null) {
          if (j == null || !F(j.elicitation) || !c.fingerprint)
            throw Error(`Messaging account or request changed`);
          (await jn(o, c),
            v.setQueryData(E, { acknowledgement: null, walletEnrollment: c }));
        }
        if (Ae) throw Error(`Messaging request is not ready to be answered`);
        let l = await R();
        if (a != null && !a.isCurrent()) return;
        if (
          !l.can_respond ||
          l.runtime_status !== `pending` ||
          (c != null && c.fingerprint !== l.request_fingerprint) ||
          !(await Mn(o, c))
        )
          throw Error(`Messaging request can no longer be answered`);
        if (
          (v.setQueryData(E, { acknowledgement: null }),
          a != null && (!N() || !a.isCurrent()))
        ) {
          (await Nn(o), v.setQueryData(E, null));
          return;
        }
        if (!N())
          throw (
            c != null &&
              (await Nn(o, c),
              v.setQueryData(E, {
                acknowledgement: null,
                walletEnrollment: c,
              })),
            Error(`Messaging account or request changed`)
          );
        let u = { request_fingerprint: l.request_fingerprint, result: s },
          d = await (a == null
            ? n.reply(r, i, u)
            : n.reply(r, i, u, a).catch(async (e) => {
                if (e instanceof Xe && !e.deliveryUnknown) {
                  (await Nn(o), v.setQueryData(E, null));
                  return;
                }
                throw e;
              }));
        if (d?.status === `applied`) {
          let e = {
            fingerprint: l.request_fingerprint,
            action: s.action,
            persist:
              L([`session`, `always`]).safeParse(s._meta?.persist).data ?? null,
          };
          await Pn(o, e)
            .then(() => {
              v.setQueryData(E, { acknowledgement: e });
            })
            .catch(Jn);
        }
        return d;
      },
      retry: !1,
    }),
    Te;
  t[55] !== O?.acknowledgement || t[56] !== F || t[57] !== j
    ? ((Te =
        j != null &&
        F(j.elicitation) &&
        O?.acknowledgement?.fingerprint === j.request_fingerprint
          ? O?.acknowledgement
          : null),
      (t[55] = O?.acknowledgement),
      (t[56] = F),
      (t[57] = j),
      (t[58] = Te))
    : (Te = t[58]);
  let Ee = Te,
    K = U?.status ?? j?.runtime_status ?? a.status;
  (a.status != null && a.status !== `pending` && (K = a.status),
    (U?.status === `applied` || Ee != null) && (K = `applied`));
  let q = K === `applied` || K === `resolved` || K === `expired`,
    De,
    Oe;
  (t[59] !== q || t[60] !== O || t[61] !== o || t[62] !== A
    ? ((De = () => {
        q &&
          O?.walletEnrollment != null &&
          Mn(o, O.walletEnrollment)
            .then(() => A())
            .catch(qn);
      }),
      (Oe = [q, O, o, A]),
      (t[59] = q),
      (t[60] = O),
      (t[61] = o),
      (t[62] = A),
      (t[63] = De),
      (t[64] = Oe))
    : ((De = t[63]), (Oe = t[64])),
    (0, er.useEffect)(De, Oe));
  let ke =
      !q &&
      !G &&
      (ye ||
        ue ||
        k ||
        (O != null && O.walletEnrollment == null) ||
        (O?.walletEnrollment != null &&
          O.walletEnrollment.fingerprint !== j?.request_fingerprint) ||
        K === `unconfirmed` ||
        (j != null && K == null)),
    Ae =
      q ||
      G ||
      ke ||
      O === void 0 ||
      j?.can_respond !== !0 ||
      !F(j.elicitation),
    J = Ae || M,
    je;
  t[65] !== q || t[66] !== G || t[67] !== xe
    ? ((je = async (e, t) => {
        if (ee.current || q || G)
          throw Error(`Messaging request is not ready to be answered`);
        ((ee.current = !0),
          await xe({ result: e, location: t })
            .catch(Kn)
            .finally(() => {
              ee.current = !1;
            }));
      }),
      (t[65] = q),
      (t[66] = G),
      (t[67] = xe),
      (t[68] = je))
    : (je = t[68]);
  let Y = je,
    Me;
  t[69] !== J || t[70] !== Y
    ? ((Me = async (e, t) => {
        ee.current || J || (await Y(e, t));
      }),
      (t[69] = J),
      (t[70] = Y),
      (t[71] = Me))
    : (Me = t[71]);
  let X = Me,
    Ne = y?.kind === `userVerification`,
    Pe;
  t[72] !== M ||
  t[73] !== de ||
  t[74] !== A ||
  t[75] !== Ce ||
  t[76] !== ke ||
  t[77] !== Ne
    ? ((Pe = ke
        ? (0, $.jsxs)(`div`, {
            className: `flex flex-col items-start gap-2`,
            children: [
              (0, $.jsx)(`p`, {
                role: `status`,
                className: `text-sm text-secondary`,
                children: Ne
                  ? (0, $.jsx)(x, {
                      id: `restricted.wallet.purchase.statusUnconfirmed`,
                      defaultMessage: `Couldn’t confirm this purchase’s status`,
                      description: `A Wallet purchase response could not be confirmed`,
                    })
                  : (0, $.jsx)(x, {
                      id: `restricted.aeon.messaging.elicitation.unconfirmed`,
                      defaultMessage: `Couldn’t confirm this request’s status`,
                      description: `A Messaging request could not be inspected or its response outcome is unknown`,
                    }),
              }),
              (0, $.jsx)(ne, {
                color: `secondary`,
                disabled: M,
                onClick: () => {
                  (Ce(), Promise.all([de(), A()]));
                },
                children: (0, $.jsx)(x, {
                  id: `restricted.aeon.messaging.elicitation.check`,
                  defaultMessage: `Check status`,
                  description: `Inspect a Messaging request without submitting another response`,
                }),
              }),
            ],
          })
        : null),
      (t[72] = M),
      (t[73] = de),
      (t[74] = A),
      (t[75] = Ce),
      (t[76] = ke),
      (t[77] = Ne),
      (t[78] = Pe))
    : (Pe = t[78]);
  let Ie = Pe,
    Z = j != null && !F(j.elicitation) ? null : y,
    Le = Z?.kind === `toolSuggestion` ? Ut(Z.suggestion) : null,
    Re =
      (Z?.kind === `formElicitation` ||
        Z?.kind === `openaiForm` ||
        Z?.kind === `legacyOpenAIForm`) &&
      Pt(Z)?.presentation != null &&
      K === `applied` &&
      (Ee == null || Ee.action === `accept`),
    ze,
    Be;
  t[79] === a.thread_id
    ? (Be = t[80])
    : ((Be = ie(a.thread_id)), (t[79] = a.thread_id), (t[80] = Be));
  let Ve = Be,
    He;
  t[81] === a.request_id
    ? (He = t[82])
    : ((He = be(a.request_id)), (t[81] = a.request_id), (t[82] = He));
  let Ue = He;
  bb0: switch (Z?.kind) {
    case `location`:
      ze = (0, $.jsx)(Rn, {
        message: Z.message,
        disabled: J,
        isCurrent: N,
        onReply: X,
      });
      break bb0;
    case `walletEnrollment`: {
      let e = j?.aeon_id,
        n =
          O?.walletEnrollment?.fingerprint === j?.request_fingerprint
            ? O?.walletEnrollment?.registrationId
            : void 0,
        r;
      (t[83] !== he ||
      t[84] !== q ||
      t[85] !== Ve ||
      t[86] !== J ||
      t[87] !== Y ||
      t[88] !== e ||
      t[89] !== n
        ? ((r = (0, $.jsx)(tr, {
            conversationId: Ve,
            orbitId: e,
            disabled: J,
            closed: q,
            pendingRegistrationId: n,
            canRespond: he,
            onReply: Y,
          })),
          (t[83] = he),
          (t[84] = q),
          (t[85] = Ve),
          (t[86] = J),
          (t[87] = Y),
          (t[88] = e),
          (t[89] = n),
          (t[90] = r))
        : (r = t[90]),
        (ze = r));
      break bb0;
    }
    case `toolSuggestion`:
      ze =
        Le == null
          ? (0, $.jsx)(Xn, {})
          : (0, $.jsx)(wn, {
              connection: Le,
              disabled: J,
              canRespond: he,
              onReply: X,
            });
      break bb0;
    case `generic`:
    case `mcpToolCall`:
      ze = (0, $.jsx)(mn, {
        elicitation: Z,
        conversationId: Ve,
        requestId: Ue,
        onReply: X,
      });
      break bb0;
    case `formElicitation`:
    case `legacyOpenAIForm`:
    case `openaiForm`:
      ze = W(Z.schema).some(Gn)
        ? (0, $.jsxs)($.Fragment, { children: [s, (0, $.jsx)(Xn, {})] })
        : (0, $.jsx)(Ft, {
            disabled: J,
            isSubmitting: G,
            conversationId: Ve,
            hostId: h,
            requestId: Ue,
            elicitation: Z,
            onReply: (e, t) => X(pe(e, null, t)),
          });
      break bb0;
    case `urlAction`: {
      let e;
      (t[91] !== Ve || t[92] !== Z || t[93] !== X || t[94] !== Ue
        ? ((e = (0, $.jsx)(wt, {
            conversationId: Ve,
            hostId: h,
            requestId: Ue,
            action: Z,
            onReply: X,
          })),
          (t[91] = Ve),
          (t[92] = Z),
          (t[93] = X),
          (t[94] = Ue),
          (t[95] = e))
        : (e = t[95]),
        (ze = e));
      break bb0;
    }
    case `userVerification`: {
      let e = (e) =>
          !N() ||
          j == null ||
          g == null ||
          _ == null ||
          e.beginMessaging == null
            ? Promise.reject(Error(`Messaging verification is unavailable`))
            : ((b.current = j.request_fingerprint),
              e.beginMessaging({
                accountId: g,
                userId: _,
                request: Z,
                response: {
                  roomId: r,
                  messageId: i,
                  requestFingerprint: j.request_fingerprint,
                },
              })),
        n;
      t[96] !== i || t[97] !== r
        ? ((n = { roomId: r, messageId: i }),
          (t[96] = i),
          (t[97] = r),
          (t[98] = n))
        : (n = t[98]);
      let a;
      t[99] === X
        ? (a = t[100])
        : ((a = () => X(pe(`decline`))), (t[99] = X), (t[100] = a));
      let o;
      (t[101] !== Ve ||
      t[102] !== Z ||
      t[103] !== B ||
      t[104] !== H ||
      t[105] !== Ue ||
      t[106] !== e ||
      t[107] !== n ||
      t[108] !== a
        ? ((o = (0, $.jsx)(jt, {
            beginVerification: e,
            beforeAccept: B,
            conversationId: Ve,
            elicitation: Z,
            hostId: h,
            messagingContext: n,
            onDeny: a,
            onOutcome: H,
            preserveRequestOnFailure: !0,
            requestId: Ue,
          })),
          (t[101] = Ve),
          (t[102] = Z),
          (t[103] = B),
          (t[104] = H),
          (t[105] = Ue),
          (t[106] = e),
          (t[107] = n),
          (t[108] = a),
          (t[109] = o))
        : (o = t[109]),
        (ze = o));
      break bb0;
    }
    case void 0:
    case `browserAuth`:
    case `connectorAuth`:
    case `unsupportedOpenAIForm`: {
      let e;
      t[110] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)(Xn, {})), (t[110] = e))
        : (e = t[110]);
      let n;
      (t[111] === s
        ? (n = t[112])
        : ((n = (0, $.jsxs)($.Fragment, { children: [s, e] })),
          (t[111] = s),
          (t[112] = n)),
        (ze = n));
    }
  }
  if (!q && j != null && !j.can_respond && !ke) {
    let e;
    t[113] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(Xn, {})), (t[113] = e))
      : (e = t[113]);
    let n;
    return (
      t[114] === s
        ? (n = t[115])
        : ((n = (0, $.jsxs)($.Fragment, { children: [s, e] })),
          (t[114] = s),
          (t[115] = n)),
      n
    );
  }
  let We = !u && `mt-3`,
    Ge;
  t[116] === We
    ? (Ge = t[117])
    : ((Ge = f(`flex w-full min-w-0 flex-col gap-2`, We)),
      (t[116] = We),
      (t[117] = Ge));
  let Ke = q && Ne,
    Je;
  t[118] !== ze || t[119] !== J || t[120] !== Ke
    ? ((Je = (0, $.jsx)(`fieldset`, {
        className: `min-w-0`,
        disabled: J,
        hidden: Ke,
        children: ze,
      })),
      (t[118] = ze),
      (t[119] = J),
      (t[120] = Ke),
      (t[121] = Je))
    : (Je = t[121]);
  let Ye;
  t[122] !== q || t[123] !== ue || t[124] !== j
    ? ((Ye = j == null && !ue && !q ? (0, $.jsx)(l, {}) : null),
      (t[122] = q),
      (t[123] = ue),
      (t[124] = j),
      (t[125] = Ye))
    : (Ye = t[125]);
  let Ze;
  t[126] !== Re ||
  t[127] !== Ee ||
  t[128] !== q ||
  t[129] !== Le ||
  t[130] !== Z?.kind ||
  t[131] !== K ||
  t[132] !== Ne
    ? ((Ze =
        q && !Re
          ? (0, $.jsx)(`p`, {
              role: `status`,
              className: `text-sm text-secondary`,
              children: (0, $.jsx)(Zn, {
                acknowledgement: Ee ?? null,
                applied: K === `applied`,
                connection: Le != null,
                walletEnrollment: Z?.kind === `walletEnrollment`,
                wallet: Ne,
              }),
            })
          : null),
      (t[126] = Re),
      (t[127] = Ee),
      (t[128] = q),
      (t[129] = Le),
      (t[130] = Z?.kind),
      (t[131] = K),
      (t[132] = Ne),
      (t[133] = Ze))
    : (Ze = t[133]);
  let Qe;
  return (
    t[134] !== Ie ||
    t[135] !== Ge ||
    t[136] !== Je ||
    t[137] !== Ye ||
    t[138] !== Ze
      ? ((Qe = (0, $.jsx)(qe, {
          value: !1,
          children: (0, $.jsxs)(`div`, {
            className: Ge,
            children: [Je, Ye, Ze, Ie],
          }),
        })),
        (t[134] = Ie),
        (t[135] = Ge),
        (t[136] = Je),
        (t[137] = Ye),
        (t[138] = Ze),
        (t[139] = Qe))
      : (Qe = t[139]),
    Qe
  );
}
function Gn(e) {
  let { schema: t } = e;
  return (
    (Y(t) && t[`x-openai-input`].userOptions != null) ||
    (ye(t) && t.file != null)
  );
}
function Kn() {}
function qn() {}
function Jn() {}
function Yn() {}
function Xn() {
  let e = (0, Qn.c)(1),
    t;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, $.jsx)(`p`, {
          role: `status`,
          className: `text-sm text-secondary`,
          children: (0, $.jsx)(x, {
            id: `restricted.aeon.messaging.elicitation.unsupported`,
            defaultMessage: `This request isn’t supported in Messages yet`,
            description: `The server or this client cannot respond to this kind of Messaging request`,
          }),
        })),
        (e[0] = t))
      : (t = e[0]),
    t
  );
}
function Zn(e) {
  let t = (0, Qn.c)(12),
    {
      acknowledgement: n,
      applied: r,
      connection: i,
      walletEnrollment: a,
      wallet: o,
    } = e;
  if (n?.action === `decline`) {
    if (o) {
      let e;
      return (
        t[0] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, $.jsx)(x, {
              id: `restricted.wallet.purchase.declined`,
              defaultMessage: `Purchase declined`,
              description: `A Wallet purchase was declined on this device`,
            })),
            (t[0] = e))
          : (e = t[0]),
        e
      );
    }
    let e;
    return (
      t[1] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)(x, {
            id: `restricted.aeon.messaging.elicitation.declined`,
            defaultMessage: `Declined`,
            description: `A declined request acknowledged on this device`,
          })),
          (t[1] = e))
        : (e = t[1]),
      e
    );
  }
  if (n?.action === `cancel`) {
    if (o) {
      let e;
      return (
        t[2] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, $.jsx)(x, {
              id: `restricted.wallet.purchase.cancelled`,
              defaultMessage: `Purchase cancelled`,
              description: `A Wallet purchase was cancelled on this device`,
            })),
            (t[2] = e))
          : (e = t[2]),
        e
      );
    }
    let e;
    return (
      t[3] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)(x, {
            id: `restricted.aeon.messaging.elicitation.cancelled`,
            defaultMessage: `Cancelled`,
            description: `A cancelled request acknowledged on this device`,
          })),
          (t[3] = e))
        : (e = t[3]),
      e
    );
  }
  if (n?.action === `accept`) {
    if (a) {
      let e;
      return (
        t[4] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, $.jsx)(x, {
              id: `restricted.wallet.enrollment.cardAdded`,
              defaultMessage: `Card added to Wallet`,
              description: `Enrollment finished with a saved card and the conversation acknowledged its registration ID`,
            })),
            (t[4] = e))
          : (e = t[4]),
        e
      );
    }
    if (o) {
      let e;
      return (
        t[5] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, $.jsx)(x, {
              id: `restricted.wallet.purchase.approved`,
              defaultMessage: `Ready to check out`,
              description: `A Wallet purchase approval was accepted, so checkout can continue; payment and order placement are not confirmed`,
            })),
            (t[5] = e))
          : (e = t[5]),
        e
      );
    }
    if (i) {
      let e;
      return (
        t[6] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, $.jsx)(x, {
              id: `restricted.aeon.messaging.elicitation.connected`,
              defaultMessage: `Connected`,
              description: `All requested connections were verified and this device's acceptance was acknowledged`,
            })),
            (t[6] = e))
          : (e = t[6]),
        e
      );
    }
    if (n.persist === `always`) {
      let e;
      return (
        t[7] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, $.jsx)(x, {
              id: `restricted.aeon.messaging.elicitation.alwaysAllowed`,
              defaultMessage: `Always allowed`,
              description: `The runtime acknowledged allowing future matching tool requests`,
            })),
            (t[7] = e))
          : (e = t[7]),
        e
      );
    }
    if (n.persist === `session`) {
      let e;
      return (
        t[8] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, $.jsx)(x, {
              id: `restricted.aeon.messaging.elicitation.sessionAllowed`,
              defaultMessage: `Allowed for this conversation`,
              description: `The runtime acknowledged allowing this tool for the conversation`,
            })),
            (t[8] = e))
          : (e = t[8]),
        e
      );
    }
    let e;
    return (
      t[9] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)(x, {
            id: `restricted.aeon.messaging.elicitation.accepted`,
            defaultMessage: `Allowed`,
            description: `An accepted request acknowledged on this device`,
          })),
          (t[9] = e))
        : (e = t[9]),
      e
    );
  }
  if (r) {
    let e;
    return (
      t[10] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)(x, {
            id: `restricted.aeon.messaging.elicitation.sent`,
            defaultMessage: `Response sent`,
            description: `The runtime acknowledged a response to this Messaging request`,
          })),
          (t[10] = e))
        : (e = t[10]),
      e
    );
  }
  let s;
  return (
    t[11] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((s = (0, $.jsx)(x, {
          id: `restricted.aeon.messaging.elicitation.closed`,
          defaultMessage: `This request is no longer pending`,
          description: `The request was resolved elsewhere or expired; this does not imply it was approved`,
        })),
        (t[11] = s))
      : (s = t[11]),
    s
  );
}
var Qn, $n, er, $, tr, nr;
function rr() {
  return (rr = e(() => {
    ((Qn = Oe()),
      P(),
      J(),
      U(),
      ce(),
      ($n = t(te(), 1)),
      H(),
      X(),
      Me(),
      (er = z()),
      S(),
      je(),
      Te(),
      Re(),
      kt(),
      w(),
      Pe(),
      g(),
      Et(),
      Mt(),
      Ce(),
      De(),
      Nt(),
      Ze(),
      b(),
      bn(),
      kn(),
      Ln(),
      Hn(),
      Xt(),
      ($ = B()),
      n(),
      (tr = k(
        async () =>
          (
            await T(
              async () => {
                let { MessagingWalletCard: e } = await import(
                  `./wallet-card-f1157966958b.js`
                );
                return { MessagingWalletCard: e };
              },
              __vite__mapDeps([0, 1, 2, 3, 4, 5, 6]),
              import.meta.url,
            )
          ).MessagingWalletCard,
      )),
      (nr = E({
        action: L([`accept`, `decline`, `cancel`]),
        content: r(p(), G()).nullable(),
        _meta: r(p(), G()).nullable(),
      })));
  }))();
}
export { Vt as a, pn as i, rr as n, Xt as o, ln as r, Ht as s, Un as t };
//# sourceMappingURL=card-7d318b0c6878.js.map
