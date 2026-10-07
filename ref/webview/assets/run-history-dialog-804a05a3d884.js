import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Mt as t,
  $S as n,
  GJt as r,
  GS as i,
  Hcn as a,
  IKt as o,
  JJt as s,
  Jd as c,
  KJt as l,
  KS as u,
  LE as d,
  ME as f,
  Nin as p,
  Oin as m,
  PE as h,
  QMt as g,
  RE as _,
  RKt as v,
  Sin as y,
  US as b,
  Ucn as x,
  YS as S,
  ZS as C,
  _7t as w,
  ajt as T,
  cC as E,
  cjt as D,
  eC as O,
  eln as k,
  f7t as A,
  ikt as j,
  m7t as M,
  mkt as N,
  pC as P,
  qJt as F,
  qd as I,
  sfn as L,
  tC as R,
  y7t as z,
} from "./app-shared-122c56612a72.js";
import { Uln as B, Vln as V } from "./app-initial-69cd8dbddec5.js";
function H(e) {
  let n = (0, K.c)(7),
    { automation: i } = e,
    a = M(r);
  if (!w(t, `3834738818`)) return null;
  let o;
  n[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = (0, q.jsx)(d, { asset: I })), (n[0] = o))
    : (o = n[0]);
  let s;
  n[1] !== i || n[2] !== a
    ? ((s = () => v(a, U, { automation: i })),
      (n[1] = i),
      (n[2] = a),
      (n[3] = s))
    : (s = n[3]);
  let c;
  n[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = (0, q.jsx)(p, {
        id: `automations.activity.task_row.actions.run_history_debug.label`,
        defaultMessage: `Run History (Debug)`,
        description: `Internal-only action opening saved diagnostic task runs`,
      })),
      (n[4] = c))
    : (c = n[4]);
  let l;
  return (
    n[5] === s
      ? (l = n[6])
      : ((l = (0, q.jsx)(E.Item, { leftIcon: o, onSelect: s, children: c })),
        (n[5] = s),
        (n[6] = l)),
    l
  );
}
function U(e) {
  let t = (0, K.c)(58),
    { automation: r, onClose: o } = e,
    c = z(j),
    l;
  t[0] !== c || t[1] !== r.id
    ? ((l = [`cloud-automations`, `backing-runs`, c, r.id]),
      (t[0] = c),
      (t[1] = r.id),
      (t[2] = l))
    : (l = t[2]);
  let d;
  t[3] === r.id
    ? (d = t[4])
    : ((d = (e) => {
        let { pageParam: t, signal: n } = e;
        return T.safeGet(`/automation/{automation_id}/backing_runs`, {
          parameters: {
            path: { automation_id: r.id },
            query: { cursor: t ?? void 0 },
          },
          signal: n,
        });
      }),
      (t[3] = r.id),
      (t[4] = d));
  let m;
  t[5] !== l || t[6] !== d
    ? ((m = {
        queryKey: l,
        queryFn: d,
        initialPageParam: null,
        getNextPageParam: G,
        staleTime: 0,
      }),
      (t[5] = l),
      (t[6] = d),
      (t[7] = m))
    : (m = t[7]);
  let {
      data: h,
      isPending: g,
      isError: _,
      hasNextPage: v,
      isFetchingNextPage: x,
      fetchNextPage: S,
      refetch: w,
    } = s(m),
    E,
    D,
    k,
    A,
    M,
    N,
    P,
    F,
    I,
    L,
    R,
    B,
    H;
  if (
    t[8] !== r.title ||
    t[9] !== h?.pages ||
    t[10] !== S ||
    t[11] !== v ||
    t[12] !== _ ||
    t[13] !== x ||
    t[14] !== g ||
    t[15] !== o ||
    t[16] !== w
  ) {
    let e = h?.pages.flatMap(W);
    ((k = C),
      (A = !0),
      (M = `xxwide`),
      (N = `chatgpt`),
      t[30] === o
        ? (P = t[31])
        : ((P = (e) => {
            e || o();
          }),
          (t[30] = o),
          (t[31] = P)),
      (D = b),
      (B = `viewport`));
    let s;
    (t[32] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((s = (0, q.jsx)(O, {
          children: (0, q.jsx)(p, {
            id: `chatgpt.tasks.run_history.title`,
            defaultMessage: `Run history`,
            description: `Title of the internal dialog showing saved task runs`,
          }),
        })),
        (t[32] = s))
      : (s = t[32]),
      t[33] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((H = (0, q.jsx)(u, {
            children: (0, q.jsx)(i, {
              title: s,
              subtitle: (0, q.jsx)(n, {
                children: (0, q.jsx)(p, {
                  id: `chatgpt.tasks.run_history.backing_conversation_list.description`,
                  defaultMessage: `Open the backing conversation for a saved task run`,
                  description: `Instructions for the internal task history dialog`,
                }),
              }),
            }),
          })),
          (t[33] = H))
        : (H = t[33]),
      (E = u),
      t[34] === g
        ? (F = t[35])
        : ((F = g
            ? (0, q.jsx)(`p`, {
                role: `status`,
                children: (0, q.jsx)(p, {
                  id: `chatgpt.tasks.run_history.loading_runs`,
                  defaultMessage: `Loading runs…`,
                  description: `Loading state for saved task runs`,
                }),
              })
            : null),
          (t[34] = g),
          (t[35] = F)),
      t[36] !== _ || t[37] !== g || t[38] !== w
        ? ((I =
            !g && _
              ? (0, q.jsxs)(`div`, {
                  role: `alert`,
                  className: `flex items-center justify-between gap-3`,
                  children: [
                    (0, q.jsx)(p, {
                      id: `chatgpt.tasks.run_history.load_runs_error`,
                      defaultMessage: `Couldn't load runs`,
                      description: `Error retrieving saved task runs`,
                    }),
                    (0, q.jsx)(f, {
                      color: `outline`,
                      onClick: () => {
                        w();
                      },
                      children: (0, q.jsx)(p, {
                        id: `chatgpt.tasks.run_history.retry`,
                        defaultMessage: `Try again`,
                        description: `Retries loading saved task runs`,
                      }),
                    }),
                  ],
                })
              : null),
          (t[36] = _),
          (t[37] = g),
          (t[38] = w),
          (t[39] = I))
        : (I = t[39]),
      (L =
        !g && !_ && e?.length === 0
          ? (0, q.jsx)(`p`, {
              children: (0, q.jsx)(p, {
                id: `chatgpt.tasks.run_history.no_runs`,
                defaultMessage: `No saved runs yet`,
                description: `Empty state when no saved task runs exist`,
              }),
            })
          : null),
      (R =
        !g && !_ && e != null && e.length > 0
          ? (0, q.jsxs)(`div`, {
              className: `flex flex-col gap-2`,
              children: [
                e?.map((e) => {
                  let t = e.scheduled_for ?? e.started_at ?? e.completed_at;
                  return (0, q.jsxs)(
                    `article`,
                    {
                      className: `flex flex-col gap-2 rounded-lg border border-default p-3`,
                      children: [
                        (0, q.jsxs)(`div`, {
                          className: `flex items-start justify-between gap-3`,
                          children: [
                            (0, q.jsx)(`h3`, {
                              className: `truncate text-sm font-medium`,
                              children: e.title || r.title,
                            }),
                            (0, q.jsx)(`span`, {
                              className: a(
                                `text-xs`,
                                e.status === `failed`
                                  ? `text-danger`
                                  : `text-secondary`,
                              ),
                              children: (0, q.jsx)(p, {
                                id: `chatgpt.tasks.run_history.status`,
                                defaultMessage: `{status, select, completed {Completed} failed {Failed} no_update {No update} other {In progress}}`,
                                description: `Status of a saved task run`,
                                values: { status: e.status },
                              }),
                            }),
                          ],
                        }),
                        (0, q.jsx)(`p`, {
                          className: `text-xs text-secondary`,
                          children:
                            t == null
                              ? (0, q.jsx)(p, {
                                  id: `chatgpt.tasks.run_history.time_unavailable`,
                                  defaultMessage: `Time unavailable`,
                                  description: `No timestamp is available for the saved run`,
                                })
                              : (0, q.jsx)(y, {
                                  value: new Date(t),
                                  dateStyle: `medium`,
                                  timeStyle: `short`,
                                }),
                        }),
                        (0, q.jsx)(`p`, {
                          className: `text-xs break-all text-secondary`,
                          children: (0, q.jsx)(p, {
                            id: `chatgpt.tasks.run_history.backing_conversation`,
                            defaultMessage: `Backing conversation: {conversationId}`,
                            description: `Link to the conversation containing a saved task run`,
                            values: {
                              conversationId: (0, q.jsx)(V, {
                                href: `https://chatgpt.com/c/${encodeURIComponent(e.backing_conversation_id)}`,
                                openTarget: `external-browser`,
                                initiator: `external_link`,
                                children: e.backing_conversation_id,
                              }),
                            },
                          }),
                        }),
                      ],
                    },
                    e.backing_conversation_id,
                  );
                }),
                v
                  ? (0, q.jsx)(f, {
                      color: `ghost`,
                      disabled: x,
                      loading: x,
                      onClick: () => {
                        S();
                      },
                      children: (0, q.jsx)(p, {
                        id: `chatgpt.tasks.run_history.load_more`,
                        defaultMessage: `Load more`,
                        description: `Loads the next page of saved task runs`,
                      }),
                    })
                  : null,
              ],
            })
          : null),
      (t[8] = r.title),
      (t[9] = h?.pages),
      (t[10] = S),
      (t[11] = v),
      (t[12] = _),
      (t[13] = x),
      (t[14] = g),
      (t[15] = o),
      (t[16] = w),
      (t[17] = E),
      (t[18] = D),
      (t[19] = k),
      (t[20] = A),
      (t[21] = M),
      (t[22] = N),
      (t[23] = P),
      (t[24] = F),
      (t[25] = I),
      (t[26] = L),
      (t[27] = R),
      (t[28] = B),
      (t[29] = H));
  } else
    ((E = t[17]),
      (D = t[18]),
      (k = t[19]),
      (A = t[20]),
      (M = t[21]),
      (N = t[22]),
      (P = t[23]),
      (F = t[24]),
      (I = t[25]),
      (L = t[26]),
      (R = t[27]),
      (B = t[28]),
      (H = t[29]));
  let U;
  t[40] !== E || t[41] !== F || t[42] !== I || t[43] !== L || t[44] !== R
    ? ((U = (0, q.jsxs)(E, { children: [F, I, L, R] })),
      (t[40] = E),
      (t[41] = F),
      (t[42] = I),
      (t[43] = L),
      (t[44] = R),
      (t[45] = U))
    : (U = t[45]);
  let J;
  t[46] !== D || t[47] !== U || t[48] !== B || t[49] !== H
    ? ((J = (0, q.jsxs)(D, { size: B, children: [H, U] })),
      (t[46] = D),
      (t[47] = U),
      (t[48] = B),
      (t[49] = H),
      (t[50] = J))
    : (J = t[50]);
  let Y;
  return (
    t[51] !== k ||
    t[52] !== A ||
    t[53] !== M ||
    t[54] !== N ||
    t[55] !== P ||
    t[56] !== J
      ? ((Y = (0, q.jsx)(k, {
          open: A,
          size: M,
          variant: N,
          onOpenChange: P,
          children: J,
        })),
        (t[51] = k),
        (t[52] = A),
        (t[53] = M),
        (t[54] = N),
        (t[55] = P),
        (t[56] = J),
        (t[57] = Y))
      : (Y = t[57]),
    Y
  );
}
function W(e) {
  return e.runs;
}
function G(e) {
  return e.cursor ?? void 0;
}
var K, q;
function J() {
  return (J = e(() => {
    ((K = L()),
      c(),
      F(),
      x(),
      A(),
      m(),
      N(),
      h(),
      R(),
      S(),
      P(),
      B(),
      _(),
      o(),
      l(),
      g(),
      D(),
      (q = k()));
  }))();
}
J();
export { H as ScheduledTaskRunHistoryMenuItem };
//# sourceMappingURL=run-history-dialog-804a05a3d884.js.map
