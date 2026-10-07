import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Bvt as n,
  Din as r,
  Ey as i,
  FE as a,
  FG as o,
  Gvt as s,
  IE as c,
  ME as l,
  Nin as u,
  Oin as d,
  PE as f,
  PG as p,
  Rin as m,
  Ty as h,
  cC as g,
  cfn as _,
  dYt as v,
  eln as y,
  jjt as b,
  kjt as x,
  oC as S,
  pC as C,
  sfn as w,
  uYt as T,
  win as E,
} from "./app-shared-122c56612a72.js";
import { Ju as D, qu as ee } from "./app-initial-69cd8dbddec5.js";
import { m as O, p as te } from "./chartLayoutContext-85a04a96d3ad.js";
import {
  a as ne,
  c as k,
  gt as A,
  ht as j,
  n as M,
  o as N,
  s as re,
  t as P,
} from "./CartesianChart-d350b184fff1.js";
import { n as F, t as ie } from "./Tooltip-406cb5a54924.js";
import { n as ae, t as oe } from "./Line-df6d5b020ebc.js";
var I, L, R, z;
function B() {
  return (B = e(() => {
    ((I = t(_())),
      (L = _()),
      A(),
      M(),
      (R = [`axis`]),
      (z = (0, L.forwardRef)((e, t) =>
        I.createElement(P, {
          chartName: `LineChart`,
          defaultTooltipEventType: `axis`,
          validateTooltipEventTypes: R,
          tooltipPayloadSearcher: j,
          categoricalChartProps: e,
          ref: t,
        }),
      )));
  }))();
}
function se(e, t) {
  let n = t.toISOString().slice(0, 10);
  return {
    start_date: new Date(Date.parse(`${n}T00:00:00Z`) - e * 864e5)
      .toISOString()
      .slice(0, 10),
    end_date: n,
  };
}
function ce(e) {
  let t = new Map(e.timeseries.map((e) => [e.date, e])),
    n = new Set(e.metadata.missing_dates),
    r = [],
    i = Date.parse(`${e.end_date}T00:00:00Z`);
  for (let a = Date.parse(`${e.start_date}T00:00:00Z`); a < i; a += 864e5) {
    let e = new Date(a).toISOString().slice(0, 10),
      i = n.has(e) ? void 0 : t.get(e),
      o = V((e) => {
        let t = i?.metrics.find((t) => t.metric === e);
        return t?.unavailable_reason == null ? (t?.event_count ?? null) : null;
      });
    r.push({ date: e, values: o, plot: o });
  }
  let a = V((e) => r.reduce((t, n) => Math.max(t, n.values[e] ?? 0), 0));
  return r.map((e) => ({
    ...e,
    plot: V((t) => {
      let n = e.values[t],
        r = a[t] ?? 0;
      return n == null ? null : r === 0 ? 0 : (n / r) * 100;
    }),
  }));
}
function le(e, t) {
  return e.length === 0 || e.some((e) => e.values[t] == null)
    ? null
    : e.reduce((e, n) => e + (n.values[t] ?? 0), 0);
}
function V(e) {
  return {
    entity_shown: e(`entity_shown`),
    profile_open: e(`profile_open`),
    website_click: e(`website_click`),
    call_click: e(`call_click`),
  };
}
var H;
function U() {
  return (U = e(() => {
    H = [`entity_shown`, `profile_open`, `website_click`, `call_click`];
  }))();
}
function ue(e) {
  let t = (0, K.c)(42),
    { points: n, period: r, onPeriodChange: i, state: o, onRetry: s } = e,
    c = m(),
    d = (0, q.useId)(),
    [f, p] = (0, q.useState)(`all`),
    _;
  if (
    t[0] !== c ||
    t[1] !== i ||
    t[2] !== s ||
    t[3] !== r ||
    t[4] !== n ||
    t[5] !== f ||
    t[6] !== o ||
    t[7] !== d
  ) {
    let e = f === `all` ? H : [f],
      m;
    t[9] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((m = (0, J.jsx)(u, {
          id: `businessProfiles.insights.performance`,
          defaultMessage: `Performance`,
          description: `Heading for the business owner's recorded activity metrics`,
        })),
        (t[9] = m))
      : (m = t[9]);
    let v;
    t[10] === d
      ? (v = t[11])
      : ((v = (0, J.jsx)(`h2`, {
          id: d,
          className: `text-lg font-medium`,
          children: m,
        })),
        (t[10] = d),
        (t[11] = v));
    let y;
    t[12] === c
      ? (y = t[13])
      : ((y = c.formatMessage(X.selectMetric)), (t[12] = c), (t[13] = y));
    let b = X[f],
      x;
    t[14] === b
      ? (x = t[15])
      : ((x = (0, J.jsx)(u, { ...b })), (t[14] = b), (t[15] = x));
    let C;
    t[16] !== y || t[17] !== x
      ? ((C = (0, J.jsx)(l, { color: `ghost`, "aria-label": y, children: x })),
        (t[16] = y),
        (t[17] = x),
        (t[18] = C))
      : (C = t[18]);
    let w;
    t[19] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((w = [`all`, ...H]), (t[19] = w))
      : (w = t[19]);
    let T;
    t[20] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((T = w.map((e) =>
          (0, J.jsx)(
            g.Item,
            { onSelect: () => p(e), children: (0, J.jsx)(u, { ...X[e] }) },
            e,
          ),
        )),
        (t[20] = T))
      : (T = t[20]);
    let E;
    t[21] === C
      ? (E = t[22])
      : ((E = (0, J.jsx)(S, { triggerButton: C, children: T })),
        (t[21] = C),
        (t[22] = E));
    let D = String(r),
      O;
    t[23] === i
      ? (O = t[24])
      : ((O = (e) => i(e === `7` ? 7 : 28)), (t[23] = i), (t[24] = O));
    let k;
    t[25] === c
      ? (k = t[26])
      : ((k = c.formatMessage(X.dateRange)), (t[25] = c), (t[26] = k));
    let A;
    t[27] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((A = [7, 28]), (t[27] = A))
      : (A = t[27]);
    let j;
    t[28] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((j = A.map(fe)), (t[28] = j))
      : (j = t[28]);
    let M;
    t[29] !== D || t[30] !== O || t[31] !== k
      ? ((M = (0, J.jsx)(ee, {
          variant: `filter`,
          selectedId: D,
          onSelect: O,
          ariaLabel: k,
          options: j,
        })),
        (t[29] = D),
        (t[30] = O),
        (t[31] = k),
        (t[32] = M))
      : (M = t[32]);
    let N;
    t[33] !== E || t[34] !== M
      ? ((N = (0, J.jsxs)(`div`, {
          className: `flex flex-wrap items-center gap-2`,
          children: [E, M],
        })),
        (t[33] = E),
        (t[34] = M),
        (t[35] = N))
      : (N = t[35]);
    let P;
    t[36] !== N || t[37] !== v
      ? ((P = (0, J.jsxs)(`div`, {
          className: `flex flex-wrap items-center justify-between gap-2 select-none`,
          children: [v, N],
        })),
        (t[36] = N),
        (t[37] = v),
        (t[38] = P))
      : (P = t[38]);
    let F;
    (t[39] !== s || t[40] !== o
      ? ((F =
          o === `ready`
            ? null
            : (0, J.jsxs)(`div`, {
                className: `flex flex-wrap items-center gap-2 text-sm text-secondary`,
                role: o === `error` ? `alert` : `status`,
                children: [
                  o === `loading` ? (0, J.jsx)(a, {}) : null,
                  (0, J.jsx)(u, { ...X[o] }),
                  s != null && [`error`, `partial`, `unavailable`].includes(o)
                    ? (0, J.jsx)(l, {
                        color: `secondary`,
                        size: `compact`,
                        onClick: s,
                        children: (0, J.jsx)(u, {
                          id: `businessProfiles.insights.retry`,
                          defaultMessage: `Try again`,
                          description: `Retry fetching insights for the currently selected dates`,
                        }),
                      })
                    : null,
                ],
              })),
        (t[39] = s),
        (t[40] = o),
        (t[41] = F))
      : (F = t[41]),
      (_ = (0, J.jsxs)(`section`, {
        "aria-labelledby": d,
        "aria-busy": o === `loading`,
        className: `flex flex-col gap-4`,
        children: [
          P,
          F,
          n == null
            ? null
            : (0, J.jsxs)(J.Fragment, {
                children: [
                  (0, J.jsx)(`p`, {
                    className: `text-sm text-secondary`,
                    children: (0, J.jsx)(u, {
                      id: `businessProfiles.insights.recordedEvents`,
                      defaultMessage: `Daily recorded events (UTC). Clicks are profile opens; website and call clicks don’t confirm visits or completed calls. Each chart line is scaled independently.`,
                      description: `Explains business metric event definitions, UTC reporting days and independent normalization of trend lines`,
                    }),
                  }),
                  (0, J.jsxs)(h, {
                    children: [
                      (0, J.jsx)(`dl`, {
                        className: `grid grid-cols-2 gap-4 p-4 md:grid-cols-4`,
                        children: H.map((e) =>
                          (0, J.jsxs)(
                            `div`,
                            {
                              className: `flex min-w-0 flex-col gap-1`,
                              children: [
                                (0, J.jsx)(`dt`, {
                                  className: `text-sm text-secondary`,
                                  children: (0, J.jsx)(u, { ...X[e] }),
                                }),
                                (0, J.jsx)(`dd`, {
                                  className: `text-2xl font-semibold tabular-nums select-text`,
                                  children: (0, J.jsx)(G, { value: le(n, e) }),
                                }),
                              ],
                            },
                            e,
                          ),
                        ),
                      }),
                      (0, J.jsxs)(`div`, {
                        className: `flex flex-col gap-4 p-4`,
                        children: [
                          (0, J.jsxs)(`figure`, {
                            children: [
                              (0, J.jsx)(`figcaption`, {
                                className: `sr-only`,
                                children: (0, J.jsx)(u, {
                                  id: `businessProfiles.insights.chartDescription`,
                                  defaultMessage: `Daily business activity trends. Missing days appear as gaps.`,
                                  description: `Accessible description of the business insights line chart`,
                                }),
                              }),
                              (0, J.jsx)(`div`, {
                                className: `h-56 w-full`,
                                children: (0, J.jsx)(te, {
                                  width: `100%`,
                                  height: `100%`,
                                  minWidth: 1,
                                  minHeight: 1,
                                  children: (0, J.jsxs)(z, {
                                    accessibilityLayer: !0,
                                    data: [...n],
                                    children: [
                                      (0, J.jsx)(re, {
                                        dataKey: `date`,
                                        axisLine: !1,
                                        tickLine: !1,
                                        minTickGap: 24,
                                        tick: {
                                          className: `text-xs`,
                                          fill: `var(--color-text-secondary)`,
                                        },
                                        tickFormatter: (e) =>
                                          c.formatDate(`${e}T00:00:00Z`, {
                                            month: `short`,
                                            day: `numeric`,
                                            timeZone: `UTC`,
                                          }),
                                      }),
                                      (0, J.jsx)(ne, {
                                        hide: !0,
                                        domain: [0, 100],
                                      }),
                                      (0, J.jsx)(ie, {
                                        content: (t) => {
                                          let { active: r, label: i } = t,
                                            a = n.find((e) => e.date === i);
                                          return r && a != null
                                            ? (0, J.jsx)(pe, {
                                                point: a,
                                                metrics: e,
                                              })
                                            : null;
                                        },
                                      }),
                                      e.map((e) =>
                                        (0, J.jsx)(
                                          oe,
                                          {
                                            type: `linear`,
                                            dataKey: `plot.${e}`,
                                            name: c.formatMessage(X[e]),
                                            stroke: Y[e],
                                            strokeWidth: 2,
                                            dot: !1,
                                            connectNulls: !1,
                                            isAnimationActive: !1,
                                          },
                                          e,
                                        ),
                                      ),
                                    ],
                                  }),
                                }),
                              }),
                            ],
                          }),
                          (0, J.jsx)(`div`, {
                            className: `flex flex-wrap items-center justify-center gap-4 text-sm text-secondary select-none`,
                            children: e.map(de),
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
        ],
      })),
      (t[0] = c),
      (t[1] = i),
      (t[2] = s),
      (t[3] = r),
      (t[4] = n),
      (t[5] = f),
      (t[6] = o),
      (t[7] = d),
      (t[8] = _));
  } else _ = t[8];
  return _;
}
function de(e) {
  return (0, J.jsxs)(
    `span`,
    {
      className: `flex items-center gap-2`,
      children: [(0, J.jsx)(W, { metric: e }), (0, J.jsx)(u, { ...X[e] })],
    },
    e,
  );
}
function fe(e) {
  return {
    id: String(e),
    label: (0, J.jsx)(u, {
      id: `businessProfiles.insights.lastDays`,
      defaultMessage: `Last {days} days`,
      description: `Date range selector for the last seven or twenty-eight complete UTC days of business insights`,
      values: { days: e },
    }),
  };
}
function pe(e) {
  let t = (0, K.c)(15),
    { point: n, metrics: r } = e,
    i = m(),
    a;
  t[0] !== i || t[1] !== n.date
    ? ((a = i.formatDate(`${n.date}T00:00:00Z`, {
        month: `short`,
        day: `numeric`,
        year: `numeric`,
        timeZone: `UTC`,
      })),
      (t[0] = i),
      (t[1] = n.date),
      (t[2] = a))
    : (a = t[2]);
  let o;
  t[3] === a
    ? (o = t[4])
    : ((o = (0, J.jsx)(`p`, { className: `text-secondary`, children: a })),
      (t[3] = a),
      (t[4] = o));
  let s;
  if (t[5] !== r || t[6] !== n.values) {
    let e;
    (t[8] === n.values
      ? (e = t[9])
      : ((e = (e) =>
          (0, J.jsxs)(
            `div`,
            {
              className: `flex items-center justify-between gap-4`,
              children: [
                (0, J.jsxs)(`dt`, {
                  className: `flex items-center gap-2`,
                  children: [
                    (0, J.jsx)(W, { metric: e }),
                    (0, J.jsx)(u, { ...X[e] }),
                  ],
                }),
                (0, J.jsx)(`dd`, {
                  className: `tabular-nums`,
                  children: (0, J.jsx)(G, { value: n.values[e] }),
                }),
              ],
            },
            e,
          )),
        (t[8] = n.values),
        (t[9] = e)),
      (s = r.map(e)),
      (t[5] = r),
      (t[6] = n.values),
      (t[7] = s));
  } else s = t[7];
  let c;
  t[10] === s
    ? (c = t[11])
    : ((c = (0, J.jsx)(`dl`, { children: s })), (t[10] = s), (t[11] = c));
  let l;
  return (
    t[12] !== o || t[13] !== c
      ? ((l = (0, J.jsxs)(`div`, {
          className: `flex flex-col gap-0.5 rounded-xl bg-surface-elevated-secondary px-2.5 py-2 text-xs leading-4 break-words whitespace-normal text-default shadow-xl-spread ring-[0.5px] ring-border select-none`,
          role: `status`,
          "aria-live": `polite`,
          children: [o, c],
        })),
        (t[12] = o),
        (t[13] = c),
        (t[14] = l))
      : (l = t[14]),
    l
  );
}
function W(e) {
  let t = (0, K.c)(2),
    { metric: n } = e,
    r = Y[n],
    i;
  return (
    t[0] === r
      ? (i = t[1])
      : ((i = (0, J.jsx)(`svg`, {
          "aria-hidden": `true`,
          className: `h-2 w-6 shrink-0`,
          viewBox: `0 0 24 8`,
          children: (0, J.jsx)(`line`, {
            x1: 0,
            y1: 4,
            x2: 24,
            y2: 4,
            stroke: r,
            strokeWidth: 2,
          }),
        })),
        (t[0] = r),
        (t[1] = i)),
    i
  );
}
function G(e) {
  let t = (0, K.c)(2),
    { value: n } = e,
    r;
  return (
    t[0] === n
      ? (r = t[1])
      : ((r =
          n == null
            ? (0, J.jsxs)(`span`, {
                children: [
                  (0, J.jsx)(`span`, {
                    "aria-hidden": `true`,
                    children: (0, J.jsx)(u, {
                      id: `businessProfiles.insights.unavailableDash`,
                      defaultMessage: `—`,
                      description: `Compact punctuation placeholder for an unavailable business metric; a separate screen-reader label says Unavailable`,
                    }),
                  }),
                  (0, J.jsx)(`span`, {
                    className: `sr-only`,
                    children: (0, J.jsx)(u, { ...X.unavailableValue }),
                  }),
                ],
              })
            : (0, J.jsx)(E, { value: n })),
        (t[0] = n),
        (t[1] = r)),
    r
  );
}
var K, q, J, Y, X;
function Z() {
  return (Z = e(() => {
    ((K = w()),
      (q = _()),
      d(),
      ae(),
      B(),
      O(),
      F(),
      k(),
      N(),
      f(),
      C(),
      D(),
      c(),
      i(),
      U(),
      (J = y()),
      (Y = {
        entity_shown: `var(--color-green)`,
        profile_open: `var(--color-blue)`,
        website_click: `var(--color-orange)`,
        call_click: `var(--color-purple)`,
      }),
      (X = r({
        entity_shown: {
          id: `businessProfiles.insights.impressions`,
          defaultMessage: `Impressions`,
          description: `Recorded appearances of this business in ChatGPT`,
        },
        profile_open: {
          id: `businessProfiles.insights.clicks`,
          defaultMessage: `Clicks`,
          description: `Recorded opens of this business's profile`,
        },
        website_click: {
          id: `businessProfiles.insights.websiteClicks`,
          defaultMessage: `Website clicks`,
          description: `Clicks on this business's website link, not completed visits`,
        },
        call_click: {
          id: `businessProfiles.insights.callClicks`,
          defaultMessage: `Call clicks`,
          description: `Clicks on this business's call button, not completed calls`,
        },
        all: {
          id: `businessProfiles.insights.allMetrics`,
          defaultMessage: `All metrics`,
          description: `Show every business metric in the trend chart`,
        },
        selectMetric: {
          id: `businessProfiles.insights.selectMetric`,
          defaultMessage: `Choose a metric`,
          description: `Accessible label for selecting a business metric to chart`,
        },
        dateRange: {
          id: `businessProfiles.insights.dateRange`,
          defaultMessage: `Reporting period`,
          description: `Accessible label for the business insights seven or twenty-eight day selector`,
        },
        loading: {
          id: `businessProfiles.insights.loading`,
          defaultMessage: `Loading insights…`,
          description: `Business insight data request is in progress`,
        },
        partial: {
          id: `businessProfiles.insights.partial`,
          defaultMessage: `Some data is still unavailable. Incomplete totals are hidden, and missing days appear as gaps.`,
          description: `Reporting coverage is incomplete for some dates or metrics`,
        },
        unavailable: {
          id: `businessProfiles.insights.unavailable`,
          defaultMessage: `Data isn’t available for these dates yet`,
          description: `No reporting data is available; this does not mean zero activity`,
        },
        unsupported: {
          id: `businessProfiles.insights.unsupported`,
          defaultMessage: `Insights aren’t available for this business yet`,
          description: `The business profile does not yet have a supported analytics identity`,
        },
        forbidden: {
          id: `businessProfiles.insights.forbidden`,
          defaultMessage: `Insights aren’t available to this account`,
          description: `The selected account cannot read this business's insights`,
        },
        error: {
          id: `businessProfiles.insights.error`,
          defaultMessage: `Couldn’t load insights`,
          description: `Fetching business insights failed; a retry button follows`,
        },
        unavailableValue: {
          id: `businessProfiles.insights.unavailableValue`,
          defaultMessage: `Unavailable`,
          description: `Screen-reader replacement for a missing metric value displayed as a dash, not zero`,
        },
      })));
  }))();
}
function me(e) {
  let t = (0, Q.c)(28),
    { businessProfileId: r } = e,
    { accountId: i } = o(),
    [a, s] = (0, $.useState)(28),
    c;
  t[0] === a ? (c = t[1]) : ((c = se(a, new Date())), (t[0] = a), (t[1] = c));
  let l = c,
    u;
  t[2] !== i || t[3] !== r || t[4] !== l.end_date || t[5] !== l.start_date
    ? ((u = [`business-profiles`, i, r, `insights`, l.start_date, l.end_date]),
      (t[2] = i),
      (t[3] = r),
      (t[4] = l.end_date),
      (t[5] = l.start_date),
      (t[6] = u))
    : (u = t[6]);
  let d = i != null,
    f;
  t[7] !== i || t[8] !== r || t[9] !== l
    ? ((f = async (e) => {
        let { signal: t } = e;
        if (i == null) throw Error(`Insights requires a selected account`);
        let a = await n.safePost(
          `/chat/frontend/v1/business-profiles/{business_profile_id}/insights`,
          {
            additionalHeaders: {
              "ChatGPT-Account-ID": i,
              "x-openai-use-sheep": `1`,
            },
            parameters: { path: { business_profile_id: r } },
            requestBody: { ...l, compare_previous: !1 },
            expectedErrorStatuses: [401, 403, 404, 409, 503],
            signal: t,
          },
        );
        if (
          a.business_profile_id !== r ||
          a.start_date !== l.start_date ||
          a.end_date !== l.end_date
        )
          throw Error(
            `Insights response does not match the requested business and dates`,
          );
        return a;
      }),
      (t[7] = i),
      (t[8] = r),
      (t[9] = l),
      (t[10] = f))
    : (f = t[10]);
  let p;
  t[11] !== u || t[12] !== d || t[13] !== f
    ? ((p = {
        queryKey: u,
        enabled: d,
        queryFn: f,
        retry: !1,
        refetchOnMount: `always`,
        staleTime: 0,
        gcTime: 0,
      }),
      (t[11] = u),
      (t[12] = d),
      (t[13] = f),
      (t[14] = p))
    : (p = t[14]);
  let {
      data: m,
      error: h,
      isError: g,
      isFetching: _,
      isFetchedAfterMount: y,
      refetch: b,
    } = v(p),
    S = m == null || (!y && _),
    C,
    w;
  t[15] !== m || t[16] !== h || t[17] !== g || t[18] !== S
    ? ((C = !g && !S ? ce(m) : void 0),
      (w = `loading`),
      g
        ? ((w = `error`),
          h instanceof x &&
            ([401, 403, 404].includes(h.status)
              ? (w = `forbidden`)
              : h.status === 409 && (w = `unsupported`)))
        : C != null &&
          (w = C.some(_e) ? (C.some(he) ? `partial` : `ready`) : `unavailable`),
      (t[15] = m),
      (t[16] = h),
      (t[17] = g),
      (t[18] = S),
      (t[19] = C),
      (t[20] = w))
    : ((C = t[19]), (w = t[20]));
  let T;
  t[21] === b ? (T = t[22]) : ((T = () => void b()), (t[21] = b), (t[22] = T));
  let E;
  return (
    t[23] !== a || t[24] !== C || t[25] !== w || t[26] !== T
      ? ((E = (0, ye.jsx)(ue, {
          points: C,
          period: a,
          onPeriodChange: s,
          state: w,
          onRetry: T,
        })),
        (t[23] = a),
        (t[24] = C),
        (t[25] = w),
        (t[26] = T),
        (t[27] = E))
      : (E = t[27]),
    E
  );
}
function he(e) {
  return Object.values(e.values).some(ge);
}
function ge(e) {
  return e == null;
}
function _e(e) {
  return Object.values(e.values).some(ve);
}
function ve(e) {
  return e != null;
}
var Q, $, ye;
function be() {
  return (be = e(() => {
    ((Q = w()), T(), ($ = _()), p(), s(), b(), U(), Z(), (ye = y()));
  }))();
}
be();
export { me as BusinessProfileInsights };
//# sourceMappingURL=page-efa6a1ec2145.js.map
