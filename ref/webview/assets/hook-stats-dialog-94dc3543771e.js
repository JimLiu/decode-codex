import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  GS as t,
  Hcn as n,
  KS as r,
  Nin as i,
  Oin as a,
  Rin as o,
  US as s,
  Ucn as c,
  YS as l,
  cfn as u,
  eC as d,
  eln as f,
  r6 as p,
  sfn as m,
  tC as h,
  vtt as g,
  win as _,
} from "./app-shared-122c56612a72.js";
import { f as v, p as y } from "./hooks-settings-model-f200bbc1bcb6.js";
import { a as b, n as x } from "./hooks-settings-copy-8f7f0c0e45ad.js";
function S(e) {
  let n = (0, E.c)(28),
    { stats: a } = e,
    o = (0, D.useId)(),
    c;
  n[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = (0, O.jsx)(r, {
        children: (0, O.jsx)(t, {
          title: (0, O.jsx)(d, {
            className: `contents`,
            children: (0, O.jsx)(i, {
              id: `assistantMessage.hookStats.dialogTitle`,
              defaultMessage: `Hook stats`,
              description: `Title of the dialog showing hook runs for one completed turn`,
            }),
          }),
        }),
      })),
      (n[0] = c))
    : (c = n[0]);
  let l;
  n[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = (0, O.jsx)(`span`, {
        className: `text-secondary`,
        children: (0, O.jsx)(i, {
          id: `assistantMessage.hookStats.totalRuns`,
          defaultMessage: `Runs`,
          description: `Number of finished hook invocations in this turn, including blocked and failed runs`,
        }),
      })),
      (n[1] = l))
    : (l = n[1]);
  let u;
  n[2] === a.count
    ? (u = n[3])
    : ((u = (0, O.jsx)(`span`, {
        className: `text-end`,
        children: (0, O.jsx)(_, { value: a.count }),
      })),
      (n[2] = a.count),
      (n[3] = u));
  let f;
  n[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = (0, O.jsx)(`span`, {
        className: `text-secondary`,
        children: (0, O.jsx)(i, {
          id: `assistantMessage.hookStats.blockedRuns`,
          defaultMessage: `Blocked`,
          description: `Number of hook invocations that blocked an action or message`,
        }),
      })),
      (n[4] = f))
    : (f = n[4]);
  let p;
  n[5] === a.blockedCount
    ? (p = n[6])
    : ((p = (0, O.jsx)(`span`, {
        className: `text-end`,
        children: (0, O.jsx)(_, { value: a.blockedCount }),
      })),
      (n[5] = a.blockedCount),
      (n[6] = p));
  let m;
  n[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((m = (0, O.jsx)(`span`, {
        className: `text-secondary`,
        children: (0, O.jsx)(i, {
          id: `assistantMessage.hookStats.failedRuns`,
          defaultMessage: `Failed`,
          description: `Number of hook invocations that failed to execute successfully`,
        }),
      })),
      (n[7] = m))
    : (m = n[7]);
  let h;
  n[8] === a.errorCount
    ? (h = n[9])
    : ((h = (0, O.jsx)(`span`, {
        className: `text-end`,
        children: (0, O.jsx)(_, { value: a.errorCount }),
      })),
      (n[8] = a.errorCount),
      (n[9] = h));
  let g;
  n[10] !== u || n[11] !== p || n[12] !== h
    ? ((g = (0, O.jsx)(r, {
        children: (0, O.jsxs)(`div`, {
          className: `grid grid-cols-[auto_auto] gap-x-3 gap-y-1 text-sm`,
          children: [l, u, f, p, m, h],
        }),
      })),
      (n[10] = u),
      (n[11] = p),
      (n[12] = h),
      (n[13] = g))
    : (g = n[13]);
  let v;
  n[14] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((v = (0, O.jsx)(i, {
        id: `assistantMessage.hookStats.history`,
        defaultMessage: `Run history`,
        description: `Heading for the scrollable history of individual hook invocations`,
      })),
      (n[14] = v))
    : (v = n[14]);
  let y;
  n[15] === o
    ? (y = n[16])
    : ((y = (0, O.jsx)(`div`, {
        id: o,
        className: `text-secondary`,
        children: v,
      })),
      (n[15] = o),
      (n[16] = y));
  let b;
  n[17] === a.runs
    ? (b = n[18])
    : ((b = a.runs.map(C)), (n[17] = a.runs), (n[18] = b));
  let x;
  n[19] !== o || n[20] !== b
    ? ((x = (0, O.jsx)(`ul`, {
        className: `flex min-h-0 min-w-0 flex-col gap-3 overflow-y-auto overscroll-contain`,
        "aria-labelledby": o,
        tabIndex: 0,
        children: b,
      })),
      (n[19] = o),
      (n[20] = b),
      (n[21] = x))
    : (x = n[21]);
  let S;
  n[22] !== y || n[23] !== x
    ? ((S = (0, O.jsx)(r, {
        className: `min-h-0 flex-1`,
        children: (0, O.jsxs)(`div`, {
          className: `flex min-h-0 min-w-0 flex-1 flex-col gap-2 text-sm`,
          children: [y, x],
        }),
      })),
      (n[22] = y),
      (n[23] = x),
      (n[24] = S))
    : (S = n[24]);
  let w;
  return (
    n[25] !== S || n[26] !== g
      ? ((w = (0, O.jsxs)(s, {
          className: `select-none`,
          size: `full`,
          children: [c, g, S],
        })),
        (n[25] = S),
        (n[26] = g),
        (n[27] = w))
      : (w = n[27]),
    w
  );
}
function C(e) {
  return (0, O.jsx)(w, { run: e }, e.id);
}
function w(e) {
  let t = (0, E.c)(37),
    { run: r } = e,
    a = o(),
    s =
      r.status === `blocked` || r.status === `failed`
        ? `text-warning`
        : `text-secondary`,
    c;
  t[0] === s
    ? (c = t[1])
    : ((c = n(`flex items-center gap-1.5`, s)), (t[0] = s), (t[1] = c));
  let l;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = (0, O.jsx)(p, {
        className: `-rotate-90 group-open/hook:rotate-0`,
      })),
      (t[2] = l))
    : (l = t[2]);
  let u;
  t[3] === r.status
    ? (u = t[4])
    : ((u = (0, O.jsx)(i, {
        id: `assistantMessage.hookStats.runStatus`,
        defaultMessage: `{status, select, completed {Completed} blocked {Blocked} failed {Failed} stopped {Stopped} other {Unknown}}`,
        description: `Outcome of one finished hook invocation; stopped means execution was stopped, not necessarily a failure`,
        values: { status: r.status },
      })),
      (t[3] = r.status),
      (t[4] = u));
  let d;
  t[5] !== c || t[6] !== u
    ? ((d = (0, O.jsxs)(`span`, { className: c, children: [l, u] })),
      (t[5] = c),
      (t[6] = u),
      (t[7] = d))
    : (d = t[7]);
  let f;
  t[8] !== a || t[9] !== r.eventName
    ? ((f = x(r.eventName, a)), (t[8] = a), (t[9] = r.eventName), (t[10] = f))
    : (f = t[10]);
  let m;
  t[11] === f
    ? (m = t[12])
    : ((m = (0, O.jsx)(`span`, {
        className: `min-w-0 break-words`,
        children: f,
      })),
      (t[11] = f),
      (t[12] = m));
  let h;
  t[13] === r.source
    ? (h = t[14])
    : ((h = v([r.source]) ?? `unknown`), (t[13] = r.source), (t[14] = h));
  let g;
  t[15] === h
    ? (g = t[16])
    : ((g = (0, O.jsx)(`span`, {
        className: `text-secondary`,
        children: (0, O.jsx)(i, {
          id: `assistantMessage.hookStats.source`,
          defaultMessage: `{source, select, admin {Admin} user {User} project {Project} plugin {Plugin} sessionFlags {Session} other {Unknown}}`,
          description: `Source label for hook runs in the detailed hook stats dialog`,
          values: { source: h },
        }),
      })),
      (t[15] = h),
      (t[16] = g));
  let _;
  t[17] !== m || t[18] !== g
    ? ((_ = (0, O.jsxs)(`span`, {
        className: `flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1`,
        children: [m, g],
      })),
      (t[17] = m),
      (t[18] = g),
      (t[19] = _))
    : (_ = t[19]);
  let y;
  t[20] !== _ || t[21] !== d
    ? ((y = (0, O.jsxs)(`summary`, {
        className: `grid min-w-0 cursor-interaction list-none grid-cols-[auto_minmax(0,1fr)] gap-3 marker:hidden`,
        children: [d, _],
      })),
      (t[20] = _),
      (t[21] = d),
      (t[22] = y))
    : (y = t[22]);
  let b;
  t[23] === r.statusMessage
    ? (b = t[24])
    : ((b =
        r.statusMessage == null
          ? null
          : (0, O.jsx)(`p`, {
              className: `break-words whitespace-pre-wrap text-secondary select-text`,
              children: r.statusMessage,
            })),
      (t[23] = r.statusMessage),
      (t[24] = b));
  let S;
  t[25] === r.entries
    ? (S = t[26])
    : ((S = r.entries.map(T)), (t[25] = r.entries), (t[26] = S));
  let C;
  t[27] !== r.entries.length || t[28] !== r.status
    ? ((C =
        r.entries.length === 0 && r.status !== `completed`
          ? (0, O.jsx)(`p`, {
              className: `break-words whitespace-pre-wrap text-secondary select-text`,
              children: (0, O.jsx)(i, {
                id: `assistantMessage.hookStats.noOutput`,
                defaultMessage: `{status, select, blocked {The hook did not provide a reason} failed {The hook did not provide error details} other {The hook did not provide a stop reason}}`,
                description: `Fallback when a blocked, failed, or stopped hook has no user-facing output; the outcome is still shown separately`,
                values: { status: r.status },
              }),
            })
          : null),
      (t[27] = r.entries.length),
      (t[28] = r.status),
      (t[29] = C))
    : (C = t[29]);
  let w;
  t[30] !== b || t[31] !== S || t[32] !== C
    ? ((w = (0, O.jsxs)(`div`, {
        className: `mt-2 flex min-w-0 flex-col gap-2`,
        children: [b, S, C],
      })),
      (t[30] = b),
      (t[31] = S),
      (t[32] = C),
      (t[33] = w))
    : (w = t[33]);
  let D;
  return (
    t[34] !== y || t[35] !== w
      ? ((D = (0, O.jsx)(`li`, {
          className: `min-w-0`,
          children: (0, O.jsxs)(`details`, {
            className: `group/hook min-w-0`,
            children: [y, w],
          }),
        })),
        (t[34] = y),
        (t[35] = w),
        (t[36] = D))
      : (D = t[36]),
    D
  );
}
function T(e, t) {
  return (0, O.jsxs)(
    `div`,
    {
      className: `flex min-w-0 flex-col gap-1`,
      children: [
        (0, O.jsx)(`span`, {
          className: `text-secondary`,
          children: (0, O.jsx)(i, {
            id: `assistantMessage.hookStats.outputKind`,
            defaultMessage: `{kind, select, warning {Message} feedback {Feedback} error {Error} stop {Stop reason} other {Output}}`,
            description: `Type of text returned by a hook; Message is informational output, including system messages, and does not indicate a failed run`,
            values: { kind: e.kind },
          }),
        }),
        (0, O.jsx)(`p`, {
          className: n(
            `break-words whitespace-pre-wrap select-text`,
            e.kind === `error` && `text-warning`,
          ),
          children: e.text,
        }),
      ],
    },
    t,
  );
}
var E, D, O;
function k() {
  return (k = e(() => {
    ((E = m()), c(), (D = u()), a(), h(), l(), g(), b(), y(), (O = f()));
  }))();
}
k();
export { S as HookStatsDialogContent };
//# sourceMappingURL=hook-stats-dialog-94dc3543771e.js.map
