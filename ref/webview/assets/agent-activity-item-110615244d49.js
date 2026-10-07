const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./result-card-251dc7743ede.js",
      "./app-shared-122c56612a72.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-6fb15e58cd7f.css",
      "./result-card-fce3490da346.js",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./app-primary-1a9a7a89414a.js",
      "./app-primary-547a6c7b4fb3.css",
      "./result-values-9b5b29c0f518.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as t,
  Din as n,
  Dit as r,
  Eit as i,
  Grt as a,
  Gtn as o,
  H6t as s,
  Hcn as c,
  Hdn as l,
  Jot as u,
  Jwt as d,
  Kst as f,
  LE as p,
  Lc as m,
  Ldn as h,
  Mct as g,
  Nct as _,
  Nin as v,
  Njt as y,
  O5t as b,
  OQt as x,
  Oin as S,
  Qun as ee,
  RE as C,
  Rc as te,
  Rdn as w,
  SSt as ne,
  TE as re,
  TRt as ie,
  U6t as ae,
  Ucn as T,
  Uxt as oe,
  Vdn as se,
  Vxt as ce,
  Wrt as le,
  Wtn as ue,
  Xot as de,
  Yot as fe,
  Zot as pe,
  _7t as me,
  _dn as he,
  ad as ge,
  bRt as _e,
  bit as ve,
  btt as E,
  cat as ye,
  cot as D,
  d2 as be,
  dDt as xe,
  dYt as Se,
  dgt as Ce,
  eln as O,
  f7t as we,
  fMt as Te,
  fgt as Ee,
  hSt as De,
  id as Oe,
  iut as ke,
  lat as Ae,
  lot as je,
  lwt as Me,
  ndn as Ne,
  nm as Pe,
  nnt as Fe,
  od as Ie,
  ost as Le,
  pA as k,
  pDt as Re,
  pMt as ze,
  qst as Be,
  qwt as Ve,
  rd as He,
  rm as Ue,
  rnt as We,
  rut as Ge,
  sfn as Ke,
  sst as qe,
  tdn as Je,
  u2 as Ye,
  uA as A,
  uYt as Xe,
  udn as j,
  uwt as Ze,
  vYt as Qe,
  wE as $e,
  wRt as et,
  xSt as tt,
  xit as nt,
  ytt as rt,
} from "./app-shared-122c56612a72.js";
import {
  Cy as it,
  D$t as at,
  Dy as ot,
  Fv as st,
  Fy as ct,
  Ky as lt,
  Ly as ut,
  My as dt,
  Nv as ft,
  Ny as pt,
  O$t as mt,
  Oy as ht,
  Pv as gt,
  Py as _t,
  Ty as vt,
  Vy as yt,
  Wy as bt,
  _b as xt,
  bC as M,
  cy as St,
  dy as Ct,
  eyn as wt,
  iy as Tt,
  jy as Et,
  ly as Dt,
  ny as Ot,
  qy as kt,
  ty as At,
  tyn as jt,
  vC as N,
  vb as Mt,
  wy as Nt,
  yb as Pt,
} from "./app-initial-69cd8dbddec5.js";
import {
  Kh as P,
  Rh as F,
  Tg as Ft,
  du as It,
  qh as I,
  uu as Lt,
  wg as Rt,
  zh as L,
} from "./app-primary-1a9a7a89414a.js";
import {
  a as zt,
  c as R,
  d as Bt,
  f as Vt,
  h as Ht,
  i as Ut,
  m as Wt,
  p as Gt,
  u as z,
} from "./mcp-tool-activity-label-4ef22769737d.js";
import {
  a as Kt,
  c as qt,
  l as Jt,
  n as Yt,
  s as Xt,
  t as Zt,
} from "./skill-exploration-labels-e5c09e8c3d5a.js";
import { n as Qt, t as $t } from "./tool-activity-disclosure-4fcbce75f8b3.js";
function en(e, t, n = !1) {
  let r = rn.get(e);
  if (e === `manage_page_comment`) {
    let e = an.safeParse(t);
    e.success && e.data.action === `resolve`
      ? (r = ge)
      : e.success && e.data.action === `react` && (r = ue);
  }
  return r == null
    ? null
    : (0, nn.jsx)(p, { className: `shrink-0 text-text/60`, asset: n ? E : r });
}
function tn(e, t, n = !1) {
  let r = Ye({
      appContext: e.appContext,
      apps: t,
      functionName: e.functionName,
      serverName: e.invocation.server,
      toolName: e.invocation.tool,
    }),
    i = Ht({
      appContext: e.appContext,
      matchingApp: r,
      serverName: e.invocation.server,
      toolName: e.invocation.tool,
    });
  return i == null
    ? null
    : (en(
        Ut({
          matchingApp: i,
          toolName: e.appContext?.actionName ?? e.invocation.tool,
        }),
        e.invocation.arguments,
        n,
      ) ?? (0, nn.jsx)(p, { className: `shrink-0 text-text/60`, asset: E }));
}
var nn, rn, an;
function on() {
  return (on = e(() => {
    (_(),
      Ie(),
      Be(),
      Ue(),
      pe(),
      fe(),
      o(),
      je(),
      ye(),
      i(),
      ve(),
      le(),
      He(),
      Fe(),
      j(),
      C(),
      rt(),
      zt(),
      be(),
      (nn = O()),
      (rn = new Map([
        [`list_spaces`, E],
        [`get_space`, E],
        [`create_space`, a],
        [`list_pages`, Oe],
        [`find_pages`, Ae],
        [`create_page`, de],
        [`read_page`, We],
        [`read_artifact`, u],
        [`connect_spaces_artifact`, u],
        [`read_page_reference`, u],
        [`read_page_transcript`, u],
        [`read_page_changes`, Pe],
        [`edit_page`, r],
        [`create_page_visualization`, g],
        [`list_page_comments`, f],
        [`manage_page_comment`, f],
        [`search_sharing_recipients`, Ae],
        [`get_page_sharing`, nt],
        [`get_space_sharing`, nt],
        [`update_page_sharing`, D],
        [`update_space_sharing`, D],
      ])),
      (an = w({ action: l() })));
  }))();
}
function sn({ item: e, mcpServerStatuses: t }) {
  if (
    e.isMcpAppWidgetSuperseded === !0 ||
    (e.completed && e.result == null) ||
    ne({ isCodexAppsServer: ze(e.invocation.server), result: e.result })
  )
    return `not-mcp-app`;
  if (ce(e)?.type === `chatgpt-automation`) return `mcp-app`;
  let n = e.result?.type === `success` ? e.result.raw : null;
  return e.mcpAppResourceUri != null ||
    De({
      mcpServerStatuses: t,
      server: e.invocation.server,
      tool: e.invocation.tool,
      toolResult: n,
    }) != null
    ? `mcp-app`
    : n == null
      ? `not-mcp-app`
      : t == null
        ? `maybe-mcp-app`
        : `not-mcp-app`;
}
function cn({ item: e, mcpServerStatuses: t }) {
  return sn({ item: e, mcpServerStatuses: t }) === `mcp-app`;
}
function ln({ item: e, mcpServerStatuses: t }) {
  return sn({ item: e, mcpServerStatuses: t }) !== `not-mcp-app`;
}
function un(e) {
  return e.some((e) =>
    e.kind !== `item` || e.item.type !== `mcp-tool-call`
      ? !1
      : e.item.result?.type === `success` ||
        (!e.item.completed &&
          e.item.result == null &&
          e.item.mcpAppResourceUri == null),
  );
}
function dn() {
  return (dn = e(() => {
    (Te(), oe(), tt());
  }))();
}
function fn(e, t, n) {
  let r = et.safeParse(e.arguments);
  if (!r.success) return null;
  if (t === `row` && e.completed && e.success !== !1)
    return (0, B.jsx)(pn, { details: r.data });
  let i;
  return (
    (i = e.completed
      ? e.success === !1
        ? (0, B.jsx)(v, {
            id: `restricted.environmentSetup.result.failed`,
            defaultMessage: `Couldn’t prepare environment draft`,
            description: `Activity shown when an environment draft could not be finalized`,
          })
        : (0, B.jsx)(v, {
            id: `restricted.environmentSetup.result.completed`,
            defaultMessage: `Prepared environment draft`,
            description: `Activity shown when an environment draft has been finalized`,
          })
      : (0, B.jsx)(v, {
          id: `restricted.environmentSetup.result.finalizing`,
          defaultMessage: `Preparing environment draft`,
          description: `Activity shown while an environment draft is being finalized`,
        })),
    (0, B.jsxs)(P, {
      className: c(
        `text-size-chat text-text/40`,
        t === `row`
          ? `group-hover:text-default`
          : `group-hover/activity-header:text-default`,
      ),
      children: [
        t === `summary-text`
          ? null
          : (n ??
            (0, B.jsx)(p, {
              className: `shrink-0 text-text/60`,
              "aria-hidden": !1,
              asset: Le,
            })),
        (0, B.jsx)(N, { active: !e.completed, children: i }),
      ],
    })
  );
}
var B, pn, mn;
function hn() {
  return (hn = e(() => {
    (qe(),
      T(),
      k(),
      ie(),
      S(),
      C(),
      $e(),
      M(),
      I(),
      (B = O()),
      t(),
      (pn = re(() =>
        ee(
          () =>
            import(`./result-card-251dc7743ede.js`).then(
              (e) => e.EnvironmentSetupPrototypeResultCard,
            ),
          __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]),
          import.meta.url,
        ),
      )),
      (mn = [A, null].map((e) => ({
        namespace: e,
        render: fn,
        renderAgentActivityIcon: () =>
          (0, B.jsx)(p, {
            className: `shrink-0 text-text/60`,
            "aria-hidden": !1,
            asset: Le,
          }),
        persistentInCollapsedConversation: !0,
        standaloneInConversation: !0,
        tool: _e,
      }))));
  }))();
}
function gn(e, t) {
  let n;
  if (t.kind === `chatgpt`)
    n = xe(`clientThreadId` in t ? t.clientThreadId : t.threadId);
  else if (`clientThreadId` in t) n = ae(t.clientThreadId);
  else {
    jt({
      event: e,
      href: `codex://threads/${encodeURIComponent(t.threadId)}`,
      initiator: `open_in_browser_bridge`,
      originHostId: t.hostId,
    });
    return;
  }
  Ne.dispatchHostMessage({ type: `navigate-to-route`, path: n });
}
function _n() {
  return (_n = e(() => {
    (Qe(), Re(), wt(), Je());
  }))();
}
function vn(e) {
  let t = (0, V.c)(25),
    { agentActivityIcon: n, item: r, operation: i, variant: a } = e,
    o =
      r != null && r.completed && r.success === !0
        ? xn(r.contentItems ?? null)
        : null,
    s = i == null ? (o?.operationId ?? r.callId) : i.id,
    l = me(ft, s),
    u = i ?? l,
    d =
      u == null
        ? o == null
          ? (r?.completed ?? !1)
          : st(o.status)
        : st(u.status),
    f =
      u == null
        ? r?.success
        : u.status === `error`
          ? !1
          : u.status === `success` || u.status === `warning`,
    p = `running`;
  d && (p = f === !1 ? `failed` : `completed`);
  let m;
  t[0] === r
    ? (m = t[1])
    : ((m = r == null ? null : R(r)), (t[0] = r), (t[1] = m));
  let h = m,
    g;
  t[2] === h?.icon
    ? (g = t[3])
    : ((g =
        h?.icon ??
        (0, H.jsx)(Bt, { className: `icon-xs shrink-0 text-text/60` })),
      (t[2] = h?.icon),
      (t[3] = g));
  let _ = g,
    y = null;
  if (h != null) {
    let e;
    (t[4] !== h.message || t[5] !== h.values
      ? ((e = (0, H.jsx)(v, { ...h.message, values: h.values })),
        (t[4] = h.message),
        (t[5] = h.values),
        (t[6] = e))
      : (e = t[6]),
      (y = e));
  } else if (i != null) {
    let e;
    (t[7] === i
      ? (e = t[8])
      : ((e = (0, H.jsx)(yn, { operation: i })), (t[7] = i), (t[8] = e)),
      (y = e));
  }
  if (a !== `row`) {
    let e = a === `summary-text` ? null : _,
      n = r == null ? !d : !r.completed,
      i = a !== `summary-text` && `min-w-0 truncate`,
      o;
    t[9] === i ? (o = t[10]) : ((o = c(i)), (t[9] = i), (t[10] = o));
    let s;
    t[11] !== y || t[12] !== n || t[13] !== o
      ? ((s = (0, H.jsx)(N, { active: n, className: o, children: y })),
        (t[11] = y),
        (t[12] = n),
        (t[13] = o),
        (t[14] = s))
      : (s = t[14]);
    let l;
    return (
      t[15] !== e || t[16] !== s
        ? ((l = (0, H.jsxs)(P, {
            className: `text-size-chat text-text/40 group-hover/activity-header:text-default`,
            children: [e, s],
          })),
          (t[15] = e),
          (t[16] = s),
          (t[17] = l))
        : (l = t[17]),
      l
    );
  }
  let b = n ?? _,
    x;
  t[18] === u
    ? (x = t[19])
    : ((x = u?.steps.map((e) =>
        (0, H.jsx)(
          Rt,
          {
            compact: !0,
            direction: u.direction,
            localBranch: u.localBranch,
            sourceBranch: u.sourceBranch,
            step: e,
            worktreeBranch: u.worktreeBranch,
          },
          e.id,
        ),
      )),
      (t[18] = u),
      (t[19] = x));
  let S;
  return (
    t[20] !== p || t[21] !== y || t[22] !== b || t[23] !== x
      ? ((S = (0, H.jsx)($t, {
          indentContent: !1,
          icon: b,
          status: p,
          summary: y,
          children: x,
        })),
        (t[20] = p),
        (t[21] = y),
        (t[22] = b),
        (t[23] = x),
        (t[24] = S))
      : (S = t[24]),
    S
  );
}
function yn(e) {
  let t = (0, V.c)(10),
    { operation: n } = e,
    r;
  t[0] === n
    ? (r = t[1])
    : ((r = (0, H.jsx)(bn, { operation: n })), (t[0] = n), (t[1] = r));
  let i = r;
  if (n.status === `queued` || n.status === `running`) {
    let e;
    return (
      t[2] === i
        ? (e = t[3])
        : ((e = (0, H.jsx)(v, {
            id: `localConversation.threadHandoff.inline.active`,
            defaultMessage: `Handing off to {destination}`,
            description: `In-progress label for handing the current task to another run location`,
            values: { destination: i },
          })),
          (t[2] = i),
          (t[3] = e)),
      e
    );
  }
  if (n.status === `error`) {
    let e;
    return (
      t[4] === i
        ? (e = t[5])
        : ((e = (0, H.jsx)(v, {
            id: `localConversation.threadHandoff.inline.failed`,
            defaultMessage: `Failed to hand off to {destination}`,
            description: `Failed label for handing the current task to another run location`,
            values: { destination: i },
          })),
          (t[4] = i),
          (t[5] = e)),
      e
    );
  }
  if (n.status === `warning`) {
    let e;
    return (
      t[6] === i
        ? (e = t[7])
        : ((e = (0, H.jsx)(v, {
            id: `localConversation.threadHandoff.inline.warning`,
            defaultMessage: `Handoff to {destination} needs attention`,
            description: `Warning label for handing the current task to another run location`,
            values: { destination: i },
          })),
          (t[6] = i),
          (t[7] = e)),
      e
    );
  }
  let a;
  return (
    t[8] === i
      ? (a = t[9])
      : ((a = (0, H.jsx)(v, {
          id: `localConversation.threadHandoff.inline.completed`,
          defaultMessage: `Handed off to {destination}`,
          description: `Completed label for handing the current task to another run location`,
          values: { destination: i },
        })),
        (t[8] = i),
        (t[9] = a)),
    a
  );
}
function bn(e) {
  let t = (0, V.c)(4),
    { operation: n } = e;
  if (n.direction === `to-local`) {
    let e;
    return (
      t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, H.jsx)(v, {
            id: `localConversation.threadHandoff.inline.destination.local`,
            defaultMessage: `local`,
            description: `Destination noun used in an inline task handoff status`,
          })),
          (t[0] = e))
        : (e = t[0]),
      e
    );
  }
  if (n.direction === `to-worktree`) {
    let e;
    return (
      t[1] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, H.jsx)(v, {
            id: `localConversation.threadHandoff.inline.destination.worktree`,
            defaultMessage: `worktree`,
            description: `Destination noun used in an inline task handoff status`,
          })),
          (t[1] = e))
        : (e = t[1]),
      e
    );
  }
  let r;
  return (
    t[2] === n.request.destinationLabel
      ? (r = t[3])
      : ((r = (0, H.jsx)(H.Fragment, { children: n.request.destinationLabel })),
        (t[2] = n.request.destinationLabel),
        (t[3] = r)),
    r
  );
}
function xn(e) {
  let t = e?.find((e) => e.type === `inputText`)?.text;
  if (t == null) return null;
  try {
    let e = JSON.parse(t),
      n = Sn.safeParse(e);
    return n.success ? n.data : null;
  } catch {
    return null;
  }
}
var V, H, Sn;
function Cn() {
  return (Cn = e(() => {
    ((V = Ke()),
      T(),
      we(),
      S(),
      j(),
      gt(),
      Ft(),
      Vt(),
      z(),
      M(),
      I(),
      Qt(),
      (H = O()),
      (Sn = w({
        destinationHostDisplayName: l().min(1),
        operationId: l().min(1),
        status: he([`queued`, `running`, `success`, `warning`, `error`]),
        threadTitle: l().min(1),
      })));
  }))();
}
function wn() {
  return (0, G.jsx)(p, { className: `shrink-0 text-text/60`, asset: m });
}
function U(e) {
  return R(e)?.icon ?? null;
}
function Tn(e, t, n) {
  return kn.safeParse(e.arguments).success
    ? (0, G.jsx)(vn, { agentActivityIcon: n, item: e, variant: t })
    : null;
}
function En(e) {
  let t = kn.safeParse(e.arguments);
  return t.success
    ? JSON.stringify([t.data.threadId, t.data.destinationHostId ?? null])
    : null;
}
function Dn(e) {
  let t = An.safeParse(e.arguments);
  return t.success ? t.data.operationId : null;
}
function W(e, t, n, r = !0) {
  let i = R(e, r);
  if (i == null) return null;
  let a =
      e.tool === `create_thread` &&
      e.completed &&
      e.success === !0 &&
      t === `row`
        ? On(e.contentItems ?? null)
        : null,
    o =
      t === `row` &&
      (e.tool === `read_thread` || e.tool === `send_message_to_thread`)
        ? jn.safeParse(e.arguments)
        : null,
    l = o?.success === !0 ? o.data.threadId : null,
    u;
  a == null
    ? l != null &&
      (u = () => {
        let e = b(l);
        Ne.dispatchHostMessage({
          type: `navigate-to-route`,
          path: Ee() ? s(e) : ae(e),
        });
      })
    : (u = (e) => gn(e, a));
  let d = t === `row` && n !== void 0,
    f = d ? `summary-text` : t,
    p = (0, G.jsxs)(P, {
      className: c(
        `text-size-chat`,
        f === `row`
          ? `text-text-tertiary/90`
          : `text-text/40 group-hover/activity-header:text-default`,
      ),
      children: [
        f === `summary-text` ? null : U(e),
        (0, G.jsx)(N, {
          active: !e.completed,
          className: c(
            f !== `summary-text` && `min-w-0 truncate`,
            u != null && `group-hover:!text-default`,
          ),
          children: (0, G.jsx)(v, { ...i.message, values: i.values }),
        }),
      ],
    }),
    m =
      u == null
        ? p
        : (0, G.jsx)(`button`, {
            type: `button`,
            className: `group max-w-full cursor-interaction rounded-md text-start focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none`,
            onClick: u,
            children: p,
          });
  return d ? (0, G.jsx)(F, { icon: n, summary: m }) : m;
}
function On(e) {
  let t = e?.find((e) => e.type === `inputText`)?.text;
  return t == null ? null : x(t);
}
var G, kn, An, jn, Mn;
function Nn() {
  return (Nn = e(() => {
    (te(),
      T(),
      Qe(),
      k(),
      kt(),
      vt(),
      yt(),
      S(),
      j(),
      C(),
      Ce(),
      Je(),
      L(),
      z(),
      _n(),
      M(),
      Cn(),
      I(),
      (G = O()),
      (kn = w({
        destinationHostId: l().min(1).optional(),
        threadId: l().min(1),
      })),
      (An = w({ operationId: l().min(1) })),
      (jn = w({ threadId: l().min(1) })),
      (Mn = [
        { namespace: A, render: W, renderAgentActivityIcon: U, tool: ht },
        { namespace: A, render: W, renderAgentActivityIcon: U, tool: ot },
        {
          getCompletedSummaryPartKey: En,
          namespace: A,
          render: Tn,
          renderAgentActivityIcon: U,
          standaloneInConversation: !0,
          tool: Nt,
        },
        {
          getCompletedSummaryPartKey: Dn,
          namespace: A,
          render: W,
          renderAgentActivityIcon: U,
          summaryOnlyInConversationGroup: !0,
          tool: it,
        },
        {
          continuesLiveActivityBetweenCalls: !0,
          namespace: A,
          render: W,
          renderAgentActivityIcon: U,
          tool: Et,
        },
        {
          continuesLiveActivityBetweenCalls: !0,
          namespace: A,
          render: W,
          renderAgentActivityIcon: U,
          tool: dt,
        },
        { namespace: A, render: W, renderAgentActivityIcon: U, tool: pt },
        { namespace: A, render: W, renderAgentActivityIcon: U, tool: ct },
        { namespace: A, render: W, renderAgentActivityIcon: U, tool: _t },
        { namespace: A, render: W, renderAgentActivityIcon: U, tool: ut },
        { namespace: A, renderAgentActivityIcon: wn, tool: bt },
        { namespace: A, renderAgentActivityIcon: wn, tool: lt },
      ]));
  }))();
}
var Pn;
function Fn() {
  return (Fn = e(() => {
    (Nn(),
      (Pn = Mn.filter(({ tool: e }) => e === `create_thread`).map((e) => ({
        ...e,
        namespace: null,
      }))));
  }))();
}
var In;
function Ln() {
  return (Ln = e(() => {
    (k(),
      Ct(),
      (In = [A, null].map((e) => ({
        namespace: e,
        tool: Dt,
        hiddenInConversation: !0,
      }))));
  }))();
}
var K, Rn;
function zn() {
  return (zn = e(() => {
    (k(),
      St(),
      Ot(),
      Wt(),
      on(),
      (K = {
        namespace: A,
        tool: At,
        getActivityMessage: (e, t) =>
          Gt({
            tool: e.tool,
            toolArguments: e.arguments,
            completed: e.completed,
            isLeadingSummaryPart: t,
          }),
        renderAgentActivityIcon: (e, t) => en(e.tool, e.arguments, t),
        getCompletedSummaryPartKey: (e) =>
          Gt({ tool: e.tool, toolArguments: e.arguments, completed: !0 })?.id ??
          null,
      }),
      (Rn = [K, { ...K, tool: Tt }, { ...K, tool: `read_artifact` }]));
  }))();
}
function Bn(e, t) {
  let n = e.favIconUrl?.trim();
  if (n == null || n.length === 0) return null;
  let r = (e.url ?? e.pendingUrl ?? ``).trim();
  if (r.length === 0 || t == null) return n;
  try {
    let e = new URL(t.getURL(`/_favicon/`));
    return (
      e.searchParams.set(`pageUrl`, r),
      e.searchParams.set(`size`, `32`),
      e.toString()
    );
  } catch {
    return n;
  }
}
function Vn() {
  return (Vn = e(() => {}))();
}
function Hn(e) {
  let t = (0, q.c)(25),
    {
      item: n,
      isLeadingSummaryPart: r,
      tabId: i,
      variant: a,
      agentActivityIcon: o,
    } = e,
    s = r === void 0 || r,
    { data: l } = Wn(n, i),
    u = l?.faviconUrl ?? null,
    d = l?.title ?? null,
    f;
  if (d != null) {
    let e;
    (t[0] !== s || t[1] !== n.completed || t[2] !== d
      ? ((e = n.completed
          ? (0, J.jsx)(v, {
              ...(s ? Y.completedWithTitle : Y.completedWithTitleFollowing),
              values: { title: d },
            })
          : (0, J.jsx)(v, { ...Y.activeWithTitle, values: { title: d } })),
        (t[0] = s),
        (t[1] = n.completed),
        (t[2] = d),
        (t[3] = e))
      : (e = t[3]),
      (f = e));
  } else {
    let e;
    (t[4] !== s || t[5] !== n.completed
      ? ((e = n.completed
          ? (0, J.jsx)(v, { ...(s ? Y.completed : Y.completedFollowing) })
          : (0, J.jsx)(v, { ...Y.active })),
        (t[4] = s),
        (t[5] = n.completed),
        (t[6] = e))
      : (e = t[6]),
      (f = e));
  }
  let p = !n.completed,
    m = a !== `summary-text` && `min-w-0 truncate`,
    h;
  t[7] === m ? (h = t[8]) : ((h = c(m)), (t[7] = m), (t[8] = h));
  let g;
  t[9] !== f || t[10] !== p || t[11] !== h
    ? ((g = (0, J.jsx)(N, { active: p, className: h, children: f })),
      (t[9] = f),
      (t[10] = p),
      (t[11] = h),
      (t[12] = g))
    : (g = t[12]);
  let _ = g;
  if (a === `row` && o !== void 0) {
    let e;
    return (
      t[13] !== o || t[14] !== _
        ? ((e = (0, J.jsx)(F, { icon: o, summary: _ })),
          (t[13] = o),
          (t[14] = _),
          (t[15] = e))
        : (e = t[15]),
      e
    );
  }
  let y =
      a === `row`
        ? `text-text-tertiary/90`
        : `text-text/40 group-hover/activity-header:text-default`,
    b;
  t[16] === y
    ? (b = t[17])
    : ((b = c(`text-size-chat`, y)), (t[16] = y), (t[17] = b));
  let x;
  t[18] !== u || t[19] !== a
    ? ((x =
        a !== `summary-text` && u != null
          ? (0, J.jsx)(at, {
              src: u,
              className: `icon-xs text-tertiary`,
              showFallbackWhileLoading: !1,
            })
          : null),
      (t[18] = u),
      (t[19] = a),
      (t[20] = x))
    : (x = t[20]);
  let S;
  return (
    t[21] !== _ || t[22] !== b || t[23] !== x
      ? ((S = (0, J.jsxs)(P, { className: b, children: [x, _] })),
        (t[21] = _),
        (t[22] = b),
        (t[23] = x),
        (t[24] = S))
      : (S = t[24]),
    S
  );
}
function Un(e) {
  let t = (0, q.c)(2),
    { item: n, tabId: r } = e,
    { data: i } = Wn(n, r),
    a;
  return (
    t[0] === i
      ? (a = t[1])
      : ((a =
          i?.faviconUrl == null
            ? null
            : (0, J.jsx)(at, {
                src: i.faviconUrl,
                className: `icon-xs text-tertiary`,
                showFallbackWhileLoading: !1,
              })),
        (t[0] = i),
        (t[1] = a)),
    a
  );
}
function Wn(e, t) {
  let n = (0, q.c)(9),
    r = !e.completed,
    i;
  n[0] === t ? (i = n[1]) : ((i = () => Gn(t)), (n[0] = t), (n[1] = i));
  let a;
  n[2] !== e.callId || n[3] !== t
    ? ((a = [`chrome-tab-context-tool-call-metadata`, e.callId, t]),
      (n[2] = e.callId),
      (n[3] = t),
      (n[4] = a))
    : (a = n[4]);
  let o;
  return (
    n[5] !== r || n[6] !== i || n[7] !== a
      ? ((o = { enabled: r, queryFn: i, queryKey: a, staleTime: 1 / 0 }),
        (n[5] = r),
        (n[6] = i),
        (n[7] = a),
        (n[8] = o))
      : (o = n[8]),
    Se(o)
  );
}
async function Gn(e) {
  let t = y();
  if (t?.tabs == null) return null;
  try {
    let n = await t.tabs.get(e);
    return { faviconUrl: Bn(n, t.runtime), title: n.title?.trim() || null };
  } catch {
    return null;
  }
}
var q, J, Y;
function Kn() {
  return (Kn = e(() => {
    ((q = Ke()),
      Xe(),
      T(),
      S(),
      Vn(),
      mt(),
      L(),
      M(),
      I(),
      (J = O()),
      (Y = n({
        completedWithTitle: {
          id: `localConversation.chromeExtensionToolCall.getTabContext.completedWithTitle`,
          defaultMessage: `Read "{title}"`,
          description: `Completed label for reading the contents of a Chrome tab with a known page title.`,
        },
        completedWithTitleFollowing: {
          id: `localConversation.chromeExtensionToolCall.getTabContext.completedWithTitle.following`,
          defaultMessage: `read "{title}"`,
          description: `Non-leading completed label for reading the contents of a Chrome tab with a known page title in an agent activity summary`,
        },
        activeWithTitle: {
          id: `localConversation.chromeExtensionToolCall.getTabContext.activeWithTitle`,
          defaultMessage: `Reading "{title}"`,
          description: `In-progress label for reading the contents of a Chrome tab with a known page title.`,
        },
        completed: {
          id: `localConversation.chromeExtensionToolCall.getTabContext.completed`,
          defaultMessage: `Read tab`,
          description: `Completed label for reading the contents of a Chrome tab.`,
        },
        completedFollowing: {
          id: `localConversation.chromeExtensionToolCall.getTabContext.completed.following`,
          defaultMessage: `read tab`,
          description: `Non-leading completed label for reading the contents of a Chrome tab in an agent activity summary`,
        },
        active: {
          id: `localConversation.chromeExtensionToolCall.getTabContext.active`,
          defaultMessage: `Reading tab`,
          description: `In-progress label for reading the contents of a Chrome tab.`,
        },
      })));
  }))();
}
function qn(e) {
  let t = X.safeParse(e.arguments);
  return t.success ? (0, Xn.jsx)(Un, { item: e, tabId: t.data.tabId }) : null;
}
function Jn(e, t, n, r = !0) {
  let i = X.safeParse(e.arguments);
  return i.success
    ? (0, Xn.jsx)(Hn, {
        item: e,
        isLeadingSummaryPart: r,
        tabId: i.data.tabId,
        variant: t,
        agentActivityIcon: n,
      })
    : null;
}
function Yn(e) {
  return X.safeParse(e.arguments).success ? e.callId : null;
}
var Xn, X, Zn;
function Qn() {
  return (Qn = e(() => {
    (j(),
      d(),
      Ze(),
      Kn(),
      (Xn = O()),
      (X = se({ tabId: h().int().nonnegative() })),
      (Zn = [
        {
          getCompletedSummaryPartKey: Yn,
          namespace: Ve,
          render: Jn,
          renderAgentActivityIcon: qn,
          tool: Me,
        },
      ]));
  }))();
}
function $n() {
  return (0, Z.jsx)(p, {
    className: `shrink-0 text-text/60`,
    "aria-hidden": !1,
    asset: D,
  });
}
function er(e, t, n, r = !0) {
  let i = R(e, r);
  if (i == null) return null;
  let a =
    !e.completed &&
    e.tool === `write_settings` &&
    tr.safeParse(e.arguments).success
      ? (0, Z.jsx)(v, {
          id: `localConversation.settingsToolCall.write.waitingForApproval`,
          defaultMessage: `Waiting for approval`,
          description: `In-progress label while a Codex configuration change is waiting for user approval.`,
        })
      : (0, Z.jsx)(v, { ...i.message, values: i.values });
  return t === `row` && n !== void 0
    ? (0, Z.jsx)(F, {
        icon: n,
        summary: (0, Z.jsx)(N, {
          active: !e.completed,
          className: `min-w-0 truncate`,
          children: a,
        }),
      })
    : (0, Z.jsxs)(P, {
        className: c(
          `text-size-chat`,
          t === `row`
            ? `text-text-tertiary/90`
            : `text-text/40 group-hover/activity-header:text-default`,
        ),
        children: [
          t === `summary-text` ? null : $n(),
          (0, Z.jsx)(N, {
            active: !e.completed,
            className: c(t !== `summary-text` && `min-w-0 truncate`),
            children: a,
          }),
        ],
      });
}
var Z, tr, nr;
function rr() {
  return (rr = e(() => {
    (je(),
      T(),
      k(),
      Pt(),
      S(),
      j(),
      C(),
      L(),
      z(),
      M(),
      I(),
      (Z = O()),
      (tr = w({ config: w({}) })),
      (nr = [
        { namespace: A, render: er, renderAgentActivityIcon: $n, tool: xt },
        { namespace: A, render: er, renderAgentActivityIcon: $n, tool: Mt },
      ]));
  }))();
}
function Q(e) {
  return cr.find((t) => t.namespace === e.namespace && t.tool === e.tool);
}
function ir(e) {
  return Q(e)?.continuesLiveActivityBetweenCalls === !0;
}
function ar(e) {
  return Q(e)?.persistentInCollapsedConversation === !0;
}
function or(e) {
  return Q(e)?.summaryOnlyInConversationGroup === !0;
}
function sr(e) {
  let t = R(e),
    n = Q(e)?.getCompletedSummaryPartKey?.(e);
  return `${e.namespace}:${e.tool}:${n ?? ``}:${t?.key ?? ``}`;
}
var cr;
function lr() {
  return (lr = e(() => {
    (hn(),
      Fn(),
      Ln(),
      zn(),
      Qn(),
      z(),
      rr(),
      Nn(),
      (cr = [...Zn, ...Mn, ...Pn, ...mn, ...nr, ...In, ...Rn]));
  }))();
}
function ur(
  e,
  {
    dynamicToolCallRenderer: t,
    includeGeneratedImages: n = !1,
    mcpServerStatuses: r,
  } = {},
) {
  switch (e.type) {
    case `external-event`:
      return $(e, `groupable`);
    case `exec`:
    case `patch`:
      return $(fr(e), It(e) ? `standalone` : `groupable`);
    case `mcp-tool-call`:
      return $(
        fr(e),
        cn({ item: e, mcpServerStatuses: r }) ? `standalone` : `groupable`,
      );
    case `web-search`:
      return e.query.trim().length === 0 ? null : $(e, `groupable`);
    case `dynamic-tool-call`: {
      let n = t ?? Q(e);
      return n?.hiddenInConversation === !0
        ? null
        : $(e, n?.standaloneInConversation === !0 ? `standalone` : `groupable`);
    }
    case `generated-image`:
      return n ? $(e, `standalone`) : null;
    case `image-view`:
      return $(e, `standalone`);
    case `mcp-server-elicitation`:
      return !e.completed || e.elicitation.kind === `unsupportedOpenAIForm`
        ? null
        : $(
            e,
            e.elicitation.kind === `legacyOpenAIForm` &&
              Object.values(e.elicitation.schema.properties).some(ke)
              ? `groupable`
              : `standalone`,
          );
    case `automatic-approval-review`:
      switch (e.status) {
        case `approved`:
          return null;
        case `inProgress`:
          return $(e, `groupable`);
        case `aborted`:
        case `denied`:
        case `timedOut`:
          return $(e, `standalone`);
      }
    case `dil-reasoning`:
    case `assistant-message`:
    case `auto-review-interruption-warning`:
    case `context-compaction`:
    case `multi-agent-action`:
    case `realtime-transcript`:
    case `stream-error`:
    case `strict-review-notice`:
    case `subagent-activity`:
    case `system-error`:
    case `user-input-response`:
    case `user-message`:
    case `worked-for`:
    case `worktree-init`:
      return $(e, `standalone`);
    case `reasoning`:
    case `automation-update`:
    case `forked-from-conversation`:
    case `model-changed`:
    case `model-rerouted`:
    case `permission-request`:
    case `personality-changed`:
    case `plan-implementation`:
    case `proposed-plan`:
    case `remote-task-created`:
    case `todo-list`:
    case `turn-diff`:
    case `userInput`:
    case `steered`:
      return null;
  }
}
function dr(e, t) {
  return e.type === `exec` &&
    Jt(e.executionStatus) &&
    Kt(e.parsedCmd.cmd) != null &&
    t?.type === `patch` &&
    t.visualizationActivities != null &&
    t.visualizationActivities.length > 0
    ? !0
    : e.type === `exec` &&
        e.parsedCmd.type === `read` &&
        qt(Zt({ summary: e.parsedCmd, cwd: e.cwd }));
}
function $(e, t) {
  return { item: e, grouping: t };
}
function fr(e) {
  let t = e.automaticApprovalReviews;
  if (t == null) return e;
  let n = t.filter((e) => e.status !== `approved`);
  if (n.length > 0 && n.length === t.length) return e;
  let { automaticApprovalReviews: r, ...i } = e;
  return n.length === 0 ? i : { ...i, automaticApprovalReviews: n };
}
function pr() {
  return (pr = e(() => {
    (Ge(), Xt(), Lt(), dn(), Yt(), lr());
  }))();
}
export {
  un as _,
  sr as a,
  ar as c,
  Cn as d,
  _n as f,
  ln as g,
  dn as h,
  ir as i,
  or as l,
  cn as m,
  pr as n,
  Q as o,
  gn as p,
  dr as r,
  lr as s,
  ur as t,
  vn as u,
  tn as v,
  on as y,
};
//# sourceMappingURL=agent-activity-item-110615244d49.js.map
