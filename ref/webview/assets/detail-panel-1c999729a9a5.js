import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Mt as t,
  F3 as n,
  FE as r,
  GJt as i,
  IE as a,
  KJt as o,
  LE as s,
  ME as c,
  Nin as l,
  Oin as u,
  PE as d,
  QMt as f,
  QT as p,
  Qd as m,
  RE as h,
  Rin as g,
  XT as _,
  Xd as v,
  Y5t as y,
  Yd as b,
  ZSt as x,
  Zd as S,
  _7t as C,
  ajt as w,
  cO as T,
  cfn as E,
  cjt as D,
  eln as O,
  f7t as k,
  g7 as A,
  i7t as j,
  iO as M,
  ikt as N,
  k7t as P,
  m7t as F,
  mkt as I,
  sfn as L,
  tO as ee,
  ukt as R,
  vtt as z,
} from "./app-shared-122c56612a72.js";
import {
  Fmn as B,
  Mqt as V,
  Oqt as H,
  Pmn as U,
  Tqt as te,
  jqt as W,
} from "./app-initial-69cd8dbddec5.js";
import { i as ne, r as re } from "./conversation-actions-67f03443bff8.js";
import { n as ie, r as ae, t as oe } from "./task-unread-bf3b72c5aa98.js";
import { n as se, t as ce } from "./run-now-7486b379a10d.js";
import { r as le, t as ue } from "./menu-items-84bd0a34de8f.js";
import {
  a as G,
  i as de,
  n as fe,
  o as pe,
  r as me,
  s as he,
  t as ge,
} from "./update-content-7fa5991c67d7.js";
var K;
function q() {
  return (q = e(() => {
    (k(),
      I(),
      o(),
      D(),
      (K = P(i, (e, { get: t }) => {
        let n = t(R),
          r = t(N);
        return {
          enabled: n.status === `allowed` && r != null,
          queryKey: [`cloud-automations`, `latest-update`, r, e],
          queryFn: ({ signal: t }) =>
            w.safeGet(`/automation/{automation_id}/latest_backing_run`, {
              parameters: {
                path: { automation_id: e },
                query: { include_snapshot: !0 },
              },
              signal: t,
            }),
          refetchOnMount: `always`,
          retry: !1,
          staleTime: 0,
        };
      })));
  }))();
}
function J(
  e,
  t = document.querySelector(`[data-scheduled-tasks-main]`),
  n = `pointerdown`,
) {
  if (!(t instanceof HTMLElement)) return;
  let r = (r) => {
      (n === `click` && r.defaultPrevented) ||
        !(r.target instanceof Element) ||
        !t.contains(r.target) ||
        r.target.closest(
          `[data-automation-card], [data-automation-list], [data-type="unified-composer"], [data-composer-density]`,
        ) ||
        e();
    },
    i = (t) => {
      t.key === `Escape` && !t.defaultPrevented && e();
    },
    a = n === `click` ? document : t;
  return (
    a.addEventListener(n, r),
    document.addEventListener(`keydown`, i),
    () => {
      (a.removeEventListener(n, r), document.removeEventListener(`keydown`, i));
    }
  );
}
function Y() {
  return (Y = e(() => {}))();
}
function _e(e) {
  let t = (0, Z.c)(46),
    {
      item: r,
      relatedActions: a,
      onClose: o,
      onEdit: s,
      onRunNow: u,
      isRunNowPending: d,
      summary: f,
      children: p,
    } = e,
    m = d !== void 0 && d,
    h = F(i),
    { isPending: g } = C(se, r.automation.id),
    _ = m || g,
    v = j(),
    y = (0, Q.useEffectEvent)(o),
    b;
  t[0] === y ? (b = t[1]) : ((b = () => J(y)), (t[0] = y), (t[1] = b));
  let x;
  (t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((x = []), (t[2] = x))
    : (x = t[2]),
    (0, Q.useEffect)(b, x));
  let { automation: S } = r,
    w;
  t[3] === S ? (w = t[4]) : ((w = ee(S)), (t[3] = S), (t[4] = w));
  let { canManage: T } = w,
    E = T && M(S) !== `completed`,
    D;
  t[5] !== S || t[6] !== T
    ? ((D = T && S.executor !== `local` && M(S) !== `completed`),
      (t[5] = S),
      (t[6] = T),
      (t[7] = D))
    : (D = t[7]);
  let O = D,
    k = S.conversation_id,
    A = k != null && r.teamId == null,
    N;
  t[8] !== r || t[9] !== v || t[10] !== h
    ? ((N = () => {
        ne(h, r, v);
      }),
      (t[8] = r),
      (t[9] = v),
      (t[10] = h),
      (t[11] = N))
    : (N = t[11]);
  let P = N,
    I;
  t[12] === S.display_emoji
    ? (I = t[13])
    : ((I = S.display_emoji || (0, $.jsx)(n, {})),
      (t[12] = S.display_emoji),
      (t[13] = I));
  let L;
  t[14] !== S || t[15] !== r || t[16] !== f
    ? ((L = f ?? (0, $.jsx)(me, { item: r, status: M(S) })),
      (t[14] = S),
      (t[15] = r),
      (t[16] = f),
      (t[17] = L))
    : (L = t[17]);
  let R = O ? u : void 0,
    z;
  t[18] !== _ || t[19] !== r || t[20] !== o || t[21] !== R
    ? ((z = (0, $.jsx)(ue, {
        item: r,
        onDeleted: o,
        onRunNow: R,
        isRunNowPending: _,
        source: `editor`,
      })),
      (t[18] = _),
      (t[19] = r),
      (t[20] = o),
      (t[21] = R),
      (t[22] = z))
    : (z = t[22]);
  let B = E ? s : void 0,
    V;
  t[23] !== A || t[24] !== p || t[25] !== P || t[26] !== a
    ? ((V =
        p == null && (a != null || A)
          ? (0, $.jsxs)(`div`, {
              className:
                a == null
                  ? void 0
                  : `ms-2 mb-2 flex flex-wrap items-center justify-end gap-2`,
              children: [
                a,
                A
                  ? (0, $.jsx)(c, {
                      className: a == null ? `ms-2 mb-2 w-fit` : `w-fit`,
                      color: `outlineSurface`,
                      radius: `full`,
                      size: `panelAction`,
                      onClick: P,
                      children: (0, $.jsx)(l, {
                        id: `automations.editor.openChat.button.label`,
                        defaultMessage: `Open chat`,
                        description: `Button in the Scheduled task details panel that opens the task's conversation`,
                      }),
                    })
                  : null,
              ],
            })
          : null),
      (t[23] = A),
      (t[24] = p),
      (t[25] = P),
      (t[26] = a),
      (t[27] = V))
    : (V = t[27]);
  let H;
  t[28] !== A ||
  t[29] !== O ||
  t[30] !== p ||
  t[31] !== k ||
  t[32] !== _ ||
  t[33] !== r ||
  t[34] !== u ||
  t[35] !== P
    ? ((H =
        p ??
        (k == null
          ? (0, $.jsx)(be, { item: r })
          : (0, $.jsx)(ve, {
              item: r,
              isRunNowPending: _,
              onOpenConversation: A ? P : void 0,
              onRunNow: O ? u : void 0,
            }))),
      (t[28] = A),
      (t[29] = O),
      (t[30] = p),
      (t[31] = k),
      (t[32] = _),
      (t[33] = r),
      (t[34] = u),
      (t[35] = P),
      (t[36] = H))
    : (H = t[36]);
  let U;
  return (
    t[37] !== S.title ||
    t[38] !== o ||
    t[39] !== z ||
    t[40] !== B ||
    t[41] !== V ||
    t[42] !== H ||
    t[43] !== I ||
    t[44] !== L
      ? ((U = (0, $.jsx)(X, {
          title: S.title,
          icon: I,
          summary: L,
          actions: z,
          onEdit: B,
          footer: V,
          onClose: o,
          children: H,
        })),
        (t[37] = S.title),
        (t[38] = o),
        (t[39] = z),
        (t[40] = B),
        (t[41] = V),
        (t[42] = H),
        (t[43] = I),
        (t[44] = L),
        (t[45] = U))
      : (U = t[45]),
    U
  );
}
function X(e) {
  let t = (0, Z.c)(29),
    {
      title: n,
      icon: r,
      summary: i,
      actions: a,
      onEdit: o,
      onClose: s,
      footer: l,
      children: u,
    } = e,
    d = g(),
    f;
  t[0] === d
    ? (f = t[1])
    : ((f = d.formatMessage({
        id: `automations.editor.editTask`,
        defaultMessage: `Edit task`,
        description: `Accessible label for the pencil button in the Scheduled task details panel that opens the task editor`,
      })),
      (t[0] = d),
      (t[1] = f));
  let p = f,
    m;
  t[2] !== p || t[3] !== o
    ? ((m =
        o == null
          ? null
          : (0, $.jsx)(_, {
              tooltipContent: p,
              children: (0, $.jsx)(c, {
                "aria-label": p,
                color: `ghost`,
                size: `toolbar`,
                uniform: !0,
                onClick: o,
                children: (0, $.jsx)(A, {}),
              }),
            })),
      (t[2] = p),
      (t[3] = o),
      (t[4] = m))
    : (m = t[4]);
  let h;
  t[5] !== a || t[6] !== m
    ? ((h = (0, $.jsxs)($.Fragment, { children: [a, m] })),
      (t[5] = a),
      (t[6] = m),
      (t[7] = h))
    : (h = t[7]);
  let v;
  t[8] === d
    ? (v = t[9])
    : ((v = d.formatMessage({
        id: `automations.scheduled.detail.close`,
        defaultMessage: `Close task details`,
        description: `Accessible label to close the scheduled task details panel`,
      })),
      (t[8] = d),
      (t[9] = v));
  let y;
  t[10] === r
    ? (y = t[11])
    : ((y = (0, $.jsx)(`span`, {
        className: `flex size-8 shrink-0 items-center justify-center select-none`,
        "aria-hidden": !0,
        children: r,
      })),
      (t[10] = r),
      (t[11] = y));
  let b;
  t[12] === n
    ? (b = t[13])
    : ((b = (0, $.jsx)(`h2`, {
        className: `text-lg leading-7 font-medium break-words text-default select-text`,
        children: n,
      })),
      (t[12] = n),
      (t[13] = b));
  let x;
  t[14] === i
    ? (x = t[15])
    : ((x = (0, $.jsx)(`div`, {
        className: `text-sm leading-5 text-tertiary select-none`,
        children: i,
      })),
      (t[14] = i),
      (t[15] = x));
  let S;
  t[16] !== b || t[17] !== x
    ? ((S = (0, $.jsxs)(`div`, { className: `min-w-0`, children: [b, x] })),
      (t[16] = b),
      (t[17] = x),
      (t[18] = S))
    : (S = t[18]);
  let C;
  t[19] !== y || t[20] !== S
    ? ((C = (0, $.jsxs)(`div`, {
        className: `flex min-w-0 items-center gap-3`,
        children: [y, S],
      })),
      (t[19] = y),
      (t[20] = S),
      (t[21] = C))
    : (C = t[21]);
  let w;
  return (
    t[22] !== u ||
    t[23] !== l ||
    t[24] !== s ||
    t[25] !== h ||
    t[26] !== v ||
    t[27] !== C
      ? ((w = (0, $.jsx)(te, {
          variant: `summary`,
          actions: h,
          closeLabel: v,
          footer: l,
          leading: C,
          onClose: s,
          children: u,
        })),
        (t[22] = u),
        (t[23] = l),
        (t[24] = s),
        (t[25] = h),
        (t[26] = v),
        (t[27] = C),
        (t[28] = w))
      : (w = t[28]),
    w
  );
}
function ve(e) {
  let n = (0, Z.c)(51),
    { item: a, isRunNowPending: o, onOpenConversation: s, onRunNow: u } = e,
    d = F(i),
    f = C(t, `3092648596`),
    { data: p, isPending: m, isError: h, refetch: g } = C(K, a.automation.id),
    _ = p != null && `latest_update` in p ? p.latest_update : p,
    v = p != null && `last_backing_run` in p ? p.last_backing_run : null,
    y = _?.metadata.automation_requires_user_action === !0,
    b;
  n[0] !== h || n[1] !== y || n[2] !== _
    ? ((b = !h && _ != null && (y || (!!_.content_text && !x(_.content_text)))),
      (n[0] = h),
      (n[1] = y),
      (n[2] = _),
      (n[3] = b))
    : (b = n[3]);
  let S = b,
    w;
  n[4] === a ? (w = n[5]) : ((w = oe(a)), (n[4] = a), (n[5] = w));
  let T = w,
    E;
  n[6] !== a || n[7] !== d
    ? ((E = () => {
        ae(d, a).catch(ye);
      }),
      (n[6] = a),
      (n[7] = d),
      (n[8] = E))
    : (E = n[8]);
  let D = (0, Q.useEffectEvent)(E),
    O;
  n[9] !== S || n[10] !== D || n[11] !== d || n[12] !== T
    ? ((O = () => {
        if (!S || T == null) return;
        let e = !1;
        return d.watch((t) => {
          let { get: n } = t;
          if (n(B, T) === !0) {
            if (e) return;
            e = !0;
          }
          D();
        });
      }),
      (n[9] = S),
      (n[10] = D),
      (n[11] = d),
      (n[12] = T),
      (n[13] = O))
    : (O = n[13]);
  let k = _?.id,
    A;
  (n[14] !== S || n[15] !== d || n[16] !== T || n[17] !== k
    ? ((A = [S, d, T, k]),
      (n[14] = S),
      (n[15] = d),
      (n[16] = T),
      (n[17] = k),
      (n[18] = A))
    : (A = n[18]),
    (0, Q.useEffect)(O, A));
  let j =
    v?.status === `failed` ||
    _?.metadata.automation_last_backing_run_failed === !0;
  if (m) {
    let e;
    n[19] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(r, {})), (n[19] = e))
      : (e = n[19]);
    let t;
    return (
      n[20] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((t = (0, $.jsxs)(`div`, {
            className: `flex flex-1 items-center justify-center`,
            role: `status`,
            children: [
              e,
              (0, $.jsx)(`span`, {
                className: `sr-only`,
                children: (0, $.jsx)(l, {
                  id: `automations.editor.latestUpdate.loading`,
                  defaultMessage: `Loading latest update`,
                  description: `Screen-reader status while the Scheduled task's latest update loads`,
                }),
              }),
            ],
          })),
          (n[20] = t))
        : (t = n[20]),
      t
    );
  }
  if (h) {
    let e;
    n[21] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(l, {
          id: `automations.editor.latestUpdate.loadError`,
          defaultMessage: `Couldn’t load the latest update`,
          description: `Error state in Scheduled task details when the latest update request fails`,
        })),
        (n[21] = e))
      : (e = n[21]);
    let t;
    n[22] === g
      ? (t = n[23])
      : ((t = () => void g()), (n[22] = g), (n[23] = t));
    let r;
    n[24] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((r = (0, $.jsx)(l, {
          id: `automations.editor.latestUpdate.retryLoad`,
          defaultMessage: `Try again`,
          description: `Button to retry loading a Scheduled task's latest update`,
        })),
        (n[24] = r))
      : (r = n[24]);
    let i;
    return (
      n[25] === t
        ? (i = n[26])
        : ((i = (0, $.jsx)(W, {
            className: `flex-1 select-none`,
            title: e,
            actions: (0, $.jsx)(c, {
              color: `outline`,
              onClick: t,
              children: r,
            }),
          })),
          (n[25] = t),
          (n[26] = i)),
      i
    );
  }
  if (!S || _ == null) {
    let e;
    return (
      n[27] !== o || n[28] !== a || n[29] !== j || n[30] !== u
        ? ((e = (0, $.jsx)(be, {
            item: a,
            lastRunFailed: j,
            onRunNow: u,
            isRunNowPending: o,
          })),
          (n[27] = o),
          (n[28] = a),
          (n[29] = j),
          (n[30] = u),
          (n[31] = e))
        : (e = n[31]),
      e
    );
  }
  let M;
  n[32] === _.created_at
    ? (M = n[33])
    : ((M = (0, $.jsx)(`p`, {
        className: `text-sm text-secondary select-none`,
        children: (0, $.jsx)(pe, { value: _.created_at }),
      })),
      (n[32] = _.created_at),
      (n[33] = M));
  let N;
  n[34] !== a.automation.conversation_id ||
  n[35] !== y ||
  n[36] !== s ||
  n[37] !== f ||
  n[38] !== _
    ? ((N = y
        ? (0, $.jsxs)(`div`, {
            className: `flex flex-col gap-3`,
            children: [
              (0, $.jsx)(`p`, {
                "aria-live": `polite`,
                role: `status`,
                className: `text-sm leading-5 text-default select-none`,
                children: f
                  ? (0, $.jsx)(l, {
                      id: `automations.routines.latestUpdate.attention.message`,
                      defaultMessage: `This routine needs your attention`,
                      description: `Status in the Routines details drawer when a routine cannot continue until the user approves an action, connects an app, or responds`,
                    })
                  : (0, $.jsx)(l, {
                      id: `automations.editor.latestUpdate.taskNeedsAttention`,
                      defaultMessage: `This task needs your attention`,
                      description: `Shown in Scheduled task details when a task needs the user's input or approval; hidden task content is not displayed`,
                    }),
              }),
              s == null
                ? null
                : (0, $.jsx)(c, {
                    className: `w-full`,
                    color: `primary`,
                    onClick: s,
                    children: (0, $.jsx)(l, {
                      id: `automations.editor.latestUpdate.attentionFollowUp`,
                      defaultMessage: `Follow-up`,
                      description: `Button that opens a Scheduled task's chat so the user can provide required input or approval`,
                    }),
                  }),
            ],
          })
        : (0, $.jsx)(ge, {
            conversationId: a.automation.conversation_id ?? ``,
            update: _,
          })),
      (n[34] = a.automation.conversation_id),
      (n[35] = y),
      (n[36] = s),
      (n[37] = f),
      (n[38] = _),
      (n[39] = N))
    : (N = n[39]);
  let P;
  n[40] !== o ||
  n[41] !== a.automation ||
  n[42] !== j ||
  n[43] !== y ||
  n[44] !== u ||
  n[45] !== _.metadata
    ? ((P =
        j && !y
          ? (0, $.jsx)(xe, { onRunNow: u, isRunNowPending: o })
          : (0, $.jsx)(G, {
              automation: a.automation,
              footer: !0,
              showLastRun:
                _.metadata.automation_latest_update_is_from_latest_run !== !0,
            })),
      (n[40] = o),
      (n[41] = a.automation),
      (n[42] = j),
      (n[43] = y),
      (n[44] = u),
      (n[45] = _.metadata),
      (n[46] = P))
    : (P = n[46]);
  let I;
  return (
    n[47] !== M || n[48] !== N || n[49] !== P
      ? ((I = (0, $.jsxs)(`section`, {
          className: `flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto px-6 pt-4 pb-24`,
          children: [M, N, P],
        })),
        (n[47] = M),
        (n[48] = N),
        (n[49] = P),
        (n[50] = I))
      : (I = n[50]),
    I
  );
}
function ye() {}
function be(e) {
  let t = (0, Z.c)(17),
    { item: n, lastRunFailed: r, onRunNow: i, isRunNowPending: a } = e,
    o = r !== void 0 && r,
    u = a !== void 0 && a,
    d = o ? b : S,
    f = o ? `text-warning` : `text-secondary`,
    p;
  t[0] !== d || t[1] !== f
    ? ((p = (0, $.jsx)(s, { asset: d, className: f })),
      (t[0] = d),
      (t[1] = f),
      (t[2] = p))
    : (p = t[2]);
  let m;
  t[3] === o
    ? (m = t[4])
    : ((m = o
        ? (0, $.jsx)(`span`, {
            "aria-live": `polite`,
            role: `status`,
            children: (0, $.jsx)(l, {
              id: `automations.editor.latestUpdate.lastRunFailed`,
              defaultMessage: `Last run failed`,
              description: `Status in Scheduled task details when the last task run failed`,
            }),
          })
        : (0, $.jsx)(l, {
            id: `automations.editor.latestUpdate.emptyState.title`,
            defaultMessage: `No updates available`,
            description: `Empty state in Scheduled task details before a task produces a visible update`,
          })),
      (t[3] = o),
      (t[4] = m));
  let h;
  t[5] !== n.automation || t[6] !== o
    ? ((h = (0, $.jsx)(G, { automation: n.automation, lastRunFailed: o })),
      (t[5] = n.automation),
      (t[6] = o),
      (t[7] = h))
    : (h = t[7]);
  let g;
  t[8] !== u || t[9] !== o || t[10] !== i
    ? ((g =
        o && i != null
          ? (0, $.jsx)(c, {
              color: `outline`,
              disabled: u,
              loading: u,
              onClick: i,
              children: (0, $.jsx)(l, {
                id: `automations.editor.latestUpdate.retry`,
                defaultMessage: `Retry`,
                description: `Button to run a Scheduled task again after its last run failed`,
              }),
            })
          : void 0),
      (t[8] = u),
      (t[9] = o),
      (t[10] = i),
      (t[11] = g))
    : (g = t[11]);
  let _;
  return (
    t[12] !== p || t[13] !== m || t[14] !== h || t[15] !== g
      ? ((_ = (0, $.jsx)(W, {
          className: `flex-1 select-none`,
          illustration: p,
          title: m,
          description: h,
          actions: g,
        })),
        (t[12] = p),
        (t[13] = m),
        (t[14] = h),
        (t[15] = g),
        (t[16] = _))
      : (_ = t[16]),
    _
  );
}
function xe(e) {
  let t = (0, Z.c)(6),
    { onRunNow: n, isRunNowPending: r } = e,
    i;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((i = (0, $.jsx)(`p`, {
        "aria-live": `polite`,
        role: `status`,
        className: `text-sm text-warning`,
        children: (0, $.jsx)(l, {
          id: `automations.editor.latestUpdate.lastRunFailed`,
          defaultMessage: `Last run failed`,
          description: `Status in Scheduled task details when the last task run failed`,
        }),
      })),
      (t[0] = i))
    : (i = t[0]);
  let a;
  t[1] !== r || t[2] !== n
    ? ((a =
        n == null
          ? null
          : (0, $.jsx)(c, {
              color: `outline`,
              disabled: r,
              loading: r,
              onClick: n,
              children: (0, $.jsx)(l, {
                id: `automations.editor.latestUpdate.retry`,
                defaultMessage: `Retry`,
                description: `Button to run a Scheduled task again after its last run failed`,
              }),
            })),
      (t[1] = r),
      (t[2] = n),
      (t[3] = a))
    : (a = t[3]);
  let o;
  return (
    t[4] === a
      ? (o = t[5])
      : ((o = (0, $.jsxs)(`div`, {
          className: `flex items-center justify-between gap-3 border-t border-default pt-4 select-none`,
          children: [i, a],
        })),
        (t[4] = a),
        (t[5] = o)),
    o
  );
}
var Z, Q, $;
function Se() {
  return (Se = e(() => {
    ((Z = L()),
      m(),
      v(),
      k(),
      (Q = E()),
      u(),
      y(),
      H(),
      d(),
      h(),
      z(),
      V(),
      a(),
      p(),
      o(),
      U(),
      f(),
      T(),
      re(),
      q(),
      le(),
      ce(),
      he(),
      de(),
      ie(),
      fe(),
      ($ = O()));
  }))();
}
export { J as a, Y as i, X as n, Se as r, _e as t };
//# sourceMappingURL=detail-panel-1c999729a9a5.js.map
