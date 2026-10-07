import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Abt as t,
  Bm as n,
  Din as r,
  FE as i,
  HMt as a,
  Hcn as o,
  IE as s,
  LE as c,
  Lbt as l,
  ME as u,
  Mst as d,
  Nin as f,
  Nst as p,
  Oin as m,
  PE as h,
  RE as g,
  Rin as _,
  Ucn as v,
  Vm as y,
  WMt as b,
  Y5t as x,
  _7t as S,
  cC as C,
  cfn as w,
  eln as T,
  f7t as E,
  i7t as D,
  kbt as O,
  oC as k,
  pC as A,
  s7t as j,
  sfn as M,
} from "./app-shared-122c56612a72.js";
import {
  GD as N,
  HD as ee,
  Ju as te,
  KFn as ne,
  Mqt as re,
  Uz as ie,
  Wz as ae,
  aet as oe,
  cet as se,
  det as ce,
  e1t as le,
  iet as ue,
  jqt as de,
  let as fe,
  n1t as pe,
  net as me,
  oet as he,
  qFn as ge,
  qu as _e,
  set as P,
  t1t as ve,
  uet as ye,
} from "./app-initial-69cd8dbddec5.js";
import {
  l as be,
  n as xe,
  t as Se,
  u as Ce,
} from "./appgen-site-detail-layout-6fb37ad74e4a.js";
import {
  a as we,
  i as Te,
  n as Ee,
  o as De,
  r as Oe,
  x as ke,
} from "./i18n-8bcaa0f4a22a.js";
import { n as Ae, r as je, t as Me } from "./chart-stores-81adc4efef1b.js";
import {
  a as Ne,
  c as Pe,
  i as Fe,
  l as F,
  n as Ie,
  o as Le,
  r as Re,
  s as I,
  t as ze,
} from "./query-195e5fe6f74b.js";
function Be(e) {
  let t = (0, L.c)(20),
    { className: n, ariaLabel: r, data: i, series: a, xAxis: o } = e,
    s = _(),
    c;
  t[0] !== i || t[1] !== s || t[2] !== a || t[3] !== o
    ? ((c = Ue(i, a, o, s)),
      (t[0] = i),
      (t[1] = s),
      (t[2] = a),
      (t[3] = o),
      (t[4] = c))
    : (c = t[4]);
  let l;
  t[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = { right: 48 }), (t[5] = l))
    : (l = t[5]);
  let u;
  t[6] === o
    ? (u = t[7])
    : ((u = typeof o == `string` ? { dataKey: o } : o), (t[6] = o), (t[7] = u));
  let d;
  t[8] === u
    ? (d = t[9])
    : ((d = { padding: l, ...u }), (t[8] = u), (t[9] = d));
  let f;
  t[10] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = { axisLine: !1, tickLine: !1, width: 44 }), (t[10] = f))
    : (f = t[10]);
  let p;
  t[11] !== i || t[12] !== a || t[13] !== d
    ? ((p = (0, R.jsx)(we, {
        data: i,
        disableAnimation: !0,
        height: `100%`,
        series: a,
        showGrid: !0,
        showLegend: !1,
        showTooltipCursor: !0,
        showTooltipMarkers: !0,
        showYAxis: !0,
        tooltipAnimationDuration: 0,
        width: `100%`,
        xAxis: d,
        yAxis: f,
      })),
      (t[11] = i),
      (t[12] = a),
      (t[13] = d),
      (t[14] = p))
    : (p = t[14]);
  let m;
  return (
    t[15] !== r || t[16] !== n || t[17] !== c || t[18] !== p
      ? ((m = (0, R.jsx)(Ve, {
          className: n,
          accessibleRows: c,
          ariaLabel: r,
          children: p,
        })),
        (t[15] = r),
        (t[16] = n),
        (t[17] = c),
        (t[18] = p),
        (t[19] = m))
      : (m = t[19]),
    m
  );
}
function Ve(e) {
  let t = (0, L.c)(25),
    { accessibleRows: n, ariaLabel: r, children: i, className: a } = e,
    s = je(),
    c = ve(),
    l = pe(c),
    u = (0, qe.useId)(),
    d = _(),
    f;
  t[0] === a ? (f = t[1]) : ((f = o(`min-w-0`, a)), (t[0] = a), (t[1] = f));
  let p = n.length === 0 ? void 0 : u,
    m = d.locale,
    h;
  t[2] !== s || t[3] !== l
    ? ((h = Me(l, s)), (t[2] = s), (t[3] = l), (t[4] = h))
    : (h = t[4]);
  let g;
  t[5] !== i || t[6] !== l
    ? ((g = (0, R.jsx)(`div`, {
        className: Je,
        "data-theme": l,
        dir: `auto`,
        children: i,
      })),
      (t[5] = i),
      (t[6] = l),
      (t[7] = g))
    : (g = t[7]);
  let v;
  t[8] !== h || t[9] !== g
    ? ((v = (0, R.jsx)(ke.Provider, { value: h, children: g })),
      (t[8] = h),
      (t[9] = g),
      (t[10] = v))
    : (v = t[10]);
  let y;
  t[11] !== d.locale || t[12] !== v
    ? ((y = (0, R.jsx)(Ee, { locale: m, children: v })),
      (t[11] = d.locale),
      (t[12] = v),
      (t[13] = y))
    : (y = t[13]);
  let b;
  t[14] !== r || t[15] !== f || t[16] !== p || t[17] !== y
    ? ((b = (0, R.jsx)(`div`, {
        className: f,
        "aria-details": p,
        "aria-label": r,
        role: `img`,
        children: y,
      })),
      (t[14] = r),
      (t[15] = f),
      (t[16] = p),
      (t[17] = y),
      (t[18] = b))
    : (b = t[18]);
  let x;
  t[19] !== n || t[20] !== u
    ? ((x =
        n.length === 0
          ? null
          : (0, R.jsx)(`ul`, {
              id: u,
              className: `sr-only`,
              children: n.map(He),
            })),
      (t[19] = n),
      (t[20] = u),
      (t[21] = x))
    : (x = t[21]);
  let S;
  return (
    t[22] !== b || t[23] !== x
      ? ((S = (0, R.jsxs)(R.Fragment, { children: [b, x] })),
        (t[22] = b),
        (t[23] = x),
        (t[24] = S))
      : (S = t[24]),
    S
  );
}
function He(e) {
  return (0, R.jsx)(`li`, { children: e }, e);
}
function Ue(e, t, n, r) {
  let i = typeof n == `string` ? n : n.dataKey;
  return e
    .map((e) => {
      let n = We(e[i]);
      if (n == null) return null;
      let a = t
        .map((t) => {
          let n = e[t.dataKey];
          return typeof n != `number` || !Number.isFinite(n)
            ? null
            : `${t.label ?? t.dataKey} ${Ge(n, t, r)}`;
        })
        .filter((e) => e != null);
      return a.length === 0 ? null : `${n}: ${a.join(`, `)}`;
    })
    .filter((e) => e != null);
}
function We(e) {
  if (typeof e == `string`) {
    let t = e.trim();
    return t.length === 0 ? null : t;
  }
  return typeof e == `number` || typeof e == `boolean` ? String(e) : null;
}
function Ge(e, t, n) {
  let r = Ke(e, t.valueFormat, n);
  return `${t.valuePrefix ?? ``}${r}${t.valueSuffix ?? ``}`;
}
function Ke(e, t, n) {
  switch (t) {
    case `integer`:
      return n.formatNumber(e, { maximumFractionDigits: 0 });
    case `raw`:
      return String(e);
    case `compact`:
    case void 0:
      return n.formatNumber(e, {
        compactDisplay: `short`,
        maximumFractionDigits: 1,
        notation: `compact`,
      });
  }
}
var L, qe, R, Je;
function z() {
  return (z = e(() => {
    ((L = M()),
      De(),
      Te(),
      Oe(),
      v(),
      (qe = w()),
      m(),
      le(),
      Ae(),
      (R = T()),
      (Je = o(
        `h-full w-full`,
        `[--alpha-05:rgba(127,127,127,0.08)]`,
        `[--alpha-10:rgba(127,127,127,0.16)]`,
        `[--color-border:var(--color-border-subtle)]`,
        `[--color-surface-elevated:var(--color-surface)]`,
        `[--color-surface-tertiary:color-mix(in_srgb,var(--color-surface-secondary)_92%,transparent)]`,
        `[--color-text-prose:var(--color-text)]`,
        `[--font-heading-xs-line-height:1.25rem]`,
        `[--font-heading-xs-size:0.875rem]`,
        `[--font-text-lg-line-height:1.75rem]`,
        `[--font-text-lg-size:1.125rem]`,
        `[--font-text-md-line-height:1.5rem]`,
        `[--font-text-md-size:1rem]`,
        `[--font-text-sm-line-height:1.125rem]`,
        `[--font-text-sm-size:0.875rem]`,
        `[--font-text-xs-line-height:1rem]`,
        `[--font-text-xs-size:0.75rem]`,
        `[--font-weight-normal:400]`,
        `[--radius-full:9999px]`,
        `[--radius-md:0.5rem]`,
        `[--radius-sm:0.375rem]`,
        `[--shadow-hairline:0_0_0_1px_var(--color-border-subtle)]`,
        `[--shadow:none]`,
        `[--text-tracking:0em]`,
      )));
  }))();
}
function Ye(e) {
  let t = (0, B.c)(7),
    { label: n, value: r } = e,
    i;
  t[0] === n
    ? (i = t[1])
    : ((i = (0, V.jsx)(`div`, {
        className: `truncate text-xs text-secondary`,
        children: n,
      })),
      (t[0] = n),
      (t[1] = i));
  let a;
  t[2] === r
    ? (a = t[3])
    : ((a = (0, V.jsx)(`div`, {
        className: `truncate text-xl leading-7 font-medium text-default`,
        children: r,
      })),
      (t[2] = r),
      (t[3] = a));
  let o;
  return (
    t[4] !== i || t[5] !== a
      ? ((o = (0, V.jsxs)(`div`, {
          className: `flex min-w-0 flex-col gap-2 rounded-xl border border-default bg-primary-soft-alpha p-4`,
          children: [i, a],
        })),
        (t[4] = i),
        (t[5] = a),
        (t[6] = o))
      : (o = t[6]),
    o
  );
}
function Xe(e) {
  let t = (0, B.c)(8),
    { children: n, className: r, label: i } = e,
    a;
  t[0] === r
    ? (a = t[1])
    : ((a = o(`flex flex-col gap-1`, r)), (t[0] = r), (t[1] = a));
  let s;
  t[2] === i
    ? (s = t[3])
    : ((s = (0, V.jsx)(`span`, {
        className: `text-xs text-secondary`,
        children: i,
      })),
      (t[2] = i),
      (t[3] = s));
  let c;
  return (
    t[4] !== n || t[5] !== a || t[6] !== s
      ? ((c = (0, V.jsxs)(`div`, { className: a, children: [s, n] })),
        (t[4] = n),
        (t[5] = a),
        (t[6] = s),
        (t[7] = c))
      : (c = t[7]),
    c
  );
}
function Ze(e) {
  let t = (0, B.c)(8),
    { ariaLabel: n, children: r, label: i } = e,
    a;
  t[0] === i
    ? (a = t[1])
    : ((a = (0, V.jsx)(`span`, { className: `truncate`, children: i })),
      (t[0] = i),
      (t[1] = a));
  let o;
  t[2] !== n || t[3] !== a
    ? ((o = (0, V.jsx)(ee, {
        className: `!w-auto max-w-full min-w-32`,
        "aria-label": n,
        color: `outline`,
        children: a,
      })),
      (t[2] = n),
      (t[3] = a),
      (t[4] = o))
    : (o = t[4]);
  let s;
  return (
    t[5] !== r || t[6] !== o
      ? ((s = (0, V.jsx)(k, {
          align: `end`,
          contentWidth: `sm`,
          triggerButton: o,
          children: r,
        })),
        (t[5] = r),
        (t[6] = o),
        (t[7] = s))
      : (s = t[7]),
    s
  );
}
function Qe(e) {
  let t = (0, B.c)(12),
    { onChange: n, range: r } = e,
    i = _(),
    a;
  t[0] !== i || t[1] !== r
    ? ((a = i.formatMessage(
        {
          id: `appgenAnalytics.controls.dateRangeLabel`,
          defaultMessage: `Date range: {range}`,
          description: `Accessible label for the analytics date range dropdown and its current value`,
        },
        { range: i.formatMessage(H[r]) },
      )),
      (t[0] = i),
      (t[1] = r),
      (t[2] = a))
    : (a = t[2]);
  let o;
  t[3] === r
    ? (o = t[4])
    : ((o = (0, V.jsx)(tt, { range: r })), (t[3] = r), (t[4] = o));
  let s;
  t[5] !== n || t[6] !== r
    ? ((s = Le.map((e) =>
        (0, V.jsx)(
          C.Item,
          {
            "aria-current": e === r ? `true` : void 0,
            rightIconAsset: e === r ? d : void 0,
            onSelect: () => {
              n(e);
            },
            children: (0, V.jsx)(tt, { range: e }),
          },
          e,
        ),
      )),
      (t[5] = n),
      (t[6] = r),
      (t[7] = s))
    : (s = t[7]);
  let c;
  return (
    t[8] !== a || t[9] !== o || t[10] !== s
      ? ((c = (0, V.jsx)(Ze, { ariaLabel: a, label: o, children: s })),
        (t[8] = a),
        (t[9] = o),
        (t[10] = s),
        (t[11] = c))
      : (c = t[11]),
    c
  );
}
function $e(e) {
  let t = (0, B.c)(2),
    { interval: n } = e;
  switch (n) {
    case `hourly`: {
      let e;
      return (
        t[0] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, V.jsx)(f, {
              id: `appgenAnalytics.interval.hourly`,
              defaultMessage: `Hourly`,
              description: `Label for analytics values grouped by hour`,
            })),
            (t[0] = e))
          : (e = t[0]),
        e
      );
    }
    case `daily`: {
      let e;
      return (
        t[1] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, V.jsx)(f, {
              id: `appgenAnalytics.interval.daily`,
              defaultMessage: `Daily`,
              description: `Label for analytics values grouped by day`,
            })),
            (t[1] = e))
          : (e = t[1]),
        e
      );
    }
  }
}
function et(e) {
  let t = (0, B.c)(6),
    { endTimeMs: n, startTimeMs: r } = e,
    i = _(),
    a;
  t[0] !== n || t[1] !== i || t[2] !== r
    ? ((a = i.formatDateTimeRange(r, n - 1, {
        dateStyle: `medium`,
        timeZone: I,
      })),
      (t[0] = n),
      (t[1] = i),
      (t[2] = r),
      (t[3] = a))
    : (a = t[3]);
  let o;
  return (
    t[4] === a
      ? (o = t[5])
      : ((o = (0, V.jsx)(V.Fragment, { children: a })), (t[4] = a), (t[5] = o)),
    o
  );
}
function tt(e) {
  let t = (0, B.c)(2),
    { range: n } = e,
    r = H[n],
    i;
  return (
    t[0] === r
      ? (i = t[1])
      : ((i = (0, V.jsx)(f, { ...r })), (t[0] = r), (t[1] = i)),
    i
  );
}
var B, V, H;
function U() {
  return (U = e(() => {
    ((B = M()),
      p(),
      v(),
      m(),
      A(),
      N(),
      F(),
      (V = T()),
      ce(),
      (H = r({
        "7d": {
          id: `appgenAnalytics.range.sevenDays`,
          defaultMessage: `Last 7 days`,
          description: `Analytics date range option for the last seven days`,
        },
        "30d": {
          id: `appgenAnalytics.range.thirtyDays`,
          defaultMessage: `Last 30 days`,
          description: `Analytics date range option for the last thirty days`,
        },
      })));
  }))();
}
function nt(e) {
  let t = (0, W.c)(18),
    { projectId: n } = e,
    r = _(),
    { data: i, isError: a, refetch: o } = S(Re, n),
    s = i?.eventNames[0],
    c;
  if (a) {
    let e;
    t[0] === o
      ? (e = t[1])
      : ((e = () => {
          o();
        }),
        (t[0] = o),
        (t[1] = e));
    let n;
    t[2] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((n = (0, K.jsx)(f, {
          id: `appgenAnalytics.events.catalogError`,
          defaultMessage: `Unable to load custom events`,
          description: `Error shown when the custom event catalog cannot load`,
        })),
        (t[2] = n))
      : (n = t[2]);
    let r;
    (t[3] === e
      ? (r = t[4])
      : ((r = (0, K.jsx)(st, { onRetry: e, children: n })),
        (t[3] = e),
        (t[4] = r)),
      (c = r));
  } else if (i == null) {
    let e;
    (t[5] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, K.jsx)(ot, {})), (t[5] = e))
      : (e = t[5]),
      (c = e));
  } else if (s == null) {
    let e;
    (t[6] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, K.jsx)(de, {
          className: `min-h-72`,
          title: (0, K.jsx)(`h3`, {
            children: (0, K.jsx)(f, {
              id: `appgenAnalytics.events.emptyTitle`,
              defaultMessage: `No custom events yet`,
              description: `Title shown when a site has no custom events`,
            }),
          }),
          description: (0, K.jsx)(f, {
            id: `appgenAnalytics.events.emptyDescription`,
            defaultMessage: `Events logged by this site will appear here`,
            description: `Description shown when a site has no custom events`,
          }),
        })),
        (t[6] = e))
      : (e = t[6]),
      (c = e));
  } else {
    let e;
    (t[7] !== i.eventNames || t[8] !== s || t[9] !== n
      ? ((e = (0, K.jsx)(
          rt,
          { eventNames: i.eventNames, initialEventName: s, projectId: n },
          n,
        )),
        (t[7] = i.eventNames),
        (t[8] = s),
        (t[9] = n),
        (t[10] = e))
      : (e = t[10]),
      (c = e));
  }
  let l;
  t[11] === r
    ? (l = t[12])
    : ((l = r.formatMessage({
        id: `appgenAnalytics.navigation.events`,
        defaultMessage: `Events`,
        description: `Tab label for custom event analytics`,
      })),
      (t[11] = r),
      (t[12] = l));
  let u;
  t[13] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = (0, K.jsx)(`h2`, {
        className: `text-base font-medium text-default`,
        children: (0, K.jsx)(f, {
          id: `appgenAnalytics.events.title`,
          defaultMessage: `Custom events`,
          description: `Heading for the custom events analytics screen`,
        }),
      })),
      (t[13] = u))
    : (u = t[13]);
  let d;
  t[14] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((d = (0, K.jsxs)(`div`, {
        className: `flex flex-col gap-1`,
        children: [
          u,
          (0, K.jsx)(`p`, {
            className: `max-w-2xl text-sm text-secondary`,
            children: (0, K.jsx)(f, {
              id: `appgenAnalytics.events.description`,
              defaultMessage: `Query events logged by your site and inspect their count over time`,
              description: `Description of the custom events analytics screen`,
            }),
          }),
        ],
      })),
      (t[14] = d))
    : (d = t[14]);
  let p;
  return (
    t[15] !== c || t[16] !== l
      ? ((p = (0, K.jsxs)(`div`, {
          id: `appgen-analytics-events`,
          className: `flex flex-col gap-6`,
          "aria-label": l,
          role: `tabpanel`,
          children: [d, c],
        })),
        (t[15] = c),
        (t[16] = l),
        (t[17] = p))
      : (p = t[17]),
    p
  );
}
function rt(e) {
  let t = (0, W.c)(37),
    { eventNames: n, initialEventName: r, projectId: i } = e,
    [a, o] = (0, G.useState)(r),
    [s, l] = (0, G.useState)(`30d`),
    [d, p] = (0, G.useState)(r),
    [m, h] = (0, G.useState)(`30d`),
    g;
  t[0] !== i || t[1] !== d || t[2] !== m
    ? ((g = { eventName: d, projectId: i, range: m }),
      (t[0] = i),
      (t[1] = d),
      (t[2] = m),
      (t[3] = g))
    : (g = t[3]);
  let { data: _, isError: v, isFetching: b, refetch: x } = S(Ie, g),
    C;
  if (v) {
    let e;
    t[4] === x
      ? (e = t[5])
      : ((e = () => {
          x();
        }),
        (t[4] = x),
        (t[5] = e));
    let n;
    t[6] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((n = (0, K.jsx)(f, {
          id: `appgenAnalytics.events.queryError`,
          defaultMessage: `Unable to query this event`,
          description: `Error shown when a custom event aggregate query fails`,
        })),
        (t[6] = n))
      : (n = t[6]);
    let r;
    (t[7] === e
      ? (r = t[8])
      : ((r = (0, K.jsx)(st, { onRetry: e, children: n })),
        (t[7] = e),
        (t[8] = r)),
      (C = r));
  } else if (_ != null) {
    let e;
    (t[9] === _
      ? (e = t[10])
      : ((e = (0, K.jsx)(at, { event: _ })), (t[9] = _), (t[10] = e)),
      (C = e));
  } else {
    let e;
    (t[11] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, K.jsx)(ot, {})), (t[11] = e))
      : (e = t[11]),
      (C = e));
  }
  let w;
  t[12] !== a || t[13] !== d || t[14] !== m || t[15] !== s || t[16] !== x
    ? ((w = (e) => {
        if ((e.preventDefault(), a === d && s === m)) {
          x();
          return;
        }
        (p(a), h(s));
      }),
      (t[12] = a),
      (t[13] = d),
      (t[14] = m),
      (t[15] = s),
      (t[16] = x),
      (t[17] = w))
    : (w = t[17]);
  let T;
  t[18] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((T = (0, K.jsx)(f, {
        id: `appgenAnalytics.events.eventControl`,
        defaultMessage: `Event`,
        description: `Label for selecting a custom event to query`,
      })),
      (t[18] = T))
    : (T = t[18]);
  let E;
  t[19] !== a || t[20] !== n
    ? ((E = (0, K.jsx)(Xe, {
        className: `min-w-[240px] flex-1`,
        label: T,
        children: (0, K.jsx)(it, { eventName: a, eventNames: n, onChange: o }),
      })),
      (t[19] = a),
      (t[20] = n),
      (t[21] = E))
    : (E = t[21]);
  let D;
  t[22] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((D = (0, K.jsx)(f, {
        id: `appgenAnalytics.controls.dateRange`,
        defaultMessage: `Date range`,
        description: `Label for the analytics date range control`,
      })),
      (t[22] = D))
    : (D = t[22]);
  let O;
  t[23] === s
    ? (O = t[24])
    : ((O = (0, K.jsx)(Xe, {
        label: D,
        children: (0, K.jsx)(Qe, { range: s, onChange: l }),
      })),
      (t[23] = s),
      (t[24] = O));
  let k, A;
  t[25] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((k = (0, K.jsx)(c, { asset: y })),
      (A = (0, K.jsx)(f, {
        id: `appgenAnalytics.events.runQuery`,
        defaultMessage: `Run query`,
        description: `Button label for running a custom event query`,
      })),
      (t[25] = k),
      (t[26] = A))
    : ((k = t[25]), (A = t[26]));
  let j;
  t[27] === b
    ? (j = t[28])
    : ((j = (0, K.jsxs)(u, {
        color: `primary`,
        loading: b,
        size: `toolbar`,
        type: `submit`,
        children: [k, A],
      })),
      (t[27] = b),
      (t[28] = j));
  let M;
  t[29] !== w || t[30] !== E || t[31] !== O || t[32] !== j
    ? ((M = (0, K.jsxs)(`form`, {
        className: `flex flex-wrap items-end gap-3 rounded-xl border border-default bg-primary-soft-alpha p-4`,
        onSubmit: w,
        children: [E, O, j],
      })),
      (t[29] = w),
      (t[30] = E),
      (t[31] = O),
      (t[32] = j),
      (t[33] = M))
    : (M = t[33]);
  let N;
  return (
    t[34] !== C || t[35] !== M
      ? ((N = (0, K.jsxs)(K.Fragment, { children: [M, C] })),
        (t[34] = C),
        (t[35] = M),
        (t[36] = N))
      : (N = t[36]),
    N
  );
}
function it(e) {
  let t = (0, W.c)(16),
    { eventName: n, eventNames: r, onChange: i } = e,
    a = _(),
    o;
  t[0] !== n || t[1] !== a
    ? ((o = a.formatMessage(
        {
          id: `appgenAnalytics.events.eventDropdownLabel`,
          defaultMessage: `Event: {eventName}`,
          description: `Accessible label for the custom event dropdown and its current value`,
        },
        { eventName: n },
      )),
      (t[0] = n),
      (t[1] = a),
      (t[2] = o))
    : (o = t[2]);
  let s;
  t[3] === n
    ? (s = t[4])
    : ((s = (0, K.jsx)(`span`, {
        className: `font-mono text-sm`,
        children: n,
      })),
      (t[3] = n),
      (t[4] = s));
  let c;
  if (t[5] !== n || t[6] !== r || t[7] !== i) {
    let e;
    (t[9] !== n || t[10] !== i
      ? ((e = (e) =>
          (0, K.jsx)(
            C.Item,
            {
              "aria-current": e === n ? `true` : void 0,
              rightIconAsset: e === n ? d : void 0,
              onSelect: () => {
                i(e);
              },
              children: (0, K.jsx)(`span`, {
                className: `font-mono text-sm`,
                children: e,
              }),
            },
            e,
          )),
        (t[9] = n),
        (t[10] = i),
        (t[11] = e))
      : (e = t[11]),
      (c = r.map(e)),
      (t[5] = n),
      (t[6] = r),
      (t[7] = i),
      (t[8] = c));
  } else c = t[8];
  let l;
  return (
    t[12] !== o || t[13] !== s || t[14] !== c
      ? ((l = (0, K.jsx)(Ze, { ariaLabel: o, label: s, children: c })),
        (t[12] = o),
        (t[13] = s),
        (t[14] = c),
        (t[15] = l))
      : (l = t[15]),
    l
  );
}
function at(e) {
  let t = (0, W.c)(47),
    { event: n } = e,
    r = _(),
    i;
  t[0] === n.eventName
    ? (i = t[1])
    : ((i = (0, K.jsx)(`div`, {
        className: `truncate font-mono text-sm font-medium text-default`,
        children: n.eventName,
      })),
      (t[0] = n.eventName),
      (t[1] = i));
  let a;
  t[2] !== n.endTimeMs || t[3] !== n.startTimeMs
    ? ((a = (0, K.jsx)(`div`, {
        className: `text-xs text-tertiary`,
        children: (0, K.jsx)(et, {
          endTimeMs: n.endTimeMs,
          startTimeMs: n.startTimeMs,
        }),
      })),
      (t[2] = n.endTimeMs),
      (t[3] = n.startTimeMs),
      (t[4] = a))
    : (a = t[4]);
  let o;
  t[5] !== i || t[6] !== a
    ? ((o = (0, K.jsxs)(`div`, {
        className: `flex min-w-0 flex-col gap-1`,
        children: [i, a],
      })),
      (t[5] = i),
      (t[6] = a),
      (t[7] = o))
    : (o = t[7]);
  let s;
  t[8] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = (0, K.jsx)(`div`, {
        className: `rounded-md bg-primary-soft-alpha px-2 py-1 text-xs text-secondary`,
        children: (0, K.jsx)(f, {
          id: `appgenAnalytics.events.aggregation`,
          defaultMessage: `Aggregation: Count`,
          description: `Fixed aggregation used by the MVP custom event query`,
        }),
      })),
      (t[8] = s))
    : (s = t[8]);
  let c;
  t[9] === o
    ? (c = t[10])
    : ((c = (0, K.jsxs)(`div`, {
        className: `flex flex-wrap items-end justify-between gap-3`,
        children: [o, s],
      })),
      (t[9] = o),
      (t[10] = c));
  let l;
  t[11] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = (0, K.jsx)(f, {
        id: `appgenAnalytics.events.totalOccurrences`,
        defaultMessage: `Total occurrences`,
        description: `Custom event query metric label for total occurrences`,
      })),
      (t[11] = l))
    : (l = t[11]);
  let u;
  t[12] !== n.totalOccurrences || t[13] !== r
    ? ((u = r.formatNumber(n.totalOccurrences, { maximumFractionDigits: 0 })),
      (t[12] = n.totalOccurrences),
      (t[13] = r),
      (t[14] = u))
    : (u = t[14]);
  let d;
  t[15] === u
    ? (d = t[16])
    : ((d = (0, K.jsx)(Ye, { label: l, value: u })), (t[15] = u), (t[16] = d));
  let p;
  t[17] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((p = (0, K.jsx)(f, {
        id: `appgenAnalytics.metric.uniqueVisitors`,
        defaultMessage: `Unique visitors`,
        description: `Site analytics metric label for unique visitors`,
      })),
      (t[17] = p))
    : (p = t[17]);
  let m;
  t[18] !== n.uniqueVisitors || t[19] !== r
    ? ((m = r.formatNumber(n.uniqueVisitors, { maximumFractionDigits: 0 })),
      (t[18] = n.uniqueVisitors),
      (t[19] = r),
      (t[20] = m))
    : (m = t[20]);
  let h;
  t[21] === m
    ? (h = t[22])
    : ((h = (0, K.jsx)(Ye, { label: p, value: m })), (t[21] = m), (t[22] = h));
  let g;
  t[23] !== h || t[24] !== d
    ? ((g = (0, K.jsxs)(`div`, {
        className: `grid grid-cols-2 gap-3`,
        children: [d, h],
      })),
      (t[23] = h),
      (t[24] = d),
      (t[25] = g))
    : (g = t[25]);
  let v;
  t[26] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((v = (0, K.jsx)(f, {
        id: `appgenAnalytics.events.countOverTime`,
        defaultMessage: `Count over time`,
        description: `Heading for the custom event count chart`,
      })),
      (t[26] = v))
    : (v = t[26]);
  let y;
  t[27] === n.interval
    ? (y = t[28])
    : ((y = (0, K.jsx)($e, { interval: n.interval }, `interval`)),
      (t[27] = n.interval),
      (t[28] = y));
  let b;
  t[29] !== n.endTimeMs || t[30] !== n.startTimeMs
    ? ((b = (0, K.jsx)(
        et,
        { endTimeMs: n.endTimeMs, startTimeMs: n.startTimeMs },
        `range`,
      )),
      (t[29] = n.endTimeMs),
      (t[30] = n.startTimeMs),
      (t[31] = b))
    : (b = t[31]);
  let x;
  t[32] !== y || t[33] !== b
    ? ((x = (0, K.jsx)(ye, {
        headingLevel: 3,
        title: v,
        detail: (0, K.jsx)(f, {
          id: `appgenAnalytics.events.chartDetail`,
          defaultMessage: `{interval} · {range}`,
          description: `Custom event chart interval and date range`,
          values: { interval: y, range: b },
        }),
      })),
      (t[32] = y),
      (t[33] = b),
      (t[34] = x))
    : (x = t[34]);
  let S;
  t[35] !== n.eventName ||
  t[36] !== n.occurrences ||
  t[37] !== n.totalOccurrences ||
  t[38] !== r
    ? ((S =
        n.totalOccurrences === 0
          ? (0, K.jsx)(`div`, {
              className: `flex h-64 items-center justify-center text-sm text-secondary`,
              children: (0, K.jsx)(f, {
                id: `appgenAnalytics.events.noOccurrences`,
                defaultMessage: `No occurrences in this period`,
                description: `Empty state shown when a custom event has no occurrences in the selected period`,
              }),
            })
          : (0, K.jsx)(Be, {
              className: `h-64`,
              ariaLabel: r.formatMessage(
                {
                  id: `appgenAnalytics.events.chartLabel`,
                  defaultMessage: `Occurrences of {eventName} over time`,
                  description: `Accessible label for the custom event count chart`,
                },
                { eventName: n.eventName },
              ),
              data: n.occurrences.map((e) => {
                let { count: t, timestampMs: n } = e;
                return {
                  count: t,
                  label: r.formatDate(n, {
                    day: `numeric`,
                    month: `short`,
                    timeZone: I,
                  }),
                };
              }),
              series: [
                {
                  color: q,
                  curveType: `monotone`,
                  dataKey: `count`,
                  fillColor: q,
                  label: r.formatMessage({
                    id: `appgenAnalytics.events.occurrences`,
                    defaultMessage: `Occurrences`,
                    description: `Series label for the custom event count chart`,
                  }),
                  type: `area`,
                  valueFormat: `integer`,
                },
              ],
              xAxis: { axisLine: !1, dataKey: `label`, tickMargin: 8 },
            })),
      (t[35] = n.eventName),
      (t[36] = n.occurrences),
      (t[37] = n.totalOccurrences),
      (t[38] = r),
      (t[39] = S))
    : (S = t[39]);
  let C;
  t[40] !== x || t[41] !== S
    ? ((C = (0, K.jsxs)(fe, { children: [x, S] })),
      (t[40] = x),
      (t[41] = S),
      (t[42] = C))
    : (C = t[42]);
  let w;
  return (
    t[43] !== g || t[44] !== C || t[45] !== c
      ? ((w = (0, K.jsxs)(K.Fragment, { children: [c, g, C] })),
        (t[43] = g),
        (t[44] = C),
        (t[45] = c),
        (t[46] = w))
      : (w = t[46]),
    w
  );
}
function ot() {
  let e = (0, W.c)(1),
    t;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, K.jsx)(`div`, {
          className: `flex min-h-72 items-center justify-center`,
          children: (0, K.jsx)(i, {}),
        })),
        (e[0] = t))
      : (t = e[0]),
    t
  );
}
function st(e) {
  let t = (0, W.c)(6),
    { children: n, onRetry: r } = e,
    i;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((i = (0, K.jsx)(f, {
        id: `appgenAnalytics.events.retry`,
        defaultMessage: `Retry`,
        description: `Button label to retry loading custom event analytics`,
      })),
      (t[0] = i))
    : (i = t[0]);
  let a;
  t[1] === r
    ? (a = t[2])
    : ((a = (0, K.jsx)(u, {
        color: `secondary`,
        size: `toolbar`,
        onClick: r,
        children: i,
      })),
      (t[1] = r),
      (t[2] = a));
  let o;
  return (
    t[3] !== n || t[4] !== a
      ? ((o = (0, K.jsx)(`div`, {
          className: `flex min-h-72 items-center justify-center`,
          children: (0, K.jsxs)(`div`, {
            className: `flex items-center gap-3 text-sm text-secondary`,
            children: [n, a],
          }),
        })),
        (t[3] = n),
        (t[4] = a),
        (t[5] = o))
      : (o = t[5]),
    o
  );
}
var W, G, K, q;
function ct() {
  return (ct = e(() => {
    ((W = M()),
      p(),
      n(),
      E(),
      (G = w()),
      m(),
      h(),
      A(),
      g(),
      re(),
      s(),
      z(),
      F(),
      Ne(),
      U(),
      (K = T()),
      (q = `var(--color-chart-green)`));
  }))();
}
function lt(e) {
  let t = (0, Y.c)(38),
    { projectId: n } = e,
    r = _(),
    i = b(`2199204045`),
    [a, o] = (0, X.useState)(`30d`),
    s;
  t[0] !== i || t[1] !== n || t[2] !== a
    ? ((s = {
        includeRequestBreakdown: i,
        granularity: `auto`,
        projectId: n,
        range: a,
      }),
      (t[0] = i),
      (t[1] = n),
      (t[2] = a),
      (t[3] = s))
    : (s = t[3]);
  let { data: c, isError: l, refetch: d } = S(Fe, s),
    p;
  if (l) {
    let e;
    t[4] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Z.jsx)(f, {
          id: `appgenAnalytics.overview.error`,
          defaultMessage: `Unable to load analytics`,
          description: `Error shown when the site analytics overview cannot load`,
        })),
        (t[4] = e))
      : (e = t[4]);
    let n;
    t[5] === d
      ? (n = t[6])
      : ((n = () => {
          d();
        }),
        (t[5] = d),
        (t[6] = n));
    let r;
    t[7] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((r = (0, Z.jsx)(f, {
          id: `appgenAnalytics.overview.retry`,
          defaultMessage: `Retry`,
          description: `Button label to retry loading the site analytics overview`,
        })),
        (t[7] = r))
      : (r = t[7]);
    let i;
    (t[8] === n
      ? (i = t[9])
      : ((i = (0, Z.jsx)(`div`, {
          className: `flex min-h-72 items-center justify-center`,
          children: (0, Z.jsxs)(`div`, {
            className: `flex items-center gap-3 text-sm text-secondary`,
            children: [
              e,
              (0, Z.jsx)(u, {
                color: `secondary`,
                size: `toolbar`,
                onClick: n,
                children: r,
              }),
            ],
          }),
        })),
        (t[8] = n),
        (t[9] = i)),
      (p = i));
  } else if (c != null) {
    let e;
    t[10] === c
      ? (e = t[11])
      : ((e = (0, Z.jsx)(mt, { overview: c })), (t[10] = c), (t[11] = e));
    let n;
    t[12] !== c.hasRequestBreakdown || t[13] !== c.topPages
      ? ((n = (0, Z.jsx)(oe, {
          pages: c.topPages,
          hasRequestBreakdown: c.hasRequestBreakdown,
        })),
        (t[12] = c.hasRequestBreakdown),
        (t[13] = c.topPages),
        (t[14] = n))
      : (n = t[14]);
    let r;
    (t[15] !== e || t[16] !== n
      ? ((r = (0, Z.jsxs)(Z.Fragment, { children: [e, n] })),
        (t[15] = e),
        (t[16] = n),
        (t[17] = r))
      : (r = t[17]),
      (p = r));
  } else {
    let e;
    (t[18] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Z.jsx)(me, { showMetrics: !1 })), (t[18] = e))
      : (e = t[18]),
      (p = e));
  }
  let m;
  t[19] !== l || t[20] !== c
    ? ((m = l ? null : (0, Z.jsx)(dt, { overview: c })),
      (t[19] = l),
      (t[20] = c),
      (t[21] = m))
    : (m = t[21]);
  let h = m;
  if (a === `7d` && c != null && !l) {
    let e;
    (t[22] === c
      ? (e = t[23])
      : ((e = (0, Z.jsx)(ut, { overview: c })), (t[22] = c), (t[23] = e)),
      (h = e));
  }
  let g;
  t[24] === r
    ? (g = t[25])
    : ((g = r.formatMessage({
        id: `appgenAnalytics.navigation.overview`,
        defaultMessage: `Overview`,
        description: `Tab label for the site analytics overview`,
      })),
      (t[24] = r),
      (t[25] = g));
  let v = h,
    y;
  t[26] === r
    ? (y = t[27])
    : ((y = r.formatMessage({
        id: `appgenAnalytics.controls.dateRange`,
        defaultMessage: `Date range`,
        description: `Label for the analytics date range control`,
      })),
      (t[26] = r),
      (t[27] = y));
  let x;
  t[28] !== a || t[29] !== y
    ? ((x = (0, Z.jsx)(_e, {
        className: `ms-auto`,
        ariaLabel: y,
        options: _t,
        selectedId: a,
        onSelect: o,
        variant: `inset`,
      })),
      (t[28] = a),
      (t[29] = y),
      (t[30] = x))
    : (x = t[30]);
  let C;
  t[31] !== h || t[32] !== x
    ? ((C = (0, Z.jsxs)(`div`, {
        className: `flex flex-wrap items-center gap-x-8 gap-y-3`,
        children: [v, x],
      })),
      (t[31] = h),
      (t[32] = x),
      (t[33] = C))
    : (C = t[33]);
  let w;
  return (
    t[34] !== p || t[35] !== g || t[36] !== C
      ? ((w = (0, Z.jsxs)(`div`, {
          id: `appgen-analytics-overview`,
          className: `flex flex-col gap-6`,
          "aria-label": g,
          role: `tabpanel`,
          children: [C, p],
        })),
        (t[34] = p),
        (t[35] = g),
        (t[36] = C),
        (t[37] = w))
      : (w = t[37]),
    w
  );
}
function ut(e) {
  let t = (0, Y.c)(21),
    { overview: n } = e,
    r = n.hasRequestBreakdown === !0,
    i;
  t[0] !== n.endTimeMs ||
  t[1] !== n.interval ||
  t[2] !== n.projectId ||
  t[3] !== n.startTimeMs ||
  t[4] !== r
    ? ((i = {
        projectId: n.projectId,
        startTimeMs: n.startTimeMs,
        endTimeMs: n.endTimeMs,
        interval: n.interval,
        includeRequestBreakdown: r,
      }),
      (t[0] = n.endTimeMs),
      (t[1] = n.interval),
      (t[2] = n.projectId),
      (t[3] = n.startTimeMs),
      (t[4] = r),
      (t[5] = i))
    : (i = t[5]);
  let { data: a, isError: o, isFetching: s, refetch: c } = S(ze, i),
    l =
      !o &&
      a?.startTimeMs === n.startTimeMs - 6048e5 &&
      a.endTimeMs === n.endTimeMs - 6048e5 &&
      a.hasRequestBreakdown === n.hasRequestBreakdown
        ? a
        : void 0,
    d;
  t[6] !== l || t[7] !== n
    ? ((d = (0, Z.jsx)(dt, { overview: n, comparison: l })),
      (t[6] = l),
      (t[7] = n),
      (t[8] = d))
    : (d = t[8]);
  let p;
  t[9] !== o || t[10] !== s || t[11] !== l
    ? ((p =
        s && l == null && !o
          ? (0, Z.jsx)(`span`, {
              className: `sr-only`,
              role: `status`,
              children: (0, Z.jsx)(f, {
                id: `appgenAnalytics.comparison.loading`,
                defaultMessage: `Loading comparison`,
                description: `Accessible status while the previous week of Site analytics loads for comparison`,
              }),
            })
          : null),
      (t[9] = o),
      (t[10] = s),
      (t[11] = l),
      (t[12] = p))
    : (p = t[12]);
  let m;
  t[13] !== o || t[14] !== s || t[15] !== c
    ? ((m = o
        ? (0, Z.jsxs)(`div`, {
            className: `flex items-center gap-3 text-sm text-secondary`,
            role: `alert`,
            children: [
              (0, Z.jsx)(f, {
                id: `appgenAnalytics.comparison.error`,
                defaultMessage: `Unable to load previous week`,
                description: `Error when the previous week of Site analytics cannot be loaded for percentage comparisons`,
              }),
              (0, Z.jsx)(u, {
                color: `secondary`,
                size: `toolbar`,
                loading: s,
                onClick: () => void c(),
                children: (0, Z.jsx)(f, {
                  id: `appgenAnalytics.comparison.retry`,
                  defaultMessage: `Retry`,
                  description: `Button to retry loading the previous week of Site analytics for comparison`,
                }),
              }),
            ],
          })
        : null),
      (t[13] = o),
      (t[14] = s),
      (t[15] = c),
      (t[16] = m))
    : (m = t[16]);
  let h;
  return (
    t[17] !== d || t[18] !== p || t[19] !== m
      ? ((h = (0, Z.jsxs)(Z.Fragment, { children: [d, p, m] })),
        (t[17] = d),
        (t[18] = p),
        (t[19] = m),
        (t[20] = h))
      : (h = t[20]),
    h
  );
}
function dt(e) {
  let t = (0, Y.c)(17),
    { overview: n, comparison: r } = e,
    i;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((i = (0, Z.jsx)(f, { ...P.uniqueVisitors })), (t[0] = i))
    : (i = t[0]);
  let a = n?.summary.uniqueVisitors,
    o = r?.summary.uniqueVisitors,
    s;
  t[1] !== a || t[2] !== o
    ? ((s = (0, Z.jsx)(J, { label: i, value: a, previousValue: o })),
      (t[1] = a),
      (t[2] = o),
      (t[3] = s))
    : (s = t[3]);
  let c;
  t[4] === n?.hasRequestBreakdown
    ? (c = t[5])
    : ((c = n?.hasRequestBreakdown
        ? (0, Z.jsx)(f, { ...P.requests })
        : (0, Z.jsx)(f, { ...P.pageViews })),
      (t[4] = n?.hasRequestBreakdown),
      (t[5] = c));
  let l = n?.summary.pageViews,
    u = r?.summary.pageViews,
    d;
  t[6] !== c || t[7] !== l || t[8] !== u
    ? ((d = (0, Z.jsx)(J, { label: c, value: l, previousValue: u })),
      (t[6] = c),
      (t[7] = l),
      (t[8] = u),
      (t[9] = d))
    : (d = t[9]);
  let p;
  t[10] !== r?.traffic || t[11] !== n
    ? ((p = n?.hasRequestBreakdown
        ? (0, Z.jsx)(J, {
            label: (0, Z.jsx)(f, { ...P.pageViews }),
            value: n.traffic.reduce(pt, 0),
            previousValue: r?.traffic.reduce(ft, 0),
          })
        : null),
      (t[10] = r?.traffic),
      (t[11] = n),
      (t[12] = p))
    : (p = t[12]);
  let m;
  return (
    t[13] !== s || t[14] !== d || t[15] !== p
      ? ((m = (0, Z.jsxs)(Z.Fragment, { children: [s, d, p] })),
        (t[13] = s),
        (t[14] = d),
        (t[15] = p),
        (t[16] = m))
      : (m = t[16]),
    m
  );
}
function ft(e, t) {
  return e + (t.requestsByType?.page_load ?? 0);
}
function pt(e, t) {
  return e + (t.requestsByType?.page_load ?? 0);
}
function J(e) {
  let t = (0, Y.c)(19),
    { label: n, value: r, previousValue: i } = e,
    a = _(),
    o,
    s;
  t[0] !== i || t[1] !== r
    ? ((o = r == null ? void 0 : Pe(r, i)),
      (s = +(o != null && o !== 0 && Math.abs(o) < 1)),
      (t[0] = i),
      (t[1] = r),
      (t[2] = o),
      (t[3] = s))
    : ((o = t[2]), (s = t[3]));
  let c = s,
    l;
  t[4] === n
    ? (l = t[5])
    : ((l = (0, Z.jsx)(`div`, {
        className: `truncate text-xs text-secondary`,
        children: n,
      })),
      (t[4] = n),
      (t[5] = l));
  let u;
  t[6] !== a || t[7] !== r
    ? ((u =
        r == null
          ? (0, Z.jsx)(ne, {
              className: `h-lh max-w-12 justify-center`,
              lines: 1,
              size: `lg`,
            })
          : a.formatNumber(r, { maximumFractionDigits: 0 })),
      (t[6] = a),
      (t[7] = r),
      (t[8] = u))
    : (u = t[8]);
  let d;
  t[9] === u
    ? (d = t[10])
    : ((d = (0, Z.jsx)(`div`, {
        className: `truncate text-base font-medium text-default`,
        children: u,
      })),
      (t[9] = u),
      (t[10] = d));
  let p;
  t[11] !== c || t[12] !== a || t[13] !== o
    ? ((p =
        o == null
          ? null
          : (0, Z.jsx)(`div`, {
              className: `text-xs text-secondary`,
              children: (0, Z.jsx)(f, {
                id: `appgenAnalytics.comparison.previousWeek`,
                defaultMessage: `{change} vs previous week`,
                description: `Percentage change in a Site analytics metric compared with the previous week. The change includes a signed, localized percentage.`,
                values: {
                  change: a.formatNumber(o / 100, {
                    style: `percent`,
                    signDisplay: `exceptZero`,
                    minimumFractionDigits: c,
                    maximumFractionDigits: c,
                  }),
                },
              }),
            })),
      (t[11] = c),
      (t[12] = a),
      (t[13] = o),
      (t[14] = p))
    : (p = t[14]);
  let m;
  return (
    t[15] !== l || t[16] !== d || t[17] !== p
      ? ((m = (0, Z.jsxs)(`div`, {
          className: `flex min-w-0 flex-col gap-0.5`,
          children: [l, d, p],
        })),
        (t[15] = l),
        (t[16] = d),
        (t[17] = p),
        (t[18] = m))
      : (m = t[18]),
    m
  );
}
function mt(e) {
  let t = (0, Y.c)(12),
    { overview: n } = e,
    r = _(),
    i;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((i = []), (t[0] = i))
    : (i = t[0]);
  let [a, o] = (0, X.useState)(i),
    s;
  if (
    t[1] !== a ||
    t[2] !== r ||
    t[3] !== n.hasRequestBreakdown ||
    t[4] !== n.interval ||
    t[5] !== n.summary.pageViews ||
    t[6] !== n.summary.uniqueVisitors ||
    t[7] !== n.traffic
  ) {
    let e = Array.from(new Set(n.traffic.flatMap(gt)))
        .filter(ht)
        .sort(),
      i = [
        `var(--color-purple)`,
        `var(--color-orange)`,
        `var(--color-green)`,
        `var(--color-blue)`,
        `var(--color-red)`,
      ],
      c = new Map([
        [
          `api_call`,
          r.formatMessage({
            id: `sitesAnalytics.metric.apiCalls`,
            defaultMessage: `API Calls`,
            description: `Count of site API requests`,
          }),
        ],
        [`page_load`, r.formatMessage(P.pageViews)],
        [
          `unclassified`,
          r.formatMessage({
            id: `sitesAnalytics.requestType.unclassified`,
            defaultMessage: `Unclassified`,
            description: `Requests with no recorded type`,
          }),
        ],
      ]),
      l = n.hasRequestBreakdown
        ? e.map((e, t) => ({
            color: i[t % i.length],
            curveType: `monotone`,
            dataKey: `requestType:${e}`,
            label: c.get(e) ?? e,
            type: `line`,
            valueFormat: `integer`,
          }))
        : [
            {
              color: `var(--color-purple)`,
              curveType: `monotone`,
              dataKey: `pageViews`,
              label: r.formatMessage(P.pageViews),
              type: `line`,
              valueFormat: `integer`,
            },
          ],
      d = [
        {
          color: `var(--color-blue)`,
          curveType: `monotone`,
          dataKey: `uniqueVisitors`,
          label: r.formatMessage(P.uniqueVisitors),
          type: `line`,
          valueFormat: `integer`,
        },
        ...l,
      ],
      p;
    t[9] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((p = (0, Z.jsx)(f, {
          id: `appgenAnalytics.traffic.title`,
          defaultMessage: `Traffic over time`,
          description: `Heading for the site traffic chart`,
        })),
        (t[9] = p))
      : (p = t[9]);
    let m;
    (t[10] === n.interval
      ? (m = t[11])
      : ((m = (0, Z.jsx)(ye, {
          headingLevel: 2,
          title: p,
          detail: (0, Z.jsx)($e, { interval: n.interval }),
        })),
        (t[10] = n.interval),
        (t[11] = m)),
      (s = (0, Z.jsxs)(fe, {
        children: [
          m,
          n.summary.pageViews === 0 && n.summary.uniqueVisitors === 0
            ? (0, Z.jsxs)(Z.Fragment, {
                children: [
                  (0, Z.jsx)(`div`, {
                    className: `flex h-72 items-center justify-center text-sm text-tertiary`,
                    children: (0, Z.jsx)(f, {
                      id: `appgenAnalytics.traffic.empty`,
                      defaultMessage: `No traffic in this period`,
                      description: `Empty state for the site traffic chart`,
                    }),
                  }),
                  (0, Z.jsx)(`div`, {
                    className: `h-lh text-xs`,
                    "aria-hidden": !0,
                  }),
                ],
              })
            : (0, Z.jsxs)(Z.Fragment, {
                children: [
                  (0, Z.jsx)(Be, {
                    className: `h-72`,
                    ariaLabel: n.hasRequestBreakdown
                      ? r.formatMessage({
                          id: `sitesAnalytics.traffic.requestTypesChartLabel`,
                          defaultMessage: `Requests by type over time`,
                          description: `Accessible label for the site traffic chart`,
                        })
                      : r.formatMessage({
                          id: `appgenAnalytics.traffic.chartLabel`,
                          defaultMessage: `Unique visitors and page views over time`,
                          description: `Accessible label for the site traffic chart`,
                        }),
                    data: n.traffic.map((t) => {
                      let {
                        pageViews: i,
                        timestampMs: a,
                        uniqueVisitors: o,
                        requestsByType: s,
                      } = t;
                      return {
                        ...Object.fromEntries(
                          e.map((e) => [`requestType:${e}`, s?.[e] ?? 0]),
                        ),
                        label: r.formatDate(a, {
                          day: `numeric`,
                          hour: n.interval === `hourly` ? `numeric` : void 0,
                          month: `short`,
                          timeZone: I,
                        }),
                        pageViews: i,
                        uniqueVisitors: o,
                      };
                    }),
                    series: d.filter((e) => !a.includes(e.dataKey)),
                    xAxis: { axisLine: !1, dataKey: `label`, tickMargin: 8 },
                  }),
                  (0, Z.jsx)(`div`, {
                    className: `flex flex-wrap items-center justify-center gap-3 text-xs text-secondary`,
                    children: d.map((e) =>
                      (0, Z.jsxs)(
                        u,
                        {
                          className: a.includes(e.dataKey)
                            ? `opacity-50`
                            : void 0,
                          "aria-pressed": !a.includes(e.dataKey),
                          color: `ghostMuted`,
                          size: `inline`,
                          onClick: () => {
                            o((t) =>
                              t.includes(e.dataKey)
                                ? t.filter((t) => t !== e.dataKey)
                                : [...t, e.dataKey],
                            );
                          },
                          children: [
                            (0, Z.jsx)(`span`, {
                              className: `size-2 rounded-full`,
                              "aria-hidden": !0,
                              style: { backgroundColor: e.color },
                            }),
                            e.label,
                          ],
                        },
                        e.dataKey,
                      ),
                    ),
                  }),
                ],
              }),
        ],
      })),
      (t[1] = a),
      (t[2] = r),
      (t[3] = n.hasRequestBreakdown),
      (t[4] = n.interval),
      (t[5] = n.summary.pageViews),
      (t[6] = n.summary.uniqueVisitors),
      (t[7] = n.traffic),
      (t[8] = s));
  } else s = t[8];
  return s;
}
function ht(e) {
  return e !== `unknown`;
}
function gt(e) {
  return Object.keys(e.requestsByType ?? {});
}
var Y, X, Z, _t;
function vt() {
  return (vt = e(() => {
    ((Y = M()),
      E(),
      (X = w()),
      m(),
      h(),
      te(),
      ge(),
      a(),
      z(),
      ue(),
      se(),
      F(),
      Ne(),
      he(),
      U(),
      (Z = T()),
      (_t = [
        {
          id: `7d`,
          label: (0, Z.jsx)(f, {
            id: `appgenAnalytics.range.short.sevenDays`,
            defaultMessage: `7d`,
            description: `Compact analytics date range option for the last seven days`,
          }),
        },
        {
          id: `30d`,
          label: (0, Z.jsx)(f, {
            id: `appgenAnalytics.range.short.thirtyDays`,
            defaultMessage: `30d`,
            description: `Compact analytics date range option for the last thirty days`,
          }),
        },
      ]));
  }))();
}
function yt(e) {
  let t = (0, Q.c)(6),
    { navigation: n, section: r } = e,
    i = j(),
    a = n?.projectId ?? i.projectId;
  if (a == null) {
    let e;
    return (
      t[0] === n
        ? (e = t[1])
        : ((e = (0, $.jsx)(be, { navigation: n, to: `/sites` })),
          (t[0] = n),
          (t[1] = e)),
      e
    );
  }
  let o;
  return (
    t[2] !== n || t[3] !== a || t[4] !== r
      ? ((o = (0, $.jsx)(bt, { navigation: n, projectId: a, section: r })),
        (t[2] = n),
        (t[3] = a),
        (t[4] = r),
        (t[5] = o))
      : (o = t[5]),
    o
  );
}
function bt(e) {
  let n = (0, Q.c)(11),
    { projectId: r, navigation: i, section: a } = e,
    o = D(),
    s = _(),
    c = b(`663642302`),
    l;
  n[0] !== c ||
  n[1] !== s ||
  n[2] !== o ||
  n[3] !== i?.onNavigate ||
  n[4] !== r ||
  n[5] !== a
    ? ((l = (e) =>
        e.status === `suspended`
          ? (0, $.jsx)(de, {
              layout: `page`,
              title: (0, $.jsx)(f, {
                id: `appgenAnalytics.disabled.title`,
                defaultMessage: `Analytics unavailable`,
                description: `Title for Site analytics when the Site has been disabled`,
              }),
              description: (0, $.jsx)(f, {
                id: `appgenAnalytics.disabled.description`,
                defaultMessage: `Analytics are unavailable while this site is disabled`,
                description: `Explanation that analytics cannot be loaded while a Site is disabled`,
              }),
            })
          : (0, $.jsxs)(`div`, {
              className: `flex flex-col gap-6`,
              children: [
                c
                  ? (0, $.jsx)(ie, {
                      ariaLabel: s.formatMessage({
                        id: `appgenAnalytics.navigation.label`,
                        defaultMessage: `Analytics sections`,
                        description: `Accessible label for navigation between site analytics sections`,
                      }),
                      selectedKey: a,
                      tabs: [
                        {
                          key: `overview`,
                          name: (0, $.jsx)(f, {
                            id: `appgenAnalytics.navigation.overview`,
                            defaultMessage: `Overview`,
                            description: `Tab label for the site analytics overview`,
                          }),
                          panelId: `appgen-analytics-overview`,
                        },
                        {
                          key: `events`,
                          name: (0, $.jsx)(f, {
                            id: `appgenAnalytics.navigation.events`,
                            defaultMessage: `Events`,
                            description: `Tab label for custom event analytics`,
                          }),
                          panelId: `appgen-analytics-events`,
                        },
                      ],
                      variant: `underline`,
                      onSelect: (e) => {
                        (i?.onNavigate ?? o)(e === `overview` ? t(r) : O(r));
                      },
                    })
                  : null,
                a === `overview`
                  ? (0, $.jsx)(lt, { projectId: r })
                  : (0, $.jsx)(nt, { projectId: r }),
              ],
            })),
      (n[0] = c),
      (n[1] = s),
      (n[2] = o),
      (n[3] = i?.onNavigate),
      (n[4] = r),
      (n[5] = a),
      (n[6] = l))
    : (l = n[6]);
  let u;
  return (
    n[7] !== i || n[8] !== r || n[9] !== l
      ? ((u = (0, $.jsx)(Se, {
          navigation: i,
          projectId: r,
          selectedTab: `analytics`,
          children: l,
        })),
        (n[7] = i),
        (n[8] = r),
        (n[9] = l),
        (n[10] = u))
      : (u = n[10]),
    u
  );
}
var Q, $;
function xt() {
  return (xt = e(() => {
    ((Q = M()),
      m(),
      x(),
      re(),
      ae(),
      a(),
      l(),
      xe(),
      Ce(),
      ct(),
      vt(),
      ($ = T()));
  }))();
}
xt();
export { yt as AppgenAnalyticsPage };
//# sourceMappingURL=page-6fa51b0650cc.js.map
