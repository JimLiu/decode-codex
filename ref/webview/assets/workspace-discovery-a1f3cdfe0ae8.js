import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  $S as n,
  BMt as r,
  Bvt as i,
  D7t as a,
  Ey as o,
  FG as s,
  Fy as c,
  GAt as l,
  GJt as u,
  GS as d,
  Gvt as f,
  HMt as p,
  J7 as ee,
  KAt as m,
  KJt as h,
  Ldn as g,
  ME as _,
  Nin as v,
  Ny as y,
  Oin as b,
  PE as x,
  PG as S,
  QJt as te,
  Rdn as ne,
  Rin as re,
  Ty as ie,
  UPt as ae,
  US as oe,
  WMt as se,
  YPt as ce,
  YS as le,
  ZJt as C,
  ZRt as w,
  ZS as ue,
  _7t as de,
  cfn as T,
  eC as fe,
  eln as pe,
  f7t as me,
  fOt as he,
  iOt as ge,
  jjt as E,
  k7t as _e,
  kdn as ve,
  kjt as ye,
  m7t as be,
  nMt as D,
  oMt as xe,
  qMt as Se,
  sfn as Ce,
  tC as we,
  udn as Te,
  vtt as Ee,
} from "./app-shared-122c56612a72.js";
import {
  $Nt as De,
  B0t as Oe,
  D7 as ke,
  E6t as Ae,
  FWt as je,
  GNt as Me,
  GPt as Ne,
  JNt as Pe,
  JUt as Fe,
  KNt as Ie,
  NWt as Le,
  PWt as Re,
  QNt as O,
  T7 as k,
  V0t as ze,
  XNt as A,
  YNt as j,
  YUt as Be,
  ZNt as M,
  a2t as Ve,
  bX as He,
  d9 as Ue,
  eyn as We,
  f9 as Ge,
  jX as N,
  kX as Ke,
  lWt as qe,
  o2t as Je,
  oWt as Ye,
  p8t as Xe,
  q0t as Ze,
  qNt as P,
  tyn as Qe,
  yX as F,
} from "./app-initial-69cd8dbddec5.js";
import {
  c as $e,
  f as et,
  r as tt,
  s as nt,
} from "./workspace-f4d3d9a660a8.js";
import { n as rt, t as it } from "./workspace-avatar-fallback-b5b3b6fe1c18.js";
import {
  i as at,
  n as I,
  r as ot,
  t as st,
} from "./workspace-identifier-7e4ba2f47e89.js";
function ct(e) {
  return (
    ve().safeParse(e.email).success &&
    e.email_domain_type != null &&
    e.email_domain_type !== `social` &&
    e.email_domain_type !== `missing`
  );
}
function lt(e, t) {
  if (e == null) return !1;
  try {
    let n = ut.safeParse(m(e));
    if (!n.success) return !1;
    let r = n.data.pwd_auth_time,
      i = t - (r < 0xe8d4a51000 ? r * 1e3 : r);
    return i >= 0 && i <= 15e3;
  } catch {
    return !1;
  }
}
var ut, dt;
function L() {
  return (L = e(() => {
    (l(),
      Te(),
      (ut = ne({ pwd_auth_time: g() })),
      (dt = `oai/apps/hasSeenWorkspaceDiscoveryFirstLogin`));
  }))();
}
var R, ft, pt, mt;
function z() {
  return (z = e(() => {
    (me(),
      f(),
      h(),
      (R = 5),
      (ft = _e(u, (e) => ({
        queryKey: [`workspace-discovery`, e],
        queryFn: ({ signal: e }) =>
          i.safeGet(`/accounts/discoverable-workspaces`, {
            parameters: {
              query: { use_k12_lookup: !1, include_free_workspaces: !1 },
            },
            signal: e,
          }),
        enabled: e != null,
        staleTime: 0,
        retry: !1,
        refetchOnMount: `always`,
        refetchOnWindowFocus: !1,
      }))),
      (pt = a(u, ({ userId: e, email: t, query: n }) => ({
        queryKey: [`workspace-discovery-v2`, e, t, n],
        initialPageParam: null,
        queryFn: async ({ pageParam: e, signal: t }) => {
          let r = e,
            a = n.length > 0 ? R : 1;
          for (;;) {
            t.throwIfAborted();
            let e = await i.safeGet(`/accounts/discoverable-workspaces/v2`, {
              parameters: {
                query: { query: n, cursor: r, include_free_workspaces: !1 },
              },
              signal: t,
            });
            if (
              (t.throwIfAborted(),
              a--,
              e.workspaces.length > 0 ||
                e.completion !== `more` ||
                e.next_cursor == null ||
                a === 0)
            )
              return e;
            r = e.next_cursor;
          }
        },
        getNextPageParam: (e) =>
          e.completion === `more` ? e.next_cursor : void 0,
        enabled: e != null && t != null,
        staleTime: 0,
        gcTime: 0,
        retry: !1,
        refetchOnMount: `always`,
        refetchOnWindowFocus: !1,
      }))),
      (mt = _e(u, ({ userId: e, workspaceId: t }) => ({
        queryKey: [`workspace-member-count`, e, t],
        queryFn: async ({ signal: e }) =>
          (
            await i.safeGet(`/accounts/{account_id}/users`, {
              parameters: {
                path: { account_id: t },
                query: { offset: 0, limit: 1, query: `` },
              },
              signal: e,
            })
          ).total,
        staleTime: 6e4,
        retry: !1,
      }))));
  }))();
}
var B, V, ht, H, gt;
function U() {
  return (U = e(() => {
    ((B = {
      $type: `protobuf_analytics_events.v1.ChatgptWorkspaceDiscoveryFullscreenViewed`,
    }),
      (V = {
        $type: `protobuf_analytics_events.v1.ChatgptWorkspaceDiscoveryFullscreenExit`,
      }),
      (ht = {
        $type: `protobuf_analytics_events.v1.ChatgptWorkspaceDiscoveryRequestHovered`,
      }),
      (H = {
        $type: `protobuf_analytics_events.v1.ChatgptWorkspaceDiscoveryRequestClicked`,
      }),
      (gt = {
        $type: `protobuf_analytics_events.v1.ChatgptWorkspaceDiscoveryModalShown`,
      }));
  }))();
}
function _t(e, n, r, i) {
  t(e, W[n], (e) => ({
    source: r.source,
    joinFlow: `discovery`,
    platform: `web`,
    emailDomainType: r.emailDomainType,
    existingWorkspaceCount: D(r.existingWorkspaceCount),
    joinableWorkspaceCount: D(r.joinableWorkspaceCount),
    hasJoinableWorkspaces: r.hasJoinableWorkspaces,
    ts: new Date().toISOString(),
    origin: `chat`,
    appVersion: e?.appVersion,
    ...(n === `exit` ? { exitAction: `open_workspace` } : {}),
    ...i,
  }));
}
function vt(e, n) {
  t(e, Ae, { currentPlanType: n ?? `unknown` });
}
function yt(e, n, r, i, a) {
  let o = i === `action_succeeded` || i === `action_failed`;
  t(e, A, {
    flowId: n,
    actionType:
      Ie.CHATGPT_WEB_BUSINESS_SEAT_FLOW_ACTION_TYPE_JOIN_DISCOVERABLE_WORKSPACE,
    surface: O.CHATGPT_WEB_BUSINESS_SEAT_FLOW_SURFACE_WORKSPACE_DISCOVERY,
    actorRole: P.CHATGPT_WEB_BUSINESS_SEAT_FLOW_ACTOR_ROLE_NON_MEMBER,
    targetScope: De.CHATGPT_WEB_BUSINESS_SEAT_FLOW_TARGET_SCOPE_INDIVIDUAL,
    targetWorkspaceId: r,
    affectedTargetCount: D(1),
    stepType: bt[i],
    capacityResult: a.capacity == null ? void 0 : G[a.capacity],
    fulfillmentType: a.fulfillment == null ? void 0 : xt[a.fulfillment],
    successfulTargetCount: o ? D(Number(i === `action_succeeded`)) : void 0,
    failedTargetCount: o ? D(Number(i === `action_failed`)) : void 0,
    actionFailureType:
      i === `action_failed`
        ? Me.CHATGPT_WEB_BUSINESS_SEAT_FLOW_ACTION_FAILURE_TYPE_MUTATION_FAILED
        : void 0,
  });
}
var W, bt, G, xt;
function St() {
  return (St = e(() => {
    (Xe(),
      Ne(),
      U(),
      xe(),
      w(),
      (W = { viewed: B, exit: V, clicked: H, hovered: ht }),
      (bt = {
        action_initiated:
          M.CHATGPT_WEB_BUSINESS_SEAT_FLOW_STEP_TYPE_ACTION_INITIATED,
        capacity_evaluated:
          M.CHATGPT_WEB_BUSINESS_SEAT_FLOW_STEP_TYPE_CAPACITY_EVALUATED,
        action_succeeded:
          M.CHATGPT_WEB_BUSINESS_SEAT_FLOW_STEP_TYPE_ACTION_SUCCEEDED,
        action_failed: M.CHATGPT_WEB_BUSINESS_SEAT_FLOW_STEP_TYPE_ACTION_FAILED,
      }),
      (G = {
        workspace_full:
          Pe.CHATGPT_WEB_BUSINESS_SEAT_FLOW_CAPACITY_RESULT_WORKSPACE_FULL,
        seat_available:
          Pe.CHATGPT_WEB_BUSINESS_SEAT_FLOW_CAPACITY_RESULT_SEAT_AVAILABLE,
        not_evaluated:
          Pe.CHATGPT_WEB_BUSINESS_SEAT_FLOW_CAPACITY_RESULT_NOT_EVALUATED,
      }),
      (xt = {
        direct_join:
          j.CHATGPT_WEB_BUSINESS_SEAT_FLOW_FULFILLMENT_TYPE_DIRECT_JOIN,
        approval_request:
          j.CHATGPT_WEB_BUSINESS_SEAT_FLOW_FULFILLMENT_TYPE_APPROVAL_REQUEST,
      }));
  }))();
}
function Ct(e) {
  let t = (0, wt.c)(14),
    { workspace: n, status: r, layout: i, busy: a, onClick: o, onHover: s } = e,
    c = r === `requested` || (r == null && n.requested),
    l;
  if (r === `joined`) {
    let e;
    (t[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, K.jsx)(v, {
          id: `workspaceDiscovery.openJoined`,
          defaultMessage: `Open workspace`,
          description: `Button in workspace discovery after membership is confirmed; retries opening the workspace without joining again`,
        })),
        (t[0] = e))
      : (e = t[0]),
      (l = e));
  } else if (r === `refresh_required`) {
    let e;
    (t[1] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, K.jsx)(v, {
          id: `workspaceDiscovery.refreshStatus`,
          defaultMessage: `Refresh status`,
          description: `Button in workspace discovery that checks the result of an uncertain join or request without resubmitting it`,
        })),
        (t[1] = e))
      : (e = t[1]),
      (l = e));
  } else if (c) {
    let e;
    (t[2] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, K.jsx)(v, {
          id: `workspaceDiscovery.requested`,
          defaultMessage: `Requested`,
          description: `Workspace access has already been requested`,
        })),
        (t[2] = e))
      : (e = t[2]),
      (l = e));
  } else if (n.auto_accept_requests) {
    let e;
    (t[3] === i
      ? (e = t[4])
      : ((e =
          i === `single`
            ? (0, K.jsx)(v, {
                id: `workspaceDiscovery.joinWorkspace`,
                defaultMessage: `Join workspace`,
                description: `Primary button in workspace discovery; joins the selected workspace immediately`,
              })
            : (0, K.jsx)(v, {
                id: `workspaceDiscovery.join`,
                defaultMessage: `Join`,
                description: `Join a discoverable workspace immediately`,
              })),
        (t[3] = i),
        (t[4] = e)),
      (l = e));
  } else {
    let e;
    (t[5] === i
      ? (e = t[6])
      : ((e =
          i === `legacy`
            ? (0, K.jsx)(v, {
                id: `workspaceDiscovery.request`,
                defaultMessage: `Request`,
                description: `Request permission to join a workspace`,
              })
            : (0, K.jsx)(v, {
                id: `workspaceDiscovery.requestToJoin`,
                defaultMessage: `Request to join`,
                description: `Primary button in workspace discovery; sends a membership request to workspace administrators`,
              })),
        (t[5] = i),
        (t[6] = e)),
      (l = e));
  }
  let u = i === `legacy` ? `secondary` : `primary`,
    d = a || c,
    f = r === `pending`,
    p;
  return (
    t[7] !== l ||
    t[8] !== o ||
    t[9] !== s ||
    t[10] !== u ||
    t[11] !== d ||
    t[12] !== f
      ? ((p = (0, K.jsx)(_, {
          color: u,
          size: `dialogAction`,
          disabled: d,
          loading: f,
          onClick: o,
          onFocus: s,
          onPointerEnter: s,
          children: l,
        })),
        (t[7] = l),
        (t[8] = o),
        (t[9] = s),
        (t[10] = u),
        (t[11] = d),
        (t[12] = f),
        (t[13] = p))
      : (p = t[13]),
    p
  );
}
var wt, K;
function Tt() {
  return (Tt = e(() => {
    ((wt = Ce()), b(), x(), (K = pe()));
  }))();
}
function Et(e) {
  let t = (0, Dt.c)(44),
    {
      existingCount: i,
      requestableCount: a,
      email: o,
      loading: s,
      paginated: c,
      featuredWorkspace: l,
      children: u,
    } = e,
    f = c !== void 0 && c,
    p = Se();
  if (f) {
    let e;
    t[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, q.jsx)(v, {
          id: `workspaceDiscovery.search.title`,
          defaultMessage: `Find a workspace`,
          description: `Title of the searchable workspace discovery dialog`,
        })),
        (t[0] = e))
      : (e = t[0]);
    let r = e;
    if (l != null) {
      let e;
      (t[1] === l.auto_accept_requests
        ? (e = t[2])
        : ((e = l.auto_accept_requests
            ? (0, q.jsx)(v, {
                id: `workspaceDiscovery.single.joinTitle`,
                defaultMessage: `Join your team’s workspace`,
                description: `Title of workspace discovery when one workspace is available to join immediately`,
              })
            : (0, q.jsx)(v, {
                id: `workspaceDiscovery.single.requestTitle`,
                defaultMessage: `Request to join your team’s workspace`,
                description: `Title of workspace discovery when one workspace requires administrator approval`,
              })),
          (t[1] = l.auto_accept_requests),
          (t[2] = e)),
        (r = e));
    }
    let i;
    t[3] === l
      ? (i = t[4])
      : ((i =
          l == null
            ? null
            : (0, q.jsxs)(`div`, {
                className: `flex flex-col items-center gap-2`,
                children: [
                  (0, q.jsx)(F, {
                    alt: ``,
                    name: l.name,
                    src: l.profile_picture_url,
                    size: `md`,
                    fallback: (0, q.jsx)(it, { size: `sm` }),
                  }),
                  (0, q.jsx)(`p`, {
                    className: `text-center font-semibold break-words`,
                    children: l.name,
                  }),
                  l.member_count == null
                    ? null
                    : (0, q.jsx)(`p`, {
                        className: `text-sm text-secondary`,
                        children: (0, q.jsx)(v, {
                          id: `workspaceDiscovery.members`,
                          defaultMessage: `{count, plural, one {# member} other {# members}}`,
                          description: `Number of members in a workspace`,
                          values: { count: l.member_count },
                        }),
                      }),
                ],
              })),
        (t[3] = l),
        (t[4] = i));
    let a;
    t[5] === r
      ? (a = t[6])
      : ((a = (0, q.jsx)(fe, { children: r })), (t[5] = r), (t[6] = a));
    let s;
    t[7] !== o || t[8] !== l
      ? ((s = (0, q.jsx)(n, {
          children:
            l == null
              ? (0, q.jsx)(v, {
                  id: `workspaceDiscovery.search.subtitle`,
                  defaultMessage: `Find ChatGPT Business workspaces available to {email}`,
                  description: `Subtitle in workspace discovery; email is the signed-in address whose eligible workspaces can be searched`,
                  values: { email: o },
                })
              : (0, q.jsx)(v, {
                  id: `workspaceDiscovery.single.subtitle`,
                  defaultMessage: `Work alongside your teammates with shared skills and context in one secure workspace`,
                  description: `Description beneath the single-workspace discovery title explaining team collaboration`,
                }),
        })),
        (t[7] = o),
        (t[8] = l),
        (t[9] = s))
      : (s = t[9]);
    let c;
    t[10] !== a || t[11] !== s
      ? ((c = (0, q.jsx)(d, {
          title: a,
          subtitle: s,
          subtitleTone: `secondary`,
          subtitleSize: `sm`,
        })),
        (t[10] = a),
        (t[11] = s),
        (t[12] = c))
      : (c = t[12]);
    let f;
    return (
      t[13] !== u || t[14] !== i || t[15] !== c
        ? ((f = (0, q.jsxs)(`div`, {
            className: `flex flex-col gap-6`,
            children: [i, c, u],
          })),
          (t[13] = u),
          (t[14] = i),
          (t[15] = c),
          (t[16] = f))
        : (f = t[16]),
      f
    );
  }
  let ee;
  t[17] === p
    ? (ee = t[18])
    : ((ee = r(p, `2133596510`).get(`enabled`, !1)), (t[17] = p), (t[18] = ee));
  let m = ee,
    h;
  if (s || i + a === 0) {
    let e;
    (t[19] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, q.jsx)(v, {
          id: `workspaceDiscovery.joinTeamTitle`,
          defaultMessage: `Join your team’s workspace`,
          description: `Heading when no accessible or requestable workspace is available`,
        })),
        (t[19] = e))
      : (e = t[19]),
      (h = e));
  } else if (i === 0) {
    let e;
    (t[20] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, q.jsx)(v, {
          id: `workspaceDiscovery.joinTitle`,
          defaultMessage: `Join workspaces`,
          description: `Heading when only discoverable workspaces are shown`,
        })),
        (t[20] = e))
      : (e = t[20]),
      (h = e));
  } else if (a === 0) {
    let e;
    (t[21] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, q.jsx)(v, {
          id: `workspaceDiscovery.launchTitle`,
          defaultMessage: `Launch a workspace`,
          description: `Heading when only accessible workspaces remain`,
        })),
        (t[21] = e))
      : (e = t[21]),
      (h = e));
  } else {
    let e;
    (t[22] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, q.jsx)(v, {
          id: `workspaceDiscovery.title`,
          defaultMessage: `Join and launch your workspaces`,
          description: `Heading above existing and discoverable ChatGPT workspaces`,
        })),
        (t[22] = e))
      : (e = t[22]),
      (h = e));
  }
  let g = null;
  if (!s && i + a > 0) {
    if (i === 0) {
      let e;
      (t[23] !== o || t[24] !== a
        ? ((e = (0, q.jsx)(v, {
            id: `workspaceDiscovery.joinCount`,
            defaultMessage: `{email} can join {count, plural, one {# workspace} other {# workspaces}}`,
            description: `Number of workspaces the signed-in email can request to join`,
            values: { email: o, count: a },
          })),
          (t[23] = o),
          (t[24] = a),
          (t[25] = e))
        : (e = t[25]),
        (g = e));
    } else if (a === 0) {
      let e;
      (t[26] !== o || t[27] !== i
        ? ((e = (0, q.jsx)(v, {
            id: `workspaceDiscovery.accessCount`,
            defaultMessage: `{email} has access to {count, plural, one {# workspace} other {# workspaces}}`,
            description: `Number of accessible workspaces for the signed-in email`,
            values: { email: o, count: i },
          })),
          (t[26] = o),
          (t[27] = i),
          (t[28] = e))
        : (e = t[28]),
        (g = e));
    } else {
      let e;
      (t[29] !== o || t[30] !== i || t[31] !== a
        ? ((e = (0, q.jsx)(v, {
            id: `workspaceDiscovery.accessAndJoinCounts`,
            defaultMessage: `{email} has access to {accessCount, plural, one {# workspace} other {# workspaces}} and can join {joinCount, plural, one {# workspace} other {# workspaces}}`,
            description: `Accessible and requestable workspace counts for the signed-in email`,
            values: { email: o, accessCount: i, joinCount: a },
          })),
          (t[29] = o),
          (t[30] = i),
          (t[31] = a),
          (t[32] = e))
        : (e = t[32]),
        (g = e));
    }
  }
  let _;
  t[33] === h
    ? (_ = t[34])
    : ((_ = (0, q.jsx)(fe, { children: h })), (t[33] = h), (t[34] = _));
  let y;
  t[35] === m
    ? (y = t[36])
    : ((y = m
        ? (0, q.jsxs)(`span`, {
            children: [
              (0, q.jsx)(v, {
                id: `workspaceDiscovery.collaboration`,
                defaultMessage: `Securely collaborate with coworkers using{lineBreak}tools like projects and custom GPTs`,
                description: `Optional workspace collaboration benefits shown above the workspace counts`,
                values: { lineBreak: (0, q.jsx)(`br`, {}) },
              }),
              (0, q.jsx)(`br`, {}),
            ],
          })
        : null),
      (t[35] = m),
      (t[36] = y));
  let b;
  t[37] !== g || t[38] !== y
    ? ((b = (0, q.jsxs)(q.Fragment, { children: [y, g] })),
      (t[37] = g),
      (t[38] = y),
      (t[39] = b))
    : (b = t[39]);
  let x;
  return (
    t[40] !== u || t[41] !== _ || t[42] !== b
      ? ((x = (0, q.jsx)(k, { title: _, subtitle: b, children: u })),
        (t[40] = u),
        (t[41] = _),
        (t[42] = b),
        (t[43] = x))
      : (x = t[43]),
    x
  );
}
var Dt, q;
function J() {
  return (J = e(() => {
    ((Dt = Ce()), b(), He(), we(), le(), ke(), rt(), p(), (q = pe()));
  }))();
}
function Ot(e) {
  let t = (0, At.c)(19),
    {
      name: n,
      identifier: r,
      imageUrl: i,
      memberCount: a,
      personal: o,
      workspaceId: s,
      action: c,
    } = e,
    l;
  if (o) {
    let e;
    (t[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Y.jsx)(v, {
          id: `workspaceDiscovery.personal`,
          defaultMessage: `Personal workspace`,
          description: `The user's personal ChatGPT workspace`,
        })),
        (t[0] = e))
      : (e = t[0]),
      (l = e));
  } else if (s != null) {
    let e;
    (t[1] === s
      ? (e = t[2])
      : ((e = (0, Y.jsx)(kt, { workspaceId: s })), (t[1] = s), (t[2] = e)),
      (l = e));
  } else if (a != null) {
    let e;
    (t[3] === a
      ? (e = t[4])
      : ((e = (0, Y.jsx)(v, {
          id: `workspaceDiscovery.members`,
          defaultMessage: `{count, plural, one {# member} other {# members}}`,
          description: `Number of members in a workspace`,
          values: { count: a },
        })),
        (t[3] = a),
        (t[4] = e)),
      (l = e));
  }
  let u;
  t[5] === o
    ? (u = t[6])
    : ((u = o ? void 0 : (0, Y.jsx)(it, { size: `sm` })),
      (t[5] = o),
      (t[6] = u));
  let d;
  t[7] !== i || t[8] !== n || t[9] !== u
    ? ((d = (0, Y.jsx)(F, { alt: ``, fallback: u, name: n, src: i })),
      (t[7] = i),
      (t[8] = n),
      (t[9] = u),
      (t[10] = d))
    : (d = t[10]);
  let f;
  t[11] !== l || t[12] !== r
    ? ((f =
        r == null
          ? l
          : (0, Y.jsxs)(Y.Fragment, {
              children: [
                r,
                l != null &&
                  (0, Y.jsxs)(Y.Fragment, {
                    children: [(0, Y.jsx)(`br`, {}), l],
                  }),
              ],
            })),
      (t[11] = l),
      (t[12] = r),
      (t[13] = f))
    : (f = t[13]);
  let p;
  return (
    t[14] !== c || t[15] !== n || t[16] !== d || t[17] !== f
      ? ((p = (0, Y.jsx)(`div`, {
          role: `listitem`,
          children: (0, Y.jsx)(y, {
            variant: `featured`,
            icon: d,
            label: n,
            description: f,
            control: c,
          }),
        })),
        (t[14] = c),
        (t[15] = n),
        (t[16] = d),
        (t[17] = f),
        (t[18] = p))
      : (p = t[18]),
    p
  );
}
function kt(e) {
  let t = (0, At.c)(8),
    { workspaceId: n } = e,
    { userId: r } = s(),
    i = r ?? ``,
    a;
  t[0] !== i || t[1] !== n
    ? ((a = { userId: i, workspaceId: n }), (t[0] = i), (t[1] = n), (t[2] = a))
    : (a = t[2]);
  let o = r != null,
    c;
  t[3] === o ? (c = t[4]) : ((c = { enabled: o }), (t[3] = o), (t[4] = c));
  let { data: l, isLoading: u } = de(mt, a, c);
  if (u) {
    let e;
    return (
      t[5] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Y.jsx)(`span`, {
            role: `status`,
            children: (0, Y.jsx)(v, {
              id: `workspaceDiscovery.membersLoading`,
              defaultMessage: `Loading members…`,
              description: `Workspace member count is loading`,
            }),
          })),
          (t[5] = e))
        : (e = t[5]),
      e
    );
  }
  if (l == null) return null;
  let d;
  return (
    t[6] === l
      ? (d = t[7])
      : ((d = (0, Y.jsx)(v, {
          id: `workspaceDiscovery.members`,
          defaultMessage: `{count, plural, one {# member} other {# members}}`,
          description: `Number of members in a workspace`,
          values: { count: l },
        })),
        (t[6] = l),
        (t[7] = d)),
    d
  );
}
var At, Y;
function jt() {
  return (jt = e(() => {
    ((At = Ce()), me(), b(), S(), He(), c(), rt(), z(), (Y = pe()));
  }))();
}
function Mt(e) {
  let t = (0, Yt.c)(10),
    { userId: n, accountId: r } = s(),
    i = n ?? null,
    a = r ?? null,
    o;
  t[0] !== i || t[1] !== a
    ? ((o = { userId: i, accountId: a }), (t[0] = i), (t[1] = a), (t[2] = o))
    : (o = t[2]);
  let { data: c } = de(Ke, o),
    l;
  t[3] !== r || t[4] !== c?.email || t[5] !== n
    ? ((l = JSON.stringify([n, r, c?.email])),
      (t[3] = r),
      (t[4] = c?.email),
      (t[5] = n),
      (t[6] = l))
    : (l = t[6]);
  let u;
  return (
    t[7] !== e || t[8] !== l
      ? ((u = (0, Q.jsx)(Nt, { ...e }, l)), (t[7] = e), (t[8] = l), (t[9] = u))
      : (u = t[9]),
    u
  );
}
function Nt(e) {
  let t = (0, Yt.c)(107),
    { mode: n, section: r, onClose: a } = e,
    o = n === void 0 ? `blocking` : n,
    c = r === void 0 ? `both` : r,
    l = be(u),
    d = re(),
    { userId: f, accountId: p } = s(),
    m = f ?? null,
    h = p ?? null,
    g;
  t[0] !== m || t[1] !== h
    ? ((g = { userId: m, accountId: h }), (t[0] = m), (t[1] = h), (t[2] = g))
    : (g = t[2]);
  let { data: y, isLoading: b } = de(Ke, g),
    x = se(c !== `existing` && `3491636949`),
    [S, ne] = (0, Z.useState)(``),
    ae;
  t[3] === S
    ? (ae = t[4])
    : ((ae = S.trim().toLowerCase()), (t[3] = S), (t[4] = ae));
  let le = ae,
    C = Je(le, 300),
    w = le !== C,
    { data: T, refetch: fe, isLoading: pe, isError: me } = ze(),
    he = me && T == null,
    ge;
  t[5] !== T || t[6] !== c || t[7] !== y
    ? ((ge =
        c !== `existing` &&
        y != null &&
        ct(y) &&
        T != null &&
        !T.accounts?.some(Jt)),
      (t[5] = T),
      (t[6] = c),
      (t[7] = y),
      (t[8] = ge))
    : (ge = t[8]);
  let E = ge,
    _e = E && !x,
    ve;
  t[9] === _e
    ? (ve = t[10])
    : ((ve = { enabled: _e }), (t[9] = _e), (t[10] = ve));
  let {
      data: D,
      isLoading: xe,
      isError: Ce,
      refetch: we,
    } = de(ft, f ?? null, ve),
    Te = f ?? null,
    Ee = y?.email ?? null,
    De;
  t[11] !== C || t[12] !== Te || t[13] !== Ee
    ? ((De = { userId: Te, email: Ee, query: C }),
      (t[11] = C),
      (t[12] = Te),
      (t[13] = Ee),
      (t[14] = De))
    : (De = t[14]);
  let Oe = De,
    ke = E && x && !w,
    Ae;
  t[15] === ke
    ? (Ae = t[16])
    : ((Ae = { enabled: ke }), (t[15] = ke), (t[16] = Ae));
  let {
      data: Me,
      isLoading: Ne,
      isRefetching: Pe,
      isError: Fe,
      isFetchingNextPage: Ie,
      fetchNextPage: Re,
      hasNextPage: O,
    } = de(pt, Oe, Ae),
    k = x ? Ne || w || Pe : xe,
    A = x ? Fe : Ce,
    j;
  t[17] !== Me?.pages || t[18] !== x
    ? ((j = x && Me?.pages.some(qt)),
      (t[17] = Me?.pages),
      (t[18] = x),
      (t[19] = j))
    : (j = t[19]);
  let M = j,
    Ve = Me?.pages.at(-1),
    He = !x || Ve?.completion === `complete`,
    We = x ? Me?.pages.flatMap(Kt) : D?.workspaces,
    { data: Ge } = Ze(),
    N = Se(),
    qe = Be(),
    Xe;
  t[20] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Xe = {}), (t[20] = Xe))
    : (Xe = t[20]);
  let [P, F] = (0, Z.useState)(Xe),
    [nt, rt] = (0, Z.useState)(!1),
    [it, at] = (0, Z.useState)(null),
    I = (0, Z.useRef)(!1),
    lt = (0, Z.useRef)(!1),
    ut = (0, Z.useRef)(new Set()),
    L = (0, Z.useRef)(!0),
    R;
  t[21] === P
    ? (R = t[22])
    : ((R = (e) =>
        !e.isDeactivated && P[e.workspaceAccountId]?.status !== `pending`),
      (t[21] = P),
      (t[22] = R));
  let mt = tt(T).filter(R),
    z = new Map((E && !k ? (We ?? []) : []).map(Gt));
  for (let { workspace: e } of Object.values(P))
    E && !w && e.name.toLowerCase().includes(C) && z.set(e.id, e);
  let B = mt.filter((e) => c !== `discoverable` || z.has(e.workspaceAccountId)),
    V = Array.from(z.values()).filter(
      (e) => !B.some((t) => t.workspaceAccountId === e.id),
    ),
    ht = [...B.filter(Wt).map(Ut), ...V.map(Ht)],
    H = pe || (E && k) || b,
    gt = new Map(
      (H ? [] : ht).map((e) => {
        let t = ot(N, e.id, e.name, ht);
        return [
          e.id,
          t == null
            ? void 0
            : (0, Q.jsx)(
                st,
                {
                  workspaceId: e.id,
                  shortId: t,
                  sameNameWorkspaceIds: ht
                    .filter((t) => t.name === e.name)
                    .map(Vt),
                  accountId: B.some((t) => t.workspaceAccountId === e.id)
                    ? (p ?? null)
                    : null,
                },
                e.id,
              ),
        ];
      }),
    ),
    U = V.filter((e) => !e.requested && P[e.id]?.status !== `requested`).length,
    W =
      x &&
      !H &&
      !A &&
      He &&
      !M &&
      S.length === 0 &&
      B.length === 0 &&
      V.length === 1
        ? V[0]
        : void 0,
    bt = `first_login`;
  o === `dismissible`
    ? (bt = `find_workspaces`)
    : c === `existing` && (bt = `should_select_workspace`);
  let G = {
      source: bt,
      emailDomainType: y?.email_domain_type ?? void 0,
      existingWorkspaceCount: B.length,
      joinableWorkspaceCount: V.length,
      hasJoinableWorkspaces: V.length > 0,
    },
    xt,
    St;
  (t[23] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((xt = () => (
        (L.current = !0),
        () => {
          L.current = !1;
        }
      )),
      (St = []),
      (t[23] = xt),
      (t[24] = St))
    : ((xt = t[23]), (St = t[24])),
    (0, Z.useEffect)(xt, St));
  let wt = (0, Z.useEffectEvent)(() => _t(l, `viewed`, G)),
    K;
  t[25] !== H || t[26] !== wt
    ? ((K = () => {
        lt.current || H || ((lt.current = !0), wt());
      }),
      (t[25] = H),
      (t[26] = wt),
      (t[27] = K))
    : (K = t[27]);
  let Tt;
  (t[28] === H ? (Tt = t[29]) : ((Tt = [H]), (t[28] = H), (t[29] = Tt)),
    (0, Z.useEffect)(K, Tt));
  let { mutate: Dt, isPending: q } = te({
      mutationFn: Bt,
      retry: !1,
      onSuccess: async (e, t) => {
        let { workspace: n, flowId: r } = t;
        if (!L.current) return;
        let i = e.outcome ?? `refresh_required`,
          s = i === `joined` || i === `already_member`;
        if (
          (F((e) => ({
            ...e,
            [n.id]: { workspace: n, status: s ? `joined` : i },
          })),
          i === `refresh_required`)
        ) {
          I.current = !1;
          return;
        }
        let c = s ? `direct_join` : `approval_request`,
          u = s ? `seat_available` : `not_evaluated`;
        (yt(l, r, n.id, `capacity_evaluated`, {
          capacity: e.workspace_full ? `workspace_full` : u,
          fulfillment: c,
        }),
          yt(l, r, n.id, `action_succeeded`, { fulfillment: c }),
          (I.current = !1),
          s
            ? await Mt(n.id, !0)
            : e.workspace_full
              ? l.get(ce).warning(
                  (0, Q.jsx)(v, {
                    id: `workspaceDiscovery.full`,
                    defaultMessage: `This workspace is full. Your request has been sent to an admin`,
                    description: `An access request was sent because a workspace has no available seats`,
                  }),
                )
              : l.get(ce).success(
                  (0, Q.jsx)(v, {
                    id: `workspaceDiscovery.requestSent`,
                    defaultMessage: `Your request has been sent`,
                    description: `Confirmation that a workspace access request was submitted`,
                  }),
                ),
          x &&
            !s &&
            o === `dismissible` &&
            (At(), _t(l, `exit`, G, { workspaceId: n.id }), a?.()));
      },
      onError: (e, t) => {
        let { workspace: n, flowId: r } = t;
        L.current &&
          (yt(l, r, n.id, `action_failed`, {}),
          F((e) => ({
            ...e,
            [n.id]: { workspace: n, status: `refresh_required` },
          })),
          (I.current = !1),
          l.get(ce).danger(
            e instanceof ye && e.errorCode === `autojoin_retry_pending`
              ? (0, Q.jsx)(v, {
                  id: `workspaceDiscovery.joinPending`,
                  defaultMessage: `Your join request is still being processed. Please try again shortly`,
                  description: `Automatic joining remains pending after retries`,
                })
              : (0, Q.jsx)(v, {
                  id: `workspaceDiscovery.statusUnknown`,
                  defaultMessage: `We couldn’t confirm the result. Refresh to check your workspace access`,
                  description: `Error toast in workspace discovery after a join or access request has an uncertain result; refresh checks its status without resubmitting`,
                }),
            { errorAnalytics: { toastId: `request_access_failed` } },
          ));
      },
    }),
    J = q || nt || it != null,
    kt = function (e) {
      ut.current.has(e) ||
        (ut.current.add(e), _t(l, `hovered`, G, { workspaceId: e }));
    };
  async function At() {
    try {
      await i.safePost(`/settings/announcement_viewed`, {
        parameters: { query: { announcement_id: dt } },
      });
    } catch {}
  }
  let Y = async function () {
    I.current ||
      ((I.current = !0),
      rt(!0),
      await (async () => {
        try {
          T != null && p != null && $e(T, p);
          let e = await fe();
          if (!L.current) return;
          if (e.isError || e.data == null) {
            jt();
            return;
          }
          let t = new Set(tt(e.data).filter(zt).map(Rt));
          if (
            (F((e) =>
              Object.fromEntries(
                Object.entries(e).map((e) => {
                  let [n, r] = e;
                  return [n, t.has(n) ? { ...r, status: `joined` } : r];
                }),
              ),
            ),
            x)
          ) {
            await l.queryClient.resetQueries({
              queryKey: [`workspace-discovery-v2`, f, y?.email, C],
              exact: !0,
            });
            let e = l.get(pt, Oe);
            if (e.isError || e.data == null || e.data.pages.some(Lt)) return;
            let t = new Set(e.data.pages.flatMap(Ft)),
              n = e.data.pages.at(-1)?.completion === `complete`;
            L.current &&
              F((e) =>
                Object.fromEntries(
                  Object.entries(e).filter((e) => {
                    let [r, i] = e;
                    return i.status === `joined` || (!n && !t.has(r));
                  }),
                ),
              );
          } else {
            let e = await we();
            L.current && !e.isError && F(Pt);
          }
        } catch {
          L.current && jt();
        }
      })().finally(() => {
        L.current && ((I.current = !1), rt(!1));
      }));
  };
  function jt() {
    l.get(ce).danger(
      (0, Q.jsx)(v, {
        id: `workspaceDiscovery.refreshFailed`,
        defaultMessage: `Could not refresh workspace access. Please try again`,
        description: `Error toast when checking membership after an uncertain join fails; the user can retry refreshing without sending another join request`,
      }),
      { errorAnalytics: { toastId: `workspaceDiscovery.refreshFailed` } },
    );
  }
  async function Mt(e, t) {
    let n = t !== void 0 && t;
    if (!(I.current || T == null)) {
      ((I.current = !0), at(e));
      try {
        let t = T;
        if (n) {
          p != null && $e(T, p);
          let e = await fe();
          if (!L.current) return;
          if (e.isError || e.data == null) {
            Nt();
            return;
          }
          t = e.data;
        }
        if (
          !tt(t).find((t) => t.workspaceAccountId === e && !t.isDeactivated)
            ?.canAccessWithSession
        ) {
          Nt();
          return;
        }
        if ((await At(), !L.current)) return;
        (_t(l, `exit`, G, { workspaceId: e }), await et(t, e, N));
      } catch {
        L.current && Nt();
      }
    }
  }
  function Nt() {
    ((I.current = !1),
      at(null),
      l.get(ce).danger(
        (0, Q.jsx)(v, {
          id: `workspaceDiscovery.switchFailed`,
          defaultMessage: `Could not open the workspace. Please try again`,
          description: `Error after opening a workspace fails`,
        }),
        { errorAnalytics: { toastId: `workspaceDiscovery.switchFailed` } },
      ));
  }
  let X = function () {
      J ||
        I.current ||
        a == null ||
        (At(), _t(l, `exit`, G, { exitAction: `close` }), a());
    },
    It = `legacy`;
  x && (It = W == null ? `list` : `single`);
  let Zt = W == null ? ie : Z.Fragment,
    Qt = Et,
    $t = y?.email ?? ``,
    en =
      x && E && W == null
        ? (0, Q.jsx)(Ue, {
            id: `workspace-discovery-search`,
            inputRole: `searchbox`,
            label: d.formatMessage({
              id: `workspaceDiscovery.search.label`,
              defaultMessage: `Search by workspace name`,
              description: `Accessible name of the workspace discovery search field; searches public workspace names`,
            }),
            placeholder: d.formatMessage({
              id: `workspaceDiscovery.search.placeholder`,
              defaultMessage: `Search by workspace name`,
              description: `Placeholder in the workspace discovery search field`,
            }),
            variant: `toolbar`,
            maxLength: 200,
            searchQuery: S,
            readOnly: J,
            onSearchQueryChange: (e) => {
              J ||
                (e.trim().toLowerCase() !== le && l.query.cancel(pt, Oe),
                ne(e));
            },
          })
        : null,
    tn;
  t[30] === H
    ? (tn = t[31])
    : ((tn = H
        ? (0, Q.jsx)(`p`, {
            role: `status`,
            children: (0, Q.jsx)(v, {
              id: `workspaceDiscovery.loading`,
              defaultMessage: `Loading workspaces…`,
              description: `Workspace discovery is loading`,
            }),
          })
        : null),
      (t[30] = H),
      (t[31] = tn));
  let nn =
      !H && (he || ((A || M) && E))
        ? (0, Q.jsxs)(`div`, {
            children: [
              (0, Q.jsx)(`p`, {
                role: `alert`,
                children: (0, Q.jsx)(v, {
                  id: `workspaceDiscovery.loadIncomplete`,
                  defaultMessage: `Could not load all workspaces`,
                  description: `Workspace discovery warning when some or all results are unavailable; retry loads fresh results`,
                }),
              }),
              (0, Q.jsx)(_, {
                disabled: J,
                onClick: () => void (he ? fe() : Y()),
                children: (0, Q.jsx)(v, {
                  id: `workspaceDiscovery.retry`,
                  defaultMessage: `Try again`,
                  description: `Retry loading workspaces`,
                }),
              }),
            ],
          })
        : null,
    rn =
      !H && !he && !A && !M && He && B.length + V.length === 0
        ? (0, Q.jsx)(`p`, {
            children: (0, Q.jsx)(v, {
              id: `workspaceDiscovery.empty`,
              defaultMessage: `No workspaces to join`,
              description: `No discoverable workspaces are available`,
            }),
          })
        : null,
    an =
      !H && B.length + V.length > 0
        ? (0, Q.jsx)(`div`, {
            className: `w-full`,
            role: `list`,
            children: (0, Q.jsxs)(Zt, {
              children: [
                B.map((e) =>
                  (0, Q.jsx)(
                    Ot,
                    {
                      name: e.isPersonalWorkspace
                        ? (y?.name ?? e.workspaceName ?? ``)
                        : (e.workspaceName ?? ``),
                      personal: e.isPersonalWorkspace,
                      workspaceId: e.workspaceAccountId,
                      identifier: gt.get(e.workspaceAccountId),
                      imageUrl: e.workspaceImageUrl ?? null,
                      action: (0, Q.jsx)(_, {
                        color: `secondary`,
                        size: `dialogAction`,
                        disabled: J || e.canAccessWithSession === !1,
                        loading: it === e.workspaceAccountId,
                        onClick: () => void Mt(e.workspaceAccountId),
                        children: (0, Q.jsx)(v, {
                          id: `workspaceDiscovery.open`,
                          defaultMessage: `Open`,
                          description: `Open an existing ChatGPT workspace`,
                        }),
                      }),
                    },
                    e.workspaceAccountId,
                  ),
                ),
                V.map((e) => {
                  let t = P[e.id]?.status,
                    n = (0, Q.jsx)(Ct, {
                      workspace: e,
                      status: t,
                      layout: It,
                      busy: J,
                      onClick: () => {
                        if (t === `joined`) {
                          Mt(e.id, !0);
                          return;
                        }
                        if (t === `refresh_required`) {
                          Y();
                          return;
                        }
                        if (I.current) return;
                        I.current = !0;
                        let n = crypto.randomUUID();
                        (_t(l, `clicked`, G, { workspaceId: e.id, flowId: n }),
                          yt(l, n, e.id, `action_initiated`, {}),
                          F((t) => ({
                            ...t,
                            [e.id]: { workspace: e, status: `pending` },
                          })),
                          Dt({ workspace: e, flowId: n }));
                      },
                      onHover: () => kt(e.id),
                    });
                  return W == null
                    ? (0, Q.jsx)(
                        Ot,
                        {
                          name: e.name,
                          identifier: gt.get(e.id),
                          imageUrl: e.profile_picture_url,
                          memberCount: e.member_count,
                          action: n,
                        },
                        e.id,
                      )
                    : (0, Q.jsx)(
                        `div`,
                        {
                          className: `flex justify-center`,
                          role: `listitem`,
                          children: n,
                        },
                        e.id,
                      );
                }),
              ],
            }),
          })
        : null,
    on;
  t[32] !== Qt ||
  t[33] !== B ||
  t[34] !== W ||
  t[35] !== H ||
  t[36] !== x ||
  t[37] !== U ||
  t[38] !== $t ||
  t[39] !== en ||
  t[40] !== tn ||
  t[41] !== nn ||
  t[42] !== rn ||
  t[43] !== an
    ? ((on = (0, Q.jsxs)(Qt, {
        existingCount: B.length,
        requestableCount: U,
        email: $t,
        loading: H,
        paginated: x,
        featuredWorkspace: W,
        children: [en, tn, nn, rn, an],
      })),
      (t[32] = Qt),
      (t[33] = B),
      (t[34] = W),
      (t[35] = H),
      (t[36] = x),
      (t[37] = U),
      (t[38] = $t),
      (t[39] = en),
      (t[40] = tn),
      (t[41] = nn),
      (t[42] = rn),
      (t[43] = an),
      (t[44] = on))
    : (on = t[44]);
  let sn;
  t[45] !== C ||
  t[46] !== A ||
  t[47] !== B ||
  t[48] !== O ||
  t[49] !== V ||
  t[50] !== H ||
  t[51] !== x ||
  t[52] !== M ||
  t[53] !== E
    ? ((sn =
        x &&
        E &&
        !H &&
        !A &&
        !M &&
        C.length > 0 &&
        O &&
        B.length + V.length === 0
          ? (0, Q.jsx)(`p`, {
              className: `select-none`,
              role: `status`,
              children: (0, Q.jsx)(v, {
                id: `workspaceDiscovery.searchIncomplete`,
                defaultMessage: `Search is incomplete. Load more workspaces to keep looking`,
                description: `No workspace matches have been found within the automatic search limit; the user can load more batches to continue searching`,
              }),
            })
          : null),
      (t[45] = C),
      (t[46] = A),
      (t[47] = B),
      (t[48] = O),
      (t[49] = V),
      (t[50] = H),
      (t[51] = x),
      (t[52] = M),
      (t[53] = E),
      (t[54] = sn))
    : (sn = t[54]);
  let cn;
  t[55] !== J ||
  t[56] !== w ||
  t[57] !== A ||
  t[58] !== k ||
  t[59] !== Re ||
  t[60] !== O ||
  t[61] !== Ie ||
  t[62] !== x ||
  t[63] !== E
    ? ((cn =
        x && E && O && !A && !w
          ? (0, Q.jsx)(_, {
              disabled: J || k || Ie,
              loading: Ie,
              onClick: () => void Re({ cancelRefetch: !1 }),
              children: (0, Q.jsx)(v, {
                id: `workspaceDiscovery.more`,
                defaultMessage: `Load more workspaces`,
                description: `Button below workspace discovery results; loads the next page, including when filtering leaves the current page empty`,
              }),
            })
          : null),
      (t[55] = J),
      (t[56] = w),
      (t[57] = A),
      (t[58] = k),
      (t[59] = Re),
      (t[60] = O),
      (t[61] = Ie),
      (t[62] = x),
      (t[63] = E),
      (t[64] = cn))
    : (cn = t[64]);
  let ln;
  t[65] !== J || t[66] !== X || t[67] !== o || t[68] !== x
    ? ((ln =
        o === `dismissible` && !x
          ? (0, Q.jsx)(_, {
              size: `auth`,
              disabled: J,
              onClick: X,
              children: (0, Q.jsx)(v, {
                id: `workspaceDiscovery.done`,
                defaultMessage: `Done`,
                description: `Close workspace discovery`,
              }),
            })
          : null),
      (t[65] = J),
      (t[66] = X),
      (t[67] = o),
      (t[68] = x),
      (t[69] = ln))
    : (ln = t[69]);
  let un;
  t[70] !== D?.has_more || t[71] !== x || t[72] !== E
    ? ((un =
        E && !x && D?.has_more
          ? (0, Q.jsx)(`p`, {
              className: `text-center text-sm text-secondary`,
              children: (0, Q.jsx)(v, {
                id: `workspaceDiscovery.hidden`,
                defaultMessage: `Some workspaces are not shown. Contact your admin if you don’t see yours`,
                description: `Additional discoverable workspaces are hidden`,
              }),
            })
          : null),
      (t[70] = D?.has_more),
      (t[71] = x),
      (t[72] = E),
      (t[73] = un))
    : (un = t[73]);
  let dn;
  t[74] !== J ||
  t[75] !== Ge?.plan_type ||
  t[76] !== o ||
  t[77] !== a ||
  t[78] !== qe ||
  t[79] !== x ||
  t[80] !== l ||
  t[81] !== N
    ? ((dn = je(N, Xt)
        ? (0, Q.jsxs)(_, {
            color: `secondary`,
            size: x ? `dialogAction` : `auth`,
            disabled: J,
            onClick: (e) => {
              if ((vt(l, Ge?.plan_type), o === `dismissible`)) {
                (a?.(),
                  qe({
                    scope: l,
                    currentPlan: Ye(Ge?.plan_type)?.pricePlan ?? null,
                    defaultTab: `business`,
                    event: e,
                    chatGptContext: {
                      openModalLocation: Xt,
                      checkoutOriginProductExperience: `work`,
                      targetPlan: `team`,
                    },
                    source: `profile_menu`,
                  }));
                return;
              }
              Qe({
                event: e,
                href: Le({
                  openModalLocation: Xt,
                  checkoutOriginProductExperience: `work`,
                  targetPlan: `team`,
                }),
                openTarget: `external-browser`,
                initiator: `open_in_browser_bridge`,
              });
            },
            children: [
              (0, Q.jsx)(ee, {}),
              (0, Q.jsx)(v, {
                id: `workspaceDiscovery.create`,
                defaultMessage: `Create workspace`,
                description: `Create a new ChatGPT Business workspace`,
              }),
            ],
          })
        : null),
      (t[74] = J),
      (t[75] = Ge?.plan_type),
      (t[76] = o),
      (t[77] = a),
      (t[78] = qe),
      (t[79] = x),
      (t[80] = l),
      (t[81] = N),
      (t[82] = dn))
    : (dn = t[82]);
  let fn;
  t[83] !== on ||
  t[84] !== sn ||
  t[85] !== cn ||
  t[86] !== ln ||
  t[87] !== un ||
  t[88] !== dn
    ? ((fn = (0, Q.jsxs)(`div`, {
        className: `my-auto flex w-full max-w-lg shrink-0 flex-col gap-6`,
        children: [on, sn, cn, ln, un, dn],
      })),
      (t[83] = on),
      (t[84] = sn),
      (t[85] = cn),
      (t[86] = ln),
      (t[87] = un),
      (t[88] = dn),
      (t[89] = fn))
    : (fn = t[89]);
  let pn = fn,
    mn = o === `dismissible` && !J,
    hn = !x,
    gn = !x,
    _n = W == null ? `default` : `beacon`,
    vn;
  t[90] !== X || t[91] !== o
    ? ((vn = (e) => {
        !e && o === `dismissible` && X();
      }),
      (t[90] = X),
      (t[91] = o),
      (t[92] = vn))
    : (vn = t[92]);
  let $;
  t[93] !== J || t[94] !== o
    ? (($ = {
        onEscapeKeyDown: (e) => {
          (o === `blocking` || J) && e.preventDefault();
        },
      }),
      (t[93] = J),
      (t[94] = o),
      (t[95] = $))
    : ($ = t[95]);
  let yn;
  t[96] !== pn || t[97] !== x
    ? ((yn = x
        ? (0, Q.jsx)(oe, {
            size: `viewport`,
            className: `select-none`,
            children: pn,
          })
        : (0, Q.jsx)(`div`, {
            className: `flex h-full w-full justify-center overflow-y-auto bg-surface p-6 select-none`,
            children: pn,
          })),
      (t[96] = pn),
      (t[97] = x),
      (t[98] = yn))
    : (yn = t[98]);
  let bn;
  return (
    t[99] !== mn ||
    t[100] !== hn ||
    t[101] !== gn ||
    t[102] !== _n ||
    t[103] !== vn ||
    t[104] !== $ ||
    t[105] !== yn
      ? ((bn = (0, Q.jsx)(ue, {
          open: !0,
          showDialogClose: mn,
          shouldIgnoreClickOutside: !0,
          unstyledContent: hn,
          viewportSized: gn,
          size: _n,
          onOpenChange: vn,
          contentProps: $,
          children: yn,
        })),
        (t[99] = mn),
        (t[100] = hn),
        (t[101] = gn),
        (t[102] = _n),
        (t[103] = vn),
        (t[104] = $),
        (t[105] = yn),
        (t[106] = bn))
      : (bn = t[106]),
    bn
  );
}
function Pt(e) {
  return Object.fromEntries(Object.entries(e).filter(X));
}
function X(e) {
  let [, t] = e;
  return t.status === `joined`;
}
function Ft(e) {
  return e.workspaces.map(It);
}
function It(e) {
  return e.id;
}
function Lt(e) {
  return e.completion === `partial`;
}
function Rt(e) {
  return e.workspaceAccountId;
}
function zt(e) {
  return !e.isDeactivated;
}
function Bt(e) {
  let { workspace: t } = e;
  return i.safePost(`/accounts/{account_id}/invites/request`, {
    parameters: { path: { account_id: t.id } },
    requestBody: { intent: `workspace_membership` },
  });
}
function Vt(e) {
  return e.id;
}
function Ht(e) {
  return { id: e.id, name: e.name };
}
function Ut(e) {
  return { id: e.workspaceAccountId, name: e.workspaceName ?? `` };
}
function Wt(e) {
  return !e.isPersonalWorkspace;
}
function Gt(e) {
  return [e.id, e];
}
function Kt(e) {
  return e.workspaces;
}
function qt(e) {
  return e.completion === `partial`;
}
function Jt(e) {
  return he(e.plan_type);
}
var Yt, Z, Q, Xt;
function Zt() {
  return (Zt = e(() => {
    ((Yt = Ce()),
      C(),
      me(),
      (Z = T()),
      b(),
      S(),
      N(),
      f(),
      Oe(),
      x(),
      we(),
      le(),
      We(),
      Ee(),
      Ge(),
      ae(),
      Re(),
      qe(),
      Fe(),
      h(),
      o(),
      nt(),
      at(),
      I(),
      p(),
      ge(),
      Ve(),
      E(),
      St(),
      L(),
      z(),
      Tt(),
      J(),
      jt(),
      (Q = pe()),
      (Xt = `fullscreen-workspace-switcher`));
  }))();
}
export {
  ft as a,
  dt as c,
  lt as d,
  U as i,
  ct as l,
  Zt as n,
  z as o,
  gt as r,
  pt as s,
  Mt as t,
  L as u,
};
//# sourceMappingURL=workspace-discovery-a1f3cdfe0ae8.js.map
