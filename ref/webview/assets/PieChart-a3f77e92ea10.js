import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Oin as t,
  Rin as n,
  cfn as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import {
  C as a,
  S as o,
  _ as s,
  b as c,
  c as l,
  d as u,
  f as d,
  g as f,
  h as p,
  l as m,
  m as h,
  p as g,
  s as ee,
  u as _,
  v,
  y as te,
} from "./i18n-8bcaa0f4a22a.js";
function ne(e) {
  let t = {};
  if (!e) return t;
  for (let [n, r] of Object.entries(e))
    (n === `role` ||
      n === `id` ||
      n.startsWith(`data-`) ||
      n.startsWith(`aria-`)) &&
      (t[n] = r);
  return t;
}
function y(e) {
  return `${e * k + Math.max(0, e - 1) * A + j}px`;
}
function b(e, t, n) {
  return typeof t != `number` ||
    !Number.isFinite(t) ||
    !Number.isFinite(n) ||
    n === 0
    ? null
    : e.formatNumber(t / n, { maximumFractionDigits: 1, style: `percent` });
}
function x(e) {
  return e && typeof e == `object` ? e : null;
}
function re(e) {
  let t = x(e);
  return typeof t?.formatted == `string` ? t.formatted : null;
}
function ie(e) {
  let {
      data: t = [],
      series: r = [T],
      xAxis: i,
      showLegend: o = !0,
      legendMaxRows: f,
      dimInactiveSlices: m = !1,
      showTooltip: y = !0,
      tooltipOffset: b = 6,
      tooltipAnimationDuration: x = 600,
      tooltipAllowEscapeViewBox: ie,
      showValueLabels: k = !1,
      showLabelLines: A = !1,
      disableAnimation: j = !1,
      animationBegin: M = 400,
      animationDuration: P = 1500,
      innerRadius: F,
      outerRadius: de = `80%`,
      startAngle: fe = 90,
      endAngle: pe = -270,
      paddingAngle: me,
      cornerRadius: he,
      sliceStrokeWidth: ge = 2,
      tooltipValueMode: _e = `value`,
      minHeight: I,
      height: L,
      aspectRatio: ve,
      tooltipValueFormatter: ye,
      children: be,
      ...xe
    } = c(e),
    Se = ne(e),
    R = n(),
    { theme: z, isPrimarilyTouchDevice: Ce } = a(),
    B = te(),
    V = (0, S.useId)(),
    [H, U] = (0, S.useState)(null),
    [we, W] = (0, S.useState)(!1),
    Te = ve ?? (L || I ? void 0 : 4 / 3),
    Ee =
      typeof f == `number` && Number.isFinite(f) && f > 0
        ? Math.floor(f)
        : void 0,
    G = r[0] ?? T,
    K = typeof i == `string` ? null : i,
    q = typeof i == `string` ? i : (K?.dataKey ?? ``),
    J = K?.labels ?? ce,
    Y = v(z, G.color),
    X = (0, S.useMemo)(
      () => (s(Y ?? ``) ? N.map((e) => `var(--${Y}-${e})`) : Y ? [Y] : le),
      [Y],
    ),
    De = (0, S.useCallback)(
      (e, t) => {
        let n = e[q];
        if (n == null) return `Slice ${t + 1}`;
        let r = String(n);
        return J[r] ?? r;
      },
      [q, J],
    ),
    Z = (0, S.useMemo)(
      () =>
        t.map((e, t) => {
          let n = e,
            r = se(z, n.fill) ?? X[t % Math.max(1, X.length)],
            i = se(z, n.stroke) ?? `var(--color-surface)`;
          return {
            ...e,
            fill: r,
            stroke: i,
            __sliceId: `${V}-${t}`,
            __sliceLabel: De(n, t),
          };
        }),
      [V, X, t, De, z],
    );
  (0, S.useLayoutEffect)(() => {
    (U(null), W(!1));
  }, [t]);
  let Oe = (0, S.useMemo)(
      () =>
        Z.map((e) => ({
          color: e.fill,
          dataKey: G.dataKey,
          payload: { value: e.__sliceLabel, __sliceId: e.__sliceId },
          type: `square`,
          value: e.__sliceLabel,
        })),
      [Z, G.dataKey],
    ),
    ke = Z.reduce((e, t) => {
      let n = t[G.dataKey];
      return typeof n == `number` && Number.isFinite(n) ? e + n : e;
    }, 0),
    Ae = (0, S.useCallback)(
      (e, t) => {
        try {
          return B(e, { tooltip: t });
        } catch {
          return null;
        }
      },
      [B],
    ),
    Q = (0, S.useCallback)((e, t) => re(t) ?? p(R, e, G), [R, G]),
    je = (0, S.useCallback)(
      ({ x: e, y: t, textAnchor: n, value: r, payload: i }) => {
        if (typeof e != `number` || typeof t != `number`) return null;
        let a = Q(r, i);
        return a == null || a === ``
          ? null
          : (0, C.jsx)(`text`, {
              x: e,
              y: t,
              textAnchor:
                n === `start` ||
                n === `middle` ||
                n === `end` ||
                n === `inherit`
                  ? n
                  : `middle`,
              className: w.ValueLabel,
              children: a,
            });
      },
      [Q],
    ),
    Me = (0, S.useCallback)((e) => {
      (W(!0), U(e));
    }, []),
    $ = (0, S.useCallback)(() => {
      U(null);
    }, []),
    Ne = (0, S.useCallback)(
      (e, t) => {
        let n = Z[t];
        n && (W(!0), U(n.__sliceId));
      },
      [Z],
    );
  return (0, C.jsx)(ee, {
    as: `div`,
    ...Se,
    className: h(w.Chart),
    "data-w-component": `pie-chart`,
    aspectRatio: Te,
    height: L,
    minHeight: I,
    ...xe,
    children: (0, C.jsx)(d, {
      children: (0, C.jsxs)(u, {
        onMouseLeave: m && !Ce ? $ : void 0,
        children: [
          y &&
            (0, C.jsx)(g, {
              offset: b,
              animationDuration: x,
              isAnimationActive: x > 0,
              allowEscapeViewBox: ie,
              content: (e) =>
                (0, C.jsx)(ae, {
                  series: G,
                  valueFormatter: ye,
                  evaluateTooltipExpression: Ae,
                  formatValue: Q,
                  onDismiss: $,
                  total: ke,
                  valueMode: _e,
                  ...e,
                }),
            }),
          o &&
            (0, C.jsx)(ue, {
              payload: Oe,
              content: (e) =>
                (0, C.jsx)(oe, {
                  activeSliceId: m ? H : void 0,
                  maxRows: Ee,
                  onSliceHoverEnd: $,
                  onSliceHoverStart: Me,
                  ...e,
                }),
            }),
          (0, C.jsx)(_, {
            data: Z,
            dataKey: G.dataKey,
            nameKey: `__sliceLabel`,
            cx: `50%`,
            cy: `50%`,
            innerRadius: F,
            outerRadius: de,
            startAngle: fe,
            endAngle: pe,
            paddingAngle: me,
            cornerRadius: he,
            isAnimationActive: !j && !we,
            animationBegin: M,
            animationDuration: P,
            activeShape: m ? D : void 0,
            inactiveShape: m ? O : void 0,
            onMouseEnter: m ? Ne : void 0,
            onMouseLeave: m ? $ : void 0,
            onClick: m ? Ne : void 0,
            label: k ? je : !1,
            labelLine: k ? A : !1,
            children: Z.map((e) =>
              (0, C.jsx)(
                l,
                {
                  fill: e.fill,
                  opacity: H == null || H === e.__sliceId ? void 0 : E,
                  stroke: e.stroke,
                  strokeWidth: ge,
                },
                e.__sliceId,
              ),
            ),
          }),
        ],
      }),
    }),
  });
}
function ae({
  active: e,
  payload: t,
  series: r,
  total: i,
  valueMode: a,
  valueFormatter: o,
  evaluateTooltipExpression: s,
  formatValue: c,
  onDismiss: l,
}) {
  let u = n();
  if (
    ((0, S.useLayoutEffect)(() => {
      (!e || !t?.length) && l();
    }, [e, l, t?.length]),
    !e || !t?.length)
  )
    return null;
  let d = t[0],
    f = x(d.payload),
    p = f?.__sliceLabel,
    m =
      typeof d.name == `string`
        ? d.name
        : d.name == null
          ? typeof p == `string`
            ? p
            : ``
          : String(d.name);
  if (o?.type === `xAxisOnly`)
    return (0, C.jsx)(`div`, {
      className: w.ChartTooltip,
      children: (0, C.jsx)(`div`, { className: w.TooltipValue, children: m }),
    });
  let h = {
      value: d.value,
      dataKey: d.dataKey,
      name: d.name,
      payload: d.payload,
      color: d.color,
      seriesLabel: r.label,
      xAxisLabel: m,
    },
    g =
      o?.type === `expression` && s
        ? s(o.expression, h)
        : o?.type === `xAxisLabel`
          ? m
          : null,
    ee = a === `percent` ? b(u, d.value, i) : null,
    _ = g ?? ee ?? c(d.value, d.payload) ?? ``,
    v = m !== `` && !(o?.type === `xAxisLabel` && !r.label);
  return (0, C.jsxs)(`div`, {
    className: w.ChartTooltip,
    children: [
      v && (0, C.jsx)(`div`, { className: w.TooltipHeader, children: m }),
      (0, C.jsxs)(`div`, {
        className: `width-full flex flex-wrap items-center gap-1.5`,
        children: [
          (0, C.jsx)(`div`, {
            className: `h-2.5 w-2.5 shrink-0 rounded-full`,
            style: {
              background: typeof f?.fill == `string` ? f.fill : d.color,
            },
          }),
          (0, C.jsxs)(`div`, {
            className: `flex flex-1 items-center justify-between gap-3`,
            children: [
              r.label &&
                (0, C.jsx)(`span`, {
                  className: w.TooltipSeriesLabel,
                  children: r.label,
                }),
              (0, C.jsx)(`span`, { className: w.TooltipValue, children: _ }),
            ],
          }),
        ],
      }),
    ],
  });
}
function oe({
  activeSliceId: e,
  className: t,
  payload: n,
  maxRows: r,
  onSliceHoverEnd: i,
  onSliceHoverStart: a,
}) {
  if (!n?.length) return null;
  let o = r != null && r > 1,
    s = r == null ? void 0 : { maxHeight: y(r) },
    c = (e) => {
      e.pointerType === `touch` && i?.();
    },
    l = (e) => {
      e.pointerType !== `touch` && i?.();
    },
    u = (e, t) => {
      t.pointerType !== `touch` && a?.(e);
    };
  return (0, C.jsx)(`div`, {
    className: h(
      `flex items-center justify-center pt-3`,
      o ? `flex-wrap gap-x-4 gap-y-1.5` : `gap-4`,
      r != null && `overflow-hidden`,
      t,
    ),
    onPointerDown: c,
    onPointerLeave: l,
    style: s,
    children: n.map((t) => {
      let n = t.value == null ? `` : String(t.value),
        r = x(t.payload),
        i = typeof r?.__sliceId == `string` ? r.__sliceId : null,
        a = i == null ? void 0 : (e) => u(i, e);
      return n === ``
        ? null
        : (0, C.jsxs)(
            `div`,
            {
              className: h(
                `flex max-w-full min-w-0 items-center gap-1.5 px-2 py-1`,
                w.LegendItem,
              ),
              "data-w-dimmed": e != null && e !== i ? `` : void 0,
              onPointerEnter: a,
              children: [
                (0, C.jsx)(`div`, {
                  className: `h-2.5 w-2.5 shrink-0 rounded-full`,
                  style: { backgroundColor: t.color },
                }),
                (0, C.jsx)(`span`, {
                  className: `min-w-0 truncate`,
                  children: n,
                }),
              ],
            },
            n,
          );
    }),
  });
}
function se(e, t) {
  if (
    (typeof t == `string` && t !== ``) ||
    (typeof t == `object` && t && `light` in t && `dark` in t)
  )
    return v(e, t);
}
var S, C, w, T, ce, E, D, O, k, A, j, M, N, P, le, ue;
function F() {
  return (F = e(() => {
    (f(),
      o(),
      (S = r()),
      t(),
      (C = i()),
      (w = {
        Chart: `PieChart_Chart`,
        ChartTooltip: `PieChart_ChartTooltip`,
        LegendItem: `PieChart_LegendItem`,
        TooltipHeader: `PieChart_TooltipHeader`,
        TooltipSeriesLabel: `PieChart_TooltipSeriesLabel`,
        TooltipValue: `PieChart_TooltipValue`,
        ValueLabel: `PieChart_ValueLabel`,
      }),
      (T = { dataKey: `` }),
      (ce = {}),
      (E = 0.5),
      (D = { opacity: 1 }),
      (O = { opacity: E }),
      (k = 28),
      (A = 6),
      (j = 12),
      (M = [400, 500, 600, 300, 200]),
      (N = [500, 200, 400, 600, 300]),
      (P = [`blue`, `purple`, `orange`, `green`, `red`, `yellow`, `pink`]),
      (le = M.flatMap((e) => P.map((t) => `var(--${t}-${e})`))),
      (ue = m));
  }))();
}
export { F as n, ie as t };
//# sourceMappingURL=PieChart-a3f77e92ea10.js.map
