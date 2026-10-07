import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  BT as t,
  Bb as n,
  FG as r,
  HMt as i,
  LE as a,
  Nin as o,
  Oin as s,
  PG as c,
  QT as l,
  RE as u,
  Rin as d,
  WMt as f,
  XT as p,
  cfn as m,
  dYt as h,
  eln as g,
  f7t as _,
  iOt as v,
  lB as y,
  lOt as b,
  sfn as x,
  uB as S,
  uYt as C,
  y7t as w,
  zT as T,
  zb as E,
} from "./app-shared-122c56612a72.js";
import { XS as D, ZS as O } from "./app-initial-69cd8dbddec5.js";
import { Xl as k, Yl as A } from "./app-primary-1a9a7a89414a.js";
import {
  h as j,
  m as ee,
  n as M,
  t as N,
} from "./activity-chart-5732e61aa408.js";
import { n as P, r as te } from "./queries-4aa8d8ccb785.js";
import {
  O as F,
  j as ne,
  k as I,
  r as L,
  t as re,
} from "./settings-analytics-telemetry-8d6060396cb5.js";
function ie(e) {
  let t = (0, H.c)(35),
    { chart: n, metrics: r, consumerAnalytics: i, scope: s, status: c } = e,
    l = i !== void 0 && i,
    u = d(),
    f = n.key === `priorities`,
    m;
  if (
    t[0] !== n.fields ||
    t[1] !== n.key ||
    t[2] !== u ||
    t[3] !== f ||
    t[4] !== r
  ) {
    let e = r?.data.map((e) => {
      let t = n.fields.reduce((t, n) => {
          let { field: r } = n;
          return t + e[r];
        }, 0),
        r = t;
      n.key === `reactions` ? (r = e.n_reactions) : f && (r = e.n_comments);
      let i = Object.fromEntries(
        n.fields.map((t) => {
          let { key: i, field: a } = t;
          return [i, n.key === `sentiment` && r > 0 ? (e[a] / r) * 100 : e[a]];
        }),
      );
      return (
        f && (i.other = Math.max(e.n_comments - t, 0)),
        { date: e.date, total: r, values: i }
      );
    });
    ((m =
      e == null || r == null
        ? void 0
        : {
            total: e.reduce(V, 0),
            dataFreshnessTimestamp: null,
            series: [
              ...n.fields.map((e) => {
                let { key: t, field: n } = e;
                return {
                  key: t,
                  name: u.formatMessage(
                    {
                      id: `settings.usage.billing.codeReview.series`,
                      defaultMessage: `{series, select, issues {Issues found} reviews {PRs reviewed} p0 {P0} p1 {P1} p2 {P2} plus1 {👍 reactions} minus1 {👎 reactions} other {Other reactions}}`,
                      description: `Localized legend or tooltip label for a Codex code review chart series: total issues, reviewed pull requests, P0 through P2 issue priorities, thumbs-up reactions, thumbs-down reactions, or other reactions`,
                    },
                    { series: t },
                  ),
                  total: r.data.reduce((e, t) => e + t[n], 0),
                };
              }),
              ...(f
                ? [
                    {
                      key: `other`,
                      name: u.formatMessage({
                        id: `settings.usage.billing.codeReview.priorityOther`,
                        defaultMessage: `Other`,
                        description: `Legend and tooltip label for Codex code review issues without a P0, P1, or P2 priority`,
                      }),
                      total: e.reduce(B, 0),
                    },
                  ]
                : []),
            ],
            data: e,
          }),
      (t[0] = n.fields),
      (t[1] = n.key),
      (t[2] = u),
      (t[3] = f),
      (t[4] = r),
      (t[5] = m));
  } else m = t[5];
  let h = m,
    g;
  f
    ? (g = `code_review_priority`)
    : n.key === `reactions` && (g = `code_review_reactions`);
  let _ = `area`;
  f
    ? (_ = `stacked-bar`)
    : (n.key === `issues` || n.key === `reviews`) && (_ = `bar`);
  let v = g,
    y;
  t[6] !== n.key || t[7] !== u
    ? ((y = u.formatMessage(
        {
          id: `settings.usage.billing.codeReview.chartLabel`,
          defaultMessage: `{chart, select, issues {Issues found} reviews {PRs reviewed} priorities {Issues by priority} reactions {Reactions} sentiment {Reaction sentiment} other {Code review}}`,
          description: `Accessible label identifying a Codex code review analytics chart: issues found, pull requests reviewed, issues by priority, reactions, or reaction sentiment`,
        },
        { chart: n.key },
      )),
      (t[6] = n.key),
      (t[7] = u),
      (t[8] = y))
    : (y = t[8]);
  let b = n.key === `sentiment`,
    x;
  t[9] !== n.key || t[10] !== u || t[11] !== r
    ? ((x =
        n.key === `sentiment` && r != null
          ? (0, U.jsx)(o, {
              id: `settings.usage.billing.codeReview.sentiment.summary`,
              defaultMessage: `{percentage} positive`,
              description: `Summary below the reaction sentiment chart title showing the percentage of positive Codex code review reactions during the selected period`,
              values: {
                percentage: u.formatNumber(
                  r.data.reduce(z, 0) / r.data.reduce(R, 0),
                  { maximumFractionDigits: 0, style: `percent` },
                ),
              },
            })
          : void 0),
      (t[9] = n.key),
      (t[10] = u),
      (t[11] = r),
      (t[12] = x))
    : (x = t[12]);
  let S;
  t[13] === n.key
    ? (S = t[14])
    : ((S = (0, U.jsx)(o, {
        id: `settings.usage.billing.codeReview.chart.title`,
        defaultMessage: `{chart, select, issues {Issues found} reviews {PRs reviewed} priorities {Issues by priority} reactions {Reactions} sentiment {Reaction sentiment} other {Code review}}`,
        description: `Title of a desktop Codex code review analytics chart: issues found, pull requests reviewed, issues by priority, reactions, or reaction sentiment`,
        values: { chart: n.key },
      })),
      (t[13] = n.key),
      (t[14] = S));
  let C;
  t[15] !== n.key || t[16] !== l || t[17] !== u || t[18] !== f
    ? ((C =
        l || f
          ? null
          : (0, U.jsx)(p, {
              tooltipContent: (0, U.jsx)(o, {
                id: `settings.usage.billing.codeReview.chart.info`,
                defaultMessage: `{chart, select, issues {Issues found by Codex code review during the selected time period} reviews {Pull requests reviewed by Codex during the selected time period} priorities {Issues found by Codex code review grouped by priority during the selected time period} reactions {Reactions to Codex code review comments during the selected time period} sentiment {Share of code review reactions grouped by reaction type during the selected time period} other {Code review activity during the selected time period}}`,
                description: `Information tooltip explaining what the selected Codex code review analytics chart measures: issues found, reviewed pull requests, issues grouped by priority, reactions, or reaction sentiment`,
                values: { chart: n.key },
              }),
              children: (0, U.jsx)(`button`, {
                "aria-label": u.formatMessage(
                  {
                    id: `settings.usage.billing.codeReview.chart.infoLabel`,
                    defaultMessage: `{chart, select, issues {More information about issues found} reviews {More information about PRs reviewed} priorities {More information about issues by priority} reactions {More information about reactions} sentiment {More information about reaction sentiment} other {More information about code review}}`,
                    description: `Accessible label for the information button explaining a Codex code review analytics chart: issues found, reviewed pull requests, issues by priority, reactions, or reaction sentiment`,
                  },
                  { chart: n.key },
                ),
                className: `cursor-interaction text-tertiary`,
                type: `button`,
                children: (0, U.jsx)(a, { asset: E }),
              }),
            })),
      (t[15] = n.key),
      (t[16] = l),
      (t[17] = u),
      (t[18] = f),
      (t[19] = C))
    : (C = t[19]);
  let w;
  t[20] !== S || t[21] !== C
    ? ((w = (0, U.jsxs)(`span`, {
        className: `inline-flex items-center gap-1`,
        children: [S, C],
      })),
      (t[20] = S),
      (t[21] = C),
      (t[22] = w))
    : (w = t[22]);
  let T;
  return (
    t[23] !== g ||
    t[24] !== n.unit ||
    t[25] !== l ||
    t[26] !== h ||
    t[27] !== s ||
    t[28] !== c ||
    t[29] !== y ||
    t[30] !== b ||
    t[31] !== x ||
    t[32] !== w ||
    t[33] !== _
      ? ((T = (0, U.jsx)(N, {
          analyticsChart: v,
          consumerAnalytics: l,
          ariaLabel: y,
          data: h,
          hideTotal: b,
          scope: s,
          status: c,
          totalLabel: x,
          title: w,
          unit: n.unit,
          visualization: _,
        })),
        (t[23] = g),
        (t[24] = n.unit),
        (t[25] = l),
        (t[26] = h),
        (t[27] = s),
        (t[28] = c),
        (t[29] = y),
        (t[30] = b),
        (t[31] = x),
        (t[32] = w),
        (t[33] = _),
        (t[34] = T))
      : (T = t[34]),
    T
  );
}
function R(e, t) {
  return e + t.n_reactions;
}
function z(e, t) {
  return e + t.n_reactions_plus1;
}
function B(e, t) {
  return e + (t.values.other ?? 0);
}
function V(e, t) {
  return e + t.total;
}
var H, U;
function W() {
  return (W = e(() => {
    ((H = x()), n(), s(), u(), l(), M(), (U = g()));
  }))();
}
function ae(e) {
  return G.filter(
    ({ key: t }) =>
      (t !== `reactions` && t !== `sentiment`) ||
      e == null ||
      e.data.some(({ n_reactions: e }) => e > 0),
  );
}
var G;
function K() {
  return (K = e(() => {
    G = [
      {
        key: `issues`,
        unit: `issues`,
        fields: [{ key: `issues`, field: `n_comments` }],
      },
      {
        key: `reviews`,
        unit: `reviews`,
        fields: [{ key: `reviews`, field: `n_reviews` }],
      },
      {
        key: `priorities`,
        unit: `issues`,
        fields: [
          { key: `p0`, field: `n_comments_p0` },
          { key: `p1`, field: `n_comments_p1` },
          { key: `p2`, field: `n_comments_p2` },
        ],
      },
      {
        key: `reactions`,
        unit: `reactions`,
        fields: [
          { key: `plus1`, field: `n_reactions_plus1` },
          { key: `minus1`, field: `n_reactions_minus1` },
          { key: `other`, field: `n_reactions_other` },
        ],
      },
      {
        key: `sentiment`,
        unit: `percent`,
        fields: [
          { key: `plus1`, field: `n_reactions_plus1` },
          { key: `minus1`, field: `n_reactions_minus1` },
          { key: `other`, field: `n_reactions_other` },
        ],
      },
    ];
  }))();
}
function oe(e) {
  let t = (0, q.c)(41),
    { isActive: n, isPolling: i, reduceMotion: a, scope: s } = e,
    c = i === void 0 || i,
    l = f(s === `business` ? `1014047933` : `393259752`),
    u = (0, J.use)(F)?.scope ?? null,
    p = r(),
    m = d(),
    [g, _] = (0, J.useState)(30),
    [v, y] = (0, J.useState)(null),
    b;
  t[0] !== p || t[1] !== g || t[2] !== n || t[3] !== c || t[4] !== s
    ? ((b = te({ isPolling: c, auth: p, days: g, enabled: n, scope: s })),
      (t[0] = p),
      (t[1] = g),
      (t[2] = n),
      (t[3] = c),
      (t[4] = s),
      (t[5] = b))
    : (b = t[5]);
  let x = h(b),
    { data: S, isError: C, isLoading: w, refetch: T } = x,
    E =
      w &&
      !C &&
      S == null &&
      v?.accountId === (p.accountId ?? null) &&
      v.userId === (p.userId ?? null),
    O = E ? v.data : S,
    k =
      !a &&
      S != null &&
      v?.accountId === (p.accountId ?? null) &&
      v.userId === (p.userId ?? null) &&
      v.data !== S,
    A;
  t[6] === T
    ? (A = t[7])
    : ((A = () => {
        T();
      }),
      (t[6] = T),
      (t[7] = A));
  let j;
  t[8] !== E ||
  t[9] !== C ||
  t[10] !== w ||
  t[11] !== a ||
  t[12] !== k ||
  t[13] !== A
    ? ((j = {
        animateDataChanges: k,
        isError: C,
        isLoading: w,
        isUpdating: E,
        reduceMotion: a,
        onRetry: A,
      }),
      (t[8] = E),
      (t[9] = C),
      (t[10] = w),
      (t[11] = a),
      (t[12] = k),
      (t[13] = A),
      (t[14] = j))
    : (j = t[14]);
  let M = j,
    N;
  t[15] !== x || t[16] !== n
    ? ((N = n ? (0, Y.jsx)(re, { chart: `code_review`, queries: [x] }) : null),
      (t[15] = x),
      (t[16] = n),
      (t[17] = N))
    : (N = t[17]);
  let P;
  t[18] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((P = (0, Y.jsx)(o, {
        id: `settings.usage.billing.codeReview.title`,
        defaultMessage: `Code review`,
        description: `Heading for analytics about the account holder's Codex code reviews, discovered issues, and reactions`,
      })),
      (t[18] = P))
    : (P = t[18]);
  let I;
  t[19] === m
    ? (I = t[20])
    : ((I = m.formatMessage({
        id: `settings.usage.billing.codeReview.periodLabel`,
        defaultMessage: `Code review time range`,
        description: `Accessible label for the seven-day or thirty-day date-range selector shared by all desktop Codex code review analytics charts`,
      })),
      (t[19] = m),
      (t[20] = I));
  let L;
  t[21] !== u || t[22] !== p || t[23] !== g || t[24] !== O
    ? ((L = (e) => {
        (e !== g && ne(u, `code_review`, e),
          y(
            O?.data.some(se)
              ? {
                  accountId: p.accountId ?? null,
                  data: O,
                  userId: p.userId ?? null,
                }
              : null,
          ),
          _(e));
      }),
      (t[21] = u),
      (t[22] = p),
      (t[23] = g),
      (t[24] = O),
      (t[25] = L))
    : (L = t[25]);
  let R;
  t[26] !== g || t[27] !== I || t[28] !== L
    ? ((R = (0, Y.jsx)(D.Header, {
        actionsAlignment: `end`,
        title: P,
        actions: (0, Y.jsx)(ee, { ariaLabel: I, days: g, onChange: L }),
      })),
      (t[26] = g),
      (t[27] = I),
      (t[28] = L),
      (t[29] = R))
    : (R = t[29]);
  let z;
  t[30] !== l || t[31] !== O || t[32] !== s || t[33] !== M
    ? ((z = ae(O).map((e) =>
        (0, Y.jsx)(
          ie,
          { consumerAnalytics: l, chart: e, metrics: O, scope: s, status: M },
          e.key,
        ),
      )),
      (t[30] = l),
      (t[31] = O),
      (t[32] = s),
      (t[33] = M),
      (t[34] = z))
    : (z = t[34]);
  let B;
  t[35] === z
    ? (B = t[36])
    : ((B = (0, Y.jsx)(D.Content, { className: `gap-3`, children: z })),
      (t[35] = z),
      (t[36] = B));
  let V;
  return (
    t[37] !== R || t[38] !== B || t[39] !== N
      ? ((V = (0, Y.jsxs)(D, { children: [N, R, B] })),
        (t[37] = R),
        (t[38] = B),
        (t[39] = N),
        (t[40] = V))
      : (V = t[40]),
    V
  );
}
function se(e) {
  let { n_comments: t, n_reactions: n, n_reviews: r } = e;
  return t > 0 || n > 0 || r > 0;
}
var q, J, Y;
function X() {
  return (X = e(() => {
    ((q = x()),
      C(),
      (J = m()),
      s(),
      c(),
      P(),
      O(),
      i(),
      j(),
      W(),
      K(),
      I(),
      L(),
      (Y = g()));
  }))();
}
function ce(e) {
  let n = (0, Z.c)(4),
    { isPolling: r } = e,
    i = r === void 0 || r,
    { data: a } = w(S),
    { plan: o } = k(a?.credits?.balance != null),
    s = t(),
    c = b(o) ? `business` : `consumer`,
    l;
  return (
    n[0] !== i || n[1] !== s || n[2] !== c
      ? ((l = (0, Q.jsx)(oe, {
          isActive: !0,
          isPolling: i,
          reduceMotion: s,
          scope: c,
        })),
        (n[0] = i),
        (n[1] = s),
        (n[2] = c),
        (n[3] = l))
      : (l = n[3]),
    l
  );
}
var Z, Q;
function $() {
  return ($ = e(() => {
    ((Z = x()), _(), A(), y(), T(), v(), X(), (Q = g()));
  }))();
}
$();
export { ce as UsageCodeReviewSettings };
//# sourceMappingURL=code-review-settings-3decbc528ed0.js.map
