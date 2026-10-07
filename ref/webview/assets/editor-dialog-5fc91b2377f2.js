import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Mt as n,
  $S as r,
  Ay as i,
  BD as a,
  Bg as o,
  DCt as s,
  ED as c,
  EO as l,
  Ejt as u,
  Ey as d,
  FE as f,
  Fy as p,
  GJt as m,
  GS as h,
  H7 as g,
  Hcn as _,
  I5t as v,
  IE as y,
  KJt as b,
  KS as x,
  ME as ee,
  MO as S,
  Nin as C,
  Ny as w,
  OCt as T,
  Oin as E,
  P7t as D,
  PD as O,
  PE as k,
  QMt as A,
  QO as j,
  QT as M,
  Rin as te,
  TD as N,
  Ty as P,
  UPt as F,
  US as ne,
  Ucn as I,
  WS as re,
  XT as ie,
  Y5t as ae,
  YPt as oe,
  YS as se,
  ZO as ce,
  ZS as le,
  _3 as ue,
  _7t as de,
  aD as fe,
  ajt as pe,
  cD as L,
  cO as me,
  cfn as he,
  cjt as R,
  d6 as ge,
  dDt as _e,
  eC as ve,
  eln as ye,
  f7t as be,
  fYt as xe,
  hD as Se,
  i7t as Ce,
  iD as we,
  iO as Te,
  ikt as z,
  k7t as Ee,
  kAt as De,
  kjt as Oe,
  lO as ke,
  lkt as Ae,
  m7t as je,
  mkt as Me,
  n7t as Ne,
  pDt as Pe,
  pYt as Fe,
  qG as B,
  sfn as V,
  tC as Ie,
  tD as Le,
  tO as Re,
  ukt as ze,
  vtt as H,
  y7t as Be,
  zD as U,
  zO as Ve,
  zg as He,
} from "./app-shared-122c56612a72.js";
import {
  DMn as W,
  EMn as Ue,
  G2t as We,
  H9 as Ge,
  IPn as Ke,
  LPn as qe,
  OLt as Je,
  U9 as Ye,
  Ubn as G,
  aE as Xe,
  kLt as K,
  kbn as Ze,
  oE as Qe,
  q2t as $e,
} from "./app-initial-69cd8dbddec5.js";
import { Gm as et, Km as tt } from "./app-primary-1a9a7a89414a.js";
import { n as nt, t as rt } from "./cloud-automation-actions-8aae5021e104.js";
import {
  a as it,
  c as at,
  l as ot,
  n as st,
} from "./schedule-draft-7ab5d6eee4c0.js";
import { o as ct, r as lt } from "./conversation-actions-67f03443bff8.js";
import {
  n as ut,
  r as dt,
  t as ft,
} from "./automation-team-row-9114c97ee3c8.js";
import {
  a as q,
  i as pt,
} from "./automation-frequency-section-5fa30e5f7829.js";
import { n as mt, t as ht } from "./PlatformUIKitProvider-640386cd109b.js";
import {
  c as gt,
  d as _t,
  f as vt,
  l as yt,
  n as bt,
  o as xt,
  p as St,
  s as Ct,
  t as wt,
  u as Tt,
} from "./configuration-schedule-d30cfac74968.js";
import {
  a as Et,
  l as Dt,
  n as Ot,
  o as kt,
  s as At,
} from "./plugins-state-909dd7d227cb.js";
import { n as jt, t as Mt } from "./compact-cadence-bd86f0334247.js";
import { n as Nt, t as Pt } from "./schedule-fields-8be5fd0232ed.js";
function Ft(e) {
  let t = (0, Rt.c)(17),
    {
      triggers: n,
      isAutomationEnabled: r,
      onOpenTrigger: i,
      showUnavailableConditions: a,
      variant: o,
    } = e,
    s = a === void 0 || a,
    c = o === void 0 ? `default` : o;
  if (n == null || n.length === 0) {
    let e;
    return (
      t[0] !== r || t[1] !== s || t[2] !== c
        ? ((e = (0, J.jsx)(It, {
            variant: c,
            trigger: void 0,
            isAutomationEnabled: r,
            showUnavailableConditions: s,
          })),
          (t[0] = r),
          (t[1] = s),
          (t[2] = c),
          (t[3] = e))
        : (e = t[3]),
      e
    );
  }
  let l;
  if (t[4] !== r || t[5] !== i || t[6] !== s || t[7] !== n || t[8] !== c) {
    let e;
    (t[10] !== r || t[11] !== i || t[12] !== s || t[13] !== c
      ? ((e = (e, t) =>
          (0, J.jsxs)(
            zt.Fragment,
            {
              children: [
                t > 0
                  ? (0, J.jsx)(`div`, {
                      className: `text-center text-sm text-tertiary select-none`,
                      children: (0, J.jsx)(C, {
                        id: `inbox.automations.cloud.webhook.or`,
                        defaultMessage: `Or`,
                        description: `Separator between alternative triggers in a cloud webhook task's details panel; any one of the triggers can start the task`,
                      }),
                    })
                  : null,
                (0, J.jsx)(It, {
                  variant: c,
                  trigger: e,
                  isAutomationEnabled: r,
                  showUnavailableConditions: s,
                  onOpenTrigger: i,
                }),
              ],
            },
            e.id,
          )),
        (t[10] = r),
        (t[11] = i),
        (t[12] = s),
        (t[13] = c),
        (t[14] = e))
      : (e = t[14]),
      (l = n.map(e)),
      (t[4] = r),
      (t[5] = i),
      (t[6] = s),
      (t[7] = n),
      (t[8] = c),
      (t[9] = l));
  } else l = t[9];
  let u;
  return (
    t[15] === l
      ? (u = t[16])
      : ((u = (0, J.jsx)(J.Fragment, { children: l })),
        (t[15] = l),
        (t[16] = u)),
    u
  );
}
function It(e) {
  let t = (0, Rt.c)(43),
    {
      trigger: n,
      isAutomationEnabled: r,
      onOpenTrigger: a,
      showUnavailableConditions: o,
      variant: s,
    } = e,
    c = n?.presentation,
    l;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = (0, J.jsx)(`span`, { children: (0, J.jsx)(ue, {}) })), (t[0] = l))
    : (l = t[0]);
  let u = n?.connector_type,
    d = c?.icon_url,
    f;
  t[1] !== u || t[2] !== d
    ? ((f = (0, J.jsx)(Je, {
        size: 20,
        alt: ``,
        fallback: l,
        knownAppId: u,
        logoUrl: d,
      })),
      (t[1] = u),
      (t[2] = d),
      (t[3] = f))
    : (f = t[3]);
  let p = f,
    m;
  t[4] !== c?.display_name || t[5] !== n?.connector_type
    ? ((m =
        c?.display_name ??
        n?.connector_type ??
        (0, J.jsx)(C, {
          id: `inbox.automations.cloud.webhook.fallback`,
          defaultMessage: `Webhook`,
          description: `Fallback name for a cloud task's event trigger when its connected app is unavailable in the details panel`,
        })),
      (t[4] = c?.display_name),
      (t[5] = n?.connector_type),
      (t[6] = m))
    : (m = t[6]);
  let h;
  t[7] === m
    ? (h = t[8])
    : ((h = (0, J.jsx)(`span`, {
        className: `break-words select-text`,
        children: m,
      })),
      (t[7] = m),
      (t[8] = h));
  let g = h;
  if (s === `form`) {
    let e = g;
    if (n?.connector_type === `slack` && n.webhook_name === `message`) {
      let n;
      (t[9] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((n = (0, J.jsx)(C, {
            id: `automations.configuration.slackTask`,
            defaultMessage: `New Slack message`,
            description: `Trigger option for a new Slack message`,
          })),
          (t[9] = n))
        : (n = t[9]),
        (e = n));
    } else if (n?.connector_type === `gmail` && n.webhook_name === `message`) {
      let n;
      (t[10] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((n = (0, J.jsx)(C, {
            id: `automations.configuration.gmailTask`,
            defaultMessage: `New email`,
            description: `Trigger option for new Gmail email`,
          })),
          (t[10] = n))
        : (n = t[10]),
        (e = n));
    } else if (
      n?.connector_type === `github` &&
      n.webhook_name === `pull_request`
    ) {
      let n;
      (t[11] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((n = (0, J.jsx)(C, {
            id: `automations.configuration.githubEvent`,
            defaultMessage: `GitHub event`,
            description: `Trigger option for a GitHub event`,
          })),
          (t[11] = n))
        : (n = t[11]),
        (e = n));
    }
    let i;
    t[12] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((i = (0, J.jsx)(C, {
          id: `automations.configuration.schedule`,
          defaultMessage: `Trigger`,
          description: `Label identifying the scheduled task trigger`,
        })),
        (t[12] = i))
      : (i = t[12]);
    let a;
    t[13] === e
      ? (a = t[14])
      : ((a = (0, J.jsx)(`span`, {
          className: `min-w-0 text-end break-words`,
          children: e,
        })),
        (t[13] = e),
        (t[14] = a));
    let o;
    t[15] === p
      ? (o = t[16])
      : ((o = (0, J.jsx)(`span`, {
          className: `shrink-0 text-default`,
          children: p,
        })),
        (t[15] = p),
        (t[16] = o));
    let s;
    t[17] !== a || t[18] !== o
      ? ((s = (0, J.jsx)(w, {
          variant: `nested`,
          labelSizing: `content`,
          label: i,
          control: (0, J.jsxs)(`span`, {
            className: `flex min-w-0 items-center gap-1.5 text-tertiary`,
            children: [a, o],
          }),
        })),
        (t[17] = a),
        (t[18] = o),
        (t[19] = s))
      : (s = t[19]);
    let l;
    t[20] !== r || t[21] !== n?.is_enabled
      ? ((l =
          r && n?.is_enabled === !1
            ? (0, J.jsx)(w, {
                variant: `nested`,
                label: (0, J.jsx)(C, {
                  id: `inbox.automations.cloud.webhook.inactive`,
                  defaultMessage: `Trigger inactive — this trigger won’t start the task`,
                  description: `Warning that this connected-app trigger cannot start the active task; other enabled triggers may still start it`,
                }),
                control: null,
              })
            : null),
        (t[20] = r),
        (t[21] = n?.is_enabled),
        (t[22] = l))
      : (l = t[22]);
    let u;
    t[23] !== c || t[24] !== n?.connector_type
      ? ((u =
          c == null
            ? (0, J.jsx)(w, {
                variant: `nested`,
                label: (0, J.jsx)(C, {
                  id: `inbox.automations.cloud.webhook.unavailable`,
                  defaultMessage: `Trigger details unavailable`,
                  description: `Shown instead of event filters when a cloud webhook task's trigger metadata is unavailable; it does not mean the trigger has no filters`,
                }),
                control: null,
              })
            : c.condition_rows.map((e) => {
                let { id: t, label: r, value: i } = e;
                return (0, J.jsx)(
                  w,
                  {
                    variant: `nested`,
                    labelSizing: `content`,
                    label:
                      n?.connector_type === `slack` && t === `channels`
                        ? (0, J.jsx)(C, {
                            id: `automations.configuration.channels`,
                            defaultMessage: `In channels`,
                            description: `Slack channels to monitor for new messages`,
                          })
                        : r,
                    control: (0, J.jsx)(`span`, {
                      className: `min-w-0 text-end break-words text-tertiary select-text`,
                      children: i,
                    }),
                  },
                  t,
                );
              })),
        (t[23] = c),
        (t[24] = n?.connector_type),
        (t[25] = u))
      : (u = t[25]);
    let d;
    return (
      t[26] !== s || t[27] !== l || t[28] !== u
        ? ((d = (0, J.jsxs)(P, { variant: `form`, children: [s, l, u] })),
          (t[26] = s),
          (t[27] = l),
          (t[28] = u),
          (t[29] = d))
        : (d = t[29]),
      d
    );
  }
  let _;
  t[30] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_ = (0, J.jsx)(`span`, {
        className: `select-none`,
        children: (0, J.jsx)(C, {
          id: `inbox.automations.cloud.webhook.trigger`,
          defaultMessage: `Trigger`,
          description: `Section heading above the connected app that can trigger a cloud webhook task in its details panel`,
        }),
      })),
      (t[30] = _))
    : (_ = t[30]);
  let v;
  t[31] !== p || t[32] !== r || t[33] !== g || t[34] !== a || t[35] !== n
    ? ((v = (0, J.jsx)(pt, {
        title: _,
        children: (0, J.jsx)(P, {
          children:
            n != null && a != null
              ? (0, J.jsx)(i, {
                  edgeRounding: `surface`,
                  icon: p,
                  label: g,
                  trailing: (0, J.jsx)(ge, {}),
                  onClick: () => a(n),
                })
              : (0, J.jsx)(w, {
                  control:
                    r && n?.is_enabled === !1
                      ? (0, J.jsx)(`span`, {
                          className: `text-sm text-secondary select-none`,
                          children: (0, J.jsx)(C, {
                            id: `inbox.automations.cloud.webhook.inactive`,
                            defaultMessage: `Trigger inactive — this trigger won’t start the task`,
                            description: `Warning that this connected-app trigger cannot start the active task; other enabled triggers may still start it`,
                          }),
                        })
                      : null,
                  icon: p,
                  label: g,
                }),
        }),
      })),
      (t[31] = p),
      (t[32] = r),
      (t[33] = g),
      (t[34] = a),
      (t[35] = n),
      (t[36] = v))
    : (v = t[36]);
  let y;
  t[37] !== c || t[38] !== o
    ? ((y =
        (c == null && o) || (c?.condition_rows.length ?? 0) > 0
          ? (0, J.jsx)(pt, {
              title: (0, J.jsx)(`span`, {
                className: `select-none`,
                children: (0, J.jsx)(C, {
                  id: `inbox.automations.cloud.webhook.condition`,
                  defaultMessage: `Condition`,
                  description: `Section heading above the read-only event filters for a cloud webhook task in its details panel`,
                }),
              }),
              children: (0, J.jsx)(P, {
                children:
                  c == null
                    ? (0, J.jsx)(w, {
                        control: null,
                        label: (0, J.jsx)(`span`, {
                          className: `select-none`,
                          children: (0, J.jsx)(C, {
                            id: `inbox.automations.cloud.webhook.unavailable`,
                            defaultMessage: `Trigger details unavailable`,
                            description: `Shown instead of event filters when a cloud webhook task's trigger metadata is unavailable; it does not mean the trigger has no filters`,
                          }),
                        }),
                        variant: `nested`,
                      })
                    : c.condition_rows.map(Lt),
              }),
            })
          : null),
      (t[37] = c),
      (t[38] = o),
      (t[39] = y))
    : (y = t[39]);
  let b;
  return (
    t[40] !== v || t[41] !== y
      ? ((b = (0, J.jsxs)(J.Fragment, { children: [v, y] })),
        (t[40] = v),
        (t[41] = y),
        (t[42] = b))
      : (b = t[42]),
    b
  );
}
function Lt(e) {
  let { id: t, label: n, value: r } = e;
  return (0, J.jsx)(
    w,
    {
      control: (0, J.jsx)(`span`, {
        className: `max-w-64 text-end text-base break-words text-default select-text`,
        children: r,
      }),
      label: (0, J.jsx)(`span`, { className: `select-none`, children: n }),
      labelSizing: `content`,
      variant: `nested`,
    },
    t,
  );
}
var Rt, zt, J;
function Bt() {
  return (Bt = e(() => {
    ((Rt = V()), (zt = he()), E(), K(), H(), p(), d(), q(), (J = ye()));
  }))();
}
function Vt(e) {
  let t = (0, Y.c)(16),
    { draft: n, onChange: r, teamId: i } = e,
    a = Be(z),
    o = de(O, a),
    s;
  t[0] !== a || t[1] !== n.cloudTeam || t[2] !== i
    ? ((s =
        n.cloudTeam ??
        (a != null && i != null ? { accountId: a, teamId: i } : null)),
      (t[0] = a),
      (t[1] = n.cloudTeam),
      (t[2] = i),
      (t[3] = s))
    : (s = t[3]);
  let c = s,
    l;
  if (n.id == null && (o || n.cloudTeam != null)) {
    let e = n.cloudTeam?.teamId ?? `personal`,
      i;
    t[4] !== n || t[5] !== r
      ? ((i = (e) => r({ ...n, cloudTeam: e, webhookTriggers: void 0 })),
        (t[4] = n),
        (t[5] = r),
        (t[6] = i))
      : (i = t[6]);
    let a;
    (t[7] !== n.cloudTeam || t[8] !== e || t[9] !== i
      ? ((a = (0, X.jsx)(
          ut,
          { variant: `form`, selection: n.cloudTeam, onSelect: i },
          e,
        )),
        (t[7] = n.cloudTeam),
        (t[8] = e),
        (t[9] = i),
        (t[10] = a))
      : (a = t[10]),
      (l = a));
  } else if (c != null) {
    let e;
    (t[11] === c.teamId
      ? (e = t[12])
      : ((e = (0, X.jsx)(ft, { teamId: c.teamId, variant: `form` })),
        (t[11] = c.teamId),
        (t[12] = e)),
      (l = e));
  } else {
    let e;
    (t[13] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, X.jsx)(w, {
          label: (0, X.jsx)(C, {
            id: `automations.configuration.runsAs`,
            defaultMessage: `Run as`,
            description: `Label identifying whose account runs this scheduled task`,
          }),
          control: (0, X.jsx)(C, {
            id: `settings.teams.automation.me`,
            defaultMessage: `Me`,
            description: `Selected value for a cloud scheduled task that runs as the current user`,
          }),
          variant: `nested`,
        })),
        (t[13] = e))
      : (e = t[13]),
      (l = e));
  }
  let u;
  return (
    t[14] === l
      ? (u = t[15])
      : ((u = (0, X.jsx)(P, { variant: `outlined`, children: l })),
        (t[14] = l),
        (t[15] = u)),
    u
  );
}
function Ht(e) {
  let t = (0, Y.c)(7),
    { draft: n, getOAuthReturnTo: r, teamId: i } = e,
    a = Be(z),
    o;
  t[0] !== a || t[1] !== n.cloudTeam || t[2] !== i
    ? ((o =
        n.cloudTeam ??
        (a != null && i != null ? { accountId: a, teamId: i } : null)),
      (t[0] = a),
      (t[1] = n.cloudTeam),
      (t[2] = i),
      (t[3] = o))
    : (o = t[3]);
  let s = o,
    c;
  return (
    t[4] !== r || t[5] !== s
      ? ((c =
          s == null
            ? null
            : (0, X.jsx)(P, {
                variant: `outlined`,
                children: (0, X.jsx)($t, {
                  children: (0, X.jsx)(Ut, { team: s, getOAuthReturnTo: r }),
                }),
              })),
        (t[4] = r),
        (t[5] = s),
        (t[6] = c))
      : (c = t[6]),
    c
  );
}
function Ut(e) {
  let t = (0, Y.c)(13),
    { team: n, getOAuthReturnTo: r } = e,
    { data: i, error: a, refetch: o } = de(U, n),
    s;
  t[0] === i
    ? (s = t[1])
    : ((s = i == null ? null : N(i)), (t[0] = i), (t[1] = s));
  let c = s;
  if (c != null) {
    let e;
    return (
      t[2] !== r || t[3] !== c || t[4] !== n
        ? ((e = (0, X.jsx)(
            Wt,
            { getOAuthReturnTo: r, ...n, serviceAccountId: c },
            c,
          )),
          (t[2] = r),
          (t[3] = c),
          (t[4] = n),
          (t[5] = e))
        : (e = t[5]),
      e
    );
  }
  let l;
  t[6] === i
    ? (l = t[7])
    : ((l = i == null ? (0, X.jsx)(f, {}) : (0, X.jsx)(en, {})),
      (t[6] = i),
      (t[7] = l));
  let u = l;
  if (a != null) {
    let e;
    t[8] === o ? (e = t[9]) : ((e = () => void o()), (t[8] = o), (t[9] = e));
    let n;
    t[10] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((n = (0, X.jsx)(C, {
          id: `automations.configuration.retryPlugins`,
          defaultMessage: `Couldn’t load plugins. Retry`,
          description: `Retries loading team plugins after a request fails`,
        })),
        (t[10] = n))
      : (n = t[10]);
    let r;
    (t[11] === e
      ? (r = t[12])
      : ((r = (0, X.jsx)(ee, {
          color: `ghost`,
          size: `toolbar`,
          onClick: e,
          children: n,
        })),
        (t[11] = e),
        (t[12] = r)),
      (u = r));
  }
  return u;
}
function Wt(e) {
  let t = (0, Y.c)(22),
    n,
    r;
  t[0] === e
    ? ((n = t[1]), (r = t[2]))
    : (({ getOAuthReturnTo: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
  let i = de(a, r.accountId),
    { data: o, error: s, isLoading: c, refetch: l } = de(Dt, r),
    { error: u, isPending: d, refetch: p } = de(Et, r),
    m;
  t[3] === r
    ? (m = t[4])
    : ((m = { ...r, view: `installed`, query: `` }), (t[3] = r), (t[4] = m));
  let {
      data: h,
      error: _,
      isLoading: v,
      refetch: y,
      hasNextPage: b,
    } = de(kt, m),
    x = (0, tn.default)(o?.links.filter(Yt), Jt),
    { data: S } = Fe(
      Ue({ accountId: r.accountId, appIds: x.map(qt), enabled: i }),
    ),
    w;
  t[5] === S ? (w = t[6]) : ((w = new Map(S?.map(Kt))), (t[5] = S), (t[6] = w));
  let T = w,
    E;
  t[7] === T
    ? (E = t[8])
    : ((E = (e) => ({
        id: e.link_id,
        name: (0, X.jsx)(C, {
          id: `automations.configuration.workspacePluginName`,
          defaultMessage: `{connectionName} · Workspace`,
          description: `Name of a plugin connection provided by the workspace, followed by its source`,
          values: { connectionName: e.name },
        }),
        logo: (0, X.jsx)(Je, {
          alt: e.connector_name,
          connectorId: e.connector_id,
          knownAppId: e.connector_name,
          logoUrl: T.get(B(e.connector_id))?.light,
          logoDarkUrl: T.get(B(e.connector_id))?.dark,
          size: 20,
          fallback: (0, X.jsx)(g, {}),
        }),
      })),
      (t[7] = T),
      (t[8] = E));
  let D = [
      ...x.map(E),
      ...(h ?? [])
        .filter(
          (e) =>
            !x.some(
              (t) =>
                e.connector_id != null &&
                B(t.connector_id) === B(e.connector_id),
            ),
        )
        .map(Gt),
    ],
    O;
  t[9] !== d || t[10] !== v || t[11] !== c
    ? ((O = d || v || c ? (0, X.jsx)(f, {}) : null),
      (t[9] = d),
      (t[10] = v),
      (t[11] = c),
      (t[12] = O))
    : (O = t[12]);
  let k =
      u != null || _ != null || s != null
        ? (0, X.jsx)(ee, {
            color: `ghost`,
            size: `toolbar`,
            onClick: () => {
              (l(), p(), y());
            },
            children: (0, X.jsx)(C, {
              id: `automations.configuration.retryPlugins`,
              defaultMessage: `Couldn’t load plugins. Retry`,
              description: `Retries loading team plugins after a request fails`,
            }),
          })
        : (0, X.jsxs)(X.Fragment, {
            children: [
              (0, X.jsx)(Xt, { plugins: D, hasNextPage: b }),
              h != null && !c && D.length === 0 ? (0, X.jsx)(en, {}) : null,
            ],
          }),
    A;
  t[13] !== O || t[14] !== k
    ? ((A = (0, X.jsxs)(`div`, {
        className: `flex min-w-0 items-center gap-2`,
        children: [O, k],
      })),
      (t[13] = O),
      (t[14] = k),
      (t[15] = A))
    : (A = t[15]);
  let j;
  t[16] !== n || t[17] !== r
    ? ((j = (0, X.jsx)(Tt, { ...r, getOAuthReturnTo: n })),
      (t[16] = n),
      (t[17] = r),
      (t[18] = j))
    : (j = t[18]);
  let M;
  return (
    t[19] !== A || t[20] !== j
      ? ((M = (0, X.jsxs)(X.Fragment, { children: [A, j] })),
        (t[19] = A),
        (t[20] = j),
        (t[21] = M))
      : (M = t[21]),
    M
  );
}
function Gt(e) {
  return {
    id: e.id,
    name: e.release.display_name,
    logo: (0, X.jsx)(Je, {
      alt: e.release.display_name,
      size: 20,
      logoUrl: e.release.interface.logo_url,
      logoDarkUrl: e.release.interface.logo_url_dark,
      fallback: (0, X.jsx)(g, {}),
    }),
  };
}
function Kt(e) {
  return [B(e.id), { light: e.icon_url, dark: e.icon_dark_url }];
}
function qt(e) {
  return e.connector_id;
}
function Jt(e) {
  return B(e.connector_id);
}
function Yt(e) {
  return e.enabled;
}
function Xt(e) {
  let t = (0, Y.c)(8),
    { plugins: n, hasNextPage: r } = e,
    i = r !== void 0 && r,
    a;
  t[0] === n
    ? (a = t[1])
    : ((a = n.slice(0, 4).map(Qt)), (t[0] = n), (t[1] = a));
  let o;
  t[2] !== i || t[3] !== n
    ? ((o =
        n.length > 4
          ? (0, X.jsx)(ie, {
              align: `end`,
              cloneCustomTrigger: !0,
              interactive: !0,
              side: `bottom`,
              variant: `rich`,
              tooltipContent: (0, X.jsx)(`div`, {
                className: `min-w-48 p-2`,
                children: (0, X.jsx)(`div`, {
                  className: `flex max-h-64 flex-col overflow-y-auto`,
                  children: n.slice(4).map(Zt),
                }),
              }),
              children: (0, X.jsx)(ee, {
                className: `shrink-0`,
                color: `ghost`,
                radius: `full`,
                size: `toolbar`,
                type: `button`,
                children: (0, X.jsx)(C, {
                  id: `automations.routine.morePlugins`,
                  defaultMessage: `+{count}{more}`,
                  description: `Number of additional plugins available to the team; a trailing plus means another page is available`,
                  values: { count: n.length - 4, more: i ? `+` : `` },
                }),
              }),
            })
          : null),
      (t[2] = i),
      (t[3] = n),
      (t[4] = o))
    : (o = t[4]);
  let s;
  return (
    t[5] !== a || t[6] !== o
      ? ((s = (0, X.jsxs)(X.Fragment, { children: [a, o] })),
        (t[5] = a),
        (t[6] = o),
        (t[7] = s))
      : (s = t[7]),
    s
  );
}
function Zt(e) {
  return (0, X.jsxs)(
    `div`,
    {
      className: `flex items-center gap-2 px-2 py-1.5 text-sm text-default`,
      children: [
        (0, X.jsx)(`span`, {
          className: `inline-flex shrink-0`,
          children: e.logo,
        }),
        (0, X.jsx)(`span`, { className: `min-w-0`, children: e.name }),
      ],
    },
    e.id,
  );
}
function Qt(e) {
  return (0, X.jsx)(
    ie,
    {
      followPointer: `desktop`,
      tooltipContent: e.name,
      children: (0, X.jsx)(`span`, {
        className: `inline-flex shrink-0`,
        children: e.logo,
      }),
    },
    e.id,
  );
}
function $t(e) {
  let t = (0, Y.c)(3),
    { children: n } = e,
    r;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((r = (0, X.jsx)(C, {
        id: `automations.routine.availablePlugins`,
        defaultMessage: `Plugins`,
        description: `Label for plugins available to the selected team routine`,
      })),
      (t[0] = r))
    : (r = t[0]);
  let i;
  return (
    t[1] === n
      ? (i = t[2])
      : ((i = (0, X.jsx)(w, {
          variant: `nested`,
          label: r,
          control: (0, X.jsx)(`div`, {
            className: `flex min-w-0 items-center justify-end gap-2`,
            children: n,
          }),
        })),
        (t[1] = n),
        (t[2] = i)),
    i
  );
}
function en() {
  let e = (0, Y.c)(1),
    t;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, X.jsx)(`span`, {
          className: `text-secondary`,
          children: (0, X.jsx)(C, {
            id: `automations.routine.noPlugins`,
            defaultMessage: `None connected`,
            description: `Shown when no plugins are available for a team routine`,
          }),
        })),
        (e[0] = t))
      : (t = e[0]),
    t
  );
}
var Y, tn, X;
function nn() {
  return (nn = e(() => {
    ((Y = V()),
      xe(),
      (tn = t(De(), 1)),
      be(),
      E(),
      W(),
      Me(),
      _t(),
      K(),
      k(),
      H(),
      y(),
      M(),
      p(),
      d(),
      dt(),
      Ot(),
      At(),
      c(),
      (X = ye()));
  }))();
}
function rn(e, t, n) {
  let r = e.get(z),
    i = e.get(Ae);
  if (r == null || i == null) return null;
  let a = crypto.randomUUID();
  e.set(sn, {
    ...t,
    draft: {
      ...t.draft,
      eventTrigger: t.draft.eventTrigger ?? { selected: !1, when: `` },
    },
    initialDraft: {
      ...t.initialDraft,
      eventTrigger: t.initialDraft.eventTrigger ?? { selected: !1, when: `` },
    },
    id: a,
    accountId: r,
    userId: i,
    expiresAt: Date.now() + 36e5,
  });
  let o = new URL(n, `https://chatgpt.com`);
  return (
    t.draft.id == null &&
      o.searchParams.get(`automationMode`) !== `create` &&
      ((o.pathname = Ke()), (o.search = `automationMode=create`)),
    o.searchParams.set(`automationDraftId`, a),
    o.pathname + o.search
  );
}
function an(e, t, n = null) {
  let r = e.get(sn);
  return r?.draft.id === n &&
    (n == null
      ? t.get(`automationMode`) === `create`
      : t.get(`automationMode`) !== `create` && t.get(`automationId`) === n) &&
    t.get(`automationDraftId`) === r.id &&
    r.accountId === e.get(z) &&
    r.userId === e.get(Ae) &&
    r.expiresAt > Date.now()
    ? { ...r, draft: Ve(r.draft), initialDraft: Ve(r.initialDraft) }
    : null;
}
function on(e, t, n = null) {
  an(e, t, n) != null && e.set(sn, null);
}
var sn;
function cn() {
  return (cn = e(() => {
    (Me(), qe(), s(), (sn = T(`scheduled-task-oauth-draft-v1`, null)));
  }))();
}
var ln;
function un() {
  return (un = e(() => {
    (be(),
      b(),
      Ot(),
      At(),
      c(),
      yt(),
      (ln = D(m, (e, { get: t }) => {
        let n = e.cloudTeam;
        if (n != null && !t(O, n.accountId)) return !0;
        let r = t(gt, { draft: e, personal: n == null });
        if (n == null) return r?.status !== `loading`;
        let i = t(U, n);
        if (i.data == null) return i.error != null;
        let a = N(i.data);
        if (a == null) return !0;
        let o = { ...n, serviceAccountId: a },
          s = t(Et, o),
          c = t(Dt, o),
          l = t(kt, { ...o, view: `installed`, query: `` }),
          u =
            (s.data != null || s.error != null) &&
            (c.data != null || c.error != null) &&
            (s.error != null ||
              c.error != null ||
              l.data != null ||
              l.error != null);
        return r?.status !== `loading` && u;
      })));
  }))();
}
function dn(e) {
  let t = (0, fn.c)(9),
    { isPaused: n, isPending: r, disabled: i, onClick: a, size: o } = e,
    s = o === void 0 ? `dialogAction` : o,
    c = r || void 0,
    l;
  t[0] === n
    ? (l = t[1])
    : ((l = n
        ? (0, pn.jsx)(C, {
            id: `inbox.automations.resumeTooltip`,
            defaultMessage: `Resume`,
            description: `Tooltip label for resuming an automation`,
          })
        : (0, pn.jsx)(C, {
            id: `inbox.automations.pauseTooltip`,
            defaultMessage: `Pause`,
            description: `Tooltip label for pausing an automation`,
          })),
      (t[0] = n),
      (t[1] = l));
  let u;
  return (
    t[2] !== i ||
    t[3] !== r ||
    t[4] !== a ||
    t[5] !== s ||
    t[6] !== c ||
    t[7] !== l
      ? ((u = (0, pn.jsx)(ee, {
          "aria-busy": c,
          color: `secondary`,
          radius: `full`,
          size: s,
          type: `button`,
          disabled: i,
          loading: r,
          onClick: a,
          children: l,
        })),
        (t[2] = i),
        (t[3] = r),
        (t[4] = a),
        (t[5] = s),
        (t[6] = c),
        (t[7] = l),
        (t[8] = u))
      : (u = t[8]),
    u
  );
}
var fn, pn;
function mn() {
  return (mn = e(() => {
    ((fn = V()), E(), k(), (pn = ye()));
  }))();
}
function hn(e) {
  let t = (0, vn.c)(39),
    {
      automation: r,
      disabled: i,
      hasChanges: a,
      isRunning: o,
      onRunningChange: s,
      onStarted: c,
    } = e,
    l = je(m),
    u = de(n, `1159770884`),
    d = te(),
    f = (0, yn.useRef)(null),
    p;
  t[0] === u ? (p = t[1]) : ((p = { enabled: u }), (t[0] = u), (t[1] = p));
  let { data: h, isPending: g, error: _, refetch: v } = de(bn, r.id, p),
    { isPending: y } = Be(Se),
    b = _ instanceof Oe ? _.status : null,
    x = b === 404 || b === 410,
    S = b === 401 || b === 403,
    T =
      (h?.is_enabled ?? r.is_enabled) === !1 &&
      !x &&
      !S &&
      h != null &&
      h.pending_event_count > 0,
    E = !T && !a && _ == null && h != null && h.pending_event_count > 0,
    D,
    O;
  if (
    (t[2] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((D = () => () => f.current?.abort()), (O = []), (t[2] = D), (t[3] = O))
      : ((D = t[2]), (O = t[3])),
    (0, yn.useEffect)(D, O),
    !u)
  )
    return null;
  let k;
  t[4] !== r.conversation_id ||
  t[5] !== r.id ||
  t[6] !== i ||
  t[7] !== d ||
  t[8] !== s ||
  t[9] !== c ||
  t[10] !== v ||
  t[11] !== l
    ? ((k = (e) => {
        if (i || f.current != null) return;
        let t = l.get(z),
          n = new AbortController();
        ((f.current = n),
          s(!0),
          (e === `resume`
            ? l
                .get(Se)
                .mutateAsync({ automationId: r.id, isEnabled: !0 })
                .then(_n)
            : pe
                .safePost(`/automation/{automation_id}/webhook_batch/run_now`, {
                  parameters: { path: { automation_id: r.id } },
                  requestBody: { request_id: globalThis.crypto.randomUUID() },
                  signal: n.signal,
                })
                .then(gn)
          )
            .then((e) => {
              n.signal.aborted ||
                l.get(z) !== t ||
                e === 0 ||
                (l.get(oe).success(
                  d.formatMessage(
                    {
                      id: `automations.editor.webhook.runNowSuccessWithCount`,
                      defaultMessage: `Running {count, plural, one {# pending event} other {# pending events}}`,
                      description: `Success toast after the Scheduled task editor starts a queued webhook-event batch. The count is the number of events started.`,
                    },
                    { count: e },
                  ),
                ),
                r.conversation_id != null &&
                  l.query.invalidate(Ze, r.conversation_id),
                c());
            })
            .catch(() => {
              !n.signal.aborted &&
                l.get(z) === t &&
                l.get(oe).danger(
                  e === `resume`
                    ? d.formatMessage({
                        id: `automations.scheduled.webhook.resumeError`,
                        defaultMessage: `Couldn’t resume task`,
                        description: `Error toast when resuming a paused webhook task from the Scheduled editor fails.`,
                      })
                    : d.formatMessage({
                        id: `automations.editor.webhook.runNowFailure`,
                        defaultMessage: `Couldn’t run pending events`,
                        description: `Error toast when the Scheduled task editor cannot start the queued webhook-event batch.`,
                      }),
                  {
                    errorAnalytics: {
                      toastId:
                        e === `resume`
                          ? `toggle_automation_status`
                          : `automation_editor_webhook_run_now`,
                    },
                  },
                );
            })
            .finally(() => {
              ((f.current = null),
                !n.signal.aborted && l.get(z) === t && (s(!1), v()));
            }));
      }),
      (t[4] = r.conversation_id),
      (t[5] = r.id),
      (t[6] = i),
      (t[7] = d),
      (t[8] = s),
      (t[9] = c),
      (t[10] = v),
      (t[11] = l),
      (t[12] = k))
    : (k = t[12]);
  let A = k,
    j;
  if (g) {
    let e;
    (t[13] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Z.jsx)(C, {
          id: `automations.editor.webhook.pendingEventsLoading`,
          defaultMessage: `Checking pending events…`,
          description: `Loading status while the Scheduled task editor checks the queue of webhook events waiting to run.`,
        })),
        (t[13] = e))
      : (e = t[13]),
      (j = e));
  } else if (x) {
    let e;
    (t[14] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Z.jsx)(C, {
          id: `automations.editor.webhook.pendingEventsTerminal`,
          defaultMessage: `This task has ended and can’t process pending events`,
          description: `Status in the Scheduled editor when a webhook task no longer exists or has ended and cannot process queued events.`,
        })),
        (t[14] = e))
      : (e = t[14]),
      (j = e));
  } else if (_ != null) {
    let e;
    (t[15] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Z.jsx)(C, {
          id: `automations.editor.webhook.pendingEventsError`,
          defaultMessage: `Unable to check pending events`,
          description: `Error status in the Scheduled task editor when the queue of webhook events cannot be loaded.`,
        })),
        (t[15] = e))
      : (e = t[15]),
      (j = e));
  } else {
    let e = h?.pending_event_count,
      n;
    (t[16] === e
      ? (n = t[17])
      : ((n = (0, Z.jsx)(C, {
          id: `automations.editor.webhook.pendingEvents`,
          defaultMessage: `{count, plural, one {# event waiting} other {# events waiting}}`,
          description: `Queue count in the Scheduled task editor. The count is the number of webhook events waiting to run.`,
          values: { count: e },
        })),
        (t[16] = e),
        (t[17] = n)),
      (j = n));
  }
  let M;
  if (y) {
    let e;
    (t[18] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Z.jsx)(C, {
          id: `automations.editor.webhook.pendingEventsStatusUpdating`,
          defaultMessage: `Updating task status…`,
          description: `Progress label while the Scheduled editor resumes a paused webhook task.`,
        })),
        (t[18] = e))
      : (e = t[18]),
      (M = e));
  } else if (o) {
    let e;
    (t[19] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Z.jsx)(C, {
          id: `automations.editor.webhook.pendingEventsStarting`,
          defaultMessage: `Starting pending events…`,
          description: `Progress label while the Scheduled editor starts queued webhook events.`,
        })),
        (t[19] = e))
      : (e = t[19]),
      (M = e));
  } else if (T) {
    let e;
    (t[20] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Z.jsx)(C, {
          id: `automations.editor.webhook.pendingEventsPaused`,
          defaultMessage: `Task is paused. Resume to process pending events.`,
          description: `Explanation in the Scheduled task editor that a paused webhook task must be resumed before its queued events can run.`,
        })),
        (t[20] = e))
      : (e = t[20]),
      (M = e));
  }
  let N;
  t[21] !== E || t[22] !== _ || t[23] !== S || t[24] !== T || t[25] !== x
    ? ((N = null),
      T
        ? (N = `resume`)
        : _ != null && !S && !x
          ? (N = `retry`)
          : E && (N = `run`),
      (t[21] = E),
      (t[22] = _),
      (t[23] = S),
      (t[24] = T),
      (t[25] = x),
      (t[26] = N))
    : (N = t[26]);
  let F;
  t[27] === j
    ? (F = t[28])
    : ((F = (0, Z.jsx)(`span`, {
        "aria-live": `polite`,
        className: `select-none`,
        children: j,
      })),
      (t[27] = j),
      (t[28] = F));
  let ne;
  t[29] !== N || t[30] !== i || t[31] !== o || t[32] !== v || t[33] !== A
    ? ((ne =
        N == null
          ? null
          : (0, Z.jsxs)(ee, {
              color: `secondary`,
              disabled: i,
              loading: o,
              type: `button`,
              onClick: () => {
                N === `retry` ? v() : N != null && A(N);
              },
              children: [
                N === `resume` &&
                  (0, Z.jsx)(C, {
                    id: `automations.editor.webhook.resume`,
                    defaultMessage: `Resume`,
                    description: `Button in the Scheduled editor that resumes a paused webhook task so queued events can be processed.`,
                  }),
                N === `retry` &&
                  (0, Z.jsx)(C, {
                    id: `automations.editor.webhook.retry`,
                    defaultMessage: `Retry`,
                    description: `Button in the Scheduled editor that retries loading the queue of webhook events after a temporary error.`,
                  }),
                N === `run` &&
                  (0, Z.jsx)(C, {
                    id: `automations.editor.webhook.runNow`,
                    defaultMessage: `Run now`,
                    description: `Button in the Scheduled editor that immediately starts the pending webhook-event batch.`,
                  }),
              ],
            })),
      (t[29] = N),
      (t[30] = i),
      (t[31] = o),
      (t[32] = v),
      (t[33] = A),
      (t[34] = ne))
    : (ne = t[34]);
  let I;
  return (
    t[35] !== M || t[36] !== F || t[37] !== ne
      ? ((I = (0, Z.jsx)(P, {
          children: (0, Z.jsx)(w, {
            size: `compact`,
            label: F,
            description: M,
            control: ne,
          }),
        })),
        (t[35] = M),
        (t[36] = F),
        (t[37] = ne),
        (t[38] = I))
      : (I = t[38]),
    I
  );
}
function gn(e) {
  return e.flushed_event_count ?? 0;
}
function _n() {
  return 0;
}
var vn, yn, Z, bn;
function xn() {
  return (xn = e(() => {
    ((vn = V()),
      be(),
      (yn = he()),
      E(),
      Me(),
      G(),
      k(),
      F(),
      b(),
      p(),
      d(),
      A(),
      R(),
      u(),
      L(),
      (Z = ye()),
      (bn = Ee(m, (e, { get: t, scope: n }) => {
        let r = t(z);
        return {
          enabled: t(ze).status === `allowed` && r != null,
          queryKey: [`cloud-automations`, `webhook-batch`, r, e],
          queryFn: async ({ signal: t }) => {
            let i = await pe.safeGet(
              `/automation/{automation_id}/webhook_batch_state`,
              { parameters: { path: { automation_id: e } }, signal: t },
            );
            if ((t.throwIfAborted(), i.is_enabled != null && n.get(z) === r)) {
              let t = i.is_enabled;
              (n.queryClient.setQueriesData(
                { queryKey: [`cloud-automations`, `scheduled-page`, r] },
                (n) => {
                  if (n == null) return n;
                  let r = n.pages.map((n) =>
                    n.items.some((n) => n.id === e && n.is_enabled !== t)
                      ? {
                          ...n,
                          items: n.items.map((n) =>
                            n.id === e && n.is_enabled !== t
                              ? { ...n, is_enabled: t }
                              : n,
                          ),
                        }
                      : n,
                  );
                  return r.some((e, t) => e !== n.pages[t])
                    ? { ...n, pages: r }
                    : void 0;
                },
              ),
                n.query.setData(we, (n) =>
                  n?.accountId !== r ||
                  !n?.items.some(
                    ({ automation: n }) => n.id === e && n.is_enabled !== t,
                  )
                    ? n
                    : {
                        ...n,
                        items: n.items.map((n) =>
                          n.automation.id === e
                            ? {
                                ...n,
                                automation: { ...n.automation, is_enabled: t },
                              }
                            : n,
                        ),
                      },
                ),
                n.query.setData(Le, e, (e) =>
                  e == null || e.automation.is_enabled === t
                    ? e
                    : { ...e, automation: { ...e.automation, is_enabled: t } },
                ));
            }
            return i;
          },
          refetchInterval: 5e3,
          refetchOnMount: `always`,
          refetchOnWindowFocus: `always`,
          retry: !1,
          staleTime: 0,
        };
      })));
  }))();
}
function Sn(e) {
  let t = (0, Tn.c)(256),
    {
      ref: n,
      item: r,
      relatedActions: i,
      waitForInitialData: a,
      onOpen: s,
      onClose: c,
    } = e,
    u = a !== void 0 && a,
    d = je(m),
    f = te(),
    p = Ce(),
    h = Ne(),
    g = $e(),
    y = Be(Ye),
    b = (0, Q.useId)(),
    S = (0, Q.useId)(),
    w = (0, Q.useId)(),
    T = (0, Q.useContext)(v),
    E = o(),
    D = (0, Q.useRef)(null),
    O = (0, Q.useRef)(!1),
    k = (0, Q.useRef)(null),
    A = (0, Q.useRef)(null),
    { automation: M } = r,
    N;
  t[0] !== y || t[1] !== r.teamId || t[2] !== d
    ? ((N = (e) => {
        let t = d.get(z),
          n = r.teamId ?? e.team_id,
          i = {
            ...st(e, y ? `configuration` : void 0),
            cloudTeam:
              t != null && n != null ? { accountId: t, teamId: n } : null,
          };
        return y ? Ve(i) : i;
      }),
      (t[0] = y),
      (t[1] = r.teamId),
      (t[2] = d),
      (t[3] = N))
    : (N = t[3]);
  let P = N,
    F;
  t[4] !== M || t[5] !== P
    ? ((F = () => P(M)), (t[4] = M), (t[5] = P), (t[6] = F))
    : (F = t[6]);
  let [I] = (0, Q.useState)(F),
    [ie, ae] = (0, Q.useState)(!1),
    se = de(u && y ? ln : !0, I),
    ce;
  t[7] !== ie || t[8] !== s
    ? ((ce = () => {
        ie || (ae(!0), s?.());
      }),
      (t[7] = ie),
      (t[8] = s),
      (t[9] = ce))
    : (ce = t[9]);
  let ue = ce,
    pe;
  t[10] !== M.id || t[11] !== I || t[12] !== h.search || t[13] !== d
    ? ((pe = () => {
        let e = an(d, new URLSearchParams(h.search), M.id);
        return e?.draft.cloudTeam?.teamId === I.cloudTeam?.teamId
          ? (e?.draft ?? I)
          : I;
      }),
      (t[10] = M.id),
      (t[11] = I),
      (t[12] = h.search),
      (t[13] = d),
      (t[14] = pe))
    : (pe = t[14]);
  let [L, me] = (0, Q.useState)(pe),
    he;
  t[15] !== L.scheduleConfig.oneTimeDate || t[16] !== L.scheduleConfig.time
    ? ((he = (e) => {
        me(
          e.scheduleConfig.oneTimeDate !== L.scheduleConfig.oneTimeDate ||
            e.scheduleConfig.time !== L.scheduleConfig.time
            ? {
                ...e,
                scheduleConfig: { ...e.scheduleConfig, oneTimeSeconds: 0 },
              }
            : e,
        );
      }),
      (t[15] = L.scheduleConfig.oneTimeDate),
      (t[16] = L.scheduleConfig.time),
      (t[17] = he))
    : (he = t[17]);
  let R = he,
    [ge, ye] = (0, Q.useState)(!1),
    [be, xe] = (0, Q.useState)(null),
    [we, Ee] = (0, Q.useState)(!1),
    [De, Oe] = (0, Q.useState)(null),
    [Ae, Me] = (0, Q.useState)(!1),
    { isPending: Pe } = Be(Se),
    { isPending: Fe } = Be(fe),
    B = we || Ae || Pe || Fe,
    V = De ?? M,
    Ie;
  t[18] === V ? (Ie = t[19]) : ((Ie = Te(V)), (t[18] = V), (t[19] = Ie));
  let Le = Ie === `completed`,
    ze;
  t[20] !== V || t[21] !== Le
    ? ((ze = Re(V).canManage && !Le), (t[20] = V), (t[21] = Le), (t[22] = ze))
    : (ze = t[22]);
  let H = ze,
    U = M.timing_mode === `condition_watch`,
    He;
  t[23] === M ? (He = t[24]) : ((He = ke(M)), (t[23] = M), (t[24] = He));
  let W = He,
    Ue;
  t[25] !== P || t[26] !== I || t[27] !== De
    ? ((Ue = De == null ? I : P(De)),
      (t[25] = P),
      (t[26] = I),
      (t[27] = De),
      (t[28] = Ue))
    : (Ue = t[28]);
  let We = Ue,
    Ge;
  t[29] !== V || t[30] !== L
    ? ((Ge = at(V, L)), (t[29] = V), (t[30] = L), (t[31] = Ge))
    : (Ge = t[31]);
  let qe = Ge,
    Je;
  t[32] !== L || t[33] !== We
    ? ((Je =
        L.name !== We.name ||
        l(L) !== l(We) ||
        (L.eventTrigger?.when ?? ``) !== (We.eventTrigger?.when ?? ``)),
      (t[32] = L),
      (t[33] = We),
      (t[34] = Je))
    : (Je = t[34]);
  let G = Je,
    Xe;
  t[35] !== V || t[36] !== L || t[37] !== g
    ? ((Xe = it(V, L, g)), (t[35] = V), (t[36] = L), (t[37] = g), (t[38] = Xe))
    : (Xe = t[38]);
  let K = Xe,
    Ze;
  t[39] !== H ||
  t[40] !== V ||
  t[41] !== K ||
  t[42] !== L ||
  t[43] !== qe ||
  t[44] !== y
    ? ((Ze =
        H &&
        qe &&
        L.name.trim().length > 0 &&
        L.prompt.trim().length > 0 &&
        (!y || (L.name.length <= 250 && l(L, V.prompt).length <= 2e4)) &&
        K == null &&
        (!L.scheduleDirty || j(L.scheduleConfig))),
      (t[39] = H),
      (t[40] = V),
      (t[41] = K),
      (t[42] = L),
      (t[43] = qe),
      (t[44] = y),
      (t[45] = Ze))
    : (Ze = t[45]);
  let Qe = Ze,
    tt;
  t[46] !== M.id || t[47] !== h.search || t[48] !== d
    ? ((tt = () => {
        on(d, new URLSearchParams(h.search), M.id);
      }),
      (t[46] = M.id),
      (t[47] = h.search),
      (t[48] = d),
      (t[49] = tt))
    : (tt = t[49]);
  let nt = tt,
    ot;
  t[50] !== M.id ||
  t[51] !== L ||
  t[52] !== I ||
  t[53] !== h.pathname ||
  t[54] !== h.search ||
  t[55] !== d
    ? ((ot = () => {
        let e = rn(
          d,
          { draft: L, initialDraft: I, hasSelectedSchedule: !0 },
          `${Ke()}?${new URLSearchParams({ automationId: M.id, automationSource: `cloud`, edit_modal: `true` })}`,
        );
        return e == null ? h.pathname + h.search : ((k.current = L), e);
      }),
      (t[50] = M.id),
      (t[51] = L),
      (t[52] = I),
      (t[53] = h.pathname),
      (t[54] = h.search),
      (t[55] = d),
      (t[56] = ot))
    : (ot = t[56]);
  let lt = ot,
    ut;
  t[57] !== nt || t[58] !== c
    ? ((ut = () => {
        let e = A.current;
        ((A.current = null), (O.current = !0), nt(), c(), e?.(!0));
      }),
      (t[57] = nt),
      (t[58] = c),
      (t[59] = ut))
    : (ut = t[59]);
  let dt = ut,
    ft;
  t[60] !== dt || t[61] !== G || t[62] !== B
    ? ((ft = () => {
        B || (G ? ye(!0) : dt());
      }),
      (t[60] = dt),
      (t[61] = G),
      (t[62] = B),
      (t[63] = ft))
    : (ft = t[63]);
  let q = ft,
    ht;
  (t[64] !== B || t[65] !== q
    ? ((ht = () => ({
        requestClose: () =>
          B || A.current != null
            ? Promise.resolve(!1)
            : new Promise((e) => {
                ((A.current = e), q());
              }),
      })),
      (t[64] = B),
      (t[65] = q),
      (t[66] = ht))
    : (ht = t[66]),
    (0, Q.useImperativeHandle)(n, ht));
  let gt;
  t[67] !== Qe ||
  t[68] !== nt ||
  t[69] !== V ||
  t[70] !== L ||
  t[71] !== f ||
  t[72] !== E ||
  t[73] !== B ||
  t[74] !== c ||
  t[75] !== d
    ? ((gt = () => {
        if (B || D.current != null || !Qe) return;
        let e = d.get(z),
          t = new AbortController();
        ((D.current = t), Ee(!0));
        let n = () => !t.signal.aborted && E() && d.get(z) === e;
        ct(d, { automation: V, draft: L, signal: t.signal })
          .then(() => {
            n() && ((O.current = !0), nt(), c());
          })
          .catch((e) => {
            n() &&
              d.get(oe).danger(
                f.formatMessage({
                  id: `automations.scheduled.editor.saveError`,
                  defaultMessage: `Couldn’t save task`,
                  description: `Error toast when a Scheduled task edit could not be saved; the editor stays open with the user's draft intact`,
                }),
                {
                  errorAnalytics: {
                    toastId: `automations.scheduled.editor.saveError`,
                  },
                  description: e instanceof Error ? e.message : void 0,
                },
              );
          })
          .finally(() => {
            ((D.current = null), E() && Ee(!1));
          });
      }),
      (t[67] = Qe),
      (t[68] = nt),
      (t[69] = V),
      (t[70] = L),
      (t[71] = f),
      (t[72] = E),
      (t[73] = B),
      (t[74] = c),
      (t[75] = d),
      (t[76] = gt))
    : (gt = t[76]);
  let _t = gt,
    yt,
    bt;
  (t[77] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((yt = () => () => {
        (D.current?.abort(), A.current?.(!1));
      }),
      (bt = []),
      (t[77] = yt),
      (t[78] = bt))
    : ((yt = t[77]), (bt = t[78])),
    (0, Q.useEffect)(yt, bt));
  let St;
  t[79] === L
    ? (St = t[80])
    : ((St = (e) => {
        k.current !== L && e.preventDefault();
      }),
      (t[79] = L),
      (t[80] = St));
  let Ct = (0, Q.useEffectEvent)(St),
    Tt;
  t[81] !== G || t[82] !== Ct
    ? ((Tt = () => {
        if (G)
          return (
            window.addEventListener(`beforeunload`, Ct),
            () => window.removeEventListener(`beforeunload`, Ct)
          );
      }),
      (t[81] = G),
      (t[82] = Ct),
      (t[83] = Tt))
    : (Tt = t[83]);
  let Et;
  (t[84] === G ? (Et = t[85]) : ((Et = [G]), (t[84] = G), (t[85] = Et)),
    (0, Q.useEffect)(Tt, Et));
  let Dt = U
      ? `text-sm leading-5 font-medium uppercase`
      : `text-base leading-7 font-normal`,
    Ot = U || (V.is_enabled && !Le) ? `text-info` : `text-tertiary`,
    kt;
  t[86] !== Dt || t[87] !== Ot
    ? ((kt = _(`select-none`, Dt, Ot)),
      (t[86] = Dt),
      (t[87] = Ot),
      (t[88] = kt))
    : (kt = t[88]);
  let At;
  t[89] !== V || t[90] !== U || t[91] !== r.teamId
    ? ((At = U
        ? (0, $.jsx)(C, {
            id: `automations.scheduled.editor.monitoring`,
            defaultMessage: `Monitoring`,
            description: `Task type in the Scheduled editor for a task watching for changes`,
          })
        : (0, $.jsx)(Mt, { automation: V, teamId: r.teamId })),
      (t[89] = V),
      (t[90] = U),
      (t[91] = r.teamId),
      (t[92] = At))
    : (At = t[92]);
  let jt;
  t[93] !== kt || t[94] !== At
    ? ((jt = (0, $.jsx)(`p`, { className: kt, children: At })),
      (t[93] = kt),
      (t[94] = At),
      (t[95] = jt))
    : (jt = t[95]);
  let Nt;
  t[96] === f
    ? (Nt = t[97])
    : ((Nt = f.formatMessage({
        id: `automations.editor.title`,
        defaultMessage: `Title`,
        description: `Accessible label for the editable title in the Scheduled task editor`,
      })),
      (t[96] = f),
      (t[97] = Nt));
  let It = !H,
    Lt;
  t[98] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Lt = (e) => me((t) => ({ ...t, name: e.target.value }))), (t[98] = Lt))
    : (Lt = t[98]);
  let Rt;
  t[99] !== L.name ||
  t[100] !== B ||
  t[101] !== Nt ||
  t[102] !== It ||
  t[103] !== b
    ? ((Rt = (0, $.jsx)(`textarea`, {
        id: b,
        className: `m-0 block field-sizing-content w-full min-w-0 resize-none overflow-hidden rounded-lg border-0 bg-transparent p-0 text-lg leading-7 font-medium wrap-anywhere text-default outline-none`,
        name: `title`,
        "aria-label": Nt,
        rows: 1,
        readOnly: It,
        disabled: B,
        value: L.name,
        onChange: Lt,
      })),
      (t[99] = L.name),
      (t[100] = B),
      (t[101] = Nt),
      (t[102] = It),
      (t[103] = b),
      (t[104] = Rt))
    : (Rt = t[104]);
  let zt;
  t[105] !== jt || t[106] !== Rt
    ? ((zt = (0, $.jsxs)(`div`, {
        className: `flex min-w-0 flex-col gap-2`,
        children: [jt, Rt],
      })),
      (t[105] = jt),
      (t[106] = Rt),
      (t[107] = zt))
    : (zt = t[107]);
  let J = zt,
    Bt;
  t[108] !== H || t[109] !== V || t[110] !== y || t[111] !== B || t[112] !== r
    ? ((Bt = H
        ? (0, $.jsx)(rt, {
            item: { ...r, automation: V },
            statusMutation: Se,
            onStatusChanged: Oe,
            renderActions: (e) => {
              let {
                isPaused: t,
                isStatusPending: n,
                pauseAction: r,
                resumeAction: i,
              } = e;
              return (0, $.jsx)(dn, {
                isPaused: t,
                isPending: n ?? !1,
                disabled: B || (t ? i : r).disabled === !0,
                onClick: (t ? i : r).onSelect,
                size: y ? `dialogAction` : `medium`,
              });
            },
          })
        : null),
      (t[108] = H),
      (t[109] = V),
      (t[110] = y),
      (t[111] = B),
      (t[112] = r),
      (t[113] = Bt))
    : (Bt = t[113]);
  let Ut = Bt,
    Wt = !Qe || B,
    Gt;
  t[114] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Gt = (0, $.jsx)(C, {
        id: `automations.scheduled.editor.save`,
        defaultMessage: `Save`,
        description: `Button that saves edited Scheduled task instructions and schedule`,
      })),
      (t[114] = Gt))
    : (Gt = t[114]);
  let Kt;
  t[115] !== w || t[116] !== we || t[117] !== Wt
    ? ((Kt = (0, $.jsx)(ee, {
        disabled: Wt,
        loading: we,
        form: w,
        type: `submit`,
        children: Gt,
      })),
      (t[115] = w),
      (t[116] = we),
      (t[117] = Wt),
      (t[118] = Kt))
    : (Kt = t[118]);
  let qt;
  t[119] !== Ut || t[120] !== Kt
    ? ((qt = (0, $.jsxs)(re, { expandSingleButton: !1, children: [Ut, Kt] })),
      (t[119] = Ut),
      (t[120] = Kt),
      (t[121] = qt))
    : (qt = t[121]);
  let Jt = qt,
    Yt,
    Xt;
  t[122] === _t
    ? ((Yt = t[123]), (Xt = t[124]))
    : ((Yt = (e) => et(e, () => _t())),
      (Xt = (e) => {
        (e.preventDefault(), _t());
      }),
      (t[122] = _t),
      (t[123] = Yt),
      (t[124] = Xt));
  let Zt;
  t[125] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Zt = (0, $.jsx)(ve, {
        className: `sr-only`,
        children: (0, $.jsx)(C, {
          id: `automations.scheduled.editor.title`,
          defaultMessage: `Edit task`,
          description: `Accessible title of the Scheduled task editor dialog`,
        }),
      })),
      (t[125] = Zt))
    : (Zt = t[125]);
  let Qt;
  t[126] === J
    ? (Qt = t[127])
    : ((Qt = (0, $.jsxs)(x, { children: [Zt, J] })),
      (t[126] = J),
      (t[127] = Qt));
  let $t;
  t[128] === ue
    ? ($t = t[129])
    : (($t = (e) => {
        e != null && ue();
      }),
      (t[128] = ue),
      (t[129] = $t));
  let en = !H || B,
    Y;
  t[130] !== V || t[131] !== W || t[132] !== p
    ? ((Y = W
        ? (0, $.jsx)(Ft, {
            triggers: V.webhook_triggers,
            isAutomationEnabled: V.is_enabled,
            showUnavailableConditions: !1,
            onOpenTrigger: (e) => {
              p(
                `/settings/connectors?${new URLSearchParams({ connector: e.connector_id })}`,
              );
            },
          })
        : null),
      (t[130] = V),
      (t[131] = W),
      (t[132] = p),
      (t[133] = Y))
    : (Y = t[133]);
  let tn = `${S}-label`,
    X;
  t[134] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((X = (0, $.jsx)(C, {
        id: `automations.editor.promptSectionLabel`,
        defaultMessage: `Prompt`,
        description: `Label above the editable instructions in the Scheduled task editor`,
      })),
      (t[134] = X))
    : (X = t[134]);
  let nn;
  t[135] !== S || t[136] !== tn
    ? ((nn = (0, $.jsx)(`label`, {
        id: tn,
        className: `uppercase select-none`,
        htmlFor: S,
        children: X,
      })),
      (t[135] = S),
      (t[136] = tn),
      (t[137] = nn))
    : (nn = t[137]);
  let sn = `${S}-label`,
    cn = `${S}-label`,
    un = !H,
    fn;
  t[138] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((fn = (e) => me((t) => ({ ...t, prompt: e.target.value }))),
      (t[138] = fn))
    : (fn = t[138]);
  let pn;
  t[139] !== L.prompt || t[140] !== S || t[141] !== cn || t[142] !== un
    ? ((pn = (0, $.jsx)(`textarea`, {
        id: S,
        className: `m-0 block field-sizing-content max-h-56 min-h-28 w-full min-w-0 resize-none overflow-y-auto border-0 bg-transparent p-0 text-base leading-7 font-normal wrap-anywhere text-default outline-none`,
        "aria-labelledby": cn,
        name: `prompt`,
        readOnly: un,
        rows: 1,
        value: L.prompt,
        onChange: fn,
      })),
      (t[139] = L.prompt),
      (t[140] = S),
      (t[141] = cn),
      (t[142] = un),
      (t[143] = pn))
    : (pn = t[143]);
  let mn;
  t[144] !== sn || t[145] !== pn
    ? ((mn = (0, $.jsx)(`label`, {
        className: `block cursor-text rounded-[20px] border border-default p-6 focus-within:border-ring`,
        "aria-labelledby": sn,
        children: pn,
      })),
      (t[144] = sn),
      (t[145] = pn),
      (t[146] = mn))
    : (mn = t[146]);
  let gn;
  t[147] !== nn || t[148] !== mn
    ? ((gn = (0, $.jsx)(pt, { title: nn, children: mn })),
      (t[147] = nn),
      (t[148] = mn),
      (t[149] = gn))
    : (gn = t[149]);
  let _n;
  t[150] !== M.conversation_id ||
  t[151] !== M.source_conversation_is_work_mode ||
  t[152] !== H ||
  t[153] !== V ||
  t[154] !== qe ||
  t[155] !== B ||
  t[156] !== Ae ||
  t[157] !== W ||
  t[158] !== p ||
  t[159] !== c
    ? ((_n =
        W && M.source_conversation_is_work_mode === !0
          ? (0, $.jsx)(hn, {
              automation: V,
              disabled: !H || B,
              hasChanges: qe,
              isRunning: Ae,
              onRunningChange: Me,
              onStarted: () => {
                ((O.current = !0),
                  c(),
                  M.conversation_id != null && p(_e(M.conversation_id)));
              },
            })
          : null),
      (t[150] = M.conversation_id),
      (t[151] = M.source_conversation_is_work_mode),
      (t[152] = H),
      (t[153] = V),
      (t[154] = qe),
      (t[155] = B),
      (t[156] = Ae),
      (t[157] = W),
      (t[158] = p),
      (t[159] = c),
      (t[160] = _n))
    : (_n = t[160]);
  let vn;
  t[161] !== V || t[162] !== L || t[163] !== W
    ? ((vn = W
        ? null
        : (0, $.jsx)(Pt, { automation: V, draft: L, onChange: me })),
      (t[161] = V),
      (t[162] = L),
      (t[163] = W),
      (t[164] = vn))
    : (vn = t[164]);
  let yn;
  t[165] === K
    ? (yn = t[166])
    : ((yn =
        K == null
          ? null
          : (0, $.jsxs)(`p`, {
              className: `text-sm text-danger select-none`,
              role: `alert`,
              children: [
                K === `too-far` &&
                  (0, $.jsx)(C, {
                    id: `automations.scheduled.editor.dateTooFar`,
                    defaultMessage: `Choose a date within the next two years`,
                    description: `Validation error in the Scheduled task editor when a one-time task is scheduled two years or more in the future`,
                  }),
                K === `end-past` &&
                  (0, $.jsx)(C, {
                    id: `automations.scheduled.editor.endDateInPast`,
                    defaultMessage: `Choose an end date today or later`,
                    description: `Validation error in the Scheduled task editor when a recurrence end date is in the past`,
                  }),
                K === `past` &&
                  (0, $.jsx)(C, {
                    id: `automations.scheduled.editor.dateInPast`,
                    defaultMessage: `Choose a date and time in the future`,
                    description: `Validation error in the Scheduled task editor when a one-time task is scheduled in the past`,
                  }),
              ],
            })),
      (t[165] = K),
      (t[166] = yn));
  let Z;
  t[167] !== $t ||
  t[168] !== en ||
  t[169] !== Y ||
  t[170] !== gn ||
  t[171] !== _n ||
  t[172] !== vn ||
  t[173] !== yn
    ? ((Z = (0, $.jsxs)(`fieldset`, {
        ref: $t,
        className: `flex min-w-0 flex-col gap-6`,
        disabled: en,
        children: [Y, gn, _n, vn, yn],
      })),
      (t[167] = $t),
      (t[168] = en),
      (t[169] = Y),
      (t[170] = gn),
      (t[171] = _n),
      (t[172] = vn),
      (t[173] = yn),
      (t[174] = Z))
    : (Z = t[174]);
  let bn;
  t[175] === Jt
    ? (bn = t[176])
    : ((bn = (0, $.jsx)(x, { children: Jt })), (t[175] = Jt), (t[176] = bn));
  let xn;
  t[177] !== w ||
  t[178] !== i ||
  t[179] !== Yt ||
  t[180] !== Xt ||
  t[181] !== Qt ||
  t[182] !== Z ||
  t[183] !== bn
    ? ((xn = (0, $.jsxs)(ne, {
        as: `form`,
        id: w,
        size: `viewport`,
        onKeyDown: Yt,
        onSubmit: Xt,
        children: [Qt, i, Z, bn],
      })),
      (t[177] = w),
      (t[178] = i),
      (t[179] = Yt),
      (t[180] = Xt),
      (t[181] = Qt),
      (t[182] = Z),
      (t[183] = bn),
      (t[184] = xn))
    : (xn = t[184]);
  let Sn = xn,
    En;
  if (y) {
    let e;
    if (W) {
      let n;
      (t[185] !== V.is_enabled || t[186] !== V.webhook_triggers
        ? ((n = (0, $.jsx)(Ft, {
            variant: `form`,
            triggers: V.webhook_triggers,
            isAutomationEnabled: V.is_enabled,
            showUnavailableConditions: !1,
          })),
          (t[185] = V.is_enabled),
          (t[186] = V.webhook_triggers),
          (t[187] = n))
        : (n = t[187]),
        (e = n));
    } else if (U) {
      let n;
      (t[188] !== V || t[189] !== L
        ? ((n = (0, $.jsx)(Pt, {
            form: !0,
            automation: V,
            draft: L,
            onChange: me,
          })),
          (t[188] = V),
          (t[189] = L),
          (t[190] = n))
        : (n = t[190]),
        (e = n));
    } else {
      let n = L.cloudTeam == null && r.teamId == null,
        i;
      t[191] !== M ||
      t[192] !== P ||
      t[193] !== R ||
      t[194] !== L.scheduleConfig.oneTimeDate
        ? ((i = (e) => {
            if (
              L.scheduleConfig.oneTimeDate != null &&
              e.scheduleConfig.oneTimeDate == null &&
              e.webhookTriggers == null
            ) {
              let { untilDate: t, untilTime: n } = P(M).scheduleConfig;
              R({
                ...e,
                scheduleConfig: {
                  ...e.scheduleConfig,
                  untilDate: t,
                  untilTime: n,
                },
              });
              return;
            }
            R(e);
          }),
          (t[191] = M),
          (t[192] = P),
          (t[193] = R),
          (t[194] = L.scheduleConfig.oneTimeDate),
          (t[195] = i))
        : (i = t[195]);
      let a;
      t[196] !== R || t[197] !== L
        ? ((a = (e) => {
            R({
              ...L,
              rawRrule: null,
              scheduleDirty: !0,
              scheduleConfig: {
                ...L.scheduleConfig,
                untilDate: e,
                untilTime: e == null ? void 0 : `23:59:59`,
              },
            });
          }),
          (t[196] = R),
          (t[197] = L),
          (t[198] = a))
        : (a = t[198]);
      let o;
      (t[199] !== L || t[200] !== n || t[201] !== i || t[202] !== a
        ? ((o = (0, $.jsx)(wt, {
            personal: n,
            draft: L,
            onChange: i,
            onChangeEndDate: a,
            executionLocation: `cloud`,
          })),
          (t[199] = L),
          (t[200] = n),
          (t[201] = i),
          (t[202] = a),
          (t[203] = o))
        : (o = t[203]),
        (e = o));
    }
    let n;
    t[204] !== H || t[205] !== I || t[206] !== U || t[207] !== W
      ? ((n = H
          ? {
              executionLocation: `cloud`,
              hasSelectedSchedule: !0,
              initialDraft: I,
              triggerMode: W || U ? `read-only` : `time`,
            }
          : void 0),
        (t[204] = H),
        (t[205] = I),
        (t[206] = U),
        (t[207] = W),
        (t[208] = n))
      : (n = t[208]);
    let i = we || Ae || Fe,
      a = !H,
      o;
    t[209] === _t
      ? (o = t[210])
      : ((o = (e) => {
          (e.preventDefault(), _t());
        }),
        (t[209] = _t),
        (t[210] = o));
    let s, c;
    t[211] !== L || t[212] !== r.teamId
      ? ((s = (0, $.jsx)(vt, {
          draft: L,
          setDraft: me,
          executionLocation: `cloud`,
          teamId: r.teamId,
        })),
        (c =
          L.cloudTeam == null && r.teamId == null
            ? null
            : (0, $.jsx)(Vt, { draft: L, onChange: me, teamId: r.teamId })),
        (t[211] = L),
        (t[212] = r.teamId),
        (t[213] = s),
        (t[214] = c))
      : ((s = t[213]), (c = t[214]));
    let l;
    t[215] !== L || t[216] !== lt || t[217] !== r.teamId
      ? ((l = (0, $.jsx)(Ht, {
          draft: L,
          teamId: r.teamId,
          getOAuthReturnTo: lt,
        })),
        (t[215] = L),
        (t[216] = lt),
        (t[217] = r.teamId),
        (t[218] = l))
      : (l = t[218]);
    let u;
    (t[219] !== Qe ||
    t[220] !== R ||
    t[221] !== K ||
    t[222] !== L ||
    t[223] !== lt ||
    t[224] !== ue ||
    t[225] !== Pe ||
    t[226] !== q ||
    t[227] !== e ||
    t[228] !== Ut ||
    t[229] !== n ||
    t[230] !== i ||
    t[231] !== a ||
    t[232] !== o ||
    t[233] !== s ||
    t[234] !== c ||
    t[235] !== l
      ? ((u = (0, $.jsx)(xt, {
          onOpen: ue,
          executionLocation: `cloud`,
          setup: n,
          getOAuthReturnTo: lt,
          draft: L,
          onChange: R,
          onClose: q,
          canSave: Qe,
          isSaving: i,
          isChangingStatus: Pe,
          disabled: a,
          statusAction: Ut,
          onSubmit: o,
          dateError: K,
          schedule: e,
          advanced: s,
          owner: c,
          plugins: l,
        })),
        (t[219] = Qe),
        (t[220] = R),
        (t[221] = K),
        (t[222] = L),
        (t[223] = lt),
        (t[224] = ue),
        (t[225] = Pe),
        (t[226] = q),
        (t[227] = e),
        (t[228] = Ut),
        (t[229] = n),
        (t[230] = i),
        (t[231] = a),
        (t[232] = o),
        (t[233] = s),
        (t[234] = c),
        (t[235] = l),
        (t[236] = u))
      : (u = t[236]),
      (En = u));
  } else {
    let e;
    t[237] === q
      ? (e = t[238])
      : ((e = (e) => {
          e || q();
        }),
        (t[237] = q),
        (t[238] = e));
    let n = be ?? void 0,
      r;
    t[239] !== Sn || t[240] !== n
      ? ((r = (0, $.jsx)(mt, { radixPortalContainer: n, children: Sn })),
        (t[239] = Sn),
        (t[240] = n),
        (t[241] = r))
      : (r = t[241]);
    let i;
    t[242] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((i = (0, $.jsx)(`div`, { ref: xe })), (t[242] = i))
      : (i = t[242]);
    let a;
    (t[243] !== e || t[244] !== r
      ? ((a = (0, $.jsxs)(le, {
          autoFocusCloseButton: !0,
          contentOverflow: `visible`,
          open: !0,
          size: `xwide`,
          variant: `chatgpt`,
          onOpenChange: e,
          children: [r, i],
        })),
        (t[243] = e),
        (t[244] = r),
        (t[245] = a))
      : (a = t[245]),
      (En = a));
  }
  let Dn;
  return (
    t[246] !== nt ||
    t[247] !== T ||
    t[248] !== En ||
    t[249] !== dt ||
    t[250] !== ie ||
    t[251] !== G ||
    t[252] !== se ||
    t[253] !== B ||
    t[254] !== ge
      ? ((Dn =
          ie || se
            ? (0, $.jsxs)($.Fragment, {
                children: [
                  En,
                  T == null
                    ? null
                    : (0, $.jsx)(Cn, {
                        isPending: B,
                        onDiscard: nt,
                        shouldBlock: () => (G || B) && !O.current,
                      }),
                  ge
                    ? (0, $.jsx)(wn, {
                        isPending: B,
                        onKeepEditing: () => {
                          (ye(!1), A.current?.(!1), (A.current = null));
                        },
                        onDiscard: dt,
                      })
                    : null,
                ],
              })
            : null),
        (t[246] = nt),
        (t[247] = T),
        (t[248] = En),
        (t[249] = dt),
        (t[250] = ie),
        (t[251] = G),
        (t[252] = se),
        (t[253] = B),
        (t[254] = ge),
        (t[255] = Dn))
      : (Dn = t[255]),
    Dn
  );
}
function Cn(e) {
  let t = (0, Tn.c)(4),
    { isPending: n, onDiscard: r, shouldBlock: i } = e,
    a = Qe(i),
    o;
  return (
    t[0] !== a || t[1] !== n || t[2] !== r
      ? ((o =
          a.state === `blocked` && !a.isCommitting
            ? (0, $.jsx)(wn, {
                isPending: n,
                onKeepEditing: () => a.reset(),
                onDiscard: () => {
                  (r?.(), a.proceed());
                },
              })
            : null),
        (t[0] = a),
        (t[1] = n),
        (t[2] = r),
        (t[3] = o))
      : (o = t[3]),
    o
  );
}
function wn(e) {
  let t = (0, Tn.c)(23),
    { isPending: n, onDiscard: i, onKeepEditing: a } = e,
    o;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = { shouldStopPointerDownPropagation: !1 }), (t[0] = o))
    : (o = t[0]);
  let s;
  t[1] === a
    ? (s = t[2])
    : ((s = (e) => {
        e || a();
      }),
      (t[1] = a),
      (t[2] = s));
  let c;
  t[3] !== n || t[4] !== i
    ? ((c = (e) => {
        (e.preventDefault(), n || i());
      }),
      (t[3] = n),
      (t[4] = i),
      (t[5] = c))
    : (c = t[5]);
  let l;
  t[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = (0, $.jsx)(ve, {
        className: `text-form-title`,
        children: (0, $.jsx)(C, {
          id: `automations.editor.discardChangesTitle`,
          defaultMessage: `Discard changes?`,
          description: `Confirmation title when closing the Scheduled task editor with unsaved changes`,
        }),
      })),
      (t[6] = l))
    : (l = t[6]);
  let u;
  t[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = (0, $.jsx)(x, {
        children: (0, $.jsx)(h, {
          subtitleSize: `sm`,
          subtitleTone: `secondary`,
          title: l,
          subtitle: (0, $.jsx)(r, {
            className: `text-form-body font-normal`,
            children: (0, $.jsx)(C, {
              id: `automations.scheduled.editor.discardDescription`,
              defaultMessage: `Your changes will not be saved`,
              description: `Warning in the discard confirmation for the Scheduled task editor`,
            }),
          }),
        }),
      })),
      (t[7] = u))
    : (u = t[7]);
  let d;
  t[8] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((d = (0, $.jsx)(C, {
        id: `automations.editor.keepEditing`,
        defaultMessage: `Keep editing`,
        description: `Button that returns to the Scheduled task editor without discarding the draft`,
      })),
      (t[8] = d))
    : (d = t[8]);
  let f;
  t[9] === a
    ? (f = t[10])
    : ((f = (0, $.jsx)(ee, {
        color: `secondary`,
        focusRing: `surface`,
        size: `dialogAction`,
        type: `button`,
        onClick: a,
        children: d,
      })),
      (t[9] = a),
      (t[10] = f));
  let p;
  t[11] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((p = (0, $.jsx)(C, {
        id: `automations.editor.discardChanges`,
        defaultMessage: `Discard changes`,
        description: `Button that closes the Scheduled task editor and discards unsaved changes`,
      })),
      (t[11] = p))
    : (p = t[11]);
  let m;
  t[12] === n
    ? (m = t[13])
    : ((m = (0, $.jsx)(ee, {
        color: `danger`,
        disabled: n,
        size: `dialogAction`,
        type: `submit`,
        children: p,
      })),
      (t[12] = n),
      (t[13] = m));
  let g;
  t[14] !== f || t[15] !== m
    ? ((g = (0, $.jsx)(x, { children: (0, $.jsxs)(re, { children: [f, m] }) })),
      (t[14] = f),
      (t[15] = m),
      (t[16] = g))
    : (g = t[16]);
  let _;
  t[17] !== g || t[18] !== c
    ? ((_ = (0, $.jsxs)(ne, { as: `form`, onSubmit: c, children: [u, g] })),
      (t[17] = g),
      (t[18] = c),
      (t[19] = _))
    : (_ = t[19]);
  let v;
  return (
    t[20] !== _ || t[21] !== s
      ? ((v = (0, $.jsx)(le, {
          open: !0,
          showDialogClose: !1,
          size: `narrow`,
          variant: `form`,
          contentProps: o,
          onOpenChange: s,
          children: _,
        })),
        (t[20] = _),
        (t[21] = s),
        (t[22] = v))
      : (v = t[22]),
    v
  );
}
var Tn, Q, $;
function En() {
  return (En = e(() => {
    ((Tn = V()),
      ht(),
      I(),
      be(),
      (Q = he()),
      E(),
      ae(),
      Me(),
      S(),
      St(),
      Ct(),
      Ge(),
      bt(),
      nn(),
      cn(),
      Pe(),
      k(),
      Ie(),
      se(),
      F(),
      We(),
      tt(),
      b(),
      He(),
      Xe(),
      qe(),
      ce(),
      q(),
      nt(),
      me(),
      L(),
      Bt(),
      jt(),
      lt(),
      un(),
      mn(),
      ot(),
      Nt(),
      xn(),
      ($ = ye()));
  }))();
}
export {
  dn as a,
  an as c,
  Ht as d,
  nn as f,
  En as i,
  cn as l,
  Bt as m,
  Sn as n,
  mn as o,
  Ft as p,
  Cn as r,
  on as s,
  wn as t,
  rn as u,
};
//# sourceMappingURL=editor-dialog-5fc91b2377f2.js.map
