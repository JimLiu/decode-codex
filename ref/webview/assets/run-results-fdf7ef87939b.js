import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  FE as n,
  FLt as r,
  GJt as i,
  I1t as a,
  IE as o,
  ILt as s,
  KJt as c,
  ME as l,
  Nin as u,
  Oin as d,
  PE as f,
  Q4 as p,
  Rin as m,
  Y5t as h,
  ZSt as g,
  _7t as _,
  _D as v,
  cO as y,
  cfn as b,
  dDt as x,
  eln as S,
  f7t as C,
  gD as w,
  i7t as T,
  iO as E,
  ikt as D,
  jjt as O,
  kjt as ee,
  m7t as te,
  mkt as k,
  pDt as A,
  sfn as j,
  vYt as M,
  vtt as N,
  y7t as P,
} from "./app-shared-122c56612a72.js";
import {
  G2t as F,
  Hpt as I,
  Mqt as L,
  Vpt as R,
  jqt as z,
  q2t as B,
  twn as V,
} from "./app-initial-69cd8dbddec5.js";
import { ch as H, sh as ne } from "./app-primary-1a9a7a89414a.js";
import { n as U, r as W } from "./task-unread-bf3b72c5aa98.js";
import {
  a as re,
  i as G,
  n as K,
  t as q,
} from "./run-results-state-f49e31f911c5.js";
import { n as J, t as ie } from "./load-performance-c5f3139cfe14.js";
import { a as ae, t as oe } from "./timestamps-85bd12c0e1b2.js";
import {
  i as se,
  n as ce,
  o as le,
  r as ue,
  s as de,
  t as fe,
} from "./update-content-7fa5991c67d7.js";
import {
  n as pe,
  t as me,
} from "./collapsible-user-message-content-aa312a76b878.js";
function he(e) {
  let t = (0, Z.c)(3),
    { item: n, relatedActions: r } = e,
    i;
  return (
    t[0] !== n || t[1] !== r
      ? ((i = (0, $.jsxs)(`div`, {
          className: `flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto px-4 py-6`,
          children: [
            (0, $.jsx)(`div`, {
              className: `px-3`,
              children: (0, $.jsx)(_e, {
                item: n,
                runId: null,
                relatedActions: r,
              }),
            }),
            (0, $.jsx)(xe, { item: n, relatedActions: r }),
          ],
        })),
        (t[0] = n),
        (t[1] = r),
        (t[2] = i))
      : (i = t[2]),
    i
  );
}
function ge(e) {
  let t = (0, Z.c)(8),
    { item: n } = e,
    r;
  t[0] === n.automation.id
    ? (r = t[1])
    : ((r = { automationId: n.automation.id, runId: null }),
      (t[0] = n.automation.id),
      (t[1] = r));
  let { data: i } = _(G, r),
    a;
  i?.last_run?.status === `in_progress` &&
    (a = i.last_run.chat_ref == null ? `starting` : `running`);
  let o;
  t[2] === n.automation
    ? (o = t[3])
    : ((o = E(n.automation)), (t[2] = n.automation), (t[3] = o));
  let s;
  return (
    t[4] !== n || t[5] !== a || t[6] !== o
      ? ((s = (0, $.jsx)(`span`, {
          role: `status`,
          children: (0, $.jsx)(ue, { item: n, status: o, runPhase: a }),
        })),
        (t[4] = n),
        (t[5] = a),
        (t[6] = o),
        (t[7] = s))
      : (s = t[7]),
    s
  );
}
function _e(e) {
  let t = (0, Z.c)(71),
    { item: n, relatedActions: r, runId: a } = e,
    o = te(i),
    s;
  t[0] !== n.automation.id || t[1] !== a
    ? ((s = { automationId: n.automation.id, runId: a }),
      (t[0] = n.automation.id),
      (t[1] = a),
      (t[2] = s))
    : (s = t[2]);
  let {
      data: c,
      isPending: l,
      isFetching: d,
      isError: f,
      error: p,
      refetch: m,
    } = _(G, s),
    h;
  t[3] !== c || t[4] !== f || t[5] !== n || t[6] !== a || t[7] !== o
    ? ((h = () => {
        if (c == null || f) return;
        let e = c.latest_update,
          t = [e?.run, c.last_run?.id === e?.run.id ? null : c.last_run];
        for (let e of t) e?.is_unread && K(o, n.automation.id, e).catch(ye);
        a == null &&
          n.teamId == null &&
          e?.latest_update != null &&
          e.run.id === c.last_run?.id &&
          W(o, n).catch(ve);
      }),
      (t[3] = c),
      (t[4] = f),
      (t[5] = n),
      (t[6] = a),
      (t[7] = o),
      (t[8] = h))
    : (h = t[8]);
  let v = (0, Q.useEffectEvent)(h),
    y;
  t[9] === v
    ? (y = t[10])
    : ((y = () => {
        v();
      }),
      (t[9] = v),
      (t[10] = y));
  let b;
  if (
    (t[11] !== c || t[12] !== f
      ? ((b = [c, f]), (t[11] = c), (t[12] = f), (t[13] = b))
      : (b = t[13]),
    (0, Q.useEffect)(y, b),
    c == null || (p instanceof ee && [401, 403, 404, 410].includes(p.status)))
  ) {
    let e;
    t[14] === m
      ? (e = t[15])
      : ((e = () => void m()), (t[14] = m), (t[15] = e));
    let n;
    t[16] !== d || t[17] !== l || t[18] !== e
      ? ((n = (0, $.jsx)(Y, { pending: l, loading: d, onRetry: e })),
        (t[16] = d),
        (t[17] = l),
        (t[18] = e),
        (t[19] = n))
      : (n = t[19]);
    let i;
    t[20] === r
      ? (i = t[21])
      : ((i = (0, $.jsx)(be, { relatedActions: r, chatRef: null })),
        (t[20] = r),
        (t[21] = i));
    let a;
    return (
      t[22] !== n || t[23] !== i
        ? ((a = (0, $.jsxs)($.Fragment, { children: [n, i] })),
          (t[22] = n),
          (t[23] = i),
          (t[24] = a))
        : (a = t[24]),
      a
    );
  }
  let x = c.latest_update,
    S = c.last_run ?? x?.run,
    C = x != null && S?.id === x.run.id ? x.latest_update : null,
    w;
  t[25] !== S?.chat_ref ||
  t[26] !== n.automation.conversation_id ||
  t[27] !== n.teamId ||
  t[28] !== a
    ? ((w =
        S?.chat_ref ??
        (a == null && n.teamId == null && n.automation.conversation_id
          ? { type: `chatgpt`, id: n.automation.conversation_id }
          : null)),
      (t[25] = S?.chat_ref),
      (t[26] = n.automation.conversation_id),
      (t[27] = n.teamId),
      (t[28] = a),
      (t[29] = w))
    : (w = t[29]);
  let T = w,
    E = C?.metadata.automation_requires_user_action === !0,
    D;
  t[30] === C
    ? (D = t[31])
    : ((D = C != null && !g(C.content_text)), (t[30] = C), (t[31] = D));
  let O = D,
    k;
  t[32] !== O || t[33] !== x || t[34] !== C
    ? ((k =
        O && x != null
          ? (0, $.jsx)(fe, { conversationId: x.run.id, update: C })
          : null),
      (t[32] = O),
      (t[33] = x),
      (t[34] = C),
      (t[35] = k))
    : (k = t[35]);
  let A = k,
    j;
  t[36] !== O || t[37] !== a || t[38] !== C || t[39] !== A
    ? ((j =
        a == null && O
          ? (0, $.jsx)(me, {
              collapsedLineCount: 9,
              collapseIndicator: `fade`,
              text: C.content_text,
              children: A,
            })
          : A),
      (t[36] = O),
      (t[37] = a),
      (t[38] = C),
      (t[39] = A),
      (t[40] = j))
    : (j = t[40]);
  let M = j,
    N;
  t[41] !== c.last_run?.id || t[42] !== S?.id
    ? ((N =
        S?.id === c.last_run?.id
          ? (0, $.jsx)(u, {
              id: `automations.runs.lastRun`,
              defaultMessage: `Last run`,
              description: `Heading above the latest scheduled task run response`,
            })
          : (0, $.jsx)(u, {
              id: `automations.runs.latest`,
              defaultMessage: `Latest update`,
              description: `Heading above the latest available scheduled task response when the most recent run has no response`,
            })),
      (t[41] = c.last_run?.id),
      (t[42] = S?.id),
      (t[43] = N))
    : (N = t[43]);
  let P = N,
    F;
  t[44] !== c.last_run ||
  t[45] !== S ||
  t[46] !== O ||
  t[47] !== E ||
  t[48] !== M ||
  t[49] !== P ||
  t[50] !== x?.run ||
  t[51] !== a ||
  t[52] !== C
    ? ((F =
        S == null
          ? null
          : (0, $.jsxs)($.Fragment, {
              children: [
                (0, $.jsxs)(`p`, {
                  className: `flex items-center justify-between gap-3 text-sm text-secondary select-none`,
                  children: [
                    a == null ? (0, $.jsx)(`span`, { children: P }) : null,
                    (0, $.jsx)(`span`, {
                      className: `shrink-0`,
                      children: (0, $.jsx)(le, {
                        value: C?.created_at ?? S.started_at,
                      }),
                    }),
                  ],
                }),
                E
                  ? (0, $.jsx)(`p`, {
                      role: `status`,
                      className: `text-sm text-default select-none`,
                      children: (0, $.jsx)(u, {
                        id: `automations.runs.attention`,
                        defaultMessage: `This task needs your attention`,
                        description: `A task result needs approval or input; private task content stays hidden`,
                      }),
                    })
                  : null,
                E ? null : M,
                !E && !O && S != null
                  ? (0, $.jsx)(`p`, {
                      role: `status`,
                      className: `text-sm text-secondary select-none`,
                      children: (0, $.jsx)(X, { run: S }),
                    })
                  : null,
                c.last_run != null &&
                C != null &&
                c.last_run.id === x?.run.id &&
                c.last_run.status === `failed`
                  ? (0, $.jsx)(`p`, {
                      role: `status`,
                      className: `border-t border-default pt-4 text-sm text-secondary select-none`,
                      children: (0, $.jsx)(X, { run: c.last_run }),
                    })
                  : null,
              ],
            })),
      (t[44] = c.last_run),
      (t[45] = S),
      (t[46] = O),
      (t[47] = E),
      (t[48] = M),
      (t[49] = P),
      (t[50] = x?.run),
      (t[51] = a),
      (t[52] = C),
      (t[53] = F))
    : (F = t[53]);
  let I;
  t[54] !== S || t[55] !== f
    ? ((I =
        S == null && !f
          ? (0, $.jsx)(`p`, {
              role: `status`,
              className: `text-sm text-secondary select-none`,
              children: (0, $.jsx)(u, {
                id: `automations.runs.empty`,
                defaultMessage: `No runs yet`,
                description: `Empty state for a scheduled task that has never run`,
              }),
            })
          : null),
      (t[54] = S),
      (t[55] = f),
      (t[56] = I))
    : (I = t[56]);
  let L;
  t[57] !== f || t[58] !== d || t[59] !== m
    ? ((L = f
        ? (0, $.jsx)(Y, { pending: !1, loading: d, onRetry: () => void m() })
        : null),
      (t[57] = f),
      (t[58] = d),
      (t[59] = m),
      (t[60] = L))
    : (L = t[60]);
  let R;
  t[61] !== F || t[62] !== I || t[63] !== L
    ? ((R = (0, $.jsxs)(`section`, {
        className: `flex min-w-0 flex-col gap-2`,
        children: [F, I, L],
      })),
      (t[61] = F),
      (t[62] = I),
      (t[63] = L),
      (t[64] = R))
    : (R = t[64]);
  let z;
  t[65] !== T || t[66] !== r
    ? ((z = (0, $.jsx)(be, { relatedActions: r, chatRef: T })),
      (t[65] = T),
      (t[66] = r),
      (t[67] = z))
    : (z = t[67]);
  let B;
  return (
    t[68] !== R || t[69] !== z
      ? ((B = (0, $.jsxs)($.Fragment, { children: [R, z] })),
        (t[68] = R),
        (t[69] = z),
        (t[70] = B))
      : (B = t[70]),
    B
  );
}
function ve() {}
function ye() {}
function be(e) {
  let t = (0, Z.c)(8),
    { relatedActions: n, chatRef: r } = e,
    i = T(),
    o = I();
  if (r == null && n == null) return null;
  let s = n == null ? void 0 : `flex flex-wrap items-center gap-2`,
    c;
  t[0] !== r || t[1] !== i || t[2] !== o
    ? ((c =
        r == null
          ? null
          : (0, $.jsxs)(l, {
              className: `w-fit`,
              color: `ghostTertiary`,
              size: `inline`,
              onClick: () => {
                r.type === `codex`
                  ? o(r.id, a, { threadAccess: `shared` })
                  : i(x(r.id));
              },
              children: [
                (0, $.jsx)(u, {
                  id: `automations.editor.openChat.button.label`,
                  defaultMessage: `Open chat`,
                  description: `Button in the Scheduled task details panel that opens the task's conversation`,
                }),
                (0, $.jsx)(p, {}),
              ],
            })),
      (t[0] = r),
      (t[1] = i),
      (t[2] = o),
      (t[3] = c))
    : (c = t[3]);
  let d;
  return (
    t[4] !== n || t[5] !== s || t[6] !== c
      ? ((d = (0, $.jsx)(`div`, {
          className: `mt-2 text-sm`,
          children: (0, $.jsxs)(`div`, { className: s, children: [n, c] }),
        })),
        (t[4] = n),
        (t[5] = s),
        (t[6] = c),
        (t[7] = d))
      : (d = t[7]),
    d
  );
}
function Y(e) {
  let t = (0, Z.c)(4),
    { pending: r, loading: i, onRetry: a } = e,
    o;
  return (
    t[0] !== i || t[1] !== a || t[2] !== r
      ? ((o = r
          ? (0, $.jsxs)(`div`, {
              className: `flex flex-1 items-center justify-center`,
              role: `status`,
              children: [
                (0, $.jsx)(n, {}),
                (0, $.jsx)(`span`, {
                  className: `sr-only`,
                  children: (0, $.jsx)(u, {
                    id: `automations.runs.loading`,
                    defaultMessage: `Loading task results`,
                    description: `Loading announcement for scheduled task results`,
                  }),
                }),
              ],
            })
          : (0, $.jsx)(z, {
              className: `flex-1 select-none`,
              title: (0, $.jsx)(u, {
                id: `automations.runs.error`,
                defaultMessage: `Couldn’t load task results`,
                description: `Error loading scheduled task results or a history page`,
              }),
              actions: (0, $.jsx)(l, {
                color: `outline`,
                loading: i,
                onClick: a,
                children: (0, $.jsx)(u, {
                  id: `automations.runs.retry`,
                  defaultMessage: `Try again`,
                  description: `Retry loading scheduled task results`,
                }),
              }),
            })),
        (t[0] = i),
        (t[1] = a),
        (t[2] = r),
        (t[3] = o))
      : (o = t[3]),
    o
  );
}
function X(e) {
  let t = (0, Z.c)(3),
    { run: n } = e;
  if (n.status === `in_progress` && n.chat_ref == null) {
    let e;
    return (
      t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)(u, { ...w.startingRun })), (t[0] = e))
        : (e = t[0]),
      e
    );
  }
  let r;
  return (
    t[1] === n.status
      ? (r = t[2])
      : ((r = (0, $.jsx)(u, {
          id: `automations.runs.status`,
          defaultMessage: `{status, select, in_progress {Running now} failed {Run failed} no_update {No update from this run} other {Run completed}}`,
          description: `Execution status of a scheduled task run, also used when a run has no text summary`,
          values: { status: n.status },
        })),
        (t[1] = n.status),
        (t[2] = r)),
    r
  );
}
function xe(e) {
  let t = (0, Z.c)(68),
    { item: n, relatedActions: r } = e,
    a = te(i),
    o = P(D),
    c = n.automation.id,
    d = m(),
    f = (0, Q.useId)(),
    [p, h] = (0, Q.useState)(null),
    v = B(),
    y;
  t[0] === c
    ? (y = t[1])
    : ((y = { automationId: c, runId: null }), (t[0] = c), (t[1] = y));
  let { data: b } = _(G, y),
    {
      data: x,
      isPending: S,
      isFetching: C,
      fetchStatus: w,
      isError: T,
      error: E,
      refetch: O,
      fetchNextPage: k,
      hasNextPage: A,
      isFetchingNextPage: j,
      isFetchNextPageError: M,
    } = _(re, c),
    N;
  t[2] !== c || t[3] !== a
    ? ((N = (e) => {
        a.queryClient.prefetchQuery(
          a.query.getOptions(G, { automationId: c, runId: e }),
        );
      }),
      (t[2] = c),
      (t[3] = a),
      (t[4] = N))
    : (N = t[4]);
  let F = N,
    I = b?.last_run?.id ?? b?.latest_update?.run.id,
    L,
    R,
    z,
    V,
    H;
  if (
    t[5] !== o ||
    t[6] !== c ||
    t[7] !== x?.pages ||
    t[8] !== I ||
    t[9] !== E ||
    t[10] !== p ||
    t[11] !== w ||
    t[12] !== A ||
    t[13] !== f ||
    t[14] !== d ||
    t[15] !== T ||
    t[16] !== C ||
    t[17] !== S ||
    t[18] !== n ||
    t[19] !== v ||
    t[20] !== F ||
    t[21] !== O ||
    t[22] !== r
  ) {
    H = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      let e = x?.pages.flatMap(Se).filter((e) => e.id !== I),
        i =
          e == null ||
          (E instanceof ee && [401, 403, 404, 410].includes(E.status)),
        a;
      t[28] !== o || t[29] !== c
        ? ((a = JSON.stringify([o, c])), (t[28] = o), (t[29] = c), (t[30] = a))
        : (a = t[30]);
      let m = !i && (e.length > 0 || (!A && !T)),
        _ = T && w === `idle`,
        y;
      if (
        (t[31] !== a || t[32] !== m || t[33] !== _
          ? ((y = (0, $.jsx)(
              ie,
              { name: `scheduled_history_load`, ready: m, failed: _ },
              a,
            )),
            (t[31] = a),
            (t[32] = m),
            (t[33] = _),
            (t[34] = y))
          : (y = t[34]),
        (L = y),
        i)
      ) {
        let e;
        t[35] === O
          ? (e = t[36])
          : ((e = () => void O()), (t[35] = O), (t[36] = e));
        let n;
        t[37] !== C || t[38] !== S || t[39] !== e
          ? ((n = (0, $.jsx)(Y, { pending: S, loading: C, onRetry: e })),
            (t[37] = C),
            (t[38] = S),
            (t[39] = e),
            (t[40] = n))
          : (n = t[40]);
        let r;
        (t[41] !== L || t[42] !== n
          ? ((r = (0, $.jsxs)($.Fragment, { children: [L, n] })),
            (t[41] = L),
            (t[42] = n),
            (t[43] = r))
          : (r = t[43]),
          (H = r));
        break bb0;
      }
      let b;
      t[44] !== d || t[45] !== v
        ? ((b = (e) => {
            let t = new Date(e.started_at),
              n = oe(v, t);
            return n <= 0
              ? `today`
              : n === 1
                ? `yesterday`
                : n <= 7
                  ? `lastWeek`
                  : d.formatDate(t, { month: `long`, year: `numeric` });
          }),
          (t[44] = d),
          (t[45] = v),
          (t[46] = b))
        : (b = t[46]);
      let D = (0, Ce.default)(e, b);
      ((R = `flex min-w-0 flex-col gap-4 border-t border-default pt-6`),
        t[47] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((z = (0, $.jsx)(`h3`, {
              className: `px-3 text-sm font-medium text-secondary select-none`,
              children: (0, $.jsx)(u, {
                id: `automations.runs.previous`,
                defaultMessage: `Previous runs`,
                description: `Heading above earlier scheduled task runs`,
              }),
            })),
            (t[47] = z))
          : (z = t[47]),
        (V =
          e.length === 0
            ? (0, $.jsx)(`p`, {
                className: `px-3 text-sm text-secondary select-none`,
                children: (0, $.jsx)(u, {
                  id: `automations.runs.noPrevious`,
                  defaultMessage: `No previous runs`,
                  description: `Empty scheduled task history below its latest run`,
                }),
              })
            : Object.entries(D).map((e) => {
                let [t, i] = e;
                return (0, $.jsxs)(
                  `section`,
                  {
                    className: `flex flex-col gap-2`,
                    children: [
                      (0, $.jsx)(`h4`, {
                        className: `px-3 text-xs font-medium text-secondary select-none`,
                        children: (0, $.jsx)(u, {
                          id: `automations.runs.dateGroup`,
                          defaultMessage: `{group, select, today {Today} yesterday {Yesterday} lastWeek {Last 7 days} other {{month}}}`,
                          description: `Date group in scheduled task run history; month is a localized month and year for older runs`,
                          values: { group: t, month: t },
                        }),
                      }),
                      i.map((e) =>
                        (0, $.jsxs)(
                          Q.Fragment,
                          {
                            children: [
                              (0, $.jsx)(l, {
                                id: f + `-` + e.id + `-button`,
                                className: `w-full justify-start`,
                                color: `ghost`,
                                radius: `large`,
                                size: `inline`,
                                "aria-expanded": p === e.id,
                                "aria-controls": f + `-` + e.id,
                                onClick: () =>
                                  h((t) => (t === e.id ? null : e.id)),
                                onFocus: () => F(e.id),
                                onPointerEnter: () => F(e.id),
                                children: (0, $.jsxs)(`span`, {
                                  className: `relative flex min-h-9 min-w-0 flex-1 items-center gap-3 px-3 text-sm font-normal`,
                                  children: [
                                    (0, $.jsx)(`span`, {
                                      className: `size-2 shrink-0`,
                                      children: e.is_unread
                                        ? (0, $.jsx)(`span`, {
                                            className: `block size-2 rounded-full bg-text-info`,
                                            role: `img`,
                                            "aria-label": d.formatMessage({
                                              id: `automations.runs.unread`,
                                              defaultMessage: `Unread`,
                                              description: `Accessible label for an unread scheduled task run`,
                                            }),
                                          })
                                        : null,
                                    }),
                                    (0, $.jsx)(`span`, {
                                      className: `min-w-0 flex-1 truncate text-start`,
                                      children:
                                        (e.summary &&
                                          !g(e.summary) &&
                                          s(e.summary)) ||
                                        (0, $.jsx)(X, { run: e }),
                                    }),
                                    (0, $.jsx)(`time`, {
                                      className: `shrink-0 text-xs text-tertiary`,
                                      dateTime: e.started_at,
                                      children: d.formatDate(e.started_at, {
                                        month: `short`,
                                        day: `numeric`,
                                      }),
                                    }),
                                  ],
                                }),
                              }),
                              (0, $.jsx)(ne, {
                                id: f + `-` + e.id,
                                className: `px-3 pb-4`,
                                "aria-labelledby": f + `-` + e.id + `-button`,
                                role: `region`,
                                expanded: p === e.id,
                                children: (0, $.jsx)(_e, {
                                  item: n,
                                  runId: e.id,
                                  relatedActions: r,
                                }),
                              }),
                            ],
                          },
                          e.id,
                        ),
                      ),
                    ],
                  },
                  t,
                );
              })));
    }
    ((t[5] = o),
      (t[6] = c),
      (t[7] = x?.pages),
      (t[8] = I),
      (t[9] = E),
      (t[10] = p),
      (t[11] = w),
      (t[12] = A),
      (t[13] = f),
      (t[14] = d),
      (t[15] = T),
      (t[16] = C),
      (t[17] = S),
      (t[18] = n),
      (t[19] = v),
      (t[20] = F),
      (t[21] = O),
      (t[22] = r),
      (t[23] = L),
      (t[24] = R),
      (t[25] = z),
      (t[26] = V),
      (t[27] = H));
  } else ((L = t[23]), (R = t[24]), (z = t[25]), (V = t[26]), (H = t[27]));
  if (H !== Symbol.for(`react.early_return_sentinel`)) return H;
  let U;
  t[48] !== k || t[49] !== T || t[50] !== M || t[51] !== C || t[52] !== O
    ? ((U = T
        ? (0, $.jsx)(Y, {
            pending: !1,
            loading: C,
            onRetry: () => void (M ? k() : O()),
          })
        : null),
      (t[48] = k),
      (t[49] = T),
      (t[50] = M),
      (t[51] = C),
      (t[52] = O),
      (t[53] = U))
    : (U = t[53]);
  let W;
  t[54] !== k || t[55] !== A || t[56] !== T || t[57] !== j
    ? ((W =
        A && !T
          ? (0, $.jsx)(l, {
              color: `ghost`,
              disabled: j,
              loading: j,
              onClick: () => void k(),
              children: (0, $.jsx)(u, {
                id: `automations.runs.loadMore`,
                defaultMessage: `Load more`,
                description: `Load the next page of scheduled task runs`,
              }),
            })
          : null),
      (t[54] = k),
      (t[55] = A),
      (t[56] = T),
      (t[57] = j),
      (t[58] = W))
    : (W = t[58]);
  let K;
  t[59] !== R || t[60] !== z || t[61] !== V || t[62] !== U || t[63] !== W
    ? ((K = (0, $.jsxs)(`div`, { className: R, children: [z, V, U, W] })),
      (t[59] = R),
      (t[60] = z),
      (t[61] = V),
      (t[62] = U),
      (t[63] = W),
      (t[64] = K))
    : (K = t[64]);
  let q = K,
    J;
  return (
    t[65] !== q || t[66] !== L
      ? ((J = (0, $.jsxs)($.Fragment, { children: [L, q] })),
        (t[65] = q),
        (t[66] = L),
        (t[67] = J))
      : (J = t[67]),
    J
  );
}
function Se(e) {
  return e.runs;
}
var Z, Ce, Q, $;
function we() {
  return (we = e(() => {
    ((Z = j()),
      (Ce = t(V(), 1)),
      C(),
      M(),
      r(),
      (Q = b()),
      d(),
      h(),
      k(),
      v(),
      y(),
      J(),
      de(),
      se(),
      U(),
      ce(),
      A(),
      H(),
      pe(),
      ae(),
      f(),
      N(),
      L(),
      o(),
      F(),
      c(),
      R(),
      O(),
      q(),
      ($ = S()));
  }))();
}
export { ge as n, we as r, he as t };
//# sourceMappingURL=run-results-fdf7ef87939b.js.map
