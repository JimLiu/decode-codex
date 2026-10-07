import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  L7t as t,
  Nin as n,
  Oin as r,
  Rin as i,
  ZA as a,
  _7t as o,
  b8 as s,
  c7 as c,
  eln as l,
  f7t as u,
  q3 as d,
  sfn as f,
  vA as p,
  vtt as m,
  z7 as h,
} from "./app-shared-122c56612a72.js";
import {
  Fj as g,
  Ij as _,
  iKt as v,
  rKt as y,
} from "./app-initial-69cd8dbddec5.js";
import {
  Fm as b,
  Im as x,
  Um as S,
  Wm as C,
} from "./app-primary-1a9a7a89414a.js";
function w(e) {
  let t = (0, T.c)(21),
    { goal: r, nowMs: a, title: o } = e,
    c = i(),
    l =
      r.timeUsedSeconds * 1e3 +
      (r.status === `active` ? a - r.updatedAt * 1e3 : 0),
    u;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = (0, E.jsx)(s, {})), (t[0] = u))
    : (u = t[0]);
  let d = D[r.status],
    f;
  t[1] === r.status
    ? (f = t[2])
    : ((f = (0, E.jsx)(b, { status: r.status })),
      (t[1] = r.status),
      (t[2] = f));
  let p;
  t[3] !== d || t[4] !== f
    ? ((p = (0, E.jsxs)(`span`, {
        className: `inline-flex items-center gap-1.5`,
        children: [d, f],
      })),
      (t[3] = d),
      (t[4] = f),
      (t[5] = p))
    : (p = t[5]);
  let m = Math.max(l, 0),
    h;
  t[6] === m ? (h = t[7]) : ((h = S(m)), (t[6] = m), (t[7] = h));
  let _;
  t[8] === h
    ? (_ = t[9])
    : ((_ = {
        kind: `text`,
        variant: `caption`,
        lines: 1,
        content: (0, E.jsx)(n, {
          id: `tabThumbnail.goal.timeSpent`,
          defaultMessage: `{duration} spent`,
          description: `Time spent pursuing a goal, excluding paused time, in a tab preview`,
          values: { duration: h },
        }),
      }),
      (t[8] = h),
      (t[9] = _));
  let v;
  t[10] !== r.tokenBudget || t[11] !== r.tokensUsed || t[12] !== c
    ? ((v = r.tokenBudget != null && {
        kind: `text`,
        variant: `caption`,
        lines: 1,
        content: (0, E.jsx)(n, {
          id: `tabThumbnail.goal.tokens`,
          defaultMessage: `{used} / {budget} tokens`,
          description: `Tokens used and token budget for a goal in a tab preview`,
          values: {
            used: c.formatNumber(r.tokensUsed, {
              notation: `compact`,
              maximumFractionDigits: 1,
            }),
            budget: c.formatNumber(r.tokenBudget, {
              notation: `compact`,
              maximumFractionDigits: 1,
            }),
          },
        }),
      }),
      (t[10] = r.tokenBudget),
      (t[11] = r.tokensUsed),
      (t[12] = c),
      (t[13] = v))
    : (v = t[13]);
  let y;
  t[14] !== _ || t[15] !== v
    ? ((y = [_, v]), (t[14] = _), (t[15] = v), (t[16] = y))
    : (y = t[16]);
  let x;
  return (
    t[17] !== p || t[18] !== y || t[19] !== o
      ? ((x = (0, E.jsx)(g, { icon: u, title: o, subtitle: p, sections: y })),
        (t[17] = p),
        (t[18] = y),
        (t[19] = o),
        (t[20] = x))
      : (x = t[20]),
    x
  );
}
var T, E, D;
function O() {
  return (O = e(() => {
    ((T = f()),
      r(),
      _(),
      m(),
      C(),
      x(),
      (E = l()),
      (D = {
        active: (0, E.jsx)(h, { className: `text-info` }),
        paused: (0, E.jsx)(c, {}),
        blocked: (0, E.jsx)(s, { className: `text-warning` }),
        usageLimited: (0, E.jsx)(c, { className: `text-warning` }),
        budgetLimited: (0, E.jsx)(c, { className: `text-warning` }),
        complete: (0, E.jsx)(d, { className: `text-success` }),
      }));
  }))();
}
function k(e) {
  let t = (0, A.c)(3),
    { props: n, title: r } = e,
    i = o(M, n),
    a;
  return (
    t[0] !== i || t[1] !== r
      ? ((a = i == null ? null : (0, j.jsx)(w, { title: r, ...i })),
        (t[0] = i),
        (t[1] = r),
        (t[2] = a))
      : (a = t[2]),
    a
  );
}
var A, j, M;
function N() {
  return (N = e(() => {
    ((A = f()),
      u(),
      a(),
      v(),
      O(),
      (j = l()),
      (M = t(y, ({ conversationId: e, hostId: t }, { scope: n }) => {
        let r = n.get(p, t)?.getConversation(e)?.threadGoal;
        return r == null ? null : { goal: r, nowMs: Date.now() };
      })));
  }))();
}
N();
export { k as RegisteredGoalThumbnail };
//# sourceMappingURL=registered-fe4c140f5fbf.js.map
