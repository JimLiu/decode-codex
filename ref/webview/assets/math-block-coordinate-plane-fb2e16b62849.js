import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Oin as t,
  Rin as n,
  cfn as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { n as a, t as o } from "./linear-679e303fb101.js";
import { o as s, s as c } from "./control-panel-8a714d48e044.js";
import { n as l, t as u } from "./learning-block-katex-c3eca68090f3.js";
import { r as d, t as f } from "./render-cache-key-6a5bc1b4dbdc.js";
import {
  c as p,
  h as m,
  m as h,
  u as g,
} from "./learning-block-pointer-label-ef1d0378e54b.js";
import { n as _, t as v } from "./use-learning-block-drag-fe2770a378b9.js";
import { n as ee, s as y, t as te } from "./build-graph-data-26a534f8bbfd.js";
import {
  a as b,
  c as ne,
  d as re,
  i as ie,
  l as ae,
  o as x,
  r as oe,
  s as se,
  u as ce,
} from "./math-block-plane-d8cc6fa3a926.js";
import { n as le, t as ue } from "./math-block-viewport-65322be98479.js";
var de, S, fe, pe;
function me() {
  return (me = e(() => {
    (y(),
      (de = (e, t, n) => Math.min(n, Math.max(t, e))),
      (S = 6),
      (fe = 1e-9),
      (pe = ({
        clientX: e,
        clientY: t,
        rect: n,
        xScale: r,
        yToSvg: i,
        viewport: a,
        inspectableSeries: o,
        snapTargets: s,
        canvasSize: c,
      }) => {
        if (
          n.width === 0 ||
          n.height === 0 ||
          (o.length === 0 && s.length === 0)
        )
          return null;
        let l = c.width / n.width,
          u = c.height / n.height,
          d = (e - n.left) * l,
          f = (t - n.top) * u,
          p = r.invert(d),
          m = a.yDomain[0],
          h = a.yDomain[1],
          g = Math.max(0.5, (h - m) * 0.05),
          _ = null;
        for (let e of o) {
          let t = ee(e.rpn, p, e.constants);
          if (!Number.isFinite(t) || t < m - g || t > h + g) continue;
          let n = i(de(t, m, h)),
            r = Math.abs(f - n);
          (!_ || r < _.distance) && (_ = { svgY: n, yValue: t, distance: r });
        }
        let v = null;
        for (let e of s) {
          let t = r(e.x),
            n = i(e.y),
            a = Math.hypot(d - t, f - n),
            o = _ ? Math.hypot(d - t, _.svgY - n) : 1 / 0,
            s = Math.min(a, o);
          s > S ||
            ((!v || s < v.distance) &&
              (v = { target: e, svgX: t, svgY: n, distance: s }));
        }
        return v
          ? {
              svgX: v.svgX,
              svgY: v.svgY,
              x: v.target.x,
              y: v.target.y,
              label: v.target.label,
            }
          : _
            ? {
                svgX: d,
                svgY: _.svgY,
                x: Math.abs(p) <= fe ? 0 : p,
                y: _.yValue,
                label: void 0,
              }
            : null;
      }));
  }))();
}
var C,
  w,
  T,
  he,
  ge,
  _e,
  ve,
  ye,
  be,
  xe,
  Se,
  Ce,
  we,
  Te,
  Ee,
  De,
  Oe,
  ke,
  Ae,
  je,
  Me,
  Ne,
  Pe,
  Fe,
  Ie,
  Le,
  Re,
  ze,
  Be,
  Ve,
  He,
  Ue,
  We,
  E,
  Ge,
  Ke,
  qe,
  D,
  O,
  Je,
  Ye,
  Xe,
  Ze,
  Qe,
  k,
  $e,
  et,
  tt,
  nt,
  rt,
  A,
  it,
  j,
  at,
  M,
  ot,
  st,
  ct,
  N,
  lt,
  ut,
  dt,
  ft,
  pt,
  mt,
  ht,
  gt,
  P,
  _t,
  vt,
  yt,
  bt,
  xt,
  St,
  Ct,
  wt,
  Tt,
  Et,
  F,
  I,
  Dt,
  Ot,
  kt,
  At,
  jt,
  Mt,
  L,
  Nt,
  Pt,
  R,
  Ft,
  z,
  It,
  Lt,
  Rt,
  zt,
  Bt,
  Vt,
  B,
  Ht,
  V,
  H,
  Ut,
  Wt;
function U() {
  return (U = e(() => {
    (o(),
      (C = r()),
      t(),
      d(),
      l(),
      s(),
      g(),
      v(),
      y(),
      re(),
      me(),
      b(),
      x(),
      ue(),
      (w = i()),
      (T = (e, t, n) => Math.min(n, Math.max(t, e))),
      (he = 2),
      (ge = 4),
      (_e = 16),
      (ve = 16),
      (ye = 10),
      (be = 4),
      (xe = 10),
      (Se = 2),
      (Ce = 10),
      (we = 2),
      (Te = 256),
      (Ee = 220),
      (De = 6),
      (Oe = 4),
      (ke = 0.5),
      (Ae = 2.6),
      (je = 14),
      (Me = 6 / 11),
      (Ne = 5 / 8),
      (Pe = 13),
      (Fe = 18),
      (Ie = 64),
      (Le = 7),
      (Re = 0.6),
      (ze = 0.85),
      (Be = 1.75),
      (Ve = 0.7),
      (He = 3.6),
      (Ue = 2.8),
      (We = 2.2),
      (E = 0.48),
      (Ge = `8 6`),
      (Ke = 1.4),
      (qe = 0.62),
      (D = `4 5`),
      (O = `var(--text-tertiary)`),
      (Je = 2.4),
      (Ye = 0.18),
      (Xe = 0.55),
      (Ze = 1.5),
      (Qe = 5.5),
      (k = 2),
      ($e = 3.4),
      (et = 360),
      (tt = 1.2),
      (nt = 380),
      (rt = 38),
      (A = 1e-9),
      (it = 160),
      (j = 24),
      (at = 22),
      (M = 16),
      (ot = 2),
      (st = 0.5),
      (ct = 0.0015),
      (N = [
        `var(--icon-accent)`,
        `color-mix(in srgb, var(--icon-accent) 64%, var(--text-primary))`,
        `color-mix(in srgb, var(--icon-accent) 48%, var(--text-primary))`,
        `color-mix(in srgb, var(--icon-accent) 70%, var(--text-secondary))`,
      ]),
      (lt = { xDomain: [-10, 10], yDomain: [-10, 10] }),
      (ut = (0, C.createContext)(!1)),
      (dt = {
        mode: `bounds`,
        bounds: { xMin: -10, xMax: 10, yMin: -10, yMax: 10 },
        equalScale: !1,
        paddingUnits: 0,
      }),
      (ft = 0),
      (pt = {
        axisEdgeInset: he,
        axisLabelFontSize: _e,
        axisLabelStrokeWidth: 2,
        axisToLabelGap: ge,
        labelBaselineInset: Se,
        labelInset: 8,
        tickLabelBaselineOffset: (3 / 8) * ve,
        tickLabelFontSize: ve,
        xAxisTitleBottomInset: be,
        xAxisTitleToTickLabelGap: ye,
        xTickLabelReservedHeight: 22,
        yAxisTitleCharWidth: _e * Me,
        yAxisTitleReservedWidth: je,
        yAxisTitleToAxisGap: xe,
        yTickLabelCharWidth: ve * Ne,
      }),
      (mt = (e) => {
        let t = T((e - et) / 360, 0, 1);
        return tt + t * 0.6000000000000001;
      }),
      (ht = (e, t = String) => Math.max(1, ...e.map((e) => t(e).length))),
      (gt = (e, t, n = String) =>
        ht(e, n) * t.yTickLabelCharWidth + t.axisToLabelGap),
      (P = (e) =>
        e != null &&
        (/\\/.test(e) ||
          /^(?:[A-Za-z]\([A-Za-z]\)|[A-Za-z]\/[A-Za-z])$/.test(e))),
      (_t = (e, t) => t ?? (P(e) ? `katex` : `text`)),
      (vt = (e, t) =>
        e
          ? _t(e, t) === `text`
            ? e.length
            : e
                .replace(/\\text\{([^}]*)\}/g, `$1`)
                .replace(/\\[A-Za-z]+/g, `x`)
                .replace(/[{}_^]/g, ``).length
          : 1),
      (yt = ({
        label: e,
        format: t,
        layoutMetrics: n,
        textAnchor: r = `middle`,
        labelStyle: i = `background_text`,
      }) => {
        let a = Math.max(
            n.yAxisTitleReservedWidth,
            e.length * n.yAxisTitleCharWidth,
          ),
          o = ne({ labelStyle: i }),
          s = r === `start` ? 0 : r === `end` ? -a : -a / 2;
        return t === `katex`
          ? (0, w.jsx)(`foreignObject`, {
              x: s,
              y: -n.axisLabelFontSize / 2,
              width: a,
              height: n.axisLabelFontSize,
              style: { overflow: `visible` },
              children: (0, w.jsx)(u, {
                className: `flex h-full w-full items-center font-normal`,
                latex: e,
                style: {
                  color: o.fill,
                  fontSize: n.axisLabelFontSize / 1.21,
                  justifyContent:
                    r === `start`
                      ? `flex-start`
                      : r === `end`
                        ? `flex-end`
                        : `center`,
                  WebkitTextStroke: `1px ${o.stroke}`,
                  textShadow: `0 0 1px ${o.stroke}, 0 0 1px ${o.stroke}, 0 0 1px ${o.stroke}, 0 0 1px ${o.stroke}`,
                },
              }),
            })
          : (0, w.jsx)(`text`, {
              x: 0,
              y: 0,
              textAnchor: r,
              dominantBaseline: `middle`,
              fontSize: n.axisLabelFontSize,
              fill: o.fill,
              stroke: o.stroke,
              strokeWidth: n.axisLabelStrokeWidth,
              paintOrder: `stroke fill`,
              className: o.className,
              fontWeight: o.fontWeight,
              children: e,
            });
      }),
      (bt = (e = []) => {
        let t = 0.3;
        return e.flatMap((n) => {
          if (
            n.variant !== `reference` ||
            (n.kind !== `line-segment` && n.kind !== `polyline`)
          )
            return [];
          let r = e.find(
            (e) =>
              e !== n &&
              e.kind === n.kind &&
              e.stroke === n.stroke &&
              e.variant !== `reference` &&
              e.variant !== `baseline` &&
              e.variant !== `guide` &&
              e.variant !== `reference-guide`,
          );
          if (!r) return [];
          let i, a;
          if (n.kind === `line-segment` && r.kind === `line-segment`) {
            i = {
              x: n.from.x + (n.to.x - n.from.x) * t,
              y: n.from.y + (n.to.y - n.from.y) * t,
            };
            let e = r.to.y - r.from.y;
            if (Math.abs(e) <= A) {
              let e = r.to.x - r.from.x;
              if (Math.abs(e) <= A) return [];
              let t = (i.x - r.from.x) / e;
              if (t < 0 || t > 1) return [];
              a = { x: i.x, y: r.from.y + (r.to.y - r.from.y) * t };
            } else {
              let t = (i.y - r.from.y) / e;
              if (t < 0 || t > 1) return [];
              a = { x: r.from.x + (r.to.x - r.from.x) * t, y: i.y };
            }
          } else if (n.kind === `polyline` && r.kind === `polyline`) {
            let e = Math.round((n.points.length - 1) * t),
              o = n.points[e],
              s = r.points[e];
            if (!o || !s) return [];
            ((i = o), (a = s));
          } else return [];
          return Math.hypot(a.x - i.x, a.y - i.y) <= A
            ? []
            : [
                {
                  id: n.id ? `${n.id}-shift` : void 0,
                  from: i,
                  to: a,
                  kind: `shift`,
                  stroke: r.stroke,
                  endMarker: `arrow`,
                },
              ];
        });
      }),
      (xt = (e) => e.kind === `line-segment`),
      (St = (e) => e.kind === `polyline`),
      (Ct = (e) => e.kind === `point-collection`),
      (wt = (e) => {
        let t = e.variant === `reference`,
          n = e.variant === `baseline`,
          r = e.variant === `guide`,
          i = e.variant === `reference-guide`,
          a = e.variant === `muted`;
        return {
          ...e,
          stroke: i ? O : e.stroke,
          strokeWidth:
            e.strokeWidth ??
            (r || i
              ? Ke
              : e.variant === `secondary` || a
                ? Ue
                : t || n
                  ? We
                  : He),
          opacity: e.opacity ?? (t || i || a ? E : r ? qe : 1),
          strokeDasharray:
            e.strokeDasharray ?? (r || i ? D : t || n ? Ge : void 0),
        };
      }),
      (Tt = (e) =>
        e.kind === `guide`
          ? {
              ...e,
              stroke: e.variant === `reference` ? O : e.stroke,
              strokeWidth: e.strokeWidth ?? (e.endMarker === `arrow` ? Je : Ke),
              opacity: e.opacity ?? (e.variant === `reference` ? E : qe),
              strokeDasharray: e.strokeDasharray ?? D,
            }
          : e.kind === `measurement` || e.endMarker === `arrow`
            ? { ...e, strokeWidth: e.strokeWidth ?? Je }
            : e),
      (Et = (e) =>
        e != null &&
        (e.includes(`--learning-block-accent-surface`) ||
          e.includes(`--border-light`) ||
          e.includes(`--border-default`) ||
          /\btransparent\b|\brgba\(|\bhsla\(/i.test(e) ||
          (/^#[\da-f]{8}$/i.test(e) && !/ff$/i.test(e)) ||
          (/^#[\da-f]{4}$/i.test(e) && !/f$/i.test(e)))),
      (F = (e) => (Et(e) ? 1 : Ye)),
      (I = (e) => (Et(e) ? 1 : Xe)),
      (Dt = (e) => {
        if (e.kind === `highlight`) {
          let t = e.stroke ?? e.fill;
          return {
            ...e,
            opacity: 1,
            fillOpacity: e.fillOpacity ?? e.opacity ?? F(e.fill),
            stroke: t,
            strokeOpacity: e.strokeOpacity ?? e.opacity ?? I(t),
            strokeWidth: e.strokeWidth ?? Ze,
          };
        }
        return e.kind === `outline` && e.variant === `reference`
          ? {
              ...e,
              strokeWidth: e.strokeWidth ?? Ke,
              strokeDasharray: e.strokeDasharray ?? D,
            }
          : e;
      }),
      (Ot = (e) => ({
        ...e,
        appearance: {
          ...e.appearance,
          radius: e.appearance?.radius ?? (e.variant === `reference` ? $e : Qe),
          strokeWidth: e.appearance?.strokeWidth ?? k,
        },
      })),
      (kt = (e, t, n) => {
        let r = (n ?? []).map((e) => ({
          ...e,
          kind: `area`,
          fillOpacity: e.fillOpacity ?? F(e.fill ?? e.stroke),
          strokeOpacity:
            e.strokeOpacity ?? (e.variant === `reference` ? E : I(e.stroke)),
          strokeDasharray:
            e.strokeDasharray ?? (e.variant === `reference` ? D : void 0),
        }));
        if (Array.isArray(e))
          return [
            ...e.map((e) =>
              e.kind === `area`
                ? {
                    ...e,
                    fillOpacity: e.fillOpacity ?? F(e.fill ?? e.stroke),
                    strokeOpacity:
                      e.strokeOpacity ??
                      (e.variant === `reference` ? E : I(e.stroke)),
                    strokeDasharray:
                      e.strokeDasharray ??
                      (e.variant === `reference` ? D : void 0),
                  }
                : wt(e),
            ),
            ...r,
          ];
        if (e !== !0) return [];
        let i = new Set();
        return [
          ...(t ?? []).flatMap((e, t) => {
            let n = wt(e);
            return !n.label || i.has(n.label)
              ? []
              : (i.add(n.label),
                [
                  {
                    label: n.label,
                    stroke: n.stroke ?? N[t % N.length],
                    strokeWidth: n.strokeWidth,
                    opacity: n.opacity,
                    strokeDasharray: n.strokeDasharray,
                  },
                ]);
          }),
          ...r,
        ];
      }),
      (At = ({
        canvasSize: e,
        hasXAxisLabel: t = !1,
        hasYAxisLabel: n = !1,
        layoutMetrics: r = pt,
        outsideYTickLabelReservedWidth: i = 0,
        plotInsetPx: a = ft,
        reserveOutsideXTickLabels: o = !1,
        squarePlot: s = !1,
        yAxisLabel: c,
        yAxisLabelFormat: l,
        yAxisLabelRotation: u,
      }) => {
        let d = u != null && Math.abs(u % 180) > 1e-6,
          f = n
            ? d
              ? r.yAxisTitleReservedWidth
              : Math.max(
                  r.yAxisTitleReservedWidth,
                  vt(c, l) * r.yAxisTitleCharWidth + r.axisToLabelGap,
                )
            : 0,
          p = Math.max(a, i),
          m = e.padding + p + (n ? f + r.axisToLabelGap : 0),
          h = e.width - e.padding - a,
          g = e.padding + a,
          _ =
            e.height -
            e.padding -
            a -
            (o ? r.xTickLabelReservedHeight : 0) -
            (t
              ? r.axisLabelFontSize +
                (o ? r.xAxisTitleToTickLabelGap : r.axisToLabelGap) +
                r.xAxisTitleBottomInset
              : 0),
          v = h - m,
          ee = _ - g,
          y = Math.min(v, ee),
          te = s ? m + (v - y) / 2 : m,
          b = s ? te + y : h,
          ne = s ? g + (ee - y) / 2 : g;
        return {
          plotBottom: s ? ne + y : _,
          plotLeft: te,
          plotRight: b,
          plotTop: ne,
          yAxisLabelXOffset:
            e.padding + Math.max(r.yAxisTitleReservedWidth, f) / 2,
        };
      }),
      (jt = (e, t) =>
        e.xDomain[0] === t.xDomain[0] &&
        e.xDomain[1] === t.xDomain[1] &&
        e.yDomain[0] === t.yDomain[0] &&
        e.yDomain[1] === t.yDomain[1]),
      (Mt = ({
        canvasSize: e,
        hasXAxisLabel: t = !1,
        hasYAxisLabel: n = !1,
        layoutMetrics: r = pt,
        outsideYTickLabelReservedWidth: i = 0,
        plotInsetPx: o = ft,
        reserveOutsideXTickLabels: s = !1,
        squarePlot: c = !1,
        viewport: l,
        yAxisLabel: u,
        yAxisLabelFormat: d,
        yAxisLabelRotation: f,
      }) => {
        let p = At({
            canvasSize: e,
            hasXAxisLabel: t,
            hasYAxisLabel: n,
            layoutMetrics: r,
            outsideYTickLabelReservedWidth: i,
            plotInsetPx: o,
            reserveOutsideXTickLabels: s,
            squarePlot: c,
            yAxisLabel: u,
            yAxisLabelFormat: d,
            yAxisLabelRotation: f,
          }),
          m = a().domain(l.xDomain).range([p.plotLeft, p.plotRight]),
          h = a().domain(l.yDomain).range([p.plotBottom, p.plotTop]),
          g = (e) => h(e);
        return { ...p, xScale: m, yScale: h, yToSvg: g, yOffset: 0 };
      }),
      (L = (e, t, n) =>
        e.flatMap(([e, ...r]) => {
          if (!e) return [];
          let i = `M ${t(e.x)} ${n(e.y)}`;
          for (let e of r) i += ` L ${t(e.x)} ${n(e.y)}`;
          return [i];
        })),
      (Nt = (e, t, n, r = !1) => {
        let [i, ...a] = e;
        if (!i) return null;
        let o = `M ${t(i.x)} ${n(i.y)}`;
        for (let e of a) o += ` L ${t(e.x)} ${n(e.y)}`;
        return r ? `${o} Z` : o;
      }),
      (Pt = (e, t) => {
        let { from: n, to: r } = e;
        if (![n.x, n.y, r.x, r.y].every(Number.isFinite)) return null;
        let i = r.x - n.x,
          a = r.y - n.y,
          o = [
            [-i, n.x - t.xDomain[0]],
            [i, t.xDomain[1] - n.x],
            [-a, n.y - t.yDomain[0]],
            [a, t.yDomain[1] - n.y],
          ],
          s = 0,
          c = 1;
        for (let [e, t] of o) {
          if (Math.abs(e) <= 2 ** -52) {
            if (t < 0) return null;
            continue;
          }
          let n = t / e;
          if ((e < 0 ? (s = Math.max(s, n)) : (c = Math.min(c, n)), s > c))
            return null;
        }
        return {
          from: { x: n.x + s * i, y: n.y + s * a },
          to: { x: n.x + c * i, y: n.y + c * a },
        };
      }),
      (R = (e, t) => {
        let n = [],
          r = [];
        for (let i = 1; i < e.length; i += 1) {
          let a = Pt({ from: e[i - 1], to: e[i] }, t);
          if (a == null) {
            (r.length > 1 && n.push(r), (r = []));
            continue;
          }
          let o = r[r.length - 1];
          ((o != null &&
            Math.abs(o.x - a.from.x) <= A &&
            Math.abs(o.y - a.from.y) <= A) ||
            (r.length > 1 && n.push(r), (r = [a.from])),
            r.push(a.to));
        }
        return (r.length > 1 && n.push(r), n);
      }),
      (Ft = () => new Map()),
      (z = 32),
      (It = ({ rpn: e, constants: t, viewport: n, canvasSize: r }) =>
        [
          f(e, t ?? {}),
          n.xDomain[0],
          n.xDomain[1],
          n.yDomain[0],
          n.yDomain[1],
          r.width,
          r.height,
          r.padding,
        ].join(`:`)),
      (Lt = ({
        rpn: e,
        constants: t,
        viewport: n,
        canvasSize: r,
        cache: i,
        sampler: a,
      }) => {
        let o = It({ rpn: e, constants: t, viewport: n, canvasSize: r });
        if (i.has(o)) return i.get(o) ?? null;
        let s = a(e, t, n, r);
        if ((i.set(o, s), i.size > z)) {
          let e = i.keys().next().value;
          e != null && i.delete(e);
        }
        return s;
      }),
      (Rt = ({
        series: e,
        viewport: t,
        canvasSize: n,
        xScale: r,
        yScale: i,
        cache: a,
        sampler: o = te,
      }) =>
        e.map((e) => {
          if (xt(e)) {
            let { from: n, kind: a, to: o, ...s } = e,
              c = Pt({ from: n, to: o }, t),
              l = c ? Nt([c.from, c.to], r, i) : null;
            return { ...s, paths: l ? [l] : [] };
          }
          if (St(e)) {
            let { closed: n, kind: a, points: o, ...s } = e,
              c = (n ? [o] : R(o, t)).flatMap((e) => {
                let t = Nt(e, r, i, n);
                return t ? [t] : [];
              });
            return { ...s, paths: c };
          }
          if (Ct(e)) {
            let { kind: t, points: n, radius: a = 3, ...o } = e;
            return {
              ...o,
              pointCollection: {
                points: n.map((e) => ({ x: r(e.x), y: i(e.y) })),
                radius: a,
              },
            };
          }
          let { constants: s, kind: c, rpn: l, ...u } = e,
            d = Lt({
              rpn: l,
              constants: s,
              viewport: t,
              canvasSize: n,
              cache: a,
              sampler: o,
            }),
            f = d?.segments
              ? L(
                  d.segments.flatMap((e) => R(e, t)),
                  r,
                  i,
                )
              : (d?.paths ?? []);
          return { ...u, paths: f, inspect: { rpn: l, constants: s } };
        })),
      (zt = ({
        plotLeft: e,
        plotBottom: t,
        plotRight: n,
        plotTop: r,
        layoutMetrics: i,
        formatTickValue: a,
        xTicks: o,
        yTicks: s,
        xScale: c,
        yToSvg: l,
        xTickLabelY: u,
        yTickLabelX: d,
        yTickLabelAnchor: f,
        hiddenYTickLabel: p,
        showTickLabels: m,
        yOffset: h,
      }) => {
        "use forget";
        return (0, w.jsxs)(w.Fragment, {
          children: [
            o.map((o) => {
              let s = c(o),
                l = Math.round(s) + 0.5,
                d = Math.abs(s - e) < 0.5 || Math.abs(s - n) < 0.5,
                f = a(o, `x`),
                p = (f.length * i.yTickLabelCharWidth) / 2,
                g = Math.max(i.axisEdgeInset, p),
                _ = s <= e + g ? `start` : s >= n - g ? `end` : `middle`;
              return (0, w.jsxs)(
                `g`,
                {
                  children: [
                    d
                      ? null
                      : (0, w.jsx)(`line`, {
                          x1: l,
                          x2: l,
                          y1: r + h,
                          y2: t + h,
                          stroke: `var(--border-default)`,
                          opacity: Re,
                        }),
                    m
                      ? (0, w.jsx)(`text`, {
                          x: s,
                          y: u,
                          textAnchor: _,
                          fontSize: i.tickLabelFontSize,
                          fill: `var(--text-tertiary)`,
                          children: f,
                        })
                      : null,
                  ],
                },
                `x-${o}`,
              );
            }),
            s.map((o) => {
              let s = l(o),
                c = Math.round(s) + 0.5,
                u = Math.abs(s - r) < 0.5 || Math.abs(s - t) < 0.5,
                h = T(
                  s + i.tickLabelBaselineOffset,
                  r + i.tickLabelFontSize,
                  t - i.labelBaselineInset * 2,
                );
              return (0, w.jsxs)(
                `g`,
                {
                  children: [
                    u
                      ? null
                      : (0, w.jsx)(`line`, {
                          x1: e,
                          x2: n,
                          y1: c,
                          y2: c,
                          stroke: `var(--border-default)`,
                          opacity: ze,
                        }),
                    m && o !== p
                      ? (0, w.jsx)(`text`, {
                          x: d,
                          y: h,
                          textAnchor: f,
                          fontSize: i.tickLabelFontSize,
                          fill: `var(--text-tertiary)`,
                          children: a(o, `y`),
                        })
                      : null,
                  ],
                },
                `y-${o}`,
              );
            }),
          ],
        });
      }),
      (Bt = ({
        axisStroke: e,
        plotLeft: t,
        plotBottom: n,
        plotRight: r,
        plotTop: i,
        xAxisY: a,
        yAxisX: o,
        yOffset: s,
      }) => {
        "use forget";
        let c = Math.round(a * 2) / 2,
          l = Math.round(o * 2) / 2;
        return (0, w.jsxs)(w.Fragment, {
          children: [
            (0, w.jsx)(`line`, {
              x1: t,
              x2: r,
              y1: c,
              y2: c,
              stroke: e,
              strokeWidth: Be,
              opacity: Ve,
            }),
            (0, w.jsx)(`line`, {
              x1: l,
              x2: l,
              y1: i + s,
              y2: n + s,
              stroke: e,
              strokeWidth: Be,
              opacity: Ve,
            }),
          ],
        });
      }),
      (Vt = ({ series: e, seriesStrokeWidthScale: t, yOffset: n }) => {
        "use forget";
        return (0, w.jsx)(`g`, {
          transform: `translate(0 ${n})`,
          children: e.flatMap((e, n) => {
            let r = e.stroke ?? N[n % N.length],
              i = (e.paths ?? []).map((i, a) =>
                (0, w.jsx)(
                  `path`,
                  {
                    d: i,
                    fill: e.fill ?? `none`,
                    stroke: r,
                    strokeWidth: (e.strokeWidth ?? He) * t,
                    opacity: e.opacity ?? 1,
                    strokeDasharray: e.strokeDasharray,
                  },
                  `path-${e.id ?? n}-${a}`,
                ),
              ),
              a = (e.pointCollection?.points ?? []).map((t, i) =>
                (0, w.jsx)(
                  `circle`,
                  {
                    cx: t.x,
                    cy: t.y,
                    r: e.pointCollection?.radius ?? 3,
                    fill: e.fill ?? r,
                    stroke: e.stroke,
                    strokeWidth: e.strokeWidth,
                    opacity: e.opacity ?? 0.95,
                  },
                  `point-${e.id ?? n}-${i}`,
                ),
              );
            return i.concat(a);
          }),
        });
      }),
      (B = ({ children: e, className: t }) =>
        (0, w.jsx)(`div`, {
          className: t ? `w-full min-w-0 ${t}` : `w-full min-w-0`,
          style: { paddingInline: Ce },
          children: e,
        })),
      (Ht = ({ items: e, legendRef: t, compact: n = !1, plotInsets: r }) => {
        "use forget";
        if (e.length === 0) return null;
        let i = n ? at : j;
        return (0, w.jsx)(`div`, {
          ref: t,
          "data-coordinate-plane-legend": !0,
          className: `text-body-regular mb-2 flex flex-wrap items-center justify-center font-serif font-normal tracking-normal text-[var(--text-secondary)] ${n ? `gap-x-2 gap-y-1` : `gap-x-4 gap-y-2`} ${c.openAISerif}`,
          style: r
            ? {
                paddingLeft: Math.max(0, r.left),
                paddingRight: Math.max(0, r.right),
              }
            : void 0,
          role: `list`,
          children: e.map((e, t) =>
            (0, w.jsxs)(
              `div`,
              {
                className: `inline-flex min-w-0 items-center ${n ? `gap-1` : `gap-2`}${e.active === !1 ? ` opacity-40` : ``}`,
                "data-coordinate-plane-item-active": e.active !== !1,
                role: `listitem`,
                children: [
                  (0, w.jsx)(`svg`, {
                    "aria-hidden": `true`,
                    width: i,
                    height: M,
                    viewBox: `0 0 ${i} ${M}`,
                    className: `shrink-0 overflow-visible`,
                    children:
                      e.kind === `area`
                        ? (0, w.jsx)(`rect`, {
                            x: 1,
                            y: 1,
                            width: i - 2,
                            height: 14,
                            rx: 2,
                            fill: e.fill ?? e.stroke,
                            fillOpacity: e.fillOpacity ?? F(e.fill ?? e.stroke),
                            stroke: e.stroke,
                            strokeOpacity: e.strokeOpacity ?? I(e.stroke),
                            strokeWidth: e.strokeWidth ?? Ze,
                            strokeDasharray: e.strokeDasharray,
                          })
                        : (0, w.jsx)(`line`, {
                            x1: 1,
                            x2: i - 1,
                            y1: M / 2,
                            y2: M / 2,
                            stroke: e.stroke,
                            strokeWidth: e.strokeWidth ?? He,
                            strokeDasharray: e.strokeDasharray,
                            opacity: e.opacity ?? 1,
                            strokeLinecap: `round`,
                          }),
                  }),
                  (0, w.jsx)(`span`, {
                    className: `whitespace-nowrap`,
                    children: e.label,
                  }),
                ],
              },
              `${e.label}-${t}`,
            ),
          ),
        });
      }),
      (V = ({
        panels: e,
        legend: t = [],
        footer: n,
        ariaLabel: r,
        presentationMode: i,
      }) => {
        "use forget";
        let a = i === `thumbnail`;
        return (0, w.jsx)(ut.Provider, {
          value: !0,
          children: (0, w.jsxs)(`div`, {
            "aria-label": r,
            className: `text-token-text-primary flex w-full min-w-0 flex-col${a ? `` : ` px-2`}`,
            "data-learning-block-wide-width": `full`,
            role: r ? `group` : void 0,
            children: [
              !a && (0, w.jsx)(Ht, { items: t, compact: t.length >= 4 }),
              (0, w.jsxs)(`div`, {
                className: `grid min-w-0 grid-cols-2 items-start gap-x-2 gap-y-1`,
                children: [
                  !a &&
                    e.map((e, t) =>
                      (0, w.jsx)(
                        `div`,
                        {
                          className: `text-token-text-secondary min-w-0 text-center text-xs leading-4 font-semibold`,
                          children: e.title,
                        },
                        `title-${t}`,
                      ),
                    ),
                  e.map((e, t) =>
                    (0, w.jsx)(
                      `div`,
                      { className: `min-w-0`, children: e.visualization },
                      `visualization-${t}`,
                    ),
                  ),
                ],
              }),
              !a &&
                n != null &&
                (0, w.jsx)(`div`, { className: `mt-2`, children: n }),
            ],
          }),
        });
      }),
      (H = (e, t) => {
        if (e.length === 0) return;
        if (t.seriesId != null) return e.find((e) => e.id === t.seriesId);
        let n = t.seriesIndex ?? 0;
        return e[Number.isFinite(n) ? Math.trunc(T(n, 0, e.length - 1)) : 0];
      }),
      (Ut = ({
        shadedArea: e,
        series: t,
        viewport: n,
        xScale: r,
        yToSvg: i,
      }) => {
        "use forget";
        let a = (0, C.useMemo)(() => {
          if (!e) return [];
          let a = H(t, e),
            o = e.rpn ?? a?.inspect?.rpn,
            s = e.constants ?? a?.inspect?.constants;
          if (!o) return [];
          let c = e.baseline ?? 0;
          if (!Number.isFinite(c)) return [];
          let l = n.xDomain[0],
            u = n.xDomain[1],
            d = T(Math.min(e.xStart, e.xEnd), l, u),
            f = T(Math.max(e.xStart, e.xEnd), l, u);
          if (Math.abs(f - d) <= 2 ** -52) return [];
          let p = n.yDomain[0],
            m = n.yDomain[1],
            h = i(T(c, p, m)),
            g = (f - d) / 159,
            _ = [],
            v = [],
            y = () => {
              if (v.length < 2) {
                v = [];
                return;
              }
              let [e, ...t] = v,
                n = v[v.length - 1],
                a = `M ${r(e.x)} ${i(e.y)}`;
              for (let e of t) a += ` L ${r(e.x)} ${i(e.y)}`;
              ((a += ` L ${r(n.x)} ${h}`),
                (a += ` L ${r(e.x)} ${h} Z`),
                _.push(a),
                (v = []));
            };
          for (let e = 0; e < it; e += 1) {
            let t = d + g * e,
              n = ee(o, t, s);
            if (!Number.isFinite(n)) {
              y();
              continue;
            }
            v.push({ x: t, y: T(n, p, m) });
          }
          return (y(), _);
        }, [t, e, n, r, i]);
        return !e || a.length === 0
          ? null
          : (0, w.jsx)(w.Fragment, {
              children: a.map((t, n) =>
                (0, w.jsx)(
                  `path`,
                  {
                    d: t,
                    fill: e.fill ?? `var(--icon-accent)`,
                    fillOpacity: e.opacity ?? F(e.fill),
                  },
                  `area-${n}`,
                ),
              ),
            });
      }),
      (Wt = ({
        containerRef: e,
        wideLayoutWidth: t,
        canvasSize: r,
        viewport: i,
        interactiveViewport: o = !1,
        series: s,
        circles: c = [],
        polygons: l = [],
        segments: u = [],
        showShiftArrows: d = !1,
        angles: f = [],
        points: g = [],
        shadedArea: v,
        legend: ee,
        legendAreas: y,
        annotations: te,
        onDragPoint: b,
        onDragPointEnd: ne,
        axisStroke: re = `var(--text-primary)`,
        xAxisLabel: x,
        xAxisLabelFormat: ue,
        xAxisLabelStyle: de = `foreground_text`,
        yAxisLabel: S,
        yAxisLabelFormat: fe,
        yAxisLabelStyle: me = `foreground_text`,
        yAxisLabelRotation: he,
        axisLabelPlacement: ge,
        xAxisLabelPlacement: _e,
        yAxisLabelPlacement: ve,
        xAxisLabelAxisPosition: ye = `start`,
        yAxisLabelAxisPosition: be = `start`,
        xAxisLabelAxisSide: xe = `above`,
        gutterPx: Se,
        plotInsetPx: je,
        squarePlot: Me = !1,
        seriesStrokeWidthScale: Ne = 1,
        showAxisLabels: Re,
        showCoordinateTooltip: ze,
        targetGridSpacingPx: Be = Ie,
        tickLabelPlacement: Ve = `inside`,
        formatCoordinateValue: Ue,
        formatTickValue: We,
        className: E,
        svgStyle: Ge,
        presentationMode: Ke,
        preserveAspectRatio: qe,
        ariaLabel: D,
      }) => {
        "use forget";
        let O = n(),
          Je =
            Ue ??
            ((e) =>
              O.formatNumber(e, {
                minimumFractionDigits: 1,
                maximumFractionDigits: 1,
                useGrouping: !1,
              })),
          Ye = (0, C.useContext)(ut),
          Xe = `math-block-coordinate-plane-plot-${(0, C.useId)().replace(/:/g, ``)}`,
          Ze = `url(#${Xe})`,
          Qe = `url(#${Xe}-stroke)`,
          k = Ke === `thumbnail`,
          $e = (e, t) =>
            We?.(e, t) ??
            O.formatNumber(e, { maximumFractionDigits: 15, useGrouping: !1 }),
          tt = k ? De : (Se ?? (Ye ? we : Ce)),
          it = k ? Oe : (je ?? ft),
          j = !k && (Re ?? !0),
          at = !k && (ze ?? !0),
          M = k ? [] : kt(ee, s, y),
          N = k ? ce : (r ?? ae),
          [P, vt] = (0, C.useState)(N.width),
          [xt, St] = (0, C.useState)(rt),
          Ct = Math.min(
            nt - tt * 2 - (M.length > 0 ? xt : 0),
            Ye && !k ? Te : 1 / 0,
          ),
          Et = j && (!Ye || P >= Ee),
          F = {
            width: P,
            height:
              P /
              (r == null && !k
                ? Math.max(mt(P), P / Math.max(1, Ct))
                : N.width / N.height),
            padding: N.padding,
          },
          { width: I, height: L, padding: Nt } = F,
          R = le({ viewport: i ?? dt, canvasSize: F }) ?? lt,
          z = o && !k && b == null && !g.some((e) => e.draggable),
          [It, Lt] = (0, C.useState)(null),
          B = z && It ? It : R,
          [V, H] = (0, C.useState)(null),
          [Wt, U] = (0, C.useState)(!1),
          [Gt, Kt] = (0, C.useState)(null),
          qt = (0, C.useRef)(null),
          Jt = (0, C.useRef)(null),
          W = (0, C.useRef)(null),
          Yt = (0, C.useRef)(null),
          Xt = (0, C.useRef)(null),
          Zt = (0, C.useRef)(null),
          Qt = (0, C.useRef)(Ft()),
          $t = z && !jt(B, R),
          G = pt,
          K = (0, C.useMemo)(() => {
            if (!V) return null;
            let e = `${Je(V.x)}, ${Je(V.y)}`,
              t = V.label ? [V.label, e] : [e],
              n = Math.max(...t.map(h)),
              r = t.length * Fe + 6,
              i = Math.min(I - n - 12, Math.max(12, V.svgX - n / 2)),
              a = V.svgY - r - 8,
              o = a < 3 ? Math.min(L - r - 3, V.svgY + 8) : a;
            return {
              lines: t,
              width: n,
              height: r,
              x: i,
              y: o,
              pointerPlacement: m({
                anchorX: V.svgX,
                anchorY: V.svgY,
                x: i,
                y: o,
                width: n,
                height: r,
              }),
            };
          }, [L, I, Je, V]);
        ((0, C.useEffect)(
          () => () => {
            W.current != null && cancelAnimationFrame(W.current);
          },
          [],
        ),
          (0, C.useEffect)(() => {
            let e = qt.current;
            if (e == null) return;
            let t = (e) => {
              !Number.isFinite(e) ||
                e <= 0 ||
                vt((t) => (Math.abs(t - e) < 0.5 ? t : e));
            };
            if (
              (t(e.getBoundingClientRect().width), typeof ResizeObserver > `u`)
            )
              return;
            let n = new ResizeObserver(([e]) => {
              t(e.contentRect.width);
            });
            return (n.observe(e), () => n.disconnect());
          }, [N.width]),
          (0, C.useEffect)(() => {
            let e = Jt.current;
            if (e == null) return;
            let t = () => {
              let t = Number.parseFloat(getComputedStyle(e).marginBottom),
                n =
                  e.getBoundingClientRect().height +
                  (Number.isFinite(t) ? t : 0);
              !Number.isFinite(n) ||
                n <= 0 ||
                St((e) => (Math.abs(e - n) < 0.5 ? e : n));
            };
            if ((t(), typeof ResizeObserver > `u`)) return;
            let n = new ResizeObserver(t);
            return (n.observe(e), () => n.disconnect());
          }, [M.length]),
          (0, C.useEffect)(() => {
            Lt(null);
          }, [R.xDomain[0], R.xDomain[1], R.yDomain[0], R.yDomain[1]]));
        let en = B.xDomain[0] >= -1e-9,
          tn = B.yDomain[0] >= -1e-9,
          nn = _e ?? ge ?? (tn ? `frame` : `axis`),
          rn = ve ?? ge ?? `axis`,
          an = nn === `axis`,
          on = rn === `axis`,
          sn = j && x != null && !an,
          cn = j && S != null && !on,
          ln = Ve === `outside` || tn || nn === `frame`,
          un = Ve === `outside` || en,
          dn = ln && Et,
          fn = Math.max(Be, G.tickLabelFontSize * 3),
          pn = At({
            canvasSize: F,
            hasXAxisLabel: sn,
            hasYAxisLabel: cn,
            layoutMetrics: G,
            plotInsetPx: it,
            reserveOutsideXTickLabels: dn,
            squarePlot: Me,
            yAxisLabel: S,
            yAxisLabelFormat: fe,
            yAxisLabelRotation: he,
          }),
          mn = T(Math.round((pn.plotBottom - pn.plotTop) / fn), 2, Le),
          hn = a()
            .domain(B.yDomain)
            .ticks(mn)
            .filter((e) => Math.abs(e) > A),
          gn = Math.max(2, Math.round(I / fn)),
          _n = a()
            .domain(B.xDomain)
            .ticks(gn)
            .filter((e) => Math.abs(e) > A),
          vn = ht(_n, (e) => $e(e, `x`)) * G.yTickLabelCharWidth,
          yn = Math.max(fn, vn * 2),
          bn = un && Et ? gt(hn, G, (e) => $e(e, `y`)) : 0,
          {
            plotBottom: q,
            plotLeft: J,
            plotRight: Y,
            plotTop: X,
            xScale: Z,
            yScale: xn,
            yToSvg: Q,
            yOffset: Sn,
          } = Mt({
            canvasSize: F,
            hasXAxisLabel: sn,
            hasYAxisLabel: cn,
            layoutMetrics: G,
            outsideYTickLabelReservedWidth: bn,
            plotInsetPx: it,
            reserveOutsideXTickLabels: dn,
            squarePlot: Me,
            viewport: B,
            yAxisLabel: S,
            yAxisLabelFormat: fe,
            yAxisLabelRotation: he,
          }),
          Cn = T(Math.round((Y - J) / yn), 2, Le),
          wn = T(Math.round((q - X) / fn), 2, Le),
          Tn = Z.ticks(Cn).filter((e) => Math.abs(e) > A),
          En = xn.ticks(wn).filter((e) => Math.abs(e) > A),
          Dn = B.yDomain[0] <= 0 && B.yDomain[1] >= 0,
          On = B.xDomain[0] <= 0 && B.xDomain[1] >= 0,
          kn = Dn ? Q(0) : q,
          An = T(On ? Z(0) : J, J, Y),
          jn = !Dn || kn >= q - 1,
          Mn = j
            ? ln
              ? q +
                G.axisToLabelGap +
                G.tickLabelFontSize -
                G.labelBaselineInset
              : T(
                  jn
                    ? kn +
                        G.axisToLabelGap +
                        G.tickLabelFontSize -
                        G.labelBaselineInset
                    : kn + G.labelInset + G.axisToLabelGap,
                  X + G.tickLabelFontSize,
                  q - G.axisEdgeInset - G.labelBaselineInset,
                )
            : kn,
          Nn = An >= Y - 1 && On,
          Pn = un
            ? J - G.axisToLabelGap
            : On
              ? T(
                  Nn ? An - G.labelInset : An + G.labelInset,
                  J + G.axisToLabelGap,
                  Y - G.axisToLabelGap,
                )
              : J + G.labelInset,
          Fn = un || Nn ? `end` : `start`,
          In = dn
            ? q +
              G.xTickLabelReservedHeight +
              G.xAxisTitleToTickLabelGap +
              G.axisLabelFontSize / 2
            : q + G.axisToLabelGap + G.axisLabelFontSize / 2,
          Ln =
            X +
            G.axisLabelFontSize / 2 +
            G.axisLabelStrokeWidth +
            G.labelBaselineInset,
          Rn = En[En.length - 1],
          zn =
            (G.axisLabelFontSize + G.tickLabelFontSize) / 2 + G.axisToLabelGap,
          Bn =
            S != null && Rn != null && Math.abs(Q(Rn) - Ln) < zn ? Rn : void 0,
          Vn = +!!Wt,
          Hn = (0, C.useMemo)(() => {
            let e = (s ?? []).map(wt),
              t = e.filter((e) => e.opacity == null || e.opacity >= ke),
              n = k
                ? (t.length > 0 ? t : e).map((e) => ({
                    ...e,
                    strokeWidth: Math.max(e.strokeWidth ?? He, Ae),
                  }))
                : e;
            return Rt({
              series: n,
              viewport: B,
              canvasSize: F,
              xScale: Z,
              yScale: xn,
              cache: Qt.current,
            });
          }, [F, k, B, s, Z, xn]),
          Un = (0, C.useMemo)(() => g.map(Ot), [g]),
          Wn = (0, C.useMemo)(() => l.map(Dt), [l]),
          Gn = (0, C.useMemo)(
            () =>
              (k
                ? u.filter((e) => e.kind !== `guide`)
                : d
                  ? [...u, ...bt(s)]
                  : u
              ).flatMap((e) => {
                let t = Pt(e, B);
                return t == null ? [] : [Tt({ ...e, ...t })];
              }),
            [k, B, u, s, d],
          ),
          Kn = (0, C.useMemo)(() => [...(k ? [] : (te ?? []))], [te, k]),
          qn = (0, C.useMemo)(
            () =>
              se({
                points: Un,
                segments: Gn,
                angles: f,
                annotations: Kn,
                canvasWidth: I,
                canvasHeight: L,
                canvasPadding: Nt,
                xScale: Z,
                yToSvg: Q,
              }),
            [L, Nt, I, Kn, f, Un, Gn, Z, Q],
          ),
          Jn = Hn.map((e) => e.inspect).filter((e) => !!e?.rpn),
          Yn = at && (Jn.length > 0 || Un.length > 0),
          Xn = z || Yn || b != null,
          $ = _({
            elementRef: qt,
            shouldThrottle: (e) => e === `viewport`,
            onDrag: ({ bounds: e, clientX: t, clientY: n, target: r }) => {
              if (r === `viewport`) {
                let r = Zt.current;
                if (((Zt.current = { clientX: t, clientY: n }), !r || !z))
                  return;
                let i = Math.max(1, Y - J),
                  a = Math.max(1, q - X),
                  o = B.xDomain[1] - B.xDomain[0],
                  s = B.yDomain[1] - B.yDomain[0],
                  c = ((t - r.clientX) * I) / e.width,
                  l = ((n - r.clientY) * L) / e.height,
                  u = (c * o) / i,
                  d = (l * s) / a;
                (Lt({
                  xDomain: [B.xDomain[0] - u, B.xDomain[1] - u],
                  yDomain: [B.yDomain[0] + d, B.yDomain[1] + d],
                }),
                  U(!1),
                  H(null));
                return;
              }
              if (!b) return;
              let i = I / e.width,
                a = L / e.height,
                o = (t - e.left) * i,
                s = (n - e.top) * a,
                c = Z.invert(o),
                l = xn.invert(s - Sn),
                u = Xt.current;
              if (
                ((Xt.current = { index: r, x: c, y: l }), !u || u.index !== r)
              )
                return;
              let d = c - u.x,
                f = l - u.y;
              (d !== 0 || f !== 0) &&
                (b(r, { dx: d, dy: f }, { x: c, y: l }),
                at &&
                  (U(!0),
                  H({
                    svgX: Z(c),
                    svgY: Q(l),
                    x: c,
                    y: l,
                    label: g[r]?.label,
                  })));
            },
          }),
          Zn = typeof $.activeTarget == `number` ? $.activeTarget : Gt,
          Qn = () => {
            W.current != null &&
              (cancelAnimationFrame(W.current), (W.current = null));
          },
          $n = (e, t) => {
            if ($.activeTarget != null) return;
            let n = qt.current;
            if (!n) {
              (H(null), U(!1));
              return;
            }
            let r = n.getBoundingClientRect();
            if (r.width === 0 || r.height === 0) {
              (H(null), U(!1));
              return;
            }
            let i = pe({
              clientX: e,
              clientY: t,
              rect: r,
              xScale: Z,
              yToSvg: Q,
              viewport: B,
              inspectableSeries: Jn,
              snapTargets: Un,
              canvasSize: F,
            });
            if (!i) {
              (H(null), U(!1));
              return;
            }
            (U(!0), H(i));
          },
          er = (e, t) => {
            (Qn(),
              (W.current = requestAnimationFrame(() => {
                ((W.current = null), $n(e, t));
              })));
          },
          tr = (e) => {
            $.activeTarget ?? er(e.clientX, e.clientY);
          },
          nr = (e) => {
            $.handlePointerMove(e) ||
              (Yt.current?.pointerId === e.pointerId &&
                er(e.clientX, e.clientY));
          },
          rr = (e) => {
            if (z && $.activeTarget == null) {
              (Qn(), $.startDrag(`viewport`, e), U(!1), H(null));
              return;
            }
            if (e.pointerType !== `mouse` && Yn && $.activeTarget == null) {
              Yt.current = { pointerId: e.pointerId };
              try {
                e.currentTarget.setPointerCapture?.(e.pointerId);
              } catch {}
              (e.preventDefault(), $n(e.clientX, e.clientY));
            }
          },
          ir = (e) => {
            let t = $.activeTarget,
              n = $.handlePointerEnd(e);
            if (
              ((Xt.current = null),
              (Zt.current = null),
              n && typeof t == `number` && ne?.(t),
              !n)
            ) {
              if (Yt.current?.pointerId === e.pointerId) {
                ((Yt.current = null), Qn(), U(!1));
                try {
                  e.currentTarget.releasePointerCapture?.(e.pointerId);
                } catch {}
              }
              try {
                e.currentTarget.releasePointerCapture?.(e.pointerId);
              } catch {}
            }
          },
          ar = (e, t) => {
            b && (Qn(), $.startDrag(t, e));
          },
          or = (e, t) => {
            if (!b) return;
            let n = g[t];
            if (!n?.draggable) return;
            let r = (n.keyboardStep ?? 0.1) * (e.shiftKey ? 5 : 1),
              i = {
                ArrowLeft: { dx: -r, dy: 0 },
                ArrowRight: { dx: r, dy: 0 },
                ArrowUp: { dx: 0, dy: r },
                ArrowDown: { dx: 0, dy: -r },
              }[e.key];
            i &&
              (e.preventDefault(), b(t, i, { x: n.x + i.dx, y: n.y + i.dy }));
          },
          sr = () => {
            (U(!1), Qn());
          },
          cr = () => {
            $.activeTarget ?? (U(!1), Qn());
          },
          lr = (e) => {
            if (!z) return;
            let t = qt.current;
            if (!t) return;
            let n = t.getBoundingClientRect();
            if (n.width === 0 || n.height === 0) return;
            let r = I / n.width,
              i = L / n.height,
              a = (e.clientX - n.left) * r,
              o = (e.clientY - n.top) * i;
            if (a < J || a > Y || o < X || o > q) return;
            e.preventDefault();
            let s = B.xDomain[1] - B.xDomain[0],
              c = B.yDomain[1] - B.yDomain[0],
              l = Math.exp(e.deltaY * ct),
              u = Math.max(st, s * l),
              d = Math.max(st, c * l),
              f = (a - J) / Math.max(1, Y - J),
              p = (q - o) / Math.max(1, q - X),
              m = Z.invert(a),
              h = xn.invert(o - Sn);
            Lt({
              xDomain: [m - u * f, m + u * (1 - f)],
              yDomain: [h - d * p, h + d * (1 - p)],
            });
          };
        return (0, w.jsxs)(`div`, {
          ref: e,
          "data-learning-block-wide-width": t ?? `full`,
          className: E ? `relative w-full ${E}` : `relative w-full`,
          style: { padding: tt },
          children: [
            (0, w.jsx)(Ht, {
              items: M,
              legendRef: Jt,
              plotInsets: { left: J, right: I - Y },
              compact: M.length >= 4 && I <= et,
            }),
            (0, w.jsxs)(`svg`, {
              ref: qt,
              viewBox: `0 0 ${I} ${L}`,
              className: `block h-auto w-full overflow-visible`,
              style: {
                ...Ge,
                height: `auto`,
                touchAction: Xn ? `none` : Ge?.touchAction,
                width: `100%`,
              },
              preserveAspectRatio: qe,
              role: b && !k ? `group` : `img`,
              "aria-label":
                D ??
                O.formatMessage({
                  id: `learningBlock.coordinatePlane.ariaLabel`,
                  defaultMessage: `Coordinate plane`,
                }),
              onMouseMove: tr,
              onWheel: lr,
              onPointerDown: rr,
              onPointerMove: nr,
              onPointerUp: ir,
              onPointerLeave: cr,
              onPointerCancel: ir,
              onMouseLeave: sr,
              children: [
                (0, w.jsxs)(`defs`, {
                  children: [
                    (0, w.jsx)(`clipPath`, {
                      id: Xe,
                      children: (0, w.jsx)(`rect`, {
                        x: J,
                        y: X,
                        width: Math.max(0, Y - J),
                        height: Math.max(0, q - X),
                      }),
                    }),
                    (0, w.jsx)(`clipPath`, {
                      id: `${Xe}-stroke`,
                      children: (0, w.jsx)(`rect`, {
                        x: J - ot,
                        y: X - ot,
                        width: Math.max(0, Y - J + 4),
                        height: Math.max(0, q - X + 4),
                      }),
                    }),
                  ],
                }),
                (0, w.jsxs)(`g`, {
                  strokeLinecap: `round`,
                  strokeLinejoin: `round`,
                  children: [
                    k
                      ? null
                      : (0, w.jsx)(zt, {
                          plotLeft: J,
                          plotBottom: q,
                          plotRight: Y,
                          plotTop: X,
                          layoutMetrics: G,
                          formatTickValue: $e,
                          xTicks: Tn,
                          yTicks: En,
                          xScale: Z,
                          yToSvg: Q,
                          xTickLabelY: Mn,
                          yTickLabelX: Pn,
                          yTickLabelAnchor: Fn,
                          hiddenYTickLabel: Bn,
                          showTickLabels: Et,
                          yOffset: Sn,
                        }),
                    (0, w.jsx)(`g`, {
                      clipPath: Ze,
                      children: (0, w.jsx)(Ut, {
                        shadedArea: v,
                        series: Hn,
                        viewport: B,
                        xScale: Z,
                        yToSvg: Q,
                      }),
                    }),
                    (0, w.jsx)(Bt, {
                      axisStroke: re,
                      plotLeft: J,
                      plotBottom: q,
                      plotRight: Y,
                      plotTop: X,
                      xAxisY: kn,
                      yAxisX: An,
                      yOffset: Sn,
                    }),
                    (0, w.jsx)(`g`, {
                      clipPath: Qe,
                      children: (0, w.jsx)(Vt, {
                        series: Hn,
                        seriesStrokeWidthScale: k ? Math.max(1, Ne) : Ne,
                        yOffset: Sn,
                      }),
                    }),
                    sn
                      ? (0, w.jsx)(`g`, {
                          transform: `translate(${(J + Y) / 2} ${In})`,
                          children: yt({
                            label: x ?? ``,
                            format: _t(x, ue),
                            layoutMetrics: G,
                            labelStyle: de,
                          }),
                        })
                      : null,
                    cn
                      ? (0, w.jsx)(`g`, {
                          transform: `translate(${An} ${Ln})${he == null ? `` : ` rotate(${he})`}`,
                          children: yt({
                            label: S ?? ``,
                            format: _t(S, fe),
                            layoutMetrics: G,
                            labelStyle: me,
                          }),
                        })
                      : null,
                    j && x != null && an
                      ? (0, w.jsx)(`g`, {
                          transform: `translate(${ye === `middle` ? (J + Y) / 2 : J + G.axisToLabelGap} ${T(xe === `below` ? kn + G.axisToLabelGap + G.axisLabelFontSize / 2 : kn - G.axisToLabelGap - G.axisLabelFontSize / 2, X + G.axisLabelFontSize / 2, q - G.axisLabelFontSize / 2)})`,
                          children: yt({
                            label: x,
                            format: _t(x, ue),
                            layoutMetrics: G,
                            labelStyle: de,
                            textAnchor: ye === `middle` ? `middle` : `start`,
                          }),
                        })
                      : null,
                    j && S != null && on
                      ? (0, w.jsx)(`g`, {
                          transform: `translate(${be === `middle` ? An : T(An + G.yAxisTitleToAxisGap, J + G.yAxisTitleToAxisGap, Y - G.yAxisTitleToAxisGap)} ${Ln})`,
                          children: yt({
                            label: S,
                            format: _t(S, fe),
                            layoutMetrics: G,
                            labelStyle: me,
                            textAnchor: be === `middle` ? `middle` : `start`,
                          }),
                        })
                      : null,
                    (0, w.jsx)(oe, {
                      plotClipPath: Ze,
                      polygons: Wn,
                      circles: c,
                      points: Un,
                      segments: Gn,
                      rulers: [],
                      angleMarks: qn.angleMarks,
                      pointLabelRects: k ? [] : qn.pointLabels,
                      textLabels: k ? [] : qn.textLabels,
                      horizontalGuides: k ? [] : qn.horizontalGuides,
                      canvasWidth: I,
                      canvasHeight: L,
                      canvasPadding: Nt,
                      horizontalGuideXStart: J,
                      horizontalGuideXEnd: Y,
                      activePointIndex: Zn,
                      onDragPoint: k ? void 0 : b,
                      xScale: Z,
                      yToSvg: Q,
                      onPointFocus: Kt,
                      onPointKeyDown: or,
                      onPointPointerDown: ar,
                      getPointAriaLabel: (e, t) => ie(O, e, t),
                    }),
                    V &&
                      at &&
                      (0, w.jsx)(`circle`, {
                        cx: V.svgX,
                        cy: V.svgY,
                        r: 4,
                        fill: `var(--learning-block-accent)`,
                        stroke: `var(--bg-primary)`,
                        strokeWidth: 1.5,
                        style: {
                          opacity: +!!Wt,
                          transition: `opacity 120ms ease`,
                          pointerEvents: `none`,
                        },
                      }),
                    K &&
                      at &&
                      (0, w.jsx)(`g`, {
                        transform: `translate(${K.x}, ${K.y})`,
                        "data-thumbnail-label": !0,
                        style: {
                          opacity: Vn,
                          transition: `opacity 120ms ease`,
                          pointerEvents: `none`,
                        },
                        children: (0, w.jsx)(p, {
                          width: K.width,
                          height: K.height,
                          pointerSide: K.pointerPlacement.side,
                          pointerOffset: K.pointerPlacement.offset,
                          pointerTipOffset: K.pointerPlacement.tipOffset,
                          fill: `var(--learning-block-accent)`,
                          stroke: `var(--bg-primary)`,
                          strokeWidth: 2,
                          children: (0, w.jsx)(`text`, {
                            x: K.width / 2,
                            y: 3 + Fe / 2 + -1,
                            textAnchor: `middle`,
                            dominantBaseline: `central`,
                            alignmentBaseline: `central`,
                            fontSize: Pe,
                            fontWeight: `600`,
                            fill: `var(--learning-block-tooltip-text)`,
                            children: K.lines.map((e, t) =>
                              (0, w.jsx)(
                                `tspan`,
                                {
                                  x: K.width / 2,
                                  dy: t === 0 ? 0 : Fe + 1,
                                  children: e,
                                },
                                `tooltip-line-${t}`,
                              ),
                            ),
                          }),
                        }),
                      }),
                  ],
                }),
              ],
            }),
            z && $t
              ? (0, w.jsx)(`button`, {
                  type: `button`,
                  "aria-label": O.formatMessage({
                    id: `learningBlock.coordinatePlane.resetViewport.ariaLabel`,
                    defaultMessage: `Reset viewport`,
                  }),
                  title: O.formatMessage({
                    id: `learningBlock.coordinatePlane.resetViewport.title`,
                    defaultMessage: `Reset viewport`,
                  }),
                  className: `border-token-border-default bg-token-bg-primary text-token-text-secondary hover:text-token-text-primary absolute top-2 right-2 rounded-full border p-1.5 shadow-sm transition-colors`,
                  onClick: () => Lt(null),
                  children: (0, w.jsx)(`svg`, {
                    width: `16`,
                    height: `16`,
                    viewBox: `0 0 20 20`,
                    fill: `currentColor`,
                    "aria-hidden": `true`,
                    children: (0, w.jsx)(`path`, {
                      d: `M16.4183 9.99967C16.4181 6.45518 13.5448 3.58188 10.0003 3.58171C7.96895 3.58171 6.15935 4.52712 4.98273 6.00163H7.50031L7.6341 6.0153C7.93707 6.07735 8.16535 6.34535 8.16535 6.66667C8.16535 6.98799 7.93707 7.25598 7.6341 7.31803L7.50031 7.33171H3.75031C3.73055 7.33171 3.71104 7.32656 3.69172 7.32487C3.68913 7.32464 3.68649 7.32513 3.68391 7.32487C3.64304 7.32082 3.60409 7.31254 3.56574 7.30143C3.56188 7.30031 3.55788 7.2997 3.55402 7.2985C3.51366 7.286 3.47546 7.27023 3.43879 7.25065L3.43586 7.24967C3.43444 7.24891 3.43337 7.24752 3.43195 7.24675C3.35757 7.20587 3.29219 7.15262 3.23859 7.08757C3.23505 7.08329 3.23128 7.07923 3.22785 7.07487C3.20549 7.04631 3.1858 7.01609 3.16828 6.98405C3.16491 6.97791 3.16169 6.97173 3.15852 6.9655C3.14408 6.93698 3.13265 6.90732 3.12238 6.87663C3.11744 6.86205 3.11264 6.84757 3.10871 6.83268C3.10316 6.81117 3.09843 6.78955 3.09504 6.76725C3.09108 6.74233 3.08833 6.71738 3.08723 6.69206C3.08691 6.68361 3.08527 6.67519 3.08527 6.66667V2.91667C3.08527 2.5494 3.38304 2.25163 3.75031 2.25163C4.11743 2.2518 4.41535 2.54951 4.41535 2.91667V4.62956C5.82462 3.16447 7.80565 2.25163 10.0003 2.25163C14.2793 2.2518 17.7482 5.72065 17.7484 9.99967C17.7484 14.2789 14.2794 17.7485 10.0003 17.7487C6.02899 17.7487 2.75629 14.7612 2.305 10.9108L2.96516 10.8337L3.62531 10.7555C3.99895 13.9437 6.7115 16.4186 10.0003 16.4186C13.5449 16.4184 16.4183 13.5443 16.4183 9.99967ZM2.88801 10.1725C3.25252 10.13 3.58237 10.3911 3.62531 10.7555L2.305 10.9108C2.26225 10.546 2.52323 10.2153 2.88801 10.1725Z`,
                    }),
                  }),
                })
              : null,
          ],
        });
      }));
  }))();
}
export { U as a, V as i, B as n, Ht as r, Wt as t };
//# sourceMappingURL=math-block-coordinate-plane-fb2e16b62849.js.map
