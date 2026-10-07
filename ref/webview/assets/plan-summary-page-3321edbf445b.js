import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  O6t as t,
  U6t as n,
  Y5t as r,
  eln as i,
  n7t as a,
  sfn as o,
  vYt as s,
} from "./app-shared-122c56612a72.js";
import {
  Fqt as c,
  Nqt as l,
  Pqt as u,
  QN as d,
  ZN as f,
} from "./app-initial-69cd8dbddec5.js";
import { n as p, t as m } from "./plan-summary-item-content-27a311755796.js";
function h() {
  let e = (0, y.c)(8),
    t = a(),
    n = t.state;
  if (!n?.planContent || !n?.conversationId || !n?.hostId) {
    let t;
    return (
      e[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((t = (0, b.jsx)(v, {})), (e[0] = t))
        : (t = e[0]),
      t
    );
  }
  let r;
  e[1] !== n.conversationId || e[2] !== n.hostId || e[3] !== n.planContent
    ? ((r = (0, b.jsx)(_, {
        planContent: n.planContent,
        conversationId: n.conversationId,
        hostId: n.hostId,
      })),
      (e[1] = n.conversationId),
      (e[2] = n.hostId),
      (e[3] = n.planContent),
      (e[4] = r))
    : (r = e[4]);
  let i;
  return (
    e[5] !== t.key || e[6] !== r
      ? ((i = (0, b.jsx)(l, {
          fallback: g,
          name: `PlanSummaryPage`,
          resetKey: t.key,
          children: r,
        })),
        (e[5] = t.key),
        (e[6] = r),
        (e[7] = i))
      : (i = e[7]),
    i
  );
}
function g(e) {
  return (0, b.jsx)(u, {
    error: e.error,
    resetError: () => e.resetError(),
    stayOnPage: !0,
  });
}
function _(e) {
  let r = (0, y.c)(14),
    { planContent: i, conversationId: a, hostId: o } = e,
    s;
  r[0] === a ? (s = r[1]) : ((s = n(a)), (r[0] = a), (r[1] = s));
  let c;
  r[2] !== a || r[3] !== o || r[4] !== s
    ? ((c = {
        conversationId: a,
        hostId: o,
        pathname: s,
        projectContext: null,
        routeKind: `local-thread`,
        routeTemplate: t,
      }),
      (r[2] = a),
      (r[3] = o),
      (r[4] = s),
      (r[5] = c))
    : (c = r[5]);
  let l;
  r[6] === i
    ? (l = r[7])
    : ((l = {
        type: `assistant-message`,
        content: i,
        sentAtMs: null,
        completed: !0,
        phase: null,
        structuredOutput: void 0,
      }),
      (r[6] = i),
      (r[7] = l));
  let u;
  r[8] !== a || r[9] !== l
    ? ((u = (0, b.jsx)(`div`, {
        className: `overflow-y-auto p-[var(--padding-panel)]`,
        children: (0, b.jsx)(m, {
          item: l,
          conversationId: a,
          cwd: null,
          showOpenButton: !1,
        }),
      })),
      (r[8] = a),
      (r[9] = l),
      (r[10] = u))
    : (u = r[10]);
  let d;
  return (
    r[11] !== c || r[12] !== u
      ? ((d = (0, b.jsx)(f, { route: c, children: u })),
        (r[11] = c),
        (r[12] = u),
        (r[13] = d))
      : (d = r[13]),
    d
  );
}
function v() {
  let e = (0, y.c)(2),
    t;
  e[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((t = (0, b.jsxs)(`div`, {
        className: `flex items-center gap-3 border-b border-border/60 px-4 py-3`,
        children: [
          (0, b.jsx)(`div`, { className: `size-8 rounded-lg bg-text/10` }),
          (0, b.jsx)(`div`, { className: `h-4 w-24 rounded bg-text/20` }),
        ],
      })),
      (e[0] = t))
    : (t = e[0]);
  let n;
  return (
    e[1] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((n = (0, b.jsx)(`div`, {
          className: `p-[var(--padding-panel)]`,
          children: (0, b.jsxs)(`div`, {
            className: `animate-pulse overflow-hidden rounded-2xl border border-default bg-surface-tertiary/50`,
            children: [
              t,
              (0, b.jsxs)(`div`, {
                className: `space-y-3 px-4 py-4`,
                children: [
                  (0, b.jsx)(`div`, {
                    className: `h-3 w-5/6 rounded bg-text/10`,
                  }),
                  (0, b.jsx)(`div`, {
                    className: `h-3 w-4/6 rounded bg-text/10`,
                  }),
                  (0, b.jsx)(`div`, {
                    className: `h-3 w-3/6 rounded bg-text/10`,
                  }),
                ],
              }),
            ],
          }),
        })),
        (e[1] = n))
      : (n = e[1]),
    n
  );
}
var y, b;
function x() {
  return (x = e(() => {
    ((y = o()), s(), r(), c(), p(), d(), (b = i()));
  }))();
}
x();
export { h as PlanSummaryPage };
//# sourceMappingURL=plan-summary-page-3321edbf445b.js.map
