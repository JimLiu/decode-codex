import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as t,
  Ucn as n,
  eln as r,
  f7t as i,
  sfn as a,
  y7t as o,
} from "./app-shared-122c56612a72.js";
import { abt as s, ibt as c } from "./app-initial-69cd8dbddec5.js";
import {
  a as l,
  i as u,
  n as d,
  o as f,
  r as p,
  x as m,
} from "./i18n-8bcaa0f4a22a.js";
import { n as h, r as g, t as _ } from "./chart-stores-81adc4efef1b.js";
import {
  a as v,
  i as y,
  o as b,
  r as x,
  t as S,
} from "./bar-sizing-68556055c004.js";
import { n as C, t as w } from "./chart-colors-7214911051c2.js";
import { n as T, t as E } from "./PieChart-a3f77e92ea10.js";
function D(e, t, n) {
  let r = {},
    i = e.chartType === `bar` && e.layout === `vertical`,
    a =
      e.chartType === `line` &&
      e.xAxisScale === `linear` &&
      e.data.length > 0 &&
      e.data.every((t) => {
        let n = t[e.xKey];
        return typeof n == `number` && Number.isFinite(n);
      });
  for (let n of t) {
    let t = n[e.xKey];
    t != null && (r[String(t)] = i ? j(t, F) : M(t));
  }
  let o = { axisLine: !1, dataKey: e.xKey, labels: r, tickMargin: N };
  return (
    i
      ? (o.interval = 0)
      : ((e.chartType === `scatter` || a) && (o.type = `number`),
        a && (o.domain = [`dataMin`, `dataMax`]),
        e.chartType === `bar`
          ? (o.padding = { left: n / 2, right: n / 2 })
          : e.chartType === `line` && (o.padding = { left: P, right: P })),
    o
  );
}
function O(e) {
  return { ...A(e), axisLine: !1, tickLine: !1, tickMargin: N };
}
function k(e) {
  return {
    domain: [`auto`, `auto`],
    ...A(e),
    axisLine: !1,
    tickLine: !1,
    tickMargin: N,
  };
}
function A(e) {
  let t = e.axes?.filter((e) => e.dimension === `y`) ?? [];
  if (t.length !== 1) return;
  let n = t[0],
    r = {};
  if ((n.domain != null && (r.domain = n.domain), Array.isArray(n.ticks))) {
    let e = n.ticks.filter((e) => Number.isFinite(e.value));
    if (e.length > 0) {
      let t = {};
      ((r.ticks = e.map(
        (e) => (e.label != null && (t[e.value] = e.label), e.value),
      )),
        Object.keys(t).length > 0 && (r.labels = t));
    }
  }
  return Object.keys(r).length > 0 ? r : void 0;
}
function j(e, t) {
  let n = M(e);
  if (n.length <= t) return n;
  let r = Math.max(1, t - 1);
  return `${n.slice(0, r).trimEnd()}…`;
}
function M(e) {
  return e == null ? `` : String(e).replace(/\s+/g, ` `).trim();
}
var N, P, F;
function I() {
  return (I = e(() => {
    ((N = 4), (P = 12), (F = 20));
  }))();
}
function ee(e, t) {
  return e.series.map((n, r) => {
    let i = t[r % t.length];
    switch (e.chartType) {
      case `line`:
        return {
          color: i,
          curveType: `linear`,
          dataKey: n.dataKey,
          label: n.label,
          type: `line`,
          valueFormat: n.valueFormat,
          valuePrefix: n.valuePrefix,
          valueSuffix: n.valueSuffix,
        };
      case `scatter`:
        return {
          color: i,
          dataKey: n.dataKey,
          label: n.label,
          type: `scatter`,
          valueFormat: n.valueFormat,
          valuePrefix: n.valuePrefix,
          valueSuffix: n.valueSuffix,
        };
      case `bar`:
      case `pie`:
        return {
          color: i,
          dataKey: n.dataKey,
          label: n.label,
          stack: n.stack,
          type: `bar`,
          valueFormat: n.valueFormat,
          valuePrefix: n.valuePrefix,
          valueSuffix: n.valueSuffix,
        };
    }
  });
}
function L(e) {
  let t = e.series[0],
    n = { dataKey: e.valueKey || t?.dataKey || `value` };
  return (
    t != null &&
      ((n.label = t.label),
      (n.valueFormat = t.valueFormat),
      (n.valuePrefix = t.valuePrefix),
      (n.valueSuffix = t.valueSuffix)),
    [n]
  );
}
function te(e) {
  let t = (0, R.c)(9),
    { children: n, theme: r } = e,
    i = g(),
    a;
  t[0] !== i || t[1] !== r
    ? ((a = _(r, i, V)), (t[0] = i), (t[1] = r), (t[2] = a))
    : (a = t[2]);
  let o;
  t[3] !== n || t[4] !== r
    ? ((o = (0, z.jsx)(`div`, {
        className: B,
        "data-theme": r,
        dir: `auto`,
        children: n,
      })),
      (t[3] = n),
      (t[4] = r),
      (t[5] = o))
    : (o = t[5]);
  let s;
  return (
    t[6] !== a || t[7] !== o
      ? ((s = (0, z.jsx)(d, {
          children: (0, z.jsx)(m.Provider, { value: a, children: o }),
        })),
        (t[6] = a),
        (t[7] = o),
        (t[8] = s))
      : (s = t[8]),
    s
  );
}
var R, z, B, V;
function H() {
  return (H = e(() => {
    ((R = a()),
      u(),
      p(),
      n(),
      h(),
      (z = r()),
      (B = t(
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
        `[--shadow:var(--shadow-lg)]`,
        `[--text-tracking:0em]`,
      )),
      (V = {}));
  }))();
}
function U(e) {
  let t = (0, ne.c)(60),
    {
      ariaLabel: n,
      barCategoryGap: r,
      barRadius: i,
      chart: a,
      data: s,
      enableLegendSeriesToggle: u,
      maxBarSize: d,
      maxTooltipEntries: f,
      setBarCategoryGapContainer: p,
      showTooltipCursor: m,
      showTooltipMarkers: h,
      theme: g,
      xAxis: _,
      yAxis: v,
    } = e,
    y = i === void 0 ? re : i,
    b = o(c),
    x,
    S,
    C,
    T,
    E,
    D,
    O,
    k,
    A,
    j,
    M,
    N,
    P,
    F,
    I,
    L,
    R,
    z;
  if (
    t[0] !== n ||
    t[1] !== r ||
    t[2] !== y ||
    t[3] !== a ||
    t[4] !== b ||
    t[5] !== s ||
    t[6] !== u ||
    t[7] !== d ||
    t[8] !== f ||
    t[9] !== p ||
    t[10] !== g
  ) {
    let e = w({
      chatTheme: b,
      isDarkMode: g === `dark`,
      colorCount: a.series.length,
    });
    ((O = n),
      (k = `box-border flex h-full min-h-0 flex-col px-2`),
      (A = p),
      (j = `img`),
      (S = te),
      (D = g),
      (x = l),
      (M = r),
      (N = y),
      (P = s),
      (F = !0),
      (I = u),
      (L = `100%`),
      (R = a.layout),
      (z = 2),
      (C = d),
      (T = f),
      (E = ee(a, e)),
      (t[0] = n),
      (t[1] = r),
      (t[2] = y),
      (t[3] = a),
      (t[4] = b),
      (t[5] = s),
      (t[6] = u),
      (t[7] = d),
      (t[8] = f),
      (t[9] = p),
      (t[10] = g),
      (t[11] = x),
      (t[12] = S),
      (t[13] = C),
      (t[14] = T),
      (t[15] = E),
      (t[16] = D),
      (t[17] = O),
      (t[18] = k),
      (t[19] = A),
      (t[20] = j),
      (t[21] = M),
      (t[22] = N),
      (t[23] = P),
      (t[24] = F),
      (t[25] = I),
      (t[26] = L),
      (t[27] = R),
      (t[28] = z));
  } else
    ((x = t[11]),
      (S = t[12]),
      (C = t[13]),
      (T = t[14]),
      (E = t[15]),
      (D = t[16]),
      (O = t[17]),
      (k = t[18]),
      (A = t[19]),
      (j = t[20]),
      (M = t[21]),
      (N = t[22]),
      (P = t[23]),
      (F = t[24]),
      (I = t[25]),
      (L = t[26]),
      (R = t[27]),
      (z = t[28]));
  let B = a.chartType === `line` && s.length <= ie,
    V = a.series.length > 1,
    H = a.chartType !== `scatter`,
    U;
  t[29] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((U = { x: !1, y: !0 }), (t[29] = U))
    : (U = t[29]);
  let q;
  t[30] !== x ||
  t[31] !== m ||
  t[32] !== h ||
  t[33] !== C ||
  t[34] !== T ||
  t[35] !== E ||
  t[36] !== B ||
  t[37] !== V ||
  t[38] !== M ||
  t[39] !== H ||
  t[40] !== N ||
  t[41] !== P ||
  t[42] !== F ||
  t[43] !== I ||
  t[44] !== L ||
  t[45] !== R ||
  t[46] !== z ||
  t[47] !== _ ||
  t[48] !== v
    ? ((q = (0, W.jsx)(x, {
        barCategoryGap: M,
        barRadius: N,
        data: P,
        disableAnimation: F,
        enableLegendSeriesToggle: I,
        height: L,
        layout: R,
        legendMaxRows: z,
        maxBarSize: C,
        maxTooltipEntries: T,
        series: E,
        showDots: B,
        showLegend: V,
        showTooltipCursor: m,
        showTooltipLabel: H,
        showTooltipMarkers: h,
        showYAxis: !0,
        tooltipAllowEscapeViewBox: U,
        tooltipAnimationDuration: G,
        tooltipOffset: K,
        width: `100%`,
        xAxis: _,
        yAxis: v,
      })),
      (t[30] = x),
      (t[31] = m),
      (t[32] = h),
      (t[33] = C),
      (t[34] = T),
      (t[35] = E),
      (t[36] = B),
      (t[37] = V),
      (t[38] = M),
      (t[39] = H),
      (t[40] = N),
      (t[41] = P),
      (t[42] = F),
      (t[43] = I),
      (t[44] = L),
      (t[45] = R),
      (t[46] = z),
      (t[47] = _),
      (t[48] = v),
      (t[49] = q))
    : (q = t[49]);
  let J;
  t[50] !== S || t[51] !== D || t[52] !== q
    ? ((J = (0, W.jsx)(S, { theme: D, children: q })),
      (t[50] = S),
      (t[51] = D),
      (t[52] = q),
      (t[53] = J))
    : (J = t[53]);
  let Y;
  return (
    t[54] !== O || t[55] !== k || t[56] !== A || t[57] !== j || t[58] !== J
      ? ((Y = (0, W.jsx)(`div`, {
          "aria-label": O,
          className: k,
          ref: A,
          role: j,
          children: J,
        })),
        (t[54] = O),
        (t[55] = k),
        (t[56] = A),
        (t[57] = j),
        (t[58] = J),
        (t[59] = Y))
      : (Y = t[59]),
    Y
  );
}
var ne, W, G, K, re, ie;
function q() {
  return (q = e(() => {
    ((ne = a()),
      f(),
      i(),
      s(),
      C(),
      H(),
      (W = r()),
      (G = 0),
      (K = 10),
      (re = 8),
      (ie = 40));
  }))();
}
function J(e) {
  return ae(e).map((e) => {
    let t = {};
    for (let [n, r] of Object.entries(e)) t[n] = oe(r);
    return t;
  });
}
function Y(e, t) {
  return e.data.map((e, n) => {
    let r = {};
    for (let [t, n] of Object.entries(e)) r[t] = se(n);
    return ((r.fill = t[n % t.length]), (r.stroke = ce), r);
  });
}
function ae(e) {
  if (e.data.length > 0) return e.data;
  let t = { [e.xKey]: e.chartType === `scatter` ? 0 : `` };
  for (let n of e.series) t[n.dataKey] = null;
  return [t];
}
function oe(e) {
  return e == null
    ? null
    : typeof e == `number`
      ? Number.isFinite(e)
        ? e
        : null
      : typeof e == `string` || typeof e == `boolean`
        ? e
        : String(e);
}
function se(e) {
  return (typeof e == `number` && Number.isFinite(e)) || typeof e == `string`
    ? e
    : e == null
      ? ``
      : String(e);
}
var ce;
function X() {
  return (X = e(() => {
    ce = `var(--color-surface)`;
  }))();
}
function le(e) {
  let t = (0, ue.c)(35),
    { ariaLabel: n, chart: r, theme: i } = e,
    {
      barCategoryGapPx: a,
      barContainerHeight: o,
      barContainerWidth: s,
      setBarContainer: c,
    } = b(),
    l,
    u,
    d,
    f,
    p,
    m,
    h,
    g,
    _,
    v,
    C,
    w;
  if (
    t[0] !== n ||
    t[1] !== a ||
    t[2] !== o ||
    t[3] !== s ||
    t[4] !== r ||
    t[5] !== c ||
    t[6] !== i
  ) {
    let e = J(r),
      b = r.layout === `vertical`,
      T = x({ dataLength: e.length, defaultGapPx: a }),
      E = y({
        containerSize: b ? o : s,
        dataLength: e.length,
        series: r.series,
      });
    ((l = U),
      (u = n),
      (p = b ? fe : T),
      (m = E),
      (h = r),
      (g = e),
      (_ = S({
        dataLength: e.length,
        isHorizontalBarChart: b,
        series: r.series,
      })),
      (v = c),
      (C = !1),
      (w = !0),
      (d = i),
      (f = D(r, e, T)),
      (t[0] = n),
      (t[1] = a),
      (t[2] = o),
      (t[3] = s),
      (t[4] = r),
      (t[5] = c),
      (t[6] = i),
      (t[7] = l),
      (t[8] = u),
      (t[9] = d),
      (t[10] = f),
      (t[11] = p),
      (t[12] = m),
      (t[13] = h),
      (t[14] = g),
      (t[15] = _),
      (t[16] = v),
      (t[17] = C),
      (t[18] = w));
  } else
    ((l = t[7]),
      (u = t[8]),
      (d = t[9]),
      (f = t[10]),
      (p = t[11]),
      (m = t[12]),
      (h = t[13]),
      (g = t[14]),
      (_ = t[15]),
      (v = t[16]),
      (C = t[17]),
      (w = t[18]));
  let T;
  t[19] === r ? (T = t[20]) : ((T = O(r)), (t[19] = r), (t[20] = T));
  let E;
  return (
    t[21] !== l ||
    t[22] !== u ||
    t[23] !== d ||
    t[24] !== f ||
    t[25] !== T ||
    t[26] !== p ||
    t[27] !== m ||
    t[28] !== h ||
    t[29] !== g ||
    t[30] !== _ ||
    t[31] !== v ||
    t[32] !== C ||
    t[33] !== w
      ? ((E = (0, de.jsx)(l, {
          ariaLabel: u,
          barCategoryGap: p,
          barRadius: m,
          chart: h,
          data: g,
          maxBarSize: _,
          setBarCategoryGapContainer: v,
          showTooltipCursor: C,
          showTooltipMarkers: w,
          theme: d,
          xAxis: f,
          yAxis: T,
        })),
        (t[21] = l),
        (t[22] = u),
        (t[23] = d),
        (t[24] = f),
        (t[25] = T),
        (t[26] = p),
        (t[27] = m),
        (t[28] = h),
        (t[29] = g),
        (t[30] = _),
        (t[31] = v),
        (t[32] = C),
        (t[33] = w),
        (t[34] = E))
      : (E = t[34]),
    E
  );
}
var ue, de, fe;
function Z() {
  return (Z = e(() => {
    ((ue = a()), I(), v(), q(), X(), (de = r()), (fe = `12%`));
  }))();
}
function pe(e) {
  let t = (0, me.c)(27),
    { ariaLabel: n, chart: r, theme: i } = e,
    a,
    o,
    s,
    c,
    l,
    u,
    d,
    f,
    p,
    m;
  if (t[0] !== n || t[1] !== r || t[2] !== i) {
    let e = J(r);
    ((a = U),
      (o = n),
      (s = r),
      (c = e),
      (l = r.series.length > 1),
      (u = ge),
      (d = !0),
      (f = !0),
      (p = i),
      (m = D(r, e, 0)),
      (t[0] = n),
      (t[1] = r),
      (t[2] = i),
      (t[3] = a),
      (t[4] = o),
      (t[5] = s),
      (t[6] = c),
      (t[7] = l),
      (t[8] = u),
      (t[9] = d),
      (t[10] = f),
      (t[11] = p),
      (t[12] = m));
  } else
    ((a = t[3]),
      (o = t[4]),
      (s = t[5]),
      (c = t[6]),
      (l = t[7]),
      (u = t[8]),
      (d = t[9]),
      (f = t[10]),
      (p = t[11]),
      (m = t[12]));
  let h;
  t[13] === r ? (h = t[14]) : ((h = k(r)), (t[13] = r), (t[14] = h));
  let g;
  return (
    t[15] !== a ||
    t[16] !== o ||
    t[17] !== h ||
    t[18] !== s ||
    t[19] !== c ||
    t[20] !== l ||
    t[21] !== u ||
    t[22] !== d ||
    t[23] !== f ||
    t[24] !== p ||
    t[25] !== m
      ? ((g = (0, he.jsx)(a, {
          ariaLabel: o,
          chart: s,
          data: c,
          enableLegendSeriesToggle: l,
          maxTooltipEntries: u,
          showTooltipCursor: d,
          showTooltipMarkers: f,
          theme: p,
          xAxis: m,
          yAxis: h,
        })),
        (t[15] = a),
        (t[16] = o),
        (t[17] = h),
        (t[18] = s),
        (t[19] = c),
        (t[20] = l),
        (t[21] = u),
        (t[22] = d),
        (t[23] = f),
        (t[24] = p),
        (t[25] = m),
        (t[26] = g))
      : (g = t[26]),
    g
  );
}
var me, he, ge;
function _e() {
  return (_e = e(() => {
    ((me = a()), I(), q(), X(), (he = r()), (ge = 8));
  }))();
}
function ve(e) {
  let t = (0, ye.c)(29),
    { ariaLabel: n, chart: r, theme: i } = e,
    a = o(c),
    s,
    l,
    u,
    d,
    f,
    p,
    m,
    h;
  if (t[0] !== n || t[1] !== r || t[2] !== a || t[3] !== i) {
    h = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      let e = w({
        chatTheme: a,
        isDarkMode: i === `dark`,
        colorCount: r.data.length,
      });
      if (r.series.length === 0) {
        h = null;
        break bb0;
      }
      ((f = n),
        (p = `box-border flex h-full min-h-0 flex-col`),
        (m = `img`),
        (l = te),
        (d = i),
        (s = E),
        (u = Y(r, e)));
    }
    ((t[0] = n),
      (t[1] = r),
      (t[2] = a),
      (t[3] = i),
      (t[4] = s),
      (t[5] = l),
      (t[6] = u),
      (t[7] = d),
      (t[8] = f),
      (t[9] = p),
      (t[10] = m),
      (t[11] = h));
  } else
    ((s = t[4]),
      (l = t[5]),
      (u = t[6]),
      (d = t[7]),
      (f = t[8]),
      (p = t[9]),
      (m = t[10]),
      (h = t[11]));
  if (h !== Symbol.for(`react.early_return_sentinel`)) return h;
  let g;
  t[12] === r ? (g = t[13]) : ((g = L(r)), (t[12] = r), (t[13] = g));
  let _;
  t[14] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_ = { x: !1, y: !0 }), (t[14] = _))
    : (_ = t[14]);
  let v;
  t[15] !== s || t[16] !== r.nameKey || t[17] !== u || t[18] !== g
    ? ((v = (0, Q.jsx)(s, {
        data: u,
        disableAnimation: !0,
        height: `100%`,
        innerRadius: `40%`,
        legendMaxRows: 2,
        outerRadius: `78%`,
        paddingAngle: Se,
        series: g,
        tooltipAllowEscapeViewBox: _,
        tooltipAnimationDuration: be,
        tooltipOffset: xe,
        tooltipValueMode: `percent`,
        width: `100%`,
        xAxis: r.nameKey,
      })),
      (t[15] = s),
      (t[16] = r.nameKey),
      (t[17] = u),
      (t[18] = g),
      (t[19] = v))
    : (v = t[19]);
  let y;
  t[20] !== l || t[21] !== d || t[22] !== v
    ? ((y = (0, Q.jsx)(l, { theme: d, children: v })),
      (t[20] = l),
      (t[21] = d),
      (t[22] = v),
      (t[23] = y))
    : (y = t[23]);
  let b;
  return (
    t[24] !== y || t[25] !== f || t[26] !== p || t[27] !== m
      ? ((b = (0, Q.jsx)(`div`, {
          "aria-label": f,
          className: p,
          role: m,
          children: y,
        })),
        (t[24] = y),
        (t[25] = f),
        (t[26] = p),
        (t[27] = m),
        (t[28] = b))
      : (b = t[28]),
    b
  );
}
var ye, Q, be, xe, Se;
function Ce() {
  return (Ce = e(() => {
    ((ye = a()),
      T(),
      i(),
      s(),
      C(),
      X(),
      H(),
      (Q = r()),
      (be = 0),
      (xe = 10),
      (Se = 0.5));
  }))();
}
function we(e) {
  let t = (0, Te.c)(23),
    { ariaLabel: n, chart: r, theme: i } = e,
    a,
    o,
    s,
    c,
    l,
    u,
    d,
    f;
  if (t[0] !== n || t[1] !== r || t[2] !== i) {
    let e = J(r);
    ((a = U),
      (o = n),
      (s = r),
      (c = e),
      (l = !0),
      (u = !1),
      (d = i),
      (f = D(r, e, 0)),
      (t[0] = n),
      (t[1] = r),
      (t[2] = i),
      (t[3] = a),
      (t[4] = o),
      (t[5] = s),
      (t[6] = c),
      (t[7] = l),
      (t[8] = u),
      (t[9] = d),
      (t[10] = f));
  } else
    ((a = t[3]),
      (o = t[4]),
      (s = t[5]),
      (c = t[6]),
      (l = t[7]),
      (u = t[8]),
      (d = t[9]),
      (f = t[10]));
  let p;
  t[11] === r ? (p = t[12]) : ((p = k(r)), (t[11] = r), (t[12] = p));
  let m;
  return (
    t[13] !== a ||
    t[14] !== o ||
    t[15] !== s ||
    t[16] !== c ||
    t[17] !== l ||
    t[18] !== u ||
    t[19] !== d ||
    t[20] !== f ||
    t[21] !== p
      ? ((m = (0, Ee.jsx)(a, {
          ariaLabel: o,
          chart: s,
          data: c,
          showTooltipCursor: l,
          showTooltipMarkers: u,
          theme: d,
          xAxis: f,
          yAxis: p,
        })),
        (t[13] = a),
        (t[14] = o),
        (t[15] = s),
        (t[16] = c),
        (t[17] = l),
        (t[18] = u),
        (t[19] = d),
        (t[20] = f),
        (t[21] = p),
        (t[22] = m))
      : (m = t[22]),
    m
  );
}
var Te, Ee;
function De() {
  return (De = e(() => {
    ((Te = a()), I(), q(), X(), (Ee = r()));
  }))();
}
function Oe(e) {
  let t = (0, ke.c)(11),
    { ariaLabel: n, chart: r, onReady: i, theme: a } = e,
    o;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = { bar: le, line: pe, pie: ve, scatter: we }), (t[0] = o))
    : (o = t[0]);
  let s = o[r.chartType],
    c;
  t[1] === i
    ? (c = t[2])
    : ((c = (e) => {
        e != null && i?.();
      }),
      (t[1] = i),
      (t[2] = c));
  let l;
  t[3] !== s || t[4] !== n || t[5] !== r || t[6] !== a
    ? ((l = (0, $.jsx)(s, { ariaLabel: n, chart: r, theme: a })),
      (t[3] = s),
      (t[4] = n),
      (t[5] = r),
      (t[6] = a),
      (t[7] = l))
    : (l = t[7]);
  let u;
  return (
    t[8] !== c || t[9] !== l
      ? ((u = (0, $.jsx)(`div`, {
          className: `contents`,
          ref: c,
          children: l,
        })),
        (t[8] = c),
        (t[9] = l),
        (t[10] = u))
      : (u = t[10]),
    u
  );
}
var ke, $;
function Ae() {
  return (Ae = e(() => {
    ((ke = a()), Z(), _e(), Ce(), De(), ($ = r()));
  }))();
}
Ae();
export { Oe as ChartWidget };
//# sourceMappingURL=chart-5885cd134f19.js.map
