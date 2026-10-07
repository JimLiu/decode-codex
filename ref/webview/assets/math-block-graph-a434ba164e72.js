import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Oin as t,
  Rin as n,
  cfn as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { n as a, t as o } from "./linear-679e303fb101.js";
import {
  c as s,
  f as c,
  h as l,
  m as u,
  n as d,
  r as f,
  t as p,
  u as m,
} from "./learning-block-pointer-label-ef1d0378e54b.js";
import {
  c as h,
  n as ee,
  s as g,
  u as _,
} from "./build-graph-data-26a534f8bbfd.js";
var v,
  y,
  b,
  x,
  S,
  C,
  w,
  te,
  ne,
  T,
  E,
  D,
  O,
  re,
  ie,
  ae,
  oe,
  se,
  ce,
  le,
  ue,
  de,
  k,
  fe,
  pe,
  A;
function me() {
  return (me = e(() => {
    (o(),
      (v = r()),
      t(),
      m(),
      g(),
      _(),
      (y = i()),
      (b = (e, t, n) => Math.min(n, Math.max(t, e))),
      (x = 2),
      (S = 4),
      (C = 8),
      (w = 2),
      (te = 6),
      (ne = 13),
      (T = 18),
      (E = 13),
      (D = 8),
      (O = 40),
      (re = 1e-9),
      (ie = 160),
      (ae = ({
        showHoverTooltip: e,
        hoveredPathCount: t,
        snapTargetCount: n,
        hasDraggablePoints: r,
      }) => {
        let i = e && (t > 0 || n > 0);
        return { supportsTouchExplore: i, isTouchInteractive: i || r };
      }),
      (oe = ({
        clientX: e,
        clientY: t,
        rect: n,
        xScale: r,
        yToSvg: i,
        viewport: a,
        hoveredPaths: o,
        snapTargets: s,
        constantValues: c,
        canvasSize: l,
      }) => {
        if (
          n.width === 0 ||
          n.height === 0 ||
          (o.length === 0 && s.length === 0)
        )
          return null;
        let u = l.width / n.width,
          d = l.height / n.height,
          f = (e - n.left) * u,
          p = (t - n.top) * d,
          m = r.invert(f),
          h = a.yDomain[0],
          g = a.yDomain[1],
          _ = Math.max(0.5, (g - h) * 0.05),
          v = null;
        for (let e of o) {
          let t = e.rpn;
          if (!t) continue;
          let n = e.constants ?? c,
            r = ee(t, m, n);
          if (!Number.isFinite(r) || r < h - _ || r > g + _) continue;
          let a = i(b(r, h, g)),
            o = Math.abs(p - a);
          (!v || o < v.distance) && (v = { svgY: a, yValue: r, distance: o });
        }
        let y = null;
        for (let e of s) {
          let t = r(e.x),
            n = i(e.y),
            a = Math.hypot(f - t, p - n),
            o = v ? Math.hypot(f - t, v.svgY - n) : 1 / 0,
            s = Math.min(a, o);
          s > te ||
            ((!y || s < y.distance) &&
              (y = { target: e, svgX: t, svgY: n, distance: s }));
        }
        return y
          ? {
              svgX: y.svgX,
              svgY: y.svgY,
              x: y.target.x,
              y: y.target.y,
              label: y.target.label,
            }
          : v
            ? { svgX: f, svgY: v.svgY, x: m, y: v.yValue, label: void 0 }
            : null;
      }),
      (se = {}),
      (ce = ({
        canvasHeight: e,
        canvasPadding: t,
        canvasWidth: r,
        xTicks: i,
        yTicks: a,
        xScale: o,
        yToSvg: s,
        xTickLabelY: c,
        yTickLabelX: l,
        yTickLabelAnchor: u,
        showAxisLabels: d,
        showYAxis: f,
        yOffset: p,
      }) => {
        "use forget";
        let m = n();
        return (0, y.jsxs)(y.Fragment, {
          children: [
            i.map((n) =>
              (0, y.jsxs)(
                `g`,
                {
                  children: [
                    (0, y.jsx)(`line`, {
                      x1: o(n),
                      x2: o(n),
                      y1: t + p,
                      y2: e - t + p,
                      stroke: `var(--border-light)`,
                    }),
                    d
                      ? (0, y.jsx)(`text`, {
                          x: o(n),
                          y: c,
                          textAnchor: `middle`,
                          fontSize: `8`,
                          fill: `var(--text-tertiary)`,
                          children: m.formatNumber(n, {
                            maximumFractionDigits: 15,
                            useGrouping: !1,
                          }),
                        })
                      : null,
                  ],
                },
                `x-${n}`,
              ),
            ),
            a.map((e) =>
              (0, y.jsxs)(
                `g`,
                {
                  children: [
                    (0, y.jsx)(`line`, {
                      x1: t,
                      x2: r - t,
                      y1: s(e),
                      y2: s(e),
                      stroke: `var(--border-light)`,
                    }),
                    d
                      ? (0, y.jsx)(`text`, {
                          x: f ? l : 8,
                          y: s(e) + 3,
                          textAnchor: f ? u : `start`,
                          fontSize: `8`,
                          fill: `var(--text-tertiary)`,
                          children: m.formatNumber(e, {
                            maximumFractionDigits: 15,
                            useGrouping: !1,
                          }),
                        })
                      : null,
                  ],
                },
                `y-${e}`,
              ),
            ),
          ],
        });
      }),
      (le = ({
        axisStroke: e,
        canvasHeight: t,
        canvasPadding: n,
        canvasWidth: r,
        xAxisY: i,
        yAxisX: a,
        yOffset: o,
      }) => {
        "use forget";
        return (0, y.jsxs)(y.Fragment, {
          children: [
            (0, y.jsx)(`line`, { x1: n, x2: r - n, y1: i, y2: i, stroke: e }),
            (0, y.jsx)(`line`, {
              x1: a,
              x2: a,
              y1: n + o,
              y2: t - n + o,
              stroke: e,
            }),
          ],
        });
      }),
      (ue = ({ series: e, seriesStrokeWidthScale: t, yOffset: n }) => {
        "use forget";
        return (0, y.jsx)(`g`, {
          transform: `translate(0 ${n})`,
          children: e.map((e, n) =>
            e.paths.map((r, i) =>
              (0, y.jsx)(
                `path`,
                {
                  d: r,
                  fill: e.fill ?? `none`,
                  stroke: e.stroke ?? `var(--icon-accent)`,
                  strokeWidth: (e.strokeWidth ?? 2) * t,
                  opacity: e.opacity ?? 0.95,
                  strokeDasharray: e.strokeDasharray,
                },
                `path-${e.id ?? n}-${i}`,
              ),
            ),
          ),
        });
      }),
      (de = ({ overlays: e, xScale: t, yToSvg: n }) =>
        (0, y.jsx)(y.Fragment, {
          children: e.map((e, r) =>
            e.paths.map((i, a) => {
              if (i.points.length < 2) return null;
              let o = i.points
                .map((e, r) => `${r === 0 ? `M` : `L`} ${t(e.x)} ${n(e.y)}`)
                .join(` `);
              return (0, y.jsx)(
                `path`,
                {
                  d: i.closed ? `${o} Z` : o,
                  fill: e.fill ?? `none`,
                  stroke: e.stroke ?? `var(--icon-accent)`,
                  strokeWidth: e.strokeWidth ?? 2,
                  strokeDasharray: e.strokeDasharray,
                  opacity: e.opacity ?? 0.95,
                },
                `overlay-${e.id ?? r}-${a}`,
              );
            }),
          ),
        })),
      (k = (e, t) => {
        if (e.length !== 0)
          return t.seriesId == null
            ? e[b(t.pathIndex ?? 0, 0, e.length - 1)]
            : e.find((e) => e.id === t.seriesId);
      }),
      (fe = ({
        shadedArea: e,
        series: t,
        viewport: n,
        constantValues: r,
        xScale: i,
        yToSvg: a,
      }) => {
        "use forget";
        let o = (0, v.useMemo)(() => {
          if (!e) return [];
          let o = k(t, e),
            s = e.rpn ?? o?.rpn,
            c = e.constants ?? o?.constants ?? r;
          if (!s) return [];
          let l = e.baseline ?? 0;
          if (!Number.isFinite(l)) return [];
          let u = n.xDomain[0],
            d = n.xDomain[1],
            f = b(Math.min(e.xStart, e.xEnd), u, d),
            p = b(Math.max(e.xStart, e.xEnd), u, d);
          if (Math.abs(p - f) <= 2 ** -52) return [];
          let m = n.yDomain[0],
            h = n.yDomain[1],
            g = a(b(l, m, h)),
            _ = (p - f) / 159,
            v = [],
            y = [],
            x = () => {
              if (y.length < 2) {
                y = [];
                return;
              }
              let [e, ...t] = y,
                n = y[y.length - 1],
                r = `M ${i(e.x)} ${a(e.y)}`;
              for (let e of t) r += ` L ${i(e.x)} ${a(e.y)}`;
              ((r += ` L ${i(n.x)} ${g}`),
                (r += ` L ${i(e.x)} ${g} Z`),
                v.push(r),
                (y = []));
            };
          for (let e = 0; e < ie; e += 1) {
            let t = f + _ * e,
              n = ee(s, t, c);
            if (!Number.isFinite(n)) {
              x();
              continue;
            }
            let r = b(n, m, h);
            y.push({ x: t, y: r });
          }
          return (x(), v);
        }, [r, t, e, n, i, a]);
        return !e || o.length === 0
          ? null
          : (0, y.jsx)(y.Fragment, {
              children: o.map((t, n) =>
                (0, y.jsx)(
                  `path`,
                  {
                    d: t,
                    fill: e.fill ?? `var(--icon-accent)`,
                    opacity: e.opacity ?? 0.16,
                  },
                  `area-${n}`,
                ),
              ),
            });
      }),
      (pe = ({ viewport: e, series: t, graphData: n, paths: r }) => ({
        resolvedViewport:
          e ?? (n ? { xDomain: n.xDomain, yDomain: n.yDomain } : null),
        resolvedSeries:
          t ?? r ?? (n ? [{ id: `graph-data`, paths: n.paths }] : []),
      })),
      (A = ({
        graphData: e,
        paths: t,
        viewport: r,
        series: i,
        pathOverlays: o = [],
        points: m,
        constants: ee,
        shadedArea: g,
        onDragPoint: _,
        axisStroke: te = `var(--border-heavy)`,
        seriesStrokeWidthScale: ie = 1,
        integerGrid: k = !1,
        showAxisLabels: A = !0,
        showPointLabels: me = !1,
        showHoverTooltip: he = !0,
        formatCoordinateValue: ge,
        className: _e,
        svgStyle: ve,
        canvasSize: ye = h,
        preserveAspectRatio: be,
        pathLabel: j,
        pathLabels: xe,
        ariaLabel: Se,
      }) => {
        "use forget";
        let Ce = ee ?? se,
          M = n(),
          N =
            ge ??
            ((e) =>
              M.formatNumber(e, {
                minimumFractionDigits: 1,
                maximumFractionDigits: 1,
                useGrouping: !1,
              })),
          { width: P, height: F, padding: I } = ye,
          { resolvedViewport: L, resolvedSeries: we } = pe({
            viewport: r,
            series: i,
            graphData: e,
            paths: t,
          }),
          [R, z] = (0, v.useState)(null),
          [Te, B] = (0, v.useState)(!1),
          V = (0, v.useRef)(null),
          H = (0, v.useRef)(null),
          U = (0, v.useRef)(null),
          W = (0, v.useRef)(null),
          G = (0, v.useMemo)(() => {
            if (!R) return null;
            let e = `${N(R.x)}, ${N(R.y)}`,
              t = R.label ? [R.label, e] : [e],
              n = Math.max(...t.map(u)),
              r = t.length * T + 6,
              i = Math.min(P - n - 12, Math.max(12, R.svgX - n / 2)),
              a = R.svgY - r - 8,
              o = a < 3 ? Math.min(F - r - 3, R.svgY + 8) : a;
            return {
              lines: t,
              width: n,
              height: r,
              x: i,
              y: o,
              pointerPlacement: l({
                anchorX: R.svgX,
                anchorY: R.svgY,
                x: i,
                y: o,
                width: n,
                height: r,
              }),
            };
          }, [F, P, N, R]),
          Ee = (
            xe ?? (j ? [{ ...j, xAnchor: j.xAnchor ?? `left` }] : [])
          ).filter((e) => !!e.label);
        if (
          ((0, v.useEffect)(
            () => () => {
              H.current != null && cancelAnimationFrame(H.current);
            },
            [],
          ),
          !L)
        )
          return null;
        let K = a()
            .domain(L.xDomain)
            .range([I, P - I]),
          q = a()
            .domain(L.yDomain)
            .range([F - I, I]),
          De = Math.max(2, Math.round((P - 2 * I) / O)),
          Oe = Math.max(2, Math.round((F - 2 * I) / O)),
          ke = K.ticks(De).filter(
            (e) => Math.abs(e) > re && (!k || Number.isInteger(e)),
          ),
          Ae = q
            .ticks(Oe)
            .filter((e) => Math.abs(e) > re && (!k || Number.isInteger(e))),
          je = L.yDomain[0] <= 0 && L.yDomain[1] >= 0,
          Me = L.xDomain[0] <= 0 && L.xDomain[1] >= 0,
          Ne = A ? F - I - x - S - C - w : F - I,
          Pe = je ? q(0) : F - I,
          J = b(Pe, I, Ne),
          Y = J - Pe,
          X = (e) => q(e) + Y,
          Z = b(Me ? K(0) : I, I, P - I),
          Fe = !je || J >= F - I - 1,
          Ie = A ? b(Fe ? J + S + C - w : J + 8 + 4, I + 10, F - I - x - w) : J,
          Le = Z >= P - I - 1 && Me,
          Re = b(Le ? Z - 8 : Z + 8, I + 4, P - I - 4),
          ze = Le ? `end` : `start`,
          Be = +!!Te,
          Q = m ?? [],
          Ve = we.filter((e) => e.rpn),
          { supportsTouchExplore: He, isTouchInteractive: Ue } = ae({
            showHoverTooltip: he,
            hoveredPathCount: Ve.length,
            snapTargetCount: Q.length,
            hasDraggablePoints: _ != null,
          }),
          We = () => {
            H.current != null &&
              (cancelAnimationFrame(H.current), (H.current = null));
          },
          Ge = (e, t) => {
            if (W.current) return;
            let n = V.current;
            if (!n) {
              (z(null), B(!1));
              return;
            }
            let r = n.getBoundingClientRect();
            if (r.width === 0 || r.height === 0) {
              (z(null), B(!1));
              return;
            }
            let i = oe({
              clientX: e,
              clientY: t,
              rect: r,
              xScale: K,
              yToSvg: X,
              viewport: L,
              hoveredPaths: Ve,
              snapTargets: Q,
              constantValues: Ce,
              canvasSize: ye,
            });
            if (!i) {
              (z(null), B(!1));
              return;
            }
            (B(!0), z(i));
          },
          Ke = (e, t) => {
            (We(),
              (H.current = requestAnimationFrame(() => {
                ((H.current = null), Ge(e, t));
              })));
          },
          qe = (e) => {
            Ke(e.clientX, e.clientY);
          },
          Je = (e) => {
            if (_ && W.current) {
              let t = V.current;
              if (!t) return;
              let n = t.getBoundingClientRect();
              if (n.width === 0 || n.height === 0) return;
              let r = P / n.width,
                i = F / n.height,
                a = (e.clientX - n.left) * r,
                o = (e.clientY - n.top) * i,
                s = K.invert(a),
                c = q.invert(o - Y),
                l = s - W.current.lastX,
                u = c - W.current.lastY;
              if (l === 0 && u === 0) return;
              ((W.current = { ...W.current, lastX: s, lastY: c }),
                _(W.current.index, { dx: l, dy: u }),
                B(!0),
                z({
                  svgX: K(s),
                  svgY: X(c),
                  x: s,
                  y: c,
                  label: m[W.current.index]?.label,
                }));
              return;
            }
            U.current?.pointerId === e.pointerId && Ge(e.clientX, e.clientY);
          },
          Ye = (e) => {
            if (e.pointerType !== `mouse` && He && !W.current) {
              U.current = { pointerId: e.pointerId };
              try {
                e.currentTarget.setPointerCapture?.(e.pointerId);
              } catch {}
              (e.preventDefault(), Ge(e.clientX, e.clientY));
            }
          },
          $ = (e) => {
            if (((W.current = null), U.current?.pointerId === e.pointerId)) {
              ((U.current = null), We(), B(!1));
              try {
                e.currentTarget.releasePointerCapture?.(e.pointerId);
              } catch {}
            }
          },
          Xe = (e, t) => {
            if (!_) return;
            let n = V.current;
            if (!n) return;
            let r = n.getBoundingClientRect();
            if (r.width === 0 || r.height === 0) return;
            (e.preventDefault(), e.stopPropagation());
            let i = e.currentTarget;
            if (i && `setPointerCapture` in i)
              try {
                i.setPointerCapture(e.pointerId);
              } catch {}
            let a = P / r.width,
              o = F / r.height,
              s = (e.clientX - r.left) * a,
              c = (e.clientY - r.top) * o,
              l = K.invert(s),
              u = q.invert(c - Y);
            W.current = { index: t, lastX: l, lastY: u };
          },
          Ze = () => {
            (B(!1), We());
          };
        return (0, y.jsx)(`svg`, {
          ref: V,
          viewBox: `0 0 ${P} ${F}`,
          className: `h-auto w-full ${_e ?? ``}`,
          style: { ...ve, touchAction: Ue ? `none` : ve?.touchAction },
          preserveAspectRatio: be,
          role: `img`,
          "aria-label": Se,
          onMouseMove: qe,
          onPointerDown: Ye,
          onPointerMove: Je,
          onPointerUp: $,
          onPointerLeave: $,
          onPointerCancel: $,
          onMouseLeave: Ze,
          children: (0, y.jsxs)(`g`, {
            children: [
              (0, y.jsx)(ce, {
                canvasHeight: F,
                canvasPadding: I,
                canvasWidth: P,
                xTicks: ke,
                yTicks: Ae,
                xScale: K,
                yToSvg: X,
                xTickLabelY: Ie,
                yTickLabelX: Re,
                yTickLabelAnchor: ze,
                showAxisLabels: A,
                showYAxis: Me,
                yOffset: Y,
              }),
              (0, y.jsx)(fe, {
                shadedArea: g,
                series: we,
                viewport: L,
                constantValues: Ce,
                xScale: K,
                yToSvg: X,
              }),
              (0, y.jsx)(le, {
                axisStroke: te,
                canvasHeight: F,
                canvasPadding: I,
                canvasWidth: P,
                xAxisY: J,
                yAxisX: Z,
                yOffset: Y,
              }),
              (0, y.jsx)(ue, {
                series: we,
                seriesStrokeWidthScale: ie,
                yOffset: Y,
              }),
              (0, y.jsx)(de, { overlays: o, xScale: K, yToSvg: X }),
              Q.map((e, t) =>
                (0, y.jsxs)(
                  `g`,
                  {
                    children: [
                      (0, y.jsx)(`circle`, {
                        cx: K(e.x),
                        cy: X(e.y),
                        r: 8,
                        fill: `transparent`,
                        className: _
                          ? `cursor-grab active:cursor-grabbing`
                          : ``,
                        onPointerDown: (e) => Xe(e, t),
                      }),
                      (0, y.jsx)(`circle`, {
                        cx: K(e.x),
                        cy: X(e.y),
                        r: e.variant === `hole` ? 4.5 : 4,
                        fill: e.variant === `hole` ? `#FFF` : p,
                        stroke: e.variant === `hole` ? `var(--icon-accent)` : d,
                        strokeWidth: e.variant === `hole` ? `1.5` : f,
                        strokeDasharray:
                          e.variant === `hole` ? `2 1.5` : void 0,
                        pointerEvents: `none`,
                      }),
                    ],
                  },
                  `point-${t}`,
                ),
              ),
              me &&
                Q.map((e, t) => {
                  let n =
                      e.label ??
                      `(${M.formatNumber(e.x, { minimumFractionDigits: 2, maximumFractionDigits: 2, useGrouping: !1 })}, ${M.formatNumber(e.y, { minimumFractionDigits: 2, maximumFractionDigits: 2, useGrouping: !1 })})`,
                    r = u(n),
                    i = c(E),
                    a = K(e.x),
                    o = X(e.y),
                    d = a + D + r <= P - I ? a + D : a - D - r,
                    f = b(d, I, P - I - r),
                    p = b(o - i / 2, I, F - I - i),
                    m = l({
                      anchorX: a,
                      anchorY: o,
                      x: f,
                      y: p,
                      width: r,
                      height: i,
                    });
                  return (0, y.jsx)(
                    `g`,
                    {
                      transform: `translate(${f} ${p})`,
                      "data-thumbnail-label": !0,
                      className: _ ? `cursor-grab active:cursor-grabbing` : ``,
                      onPointerDown: (e) => Xe(e, t),
                      children: (0, y.jsx)(s, {
                        width: r,
                        height: i,
                        pointerSide: m.side,
                        pointerOffset: m.offset,
                        pointerTipOffset: m.tipOffset,
                        fill: `var(--learning-block-accent)`,
                        stroke: `var(--bg-primary)`,
                        strokeWidth: 2,
                        children: (0, y.jsx)(`text`, {
                          x: r / 2,
                          y: i / 2 + -1,
                          textAnchor: `middle`,
                          dominantBaseline: `central`,
                          alignmentBaseline: `central`,
                          fontSize: E,
                          fill: `var(--learning-block-tooltip-text)`,
                          fontWeight: `600`,
                          children: n,
                        }),
                      }),
                    },
                    `point-label-${t}`,
                  );
                }),
              R &&
                he &&
                (0, y.jsx)(`circle`, {
                  cx: R.svgX,
                  cy: R.svgY,
                  r: 4,
                  fill: `var(--learning-block-accent)`,
                  stroke: `var(--bg-primary)`,
                  strokeWidth: 1.5,
                  style: {
                    opacity: Be,
                    transition: `opacity 120ms ease`,
                    pointerEvents: `none`,
                  },
                }),
              Ee.map((e, t) => {
                let n =
                  e.xAnchor === `left` ? e.x + (e.label.length * 7) / 2 : e.x;
                return (0, y.jsx)(
                  `g`,
                  {
                    transform: `translate(${n} ${e.y}) rotate(${e.rotation})`,
                    "data-thumbnail-label": !0,
                    children: (0, y.jsx)(`text`, {
                      x: 0,
                      y: 0,
                      textAnchor: `middle`,
                      dominantBaseline: `middle`,
                      fontSize: `10`,
                      fill: `var(--text-primary)`,
                      stroke: `white`,
                      strokeWidth: `2`,
                      paintOrder: `stroke fill`,
                      className: `dark:stroke-black`,
                      fontWeight: `700`,
                      children: e.label,
                    }),
                  },
                  `path-label-${t}-${e.label}`,
                );
              }),
              G &&
                he &&
                (0, y.jsx)(`g`, {
                  transform: `translate(${G.x}, ${G.y})`,
                  "data-thumbnail-label": !0,
                  style: {
                    opacity: Be,
                    transition: `opacity 120ms ease`,
                    pointerEvents: `none`,
                  },
                  children: (0, y.jsx)(s, {
                    width: G.width,
                    height: G.height,
                    pointerSide: G.pointerPlacement.side,
                    pointerOffset: G.pointerPlacement.offset,
                    pointerTipOffset: G.pointerPlacement.tipOffset,
                    fill: `var(--learning-block-accent)`,
                    stroke: `var(--bg-primary)`,
                    strokeWidth: 2,
                    children: (0, y.jsx)(`text`, {
                      x: G.width / 2,
                      y: 3 + T / 2 + -1,
                      textAnchor: `middle`,
                      dominantBaseline: `central`,
                      alignmentBaseline: `central`,
                      fontSize: ne,
                      fontWeight: `600`,
                      fill: `var(--learning-block-tooltip-text)`,
                      children: G.lines.map((e, t) =>
                        (0, y.jsx)(
                          `tspan`,
                          {
                            x: G.width / 2,
                            dy: t === 0 ? 0 : T + 1,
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
        });
      }));
  }))();
}
export { me as n, A as t };
//# sourceMappingURL=math-block-graph-a434ba164e72.js.map
