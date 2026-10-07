const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./open-bf8bac2d23ef.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./chatgpt-ecosystem-widget-queries-b7ce1c1f6c4c.js",
      "./open-chatgpt-file-abaecc63ef78.js",
      "./chatgpt-ecosystem-widget-modal-5d7c44568277.js",
      "./chatgpt-ecosystem-widget-modal-b0741f37e0f1.js",
      "./chatgpt-ecosystem-widget-resource-60da0e38a037.js",
      "./resource-27ea7383abad.js",
      "./inline-height-de22080375ee.js",
      "./widget-focused-object-5afa59cfea56.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Mt as t,
  $Rt as n,
  $St as r,
  $un as i,
  D$ as a,
  Din as o,
  EJt as s,
  F$ as c,
  FG as ee,
  GJt as l,
  Hcn as u,
  Hdn as d,
  Hpt as f,
  KJt as p,
  Ldn as m,
  ME as h,
  Ndn as g,
  Nin as te,
  Odn as _,
  Oin as ne,
  P$ as v,
  P7t as re,
  PE as ie,
  PG as y,
  QMt as ae,
  Qun as b,
  Rdn as x,
  Rin as oe,
  Sdn as S,
  UPt as C,
  Ucn as w,
  Upt as se,
  Vdn as T,
  Vln as E,
  Y5t as D,
  YPt as ce,
  ZRt as le,
  ZS as ue,
  _7t as de,
  _dn as O,
  aun as fe,
  cfn as k,
  dkt as pe,
  eC as me,
  eln as he,
  f7t as ge,
  ikt as A,
  l1t as j,
  lkt as _e,
  m7t as ve,
  mkt as ye,
  n7t as be,
  oA as xe,
  pbt as Se,
  sA as M,
  sbt as Ce,
  sfn as we,
  tC as Te,
  udn as Ee,
  vYt as De,
  wJt as Oe,
} from "./app-shared-122c56612a72.js";
import {
  $In as N,
  Akn as ke,
  Dnt as Ae,
  Ept as je,
  HIn as P,
  Jd as Me,
  KLn as Ne,
  LOn as Pe,
  Lkn as Fe,
  Lpt as Ie,
  Mnt as F,
  Npt as Le,
  Ont as Re,
  Pnt as ze,
  Tnt as Be,
  Wxn as Ve,
  Xkn as He,
  YLn as I,
  _nt as Ue,
  avn as We,
  ban as Ge,
  gan as L,
  ivn as R,
  jnt as Ke,
  knt as qe,
  mnt as Je,
  qd as Ye,
  rAn as Xe,
  vPn as Ze,
  wpt as z,
  yPn as Qe,
  zOn as B,
} from "./app-initial-69cd8dbddec5.js";
import { a as V, i as H } from "./mcp-sandbox-rpc-19a7a68f39a9.js";
import { n as U, t as $e } from "./load-account-linking-6b9be3190a5b.js";
import { i as W, r as et, s as tt } from "./chatgpt_finance-6f5d98dfb009.js";
import {
  a as nt,
  i as G,
  l as K,
  o as rt,
  r as it,
  t as at,
  u as ot,
} from "./widget-94a87e9874c1.js";
import { n as st, t as ct } from "./frame-container-4dec2f67b6d3.js";
import { n as lt, t as ut } from "./open-button-5f6968470a3a.js";
import {
  n as dt,
  t as ft,
} from "./chatgpt-ecosystem-widget-queries-b7ce1c1f6c4c.js";
import {
  a as pt,
  i as mt,
  o as ht,
  r as q,
  s as gt,
  t as _t,
} from "./chatgpt-ecosystem-widget-resource-60da0e38a037.js";
async function vt() {
  return (
    await b(
      async () => {
        let { openWidgetSource: e } = await import(`./open-bf8bac2d23ef.js`);
        return { openWidgetSource: e };
      },
      __vite__mapDeps([0, 1, 2, 3, 4, 5, 6]),
      import.meta.url,
    )
  ).openWidgetSource;
}
function J() {
  return (J = e(() => {
    i();
  }))();
}
function Y(e, t) {
  let r = xt.safeParse(t);
  if (!r.success) return;
  let i = r.data;
  if (i.type === `event`) {
    let t = X[i.label];
    if (t == null) return;
    n(e, et, {
      eventType: t,
      accountSection: i.payload?.account_section,
      linkStatus: i.payload?.link_status,
      surface: i.payload?.surface,
      deviceType: i.payload?.device_type,
      selectionSource: i.payload?.selection_source,
      viewMode: i.payload?.view_mode,
      reason: i.payload?.reason,
      itemCount: i.payload?.item_count,
      result: i.payload?.result,
      provider: i.payload?.provider,
      plaidExitStatus: i.payload?.plaidExitStatus,
      plaidErrorCode: i.payload?.plaidErrorCode,
    });
    return;
  }
  let a = {
      ...(`tags` in i
        ? Object.fromEntries(
            i.tags?.map(({ key: e, value: t }) => [e, t]) ?? [],
          )
        : {}),
      attribution_id: Ce,
      name: `ledger`,
      client_type: `chatgpt-web`,
    },
    o = e.get(xe);
  switch (i.type) {
    case `count`:
      o.count(`ecosystem`, i.label, a, i.count);
      break;
    case `hist`:
      o.hist(`ecosystem`, i.label, a, i.value);
      break;
    case `error`:
      o.count(`ecosystem`, `app.error`, a);
  }
}
var X, yt, bt, xt;
function St() {
  return (St = e(() => {
    (tt(),
      Ee(),
      M(),
      le(),
      Se(),
      (X = {
        "ledger.all_accounts_synced":
          W.CHATGPT_FINANCE_LEDGER_WIDGET_EVENT_TYPE_ALL_ACCOUNTS_SYNCED,
        "ledger.recent_transactions_requested":
          W.CHATGPT_FINANCE_LEDGER_WIDGET_EVENT_TYPE_RECENT_TRANSACTIONS_REQUESTED,
        "ledger.recent_transactions_succeeded":
          W.CHATGPT_FINANCE_LEDGER_WIDGET_EVENT_TYPE_RECENT_TRANSACTIONS_SUCCEEDED,
        "ledger.refresh_profile":
          W.CHATGPT_FINANCE_LEDGER_WIDGET_EVENT_TYPE_REFRESH_PROFILE,
        "ledger.refresh_profile_succeeded":
          W.CHATGPT_FINANCE_LEDGER_WIDGET_EVENT_TYPE_REFRESH_PROFILE_SUCCEEDED,
        "ledger.account_selected":
          W.CHATGPT_FINANCE_LEDGER_WIDGET_EVENT_TYPE_ACCOUNT_SELECTED,
        "ledger.account_detail_open_succeeded":
          W.CHATGPT_FINANCE_LEDGER_WIDGET_EVENT_TYPE_ACCOUNT_DETAIL_OPEN_SUCCEEDED,
        "ledger.bank_reauth_initiated":
          W.CHATGPT_FINANCE_LEDGER_WIDGET_EVENT_TYPE_BANK_REAUTH_INITIATED,
        "ledger.bank_disconnected":
          W.CHATGPT_FINANCE_LEDGER_WIDGET_EVENT_TYPE_BANK_DISCONNECTED,
        "ledger.oauth_button_clicked":
          W.CHATGPT_FINANCE_LEDGER_WIDGET_EVENT_TYPE_OAUTH_BUTTON_CLICKED,
        "ledger.oauth_flow_web_exited":
          W.CHATGPT_FINANCE_LEDGER_WIDGET_EVENT_TYPE_OAUTH_FLOW_WEB_EXITED,
        "ledger.oauth_flow_native_exited":
          W.CHATGPT_FINANCE_LEDGER_WIDGET_EVENT_TYPE_OAUTH_FLOW_NATIVE_EXITED,
        "ledger.oauth_flow_finishing":
          W.CHATGPT_FINANCE_LEDGER_WIDGET_EVENT_TYPE_OAUTH_FLOW_FINISHING,
        "ledger.oauth_flow_finished":
          W.CHATGPT_FINANCE_LEDGER_WIDGET_EVENT_TYPE_OAUTH_FLOW_FINISHED,
        "ledger.account_detail_loading_shown":
          W.CHATGPT_FINANCE_LEDGER_WIDGET_EVENT_TYPE_ACCOUNT_DETAIL_LOADING_SHOWN,
        "ledger.account_detail_loaded":
          W.CHATGPT_FINANCE_LEDGER_WIDGET_EVENT_TYPE_ACCOUNT_DETAIL_LOADED,
        "ledger.account_detail_close_requested":
          W.CHATGPT_FINANCE_LEDGER_WIDGET_EVENT_TYPE_ACCOUNT_DETAIL_CLOSE_REQUESTED,
        "ledger.bank_reauth_flow_started":
          W.CHATGPT_FINANCE_LEDGER_WIDGET_EVENT_TYPE_BANK_REAUTH_FLOW_STARTED,
        "ledger.account_resync_initiated":
          W.CHATGPT_FINANCE_LEDGER_WIDGET_EVENT_TYPE_ACCOUNT_RESYNC_INITIATED,
        "ledger.account_resync_succeeded":
          W.CHATGPT_FINANCE_LEDGER_WIDGET_EVENT_TYPE_ACCOUNT_RESYNC_SUCCEEDED,
        "ledger.account_remove_initiated":
          W.CHATGPT_FINANCE_LEDGER_WIDGET_EVENT_TYPE_ACCOUNT_REMOVE_INITIATED,
        "ledger.account_removed":
          W.CHATGPT_FINANCE_LEDGER_WIDGET_EVENT_TYPE_ACCOUNT_REMOVED,
        "ledger.account_follow_up_unavailable":
          W.CHATGPT_FINANCE_LEDGER_WIDGET_EVENT_TYPE_ACCOUNT_FOLLOW_UP_UNAVAILABLE,
        "ledger.account_follow_up_clicked":
          W.CHATGPT_FINANCE_LEDGER_WIDGET_EVENT_TYPE_ACCOUNT_FOLLOW_UP_CLICKED,
        "ledger.error.recent_transactions_failed":
          W.CHATGPT_FINANCE_LEDGER_WIDGET_EVENT_TYPE_ERROR_RECENT_TRANSACTIONS_FAILED,
        "ledger.error.reauth_failed":
          W.CHATGPT_FINANCE_LEDGER_WIDGET_EVENT_TYPE_ERROR_REAUTH_FAILED,
        "ledger.error.resync_failed":
          W.CHATGPT_FINANCE_LEDGER_WIDGET_EVENT_TYPE_ERROR_RESYNC_FAILED,
        "ledger.error.account_remove_failed":
          W.CHATGPT_FINANCE_LEDGER_WIDGET_EVENT_TYPE_ERROR_ACCOUNT_REMOVE_FAILED,
        "ledger.error.account_follow_up_failed":
          W.CHATGPT_FINANCE_LEDGER_WIDGET_EVENT_TYPE_ERROR_ACCOUNT_FOLLOW_UP_FAILED,
        "ledger.error.account_detail_open_failed":
          W.CHATGPT_FINANCE_LEDGER_WIDGET_EVENT_TYPE_ERROR_ACCOUNT_DETAIL_OPEN_FAILED,
        "ledger.error.refresh_profile":
          W.CHATGPT_FINANCE_LEDGER_WIDGET_EVENT_TYPE_ERROR_REFRESH_PROFILE,
        "ledger.error.bank_disconnect_failed":
          W.CHATGPT_FINANCE_LEDGER_WIDGET_EVENT_TYPE_ERROR_BANK_DISCONNECT_FAILED,
        "ledger.error.unknown_action":
          W.CHATGPT_FINANCE_LEDGER_WIDGET_EVENT_TYPE_ERROR_UNKNOWN_ACTION,
        "ledger.error.boundary_catch":
          W.CHATGPT_FINANCE_LEDGER_WIDGET_EVENT_TYPE_ERROR_BOUNDARY_CATCH,
        "ledger.error.oauth_mark_initializing_failed":
          W.CHATGPT_FINANCE_LEDGER_WIDGET_EVENT_TYPE_ERROR_OAUTH_MARK_INITIALIZING_FAILED,
        "ledger.error.oauth_start_flow_failed":
          W.CHATGPT_FINANCE_LEDGER_WIDGET_EVENT_TYPE_ERROR_OAUTH_START_FLOW_FAILED,
        "ledger.error.oauth_polling_failed":
          W.CHATGPT_FINANCE_LEDGER_WIDGET_EVENT_TYPE_ERROR_OAUTH_POLLING_FAILED,
        "ledger.error.bank_reauth_failed":
          W.CHATGPT_FINANCE_LEDGER_WIDGET_EVENT_TYPE_ERROR_BANK_REAUTH_FAILED,
      }),
      (yt = x({
        account_section: O([
          `banking`,
          `investments`,
          `credit_cards`,
          `real_estate`,
          `loans`,
          `payroll`,
          `other`,
        ])
          .optional()
          .catch(void 0),
        link_status: O([`linked`, `error`, `disconnected`])
          .optional()
          .catch(void 0),
        surface: O([
          `ledger_profile`,
          `mattress_accounts_tab`,
          `unknown`,
          `web`,
          `native`,
        ])
          .optional()
          .catch(void 0),
        device_type: O([`mobile`, `tablet`, `desktop`, `unknown`])
          .optional()
          .catch(void 0),
        selection_source: O([`profile`, `snapshot`])
          .optional()
          .catch(void 0),
        view_mode: O([
          `pip`,
          `inline`,
          `fullscreen`,
          `modal`,
          `sidebar`,
          `unknown`,
        ])
          .optional()
          .catch(void 0),
        reason: O([`close_button`, `follow_up`, `remove_success`])
          .optional()
          .catch(void 0),
        item_count: m()
          .int()
          .nonnegative()
          .max(2147483647)
          .optional()
          .catch(void 0),
        result: O([`empty`, `non_empty`])
          .optional()
          .catch(void 0),
        provider: g(`plaid`)
          .optional()
          .catch(void 0),
        plaidExitStatus: d()
          .regex(/^[a-zA-Z0-9_]{1,64}$/)
          .optional()
          .catch(void 0),
        plaidErrorCode: d()
          .regex(/^[a-zA-Z0-9_]{1,64}$/)
          .optional()
          .catch(void 0),
      })),
      (bt = {
        label: d().startsWith(`ledger.`),
        tags: S(x({ key: d(), value: d() })).optional(),
      }),
      (xt = _(`type`, [
        x({
          type: g(`event`),
          label: bt.label,
          payload: yt.optional().catch(void 0),
        }),
        x({ type: g(`count`), ...bt, count: m().optional() }),
        x({ type: g(`hist`), ...bt, value: m() }),
        x({ type: g(`error`) }),
      ])));
  }))();
}
function Ct(e, t, n) {
  return {
    requestModal:
      t == null || t.length === 0
        ? void 0
        : async (r, i) => {
            if (i.aborted || e.get(A) !== t) return !1;
            let { params: a } = wt.parse(r),
              { openPersonalFinanceAccountLinking: o } = await U();
            return i.aborted || e.get(A) !== t
              ? !1
              : (await o(e, {
                  accountId: t,
                  initialTab: a.initialTab,
                  returnTo: n,
                  signal: i,
                })) &&
                  !i.aborted &&
                  e.get(A) === t;
          },
    sendInstrument: (t) => Y(e, t),
  };
}
var wt;
function Tt() {
  return (Tt = e(() => {
    (Ee(),
      ye(),
      $e(),
      St(),
      (wt = T({
        title: d().optional(),
        params: T({
          view: g(`accountLinking`),
          initialTab: O([`accounts`, `creditScore`, `realEstate`]).optional(),
        }),
      })));
  }))();
}
async function Et(e, t, n, r) {
  let { chatGptThreadId: i, sourceMessageId: a } = t.request;
  if (!a) throw z(`File opening requires a source message`, E.MethodNotFound);
  let o = e.get(ke, i),
    { accountId: s, userId: ee } = t.resourceIdentity.identity,
    l = (e) =>
      e.get(c) ||
      !e.get(Dt, i) ||
      e.get(A) !== s ||
      e.get(_e) !== ee ||
      e.get(ke, i) !== o,
    u = () => {
      if ((r.throwIfAborted(), o == null || l(e)))
        throw z(
          `File opening is unavailable for this widget`,
          E.MethodNotFound,
        );
    };
  if (
    (u(),
    !n.startsWith(`/`) ||
      n.startsWith(`//`) ||
      n.includes(`\\`) ||
      n.includes(`\0`))
  )
    throw z(`Cannot open this file path`, E.InvalidParams);
  let d = e.get(He, i),
    f = Ye(e, i, { type: `sandbox`, messageId: a, sandboxPath: n }),
    { canOpenChatGptFilePreview: p, openChatGptFile: m } = await b(
      async () => {
        let { canOpenChatGptFilePreview: e, openChatGptFile: t } = await import(
          `./open-chatgpt-file-abaecc63ef78.js`
        );
        return { canOpenChatGptFilePreview: e, openChatGptFile: t };
      },
      __vite__mapDeps([7, 2, 1, 3, 4, 5]),
      import.meta.url,
    );
  if ((u(), !p({ browserPreview: !0 })))
    throw z(`File previews are unavailable in this host`, E.MethodNotFound);
  try {
    await m(e, {
      conversationId: o,
      fileName: Oe(n),
      gizmoId: d,
      target: f,
      tabKey: `${a}:${n}`,
      browserPreview: !0,
      downloadFallback: !1,
      isAccessBlocked: l,
      signal: r,
    });
  } catch {
    throw (u(), z(`Unable to open file`, E.InternalError));
  }
  u();
}
var Dt;
function Ot() {
  return (Ot = e(() => {
    (fe(),
      ge(),
      ye(),
      je(),
      p(),
      v(),
      ae(),
      s(),
      Ve(),
      We(),
      Me(),
      i(),
      (Dt = re(l, (e, { get: n }) => {
        let r = n(pe);
        if (
          r.authLoading ||
          r.authMethod !== `chatgpt` ||
          r.supportedSurface !== !0 ||
          r.authenticatedAccountId == null ||
          r.userId == null ||
          !r.email?.endsWith(`@openai.com`) ||
          !n(t, `3080374709`) ||
          e == null ||
          n(ke, e) == null ||
          n(Xe, e) != null
        )
          return !1;
        let i = n(Fe, e);
        return (i === `tpp` || i === `flora`) && !n(R, e);
      })));
  }))();
}
function kt(e, t, n, r) {
  if (n.widget.is_verified_first_party !== !0 || r == null) return {};
  let i = (t) => {
    if (
      (t.throwIfAborted(),
      n.mcpAppHostAdapter.assertActive?.(),
      e.get(Ie, n.resourceIdentity) !== `current`)
    )
      throw Error(`The widget connection changed`);
  };
  return {
    openExternal: async (e, t) => {
      if ((i(t), await n.mcpAppHostAdapter.openExternal?.(e, t))) return !0;
      i(t);
      let a = V.safeParse(e);
      return !a.success || a.data.openMode != null
        ? !1
        : (await r(a.data.href, t))
          ? !0
          : (i(t), !1);
    },
  };
}
function At() {
  return (At = e(() => {
    (Le(), H());
  }))();
}
function jt(e) {
  let t = e._meta,
    n = e;
  for (let i of [
    t?.call_tool_result,
    t?.mcp_tool_result,
    t?.mcpToolResult,
    ...(Array.isArray(t?.content) ? [t] : []),
    e,
  ]) {
    let e = r(i);
    if (!Array.isArray(e?.content) && e?.structuredContent === void 0) continue;
    let t = Pe(i, { preserveStructuredContentNull: !0 });
    if (t != null) {
      n = t;
      break;
    }
  }
  let i;
  return (
    t?.cancelled === !0 || t?.is_cancelled === !0 || t?.status === `cancelled`
      ? (i = `cancelled`)
      : (n.isError === !0 || t?.status === `error` || e.isError === !0) &&
        (i = `error`),
    {
      toolResultNotification: n,
      toolCallStatus: i,
      toolCallCancellationReason:
        i === `cancelled` && typeof t?.reason == `string` ? t.reason : void 0,
    }
  );
}
function Mt() {
  return (Mt = e(() => {
    B();
  }))();
}
function Nt(e) {
  let t = (0, Bt.c)(2),
    n;
  return (
    t[0] === e
      ? (n = t[1])
      : ((n =
          e.recipient === void 0
            ? (0, Q.jsx)(Pt, { ...e })
            : (0, Q.jsx)(Ft, { ...e })),
        (t[0] = e),
        (t[1] = n)),
    n
  );
}
function Pt(e) {
  let t = (0, Bt.c)(3),
    n = ve(P),
    r;
  return (
    t[0] !== e || t[1] !== n
      ? ((r = (0, Q.jsx)(Ft, { ...e, recipient: n })),
        (t[0] = e),
        (t[1] = n),
        (t[2] = r))
      : (r = t[2]),
    r
  );
}
function Ft(e) {
  let t = (0, Bt.c)(48),
    {
      recipient: n,
      conversationId: r,
      hostId: i,
      mcpAppId: o,
      onClose: s,
      state: c,
      heightHint: ee,
      widthHint: l,
      allowsInteractiveDismissal: u,
    } = e,
    d = n === void 0 ? null : n,
    f = ve(a),
    p = oe(),
    m;
  t[0] === o ? (m = t[1]) : ((m = () => o ?? j()), (t[0] = o), (t[1] = m));
  let [h] = (0, Z.useState)(m),
    g =
      c.kind === `ready` && c.result.request.mode === `modal`
        ? Math.max(ee ?? c.result.widget.height_hint ?? 0, 0) || void 0
        : ee,
    _ = c.kind === `ready` ? c.result.tracking : c.tracking,
    ne = c.kind === `ready` && c.result.request.mode === `fullscreen`,
    v;
  t[2] !== ne || t[3] !== s || t[4] !== _
    ? ((v = () => {
        ne && (_?.close(`user_dismissed`), s());
      }),
      (t[2] = ne),
      (t[3] = s),
      (t[4] = _),
      (t[5] = v))
    : (v = t[5]);
  let re = (0, Z.useEffectEvent)(v),
    ie;
  t[6] !== re || t[7] !== h || t[8] !== f || t[9] !== _
    ? ((ie = () => {
        let e = f.watch((e) => {
          let t = e.get(qe, h);
          if (t != null && e.get(Re, t)?.isOpen === !1) {
            re();
            return;
          }
          (e.get(F, h) && _?.renderReady(),
            e.get(Ae, h) != null && _?.error(`widget_render`));
        });
        return () => {
          (e(), _?.close(`navigation_changed`));
        };
      }),
      (t[6] = re),
      (t[7] = h),
      (t[8] = f),
      (t[9] = _),
      (t[10] = ie))
    : (ie = t[10]);
  let y;
  if (
    (t[11] !== h || t[12] !== f || t[13] !== _
      ? ((y = [f, h, _]), (t[11] = h), (t[12] = f), (t[13] = _), (t[14] = y))
      : (y = t[14]),
    (0, Z.useEffect)(ie, y),
    c.kind === `ready` && ne)
  ) {
    let e;
    t[15] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = [`fullscreen`]), (t[15] = e))
      : (e = t[15]);
    let n;
    return (
      t[16] !== r ||
      t[17] !== i ||
      t[18] !== h ||
      t[19] !== d ||
      t[20] !== c.result
        ? ((n = (0, Q.jsx)(It, {
            recipient: d,
            conversationId: r,
            hostDisplayModes: e,
            hostId: i,
            lifetime: `component`,
            mcpAppId: h,
            result: c.result,
            showOpenButton: !1,
          })),
          (t[16] = r),
          (t[17] = i),
          (t[18] = h),
          (t[19] = d),
          (t[20] = c.result),
          (t[21] = n))
        : (n = t[21]),
      n
    );
  }
  let ae = u === !1,
    b;
  t[22] === u
    ? (b = t[23])
    : ((b = (e) => {
        u === !1 && e.preventDefault();
      }),
      (t[22] = u),
      (t[23] = b));
  let x;
  t[24] === p
    ? (x = t[25])
    : ((x = p.formatMessage($.appTitle)), (t[24] = p), (t[25] = x));
  let S;
  t[26] === g
    ? (S = t[27])
    : ((S = g == null ? void 0 : { height: g }), (t[26] = g), (t[27] = S));
  let C;
  t[28] !== b || t[29] !== x || t[30] !== S
    ? ((C = { onEscapeKeyDown: b, "aria-label": x, style: S }),
      (t[28] = b),
      (t[29] = x),
      (t[30] = S),
      (t[31] = C))
    : (C = t[31]);
  let w;
  t[32] !== s || t[33] !== _
    ? ((w = (e) => {
        e || (_?.close(`user_dismissed`), s());
      }),
      (t[32] = s),
      (t[33] = _),
      (t[34] = w))
    : (w = t[34]);
  let se;
  t[35] !== r ||
  t[36] !== i ||
  t[37] !== h ||
  t[38] !== d ||
  t[39] !== c.kind ||
  t[40] !== c.result
    ? ((se =
        c.kind === `loading`
          ? (0, Q.jsx)(`div`, {
              className: `flex h-full items-center justify-center`,
              role: `status`,
              children: (0, Q.jsx)(te, { ...$.openingApp }),
            })
          : c.kind === `error`
            ? (0, Q.jsxs)(`div`, {
                className: `flex h-full flex-col items-center justify-center gap-2 p-8 text-center`,
                children: [
                  (0, Q.jsx)(me, {
                    className: `text-lg font-medium`,
                    children: (0, Q.jsx)(te, { ...$.openAppError }),
                  }),
                  (0, Q.jsx)(`p`, {
                    className: `text-codex-description`,
                    children: (0, Q.jsx)(te, { ...$.openAppErrorDescription }),
                  }),
                ],
              })
            : (0, Q.jsx)(It, {
                recipient: d,
                conversationId: r,
                hostId: i,
                inDialog: !0,
                lifetime: `component`,
                mcpAppId: h,
                result: c.result,
              })),
      (t[35] = r),
      (t[36] = i),
      (t[37] = h),
      (t[38] = d),
      (t[39] = c.kind),
      (t[40] = c.result),
      (t[41] = se))
    : (se = t[41]);
  let T;
  return (
    t[42] !== C || t[43] !== w || t[44] !== se || t[45] !== ae || t[46] !== l
      ? ((T = (0, Q.jsx)(ue, {
          shouldIgnoreClickOutside: ae,
          contentProps: C,
          dialogCloseClassName: `z-10`,
          onOpenChange: w,
          open: !0,
          size: `appLauncher`,
          widthHint: l,
          children: se,
        })),
        (t[42] = C),
        (t[43] = w),
        (t[44] = se),
        (t[45] = ae),
        (t[46] = l),
        (t[47] = T))
      : (T = t[47]),
    T
  );
}
function It(e) {
  let t = (0, Bt.c)(151),
    {
      recipient: n,
      conversationId: r,
      deepLink: i,
      initialWidgetState: o,
      pluginId: s,
      hostId: c,
      inDialog: l,
      lifetime: d,
      hostedInThreadScrollLayout: f,
      mcpAppId: p,
      result: m,
      fullSurface: g,
      globalSurface: _,
      hostScroll: ne,
      hostDisplayModes: v,
      inheritHostBackground: re,
      showDialogTitle: ie,
      heightHint: y,
      showOpenButton: ae,
      showLoadingStatus: b,
    } = e,
    x = n === void 0 ? null : n,
    S = l !== void 0 && l,
    C = f !== void 0 && f,
    w = g === void 0 ? S : g,
    T = _ !== void 0 && _,
    E = ne !== void 0 && ne,
    D = v === void 0 ? Je : v,
    le = re !== void 0 && re,
    ue = ie === void 0 ? S : ie,
    O = ae === void 0 || ae,
    fe = b === void 0 || b,
    k = ve(a),
    pe = m.resourceQuery,
    he;
  t[0] !== m.resourceKey || t[1] !== p
    ? ((he = { mcpAppId: p, resourceKey: m.resourceKey }),
      (t[0] = m.resourceKey),
      (t[1] = p),
      (t[2] = he))
    : (he = t[2]);
  let ge = de(_t, he),
    A;
  t[3] !== m || t[4] !== ge
    ? ((A = ge == null || ge === m.widget ? m : { ...m, widget: ge }),
      (t[3] = m),
      (t[4] = ge),
      (t[5] = A))
    : (A = t[5]);
  let j = A,
    { accountId: _e } = ee(),
    { pathname: ye, search: xe, hash: Se } = be(),
    M = oe(),
    Ce = de(Dt, j.request.chatGptThreadId),
    we;
  t[6] !== r ||
  t[7] !== c ||
  t[8] !== M ||
  t[9] !== x ||
  t[10] !== j ||
  t[11] !== k
    ? ((we = async (e, t) => {
        let n = k.get(Qe),
          i = n?.widgetModal;
        if (
          n?.id === e &&
          n.restored &&
          n.result?.didConnect &&
          i != null &&
          j.modalOwner == null &&
          n.hostId === c &&
          i.accountId === j.resourceIdentity.identity.accountId &&
          i.userId === j.resourceIdentity.identity.userId &&
          i.sourceAppUri === j.request.appUri &&
          i.sourceTemplate === j.request.template &&
          i.sourceMessageId === j.request.sourceMessageId &&
          i.sourceThreadId === j.request.threadId &&
          i.sourceConversationId === k.get(ke, j.request.chatGptThreadId)
        ) {
          k.set(Qe, null);
          try {
            let { requestEcosystemWidgetModal: e } = await Lt();
            (t.throwIfAborted(),
              await e(
                k,
                {
                  recipient: x,
                  conversationId: r,
                  hostId: c,
                  result: j,
                  WidgetDialog: Nt,
                  payload: i.payload,
                  signal: t,
                },
                n.result,
              ));
          } catch {
            t.aborted ||
              k.get(ce).danger(M.formatMessage($.openAppError), {
                errorAnalytics: { toastId: `ecosystem.widget.modal.resume` },
              });
          }
        }
      }),
      (t[6] = r),
      (t[7] = c),
      (t[8] = M),
      (t[9] = x),
      (t[10] = j),
      (t[11] = k),
      (t[12] = we))
    : (we = t[12]);
  let Te = (0, Z.useEffectEvent)(we),
    Ee;
  t[13] !== S || t[14] !== Te || t[15] !== k
    ? ((Ee = () => {}), (t[13] = S), (t[14] = Te), (t[15] = k), (t[16] = Ee))
    : (Ee = t[16]);
  let De;
  (t[17] !== S ||
  t[18] !== j.request.appUri ||
  t[19] !== j.request.chatGptThreadId ||
  t[20] !== j.request.sourceMessageId ||
  t[21] !== j.request.template ||
  t[22] !== k
    ? ((De = [
        k,
        S,
        j.request.appUri,
        j.request.template,
        j.request.sourceMessageId,
        j.request.chatGptThreadId,
      ]),
      (t[17] = S),
      (t[18] = j.request.appUri),
      (t[19] = j.request.chatGptThreadId),
      (t[20] = j.request.sourceMessageId),
      (t[21] = j.request.template),
      (t[22] = k),
      (t[23] = De))
    : (De = t[23]),
    (0, Z.useEffect)(Ee, De));
  let Oe;
  t[24] === m ? (Oe = t[25]) : ((Oe = pt(m)), (t[24] = m), (t[25] = Oe));
  let N = Oe,
    Ae = j.mcpAppHostAdapter.displayMode ?? (w || S ? `inline` : void 0),
    je;
  t[26] === N
    ? (je = t[27])
    : ((je = { data: N, error: null, isLoading: !1 }),
      (t[26] = N),
      (t[27] = je));
  let P = je,
    Me = de(Be, p),
    Pe = de(Ke, p),
    Ie = `ecosystem-focused:${p}`,
    F = de(Ge.tabById$, Ie),
    Le;
  t[28] !== p || t[29] !== j || t[30] !== k
    ? ((Le = async () => {
        let { completeEcosystemWidgetFocusedObjectTransfer: e } = await zt();
        e(k, p, j);
      }),
      (t[28] = p),
      (t[29] = j),
      (t[30] = k),
      (t[31] = Le))
    : (Le = t[31]);
  let Re = (0, Z.useEffectEvent)(Le),
    Ve;
  t[32] !== Re || t[33] !== F || t[34] !== S || t[35] !== p || t[36] !== k
    ? ((Ve = () => {}),
      (t[32] = Re),
      (t[33] = F),
      (t[34] = S),
      (t[35] = p),
      (t[36] = k),
      (t[37] = Ve))
    : (Ve = t[37]);
  let He;
  (t[38] !== F || t[39] !== S || t[40] !== p || t[41] !== k
    ? ((He = [k, F, S, p]),
      (t[38] = F),
      (t[39] = S),
      (t[40] = p),
      (t[41] = k),
      (t[42] = He))
    : (He = t[42]),
    (0, Z.useEffect)(Ve, He));
  let { identity: I } = j.resourceIdentity,
    Ue = I.kind === `connector` ? I.connectorId : null,
    We;
  t[43] !== M || t[44] !== j.widget.name
    ? ((We = j.widget.name || M.formatMessage($.appTitle)),
      (t[43] = M),
      (t[44] = j.widget.name),
      (t[45] = We))
    : (We = t[45]);
  let L = We,
    R = j.title || L,
    qe;
  t[46] !== _e ||
  t[47] !== Ce ||
  t[48] !== Ue ||
  t[49] !== r ||
  t[50] !== m ||
  t[51] !== Ae ||
  t[52] !== F ||
  t[53] !== Ie ||
  t[54] !== Se ||
  t[55] !== y ||
  t[56] !== c ||
  t[57] !== S ||
  t[58] !== M ||
  t[59] !== p ||
  t[60] !== ye ||
  t[61] !== x ||
  t[62] !== k ||
  t[63] !== xe
    ? ((qe = (e) => {
        if (!gt(e)) throw Error(`Expected a hosted widget resource`);
        let t = { ...m, widget: e.widget, resourceKey: e.resourceKey };
        t.getPluginSuggestions != null &&
          (t.mcpAppHostAdapter = {
            ...t.mcpAppHostAdapter,
            pluginSuggestions: t.getPluginSuggestions(t.widget),
          });
        let n = t.widget.name || M.formatMessage($.appTitle),
          i = t.title || n;
        return {
          isVerifiedFirstParty: t.widget.is_verified_first_party === !0,
          heightHint: y ?? e.heightHint,
          minFrameHeight: mt(t),
          appIcon: e.appIcon,
          sourceName: n,
          title: i,
          sidePanelTitle: i,
          mcpAppHostAdapter: {
            ...t.mcpAppHostAdapter,
            displayMode: Ae,
            ...kt(k, c, t, async (e, n) => {
              let i = k.get(Fe, t.request.chatGptThreadId);
              if (i !== `tpp` && i !== `flora`) return !1;
              let a = await vt();
              return (
                n.throwIfAborted(),
                a(k, {
                  recipient: x,
                  WidgetContent: It,
                  conversationId: r,
                  hostId: c,
                  result: t,
                  mcpAppId: p,
                  href: e,
                  signal: n,
                })
              );
            }),
            openFile:
              Ce && !S && t.request.sourceMessageId != null
                ? (e, n) => Et(k, t, e, n)
                : null,
            presentation: void 0,
            requestModal: void 0,
            finance:
              Ue === `connector_693864f100e4819093e6ed9b651239f1`
                ? Ct(k, _e, `${ye}${xe}${Se}`)
                : void 0,
          },
        };
      }),
      (t[46] = _e),
      (t[47] = Ce),
      (t[48] = Ue),
      (t[49] = r),
      (t[50] = m),
      (t[51] = Ae),
      (t[52] = F),
      (t[53] = Ie),
      (t[54] = Se),
      (t[55] = y),
      (t[56] = c),
      (t[57] = S),
      (t[58] = M),
      (t[59] = p),
      (t[60] = ye),
      (t[61] = x),
      (t[62] = k),
      (t[63] = xe),
      (t[64] = qe))
    : (qe = t[64]);
  let Ye = qe,
    Xe;
  t[65] !== m || t[66] !== pe || t[67] !== k.query
    ? ((Xe =
        pe == null
          ? void 0
          : async () => {
              let e = await k.query.fetch(ft, pe);
              return {
                resource: pt({ ...m, ...e }),
                resourceIdentity: e.resourceIdentity,
              };
            }),
      (t[65] = m),
      (t[66] = pe),
      (t[67] = k.query),
      (t[68] = Xe))
    : (Xe = t[68]);
  let Ze = Xe,
    z = S && `isolate`,
    B;
  t[69] === z
    ? (B = t[70])
    : ((B = u(`relative h-full min-h-0`, z)), (t[69] = z), (t[70] = B));
  let V;
  t[71] !== ue || t[72] !== R
    ? ((V = ue ? (0, Q.jsx)(me, { className: `sr-only`, children: R }) : null),
      (t[71] = ue),
      (t[72] = R),
      (t[73] = V))
    : (V = t[73]);
  let H;
  t[74] === p
    ? (H = t[75])
    : ((H = (0, Q.jsx)(at, { isInlineRequested: !0, mcpAppId: p })),
      (t[74] = p),
      (t[75] = H));
  let U;
  t[76] !== r ||
  t[77] !== c ||
  t[78] !== x ||
  t[79] !== j.request.chatGptThreadId ||
  t[80] !== k
    ? ((U = () =>
        x?.value.kind === `chatgpt`
          ? {
              kind: `chatgpt`,
              conversationOrigin: x.get(Fe, x.value.conversationId),
            }
          : j.request.chatGptThreadId == null &&
              !r.startsWith(`chatgpt:`) &&
              !se(r)
            ? { kind: `app-server`, hostId: c }
            : {
                kind: `chatgpt`,
                conversationOrigin: k.get(Ne) === `work` ? `tpp` : null,
              }),
      (t[76] = r),
      (t[77] = c),
      (t[78] = x),
      (t[79] = j.request.chatGptThreadId),
      (t[80] = k),
      (t[81] = U))
    : (U = t[81]);
  let $e = j.preferredModelDisplayMode,
    W = j.resourceIdentity,
    et = j.widgetStatePersistence,
    tt = j.widget.is_verified_first_party === !0,
    G;
  t[82] !== I.connectorId ||
  t[83] !== I.kind ||
  t[84] !== I.targetId ||
  t[85] !== j.request.toolName
    ? ((G =
        I.kind === `connector`
          ? {
              connectorId: I.connectorId,
              linkId: I.targetId,
              resourceUri: null,
              appName: null,
              actionName: j.request.toolName,
            }
          : void 0),
      (t[82] = I.connectorId),
      (t[83] = I.kind),
      (t[84] = I.targetId),
      (t[85] = j.request.toolName),
      (t[86] = G))
    : (G = t[86]);
  let K;
  t[87] !== j.request.template ||
  t[88] !== j.request.toolName ||
  t[89] !== tt ||
  t[90] !== G
    ? ((K = {
        widgetSource: `hosted`,
        isVerifiedFirstParty: tt,
        originResourceUri: j.request.template,
        originTool: j.request.toolName,
        appContext: G,
      }),
      (t[87] = j.request.template),
      (t[88] = j.request.toolName),
      (t[89] = tt),
      (t[90] = G),
      (t[91] = K))
    : (K = t[91]);
  let rt = j.mcpAppHostAdapter,
    ot =
      Ue === `connector_693864f100e4819093e6ed9b651239f1`
        ? (_e ?? void 0)
        : void 0,
    ct = S ? Rt : void 0,
    lt = N.appIcon,
    dt = j.request.toolInput,
    ht = j.toolResult,
    q;
  t[92] === j.toolResult
    ? (q = t[93])
    : ((q = jt(j.toolResult)), (t[92] = j.toolResult), (t[93] = q));
  let J;
  t[94] !== r ||
  t[95] !== i ||
  t[96] !== w ||
  t[97] !== Ye ||
  t[98] !== T ||
  t[99] !== D ||
  t[100] !== c ||
  t[101] !== E ||
  t[102] !== C ||
  t[103] !== le ||
  t[104] !== o ||
  t[105] !== d ||
  t[106] !== p ||
  t[107] !== L ||
  t[108] !== s ||
  t[109] !== x ||
  t[110] !== Ze ||
  t[111] !== N.appIcon ||
  t[112] !== P ||
  t[113] !== j.mcpAppHostAdapter ||
  t[114] !== j.preferredModelDisplayMode ||
  t[115] !== j.request.toolInput ||
  t[116] !== j.request.viewParams ||
  t[117] !== j.resourceIdentity ||
  t[118] !== j.toolResult ||
  t[119] !== j.widgetStatePersistence ||
  t[120] !== U ||
  t[121] !== K ||
  t[122] !== ot ||
  t[123] !== ct ||
  t[124] !== q ||
  t[125] !== R
    ? ((J = (0, Q.jsx)(it, {
        getNewThreadDestination: U,
        resource: P,
        legacyPreferredDisplayMode: $e,
        hostDisplayModes: D,
        recipient: x,
        conversationId: r,
        deepLink: i,
        pluginId: s,
        fullSurface: w,
        hostScroll: E,
        inheritHostBackground: le,
        hostId: c,
        hostedInThreadScrollLayout: C,
        lifetime: d,
        resourceIdentity: W,
        mcpAppId: p,
        initialWidgetState: o,
        widgetStatePersistence: et,
        sourceName: L,
        getResourceHost: Ye,
        refetchResource: Ze,
        mcpAppScope: K,
        mcpServerStatuses: void 0,
        mcpAppHostAdapter: rt,
        plaidAccountId: ot,
        Frame: ct,
        server: `codex_apps`,
        appIcon: lt,
        sidePanelTitle: R,
        title: R,
        globalSurface: T,
        toolArguments: dt,
        toolResult: ht,
        ...q,
        viewParamsOverride: j.request.viewParams,
      })),
      (t[94] = r),
      (t[95] = i),
      (t[96] = w),
      (t[97] = Ye),
      (t[98] = T),
      (t[99] = D),
      (t[100] = c),
      (t[101] = E),
      (t[102] = C),
      (t[103] = le),
      (t[104] = o),
      (t[105] = d),
      (t[106] = p),
      (t[107] = L),
      (t[108] = s),
      (t[109] = x),
      (t[110] = Ze),
      (t[111] = N.appIcon),
      (t[112] = P),
      (t[113] = j.mcpAppHostAdapter),
      (t[114] = j.preferredModelDisplayMode),
      (t[115] = j.request.toolInput),
      (t[116] = j.request.viewParams),
      (t[117] = j.resourceIdentity),
      (t[118] = j.toolResult),
      (t[119] = j.widgetStatePersistence),
      (t[120] = U),
      (t[121] = K),
      (t[122] = ot),
      (t[123] = ct),
      (t[124] = q),
      (t[125] = R),
      (t[126] = J))
    : (J = t[126]);
  let Y;
  t[127] !== Pe ||
  t[128] !== w ||
  t[129] !== p ||
  t[130] !== Me ||
  t[131] !== k ||
  t[132] !== O ||
  t[133] !== R
    ? ((Y =
        !w && O
          ? (0, Q.jsx)(`div`, {
              className: `flex items-center`,
              children:
                Me === `launcher` && !Pe.isOpen
                  ? (0, Q.jsx)(h, {
                      color: `ghost`,
                      size: `compact`,
                      onClick: () => ze(k, p),
                      children: (0, Q.jsx)(te, {
                        id: `chatgpt.widget.open`,
                        defaultMessage: `Open {name}`,
                        description: `Reopen a closed embedded app`,
                        values: { name: R },
                      }),
                    })
                  : (0, Q.jsx)(ut, { disabled: !1, mcpAppId: p }),
            })
          : null),
      (t[127] = Pe),
      (t[128] = w),
      (t[129] = p),
      (t[130] = Me),
      (t[131] = k),
      (t[132] = O),
      (t[133] = R),
      (t[134] = Y))
    : (Y = t[134]);
  let X;
  t[135] !== w ||
  t[136] !== D ||
  t[137] !== E ||
  t[138] !== p ||
  t[139] !== L ||
  t[140] !== Me ||
  t[141] !== P ||
  t[142] !== fe
    ? ((X = (0, Q.jsx)(nt, {
        showLoadingStatus: fe,
        hostDisplayModes: D,
        resource: P,
        fullSurface: w,
        hostScroll: E,
        mcpAppId: p,
        pluginName: L,
        presentation: Me,
      })),
      (t[135] = w),
      (t[136] = D),
      (t[137] = E),
      (t[138] = p),
      (t[139] = L),
      (t[140] = Me),
      (t[141] = P),
      (t[142] = fe),
      (t[143] = X))
    : (X = t[143]);
  let yt;
  return (
    t[144] !== B ||
    t[145] !== V ||
    t[146] !== H ||
    t[147] !== J ||
    t[148] !== Y ||
    t[149] !== X
      ? ((yt = (0, Q.jsxs)(`div`, {
          ref: st,
          className: B,
          "data-mcp-app-portal-target": `true`,
          children: [V, H, J, Y, X],
        })),
        (t[144] = B),
        (t[145] = V),
        (t[146] = H),
        (t[147] = J),
        (t[148] = Y),
        (t[149] = X),
        (t[150] = yt))
      : (yt = t[150]),
    yt
  );
}
async function Lt() {
  return b(
    () => import(`./chatgpt-ecosystem-widget-modal-5d7c44568277.js`),
    __vite__mapDeps([8, 2, 1, 3, 9, 4, 5, 10, 11, 12, 6]),
    import.meta.url,
  );
}
function Rt(e) {
  let t = (0, Bt.c)(2),
    { sessionId: n } = e,
    r;
  return (
    t[0] === n
      ? (r = t[1])
      : ((r = (0, Q.jsx)(K, { allowGlobalHost: !1, sessionId: n })),
        (t[0] = n),
        (t[1] = r)),
    r
  );
}
async function zt() {
  return b(
    () => import(`./widget-focused-object-5afa59cfea56.js`),
    __vite__mapDeps([13, 1, 2, 3, 4, 5, 9, 10, 11, 12, 6]),
    import.meta.url,
  );
}
var Bt, Z, Q, $;
function Vt() {
  return (Vt = e(() => {
    ((Bt = we()),
      J(),
      w(),
      ge(),
      De(),
      (Z = k()),
      ne(),
      D(),
      L(),
      Ze(),
      y(),
      I(),
      ie(),
      Te(),
      C(),
      Se(),
      Tt(),
      ot(),
      ct(),
      lt(),
      rt(),
      Ue(),
      G(),
      N(),
      v(),
      dt(),
      ht(),
      q(),
      f(),
      Ve(),
      Ot(),
      At(),
      Mt(),
      (Q = he()),
      i(),
      ($ = o({
        appTitle: {
          id: `chatgpt.ecosystemWidget.title`,
          defaultMessage: `App`,
          description: `Fallback title for an Apps SDK widget opened from ChatGPT`,
        },
        openingApp: {
          id: `chatgpt.ecosystemWidget.opening`,
          defaultMessage: `Opening app…`,
          description: `Status shown while an Apps SDK widget is opening`,
        },
        openAppError: {
          id: `chatgpt.ecosystemWidget.openError`,
          defaultMessage: `Couldn’t open app`,
          description: `Error title shown when an Apps SDK widget cannot be opened`,
        },
        openAppErrorDescription: {
          id: `chatgpt.ecosystemWidget.openErrorDescription`,
          defaultMessage: `Try opening the app again`,
          description: `Error guidance shown when an Apps SDK widget cannot open`,
        },
      })));
  }))();
}
export { Y as a, St as i, Nt as n, Vt as r, It as t };
//# sourceMappingURL=chatgpt-ecosystem-widget-3680ccf27680.js.map
