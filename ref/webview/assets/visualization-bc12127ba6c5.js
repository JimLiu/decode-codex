import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  cfn as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import {
  h as o,
  m as s,
  o as c,
  u as l,
} from "./learning-block-pointer-label-ef1d0378e54b.js";
import { n as u, s as d } from "./build-graph-data-26a534f8bbfd.js";
import { n as f, t as p } from "./interactive-chart-a6cd716b321f.js";
import {
  a as m,
  n as h,
  r as g,
  t as _,
} from "./format-coordinate-75e277cc4ffc.js";
import { n as v, t as y } from "./math-block-graph-a434ba164e72.js";
import {
  a as b,
  n as x,
  r as ee,
  t as S,
} from "./math-block-graph-thumbnail-6ff2494315d2.js";
import { n as C, r as w } from "./tokenize-math-block-92dba400da42.js";
import { i as T, n as te, r as E } from "./x-like-435c693d8722.js";
import {
  a as D,
  c as ne,
  l as re,
  m as ie,
  p as ae,
  u as oe,
} from "./classify-ada82896e961.js";
var se, ce, O, k, A, j, le, ue;
function de() {
  return (de = e(() => {
    (ie(),
      C(),
      D(),
      E(),
      (se = /^(?<name>[a-z][a-z0-9_]*)\((?<variable>\\[a-z]+|[a-z])\)$/i),
      (ce = new Set(
        `abs.arccos.arcsin.arctan.cos.cosh.alpha.beta.chi.gamma.delta.e.epsilon.eta.exp.iota.kappa.lambda.ln.log.mu.neg.nu.o.omega.phi.pi.psi.relu.rho.sigmoid.sigma.sin.sinh.sqrt.tau.tan.tanh.theta.upsilon.varepsilon.varphi.varrho.varsigma.vartheta.x.xi.zeta`.split(
          `.`,
        ),
      )),
      (O = new Set([`e`, `pi`])),
      (k = (e) =>
        re(e)
          .replace(/[{}\s]/g, ``)
          .toLowerCase()),
      (A = (e) => {
        let t = 0;
        for (let n of e)
          if (n.type === `number` || n.type === `identifier`) t += 1;
          else if (n.type === `operator`) {
            if (t < 2) return !1;
            --t;
          } else if (n.type === `function`) {
            if (t < 1) return !1;
          } else return !1;
        return t === 1;
      }),
      (j = (e, t) => {
        let n = k(e);
        if (n === `y`)
          return t.size === 1 && !t.has(`y`) ? Array.from(t)[0] : null;
        let r = n.match(se),
          i = r?.groups?.name?.toLowerCase(),
          a = r?.groups?.variable?.replace(/^\\/, ``).toLowerCase();
        return !i || !a || ce.has(i) ? null : a;
      }),
      (le = (e) => {
        let t = ne(oe(e)),
          n = ae(t);
        if (n.length !== 1) return null;
        let r = n[0],
          i = t.slice(0, r).trim(),
          a = t.slice(r + 1).trim();
        if (!i || !a) return null;
        let o = w(`y=${a}`);
        if (!o || !A(o)) return null;
        let s = T(o),
          c = new Set(
            s
              .filter(
                (e) => e.type === `identifier` && !O.has(e.value.toLowerCase()),
              )
              .map((e) => e.value.toLowerCase()),
          ),
          l = j(i, c);
        return !l || l === `i` || c.size !== 1 || !c.has(l)
          ? null
          : s.map((e) =>
              e.type === `identifier` && e.value.toLowerCase() === l
                ? { ...e, value: `x` }
                : e,
            );
      }),
      (ue = (e) => {
        let t = le(e);
        if (t) return t;
        let n = w(e) ?? w(`y=${e}`);
        return n ? T(n) : null;
      }));
  }))();
}
var M,
  N,
  P,
  F,
  I,
  L,
  R,
  z,
  B,
  V,
  fe,
  pe,
  H,
  U,
  me,
  W,
  G,
  he,
  ge,
  K,
  q,
  J,
  Y,
  X,
  _e,
  Z,
  Q,
  ve,
  ye,
  be,
  $,
  xe;
function Se() {
  return (Se = e(() => {
    ((M = i()),
      n(),
      d(),
      g(),
      f(),
      v(),
      b(),
      E(),
      l(),
      de(),
      (N = a()),
      (P = 401),
      (F = 1e8),
      (I = 1e-5),
      (L = 0.02),
      (R = 0.02),
      (z = 2),
      (B = 8),
      (V = 0.75),
      (fe = 112),
      (pe = 12),
      (H = 12),
      (U = `#AFAFAF`),
      (me = `var(--green-300)`),
      (W = {}),
      (G = (e, t, n) => Math.min(n, Math.max(t, e))),
      (he = ({ functionY: e, x: t }) => `(${_(t)}, ${_(e)})`),
      (ge = (e) =>
        `f′(x) = ${e === null ? `undefined` : _(Q(e) === `zero` ? 0 : e)}`),
      (K = ({
        chartRect: e,
        containerRect: t,
        fill: n,
        lines: r,
        preferredVerticalPlacement: i = `above`,
        screenX: a,
        screenY: c,
      }) => {
        let l = Math.max(...r.map(s), 0),
          u = 6 + r.length * 18,
          d = e.left - t.left + a,
          f = e.top - t.top + c,
          p = Math.max(t.width - l, 0),
          m = Math.max(t.height - u, 0),
          h = G(d - l / 2, 0, p),
          g = f - u - H,
          _ = f + H,
          v =
            i === `below` ? (_ <= m ? _ : G(g, 0, m)) : g >= 0 ? g : G(_, 0, m);
        return {
          fill: n,
          left: h,
          lines: r,
          pointerPlacement: o({
            anchorX: d,
            anchorY: f,
            height: u,
            width: l,
            x: h,
            y: v,
          }),
          tooltipHeight: u,
          tooltipWidth: l,
          top: v,
        };
      }),
      (q = (e) => Number.isFinite(e) && Math.abs(e) <= F),
      (J = (e, t, n, r = 20) => {
        let i = Math.max(1e-4, Math.abs(t) * 1e-4, r * 1e-4),
          a = u(e, t, n),
          o = u(e, t - 2 * i, n),
          s = u(e, t - i, n),
          c = u(e, t + i, n),
          l = u(e, t + 2 * i, n);
        if (![a, o, s, c, l].every(q)) return { value: null };
        let d = (3 * a - 4 * s + o) / (2 * i),
          f = (-3 * a + 4 * c - l) / (2 * i);
        if (!q(d) || !q(f)) return { value: null };
        let p = Math.max(R, Math.max(1, Math.abs(d), Math.abs(f)) * L);
        if (Math.abs(d - f) > p) return { value: null };
        let m = (o - 8 * s + 8 * c - l) / (12 * i);
        return { value: q(m) ? m : null };
      }),
      (Y = (e, t) => {
        if (e.length === 0) return NaN;
        let n = [...e].sort((e, t) => e - t),
          r = (n.length - 1) * t,
          i = Math.floor(r),
          a = Math.ceil(r),
          o = r - i;
        return n[i] * (1 - o) + n[a] * o;
      }),
      (X = (e, t) => {
        let n = [],
          r = [],
          i = Math.max(8, t * 2.5);
        for (let t of e) {
          let e = r[r.length - 1];
          if (!t || (e && Math.abs(t.y - e.y) > i)) {
            (r.length > 1 && n.push(r), (r = t ? [t] : []));
            continue;
          }
          r.push(t);
        }
        return (r.length > 1 && n.push(r), n);
      }),
      (_e = (e, t, n) => {
        let r = [];
        for (let i = 1; i < e.length; i += 1) {
          let a = e[i - 2],
            o = e[i - 1],
            s = e[i];
          if (!o || !s) continue;
          if (Math.abs(o.y) <= I) {
            a && Math.abs(a.y) > I && Math.abs(s.y) > I && r.push(o.x);
            continue;
          }
          if (Math.abs(s.y) <= I || o.y * s.y > 0) continue;
          let c = o.x,
            l = s.x,
            u = o.y,
            d = !0;
          for (let e = 0; e < 22; e += 1) {
            let e = (c + l) / 2,
              r = J(t, e, W, n).value;
            if (r === null) {
              d = !1;
              break;
            }
            u * r <= 0 ? (l = e) : ((c = e), (u = r));
          }
          d && r.push((c + l) / 2);
        }
        let i = n / P;
        return r
          .filter((e, t) => t === 0 || Math.abs(e - r[t - 1]) > i)
          .map((e) => ({ x: e, y: u(t, e, W) }))
          .filter((e) => q(e.y));
      }),
      (Z = (e, t, n) => {
        let r = x(n),
          i = (e) =>
            ((e - t.xDomain[0]) / (t.xDomain[1] - t.xDomain[0])) * r.width,
          a = (e) =>
            r.height -
            ((e - t.yDomain[0]) / (t.yDomain[1] - t.yDomain[0])) * r.height;
        return e
          .map(
            (e, t) =>
              `${t === 0 ? `M` : `L`} ${i(e.x).toFixed(2)} ${a(e.y).toFixed(2)}`,
          )
          .join(` `);
      }),
      (Q = (e) =>
        Math.abs(e) <= I ? `zero` : e > 0 ? `increasing` : `decreasing`),
      (ve = (e, t, n) => {
        if (!q(e.x) || !q(e.y) || !q(t)) return null;
        let r = Math.abs(n.x),
          i = Math.abs(n.y);
        if (r <= 0 || i <= 0) return null;
        let a = Math.hypot(r, t * i);
        if (!Number.isFinite(a) || a <= 0) return null;
        let o = fe / 2 / a;
        return {
          id: `tangent-line`,
          from: { x: e.x - o, y: e.y - t * o },
          to: { x: e.x + o, y: e.y + t * o },
          stroke: me,
          strokeWidth: 2,
          opacity: 0.85,
        };
      }),
      (ye = ({
        canvasX: e,
        canvasY: t,
        points: n,
        xScale: r,
        yScale: i,
        radiusPx: a = pe,
      }) => {
        let o = null,
          s = 1 / 0;
        for (let c of n) {
          let n = r.getPixelForValue(c.x),
            l = i.getPixelForValue(c.y);
          if (!Number.isFinite(n) || !Number.isFinite(l)) continue;
          let u = Math.hypot(e - n, t - l);
          u <= a && u < s && ((o = c), (s = u));
        }
        return o;
      }),
      (be = (e, t) => {
        if (e.length === 0) return t;
        let n = e.map((e) => e.x),
          r = Math.min(...n),
          i = Math.max(...n);
        if (!Number.isFinite(r) || !Number.isFinite(i)) return t;
        let a = t[1] - t[0],
          o = i - r,
          s = Math.max(B, o * 3);
        if (a <= 0 || s >= a * V) return t;
        let c = (r + i) / 2;
        return [c - s / 2, c + s / 2];
      }),
      ($ = (e, t, n) => {
        let r = S(e, W, t ? { xDomain: t } : void 0, n, {
          discontinuityMode: `interactive`,
        });
        if (!r) return null;
        let i = r.xDomain,
          a = i[1] - i[0],
          o = [],
          s = [],
          c = [0];
        for (let t = 0; t < P; t += 1) {
          let n = i[0] + (a * t) / 400,
            r = u(e, n, W),
            l = J(e, n, W, a).value,
            d = q(r) ? { x: n, y: r } : null,
            f = l !== null && q(l) ? { x: n, y: l } : null;
          (o.push(d), s.push(f), d && c.push(d.y), f && c.push(f.y));
        }
        let l = Math.min(0, Y(c, 0.03)),
          d = Math.max(0, Y(c, 0.97));
        if (!Number.isFinite(l) || !Number.isFinite(d)) return null;
        if (d - l < z) {
          let e = (d + l) / 2;
          ((l = e - z / 2), (d = e + z / 2));
        }
        let f = (d - l) * 0.12,
          p = { xDomain: i, yDomain: [l - f, d + f] },
          m = p.yDomain[1] - p.yDomain[0],
          h = {
            viewport: p,
            sourceSegments: X(o, m),
            derivativeSegments: X(s, m),
            stationaryPoints: _e(s, e, a),
          };
        if (!t) {
          let t = be(h.stationaryPoints, r.xDomain);
          if (
            Math.abs(t[0] - r.xDomain[0]) > 1e-6 ||
            Math.abs(t[1] - r.xDomain[1]) > 1e-6
          )
            return $(e, t, n);
        }
        return h;
      }),
      (xe = ({ content: e, presentationMode: n }) => {
        let i = r(),
          [a, o] = (0, M.useState)(null),
          [s, l] = (0, M.useState)(null),
          d = (0, M.useRef)(null),
          f = (0, M.useMemo)(() => ue(e), [e]);
        (0, M.useEffect)(() => {
          (l(null), o(null));
        }, [e]);
        let g = (0, M.useMemo)(
            () => (!f || te(f) ? null : $(f, s, n)),
            [n, f, s],
          ),
          _ = (0, M.useMemo)(
            () => (!f || te(f) ? null : $(f, null, n)),
            [n, f],
          );
        if (!f || !g || !_) return null;
        let v = {
            id: `derivative`,
            paths: g.derivativeSegments.map((e) => ({ points: e })),
            stroke: U,
            strokeDasharray: `6 4`,
            strokeWidth: 2,
          },
          b =
            a?.derivativeY !== null && a?.derivativeY !== void 0
              ? Q(a.derivativeY)
              : null,
          x = a?.tangentSegment ?? null,
          S = [
            ...g.stationaryPoints,
            ...(a?.functionY !== null && a?.functionY !== void 0
              ? [{ x: a.x, y: a.functionY }]
              : []),
            ...(a?.derivativeY !== null && a?.derivativeY !== void 0
              ? [{ x: a.x, y: a.derivativeY }]
              : []),
          ],
          C =
            a?.functionY === null
              ? `function-undefined`
              : a?.derivativeY === null
                ? `derivative-undefined`
                : a
                  ? b
                  : null,
          w =
            C === `increasing`
              ? i.formatMessage({
                  id: `learningBlock.derivative.increasing`,
                  defaultMessage: `Increasing`,
                })
              : C === `decreasing`
                ? i.formatMessage({
                    id: `learningBlock.derivative.decreasing`,
                    defaultMessage: `Decreasing`,
                  })
                : C === `zero`
                  ? i.formatMessage({
                      id: `learningBlock.derivative.zero`,
                      defaultMessage: `Stationary point`,
                    })
                  : C === `derivative-undefined`
                    ? i.formatMessage({
                        id: `learningBlock.derivative.derivativeUndefined`,
                        defaultMessage: `Derivative undefined`,
                      })
                    : C === `function-undefined`
                      ? i.formatMessage({
                          id: `learningBlock.derivative.functionUndefined`,
                          defaultMessage: `Function undefined`,
                        })
                      : null,
          T = (e) => {
            if (n === `thumbnail`) return;
            let t = e.currentTarget.querySelector(
                `.graphable-function-chartjs`,
              ),
              r = t?.__graphableChart,
              i = r?.scales.x,
              a = r?.scales.y;
            if (!t || !i || !a) return;
            let s = t.getBoundingClientRect(),
              c = e.currentTarget.getBoundingClientRect(),
              l = e.clientX - s.left,
              d = e.clientY - s.top,
              p = i.getValueForPixel(l),
              _ = ye({
                canvasX: l,
                canvasY: d,
                points: g.stationaryPoints,
                xScale: i,
                yScale: a,
              }),
              v = h([i.min, i.max]),
              y =
                _?.x ??
                m({
                  displayPrecision: v,
                  getPixelForValue: (e) => i.getPixelForValue(e),
                  value: p,
                  valuePixel: l,
                }),
              b = _?.y ?? u(f, y, W);
            if (!q(b)) {
              o({
                x: y,
                functionY: null,
                derivativeY: null,
                derivativeTooltip: null,
                functionTooltip: null,
                tangentSegment: null,
              });
              return;
            }
            let x =
              _ == null
                ? J(f, y, W, g.viewport.xDomain[1] - g.viewport.xDomain[0])
                    .value
                : 0;
            o({
              x: y,
              functionY: b,
              derivativeY: x,
              derivativeTooltip:
                x === null
                  ? null
                  : K({
                      chartRect: s,
                      containerRect: c,
                      fill: U,
                      lines: [ge(x)],
                      preferredVerticalPlacement: `above`,
                      screenX: i.getPixelForValue(y),
                      screenY: a.getPixelForValue(x),
                    }),
              functionTooltip: K({
                chartRect: s,
                containerRect: c,
                fill: `var(--learning-block-color-primary)`,
                lines: [he({ functionY: b, x: y })],
                preferredVerticalPlacement: `below`,
                screenX: i.getPixelForValue(y),
                screenY: a.getPixelForValue(b),
              }),
              tangentSegment:
                x === null
                  ? null
                  : ve({ x: y, y: b }, x, {
                      x: i.getPixelForValue(y + 1) - i.getPixelForValue(y),
                      y: a.getPixelForValue(b + 1) - a.getPixelForValue(b),
                    }),
            });
          },
          E = () => {
            let e = d.current?.querySelector(`.graphable-function-chartjs`)
              ?.__graphableChart?.scales.x;
            !e ||
              !Number.isFinite(e.min) ||
              !Number.isFinite(e.max) ||
              e.max <= e.min ||
              (l([e.min, e.max]), o(null));
          },
          D = i.formatMessage(
            {
              id: `learningBlock.derivative.graphAriaLabel`,
              defaultMessage: `Graph of {functionName} and its derivative. Explore the graph to compare their values and see where the function is increasing, decreasing, stationary, or not differentiable.`,
            },
            { functionName: e },
          );
        return n === `thumbnail`
          ? (0, N.jsx)(y, {
              ...ee(n),
              viewport: g.viewport,
              series: [
                {
                  id: `function`,
                  paths: g.sourceSegments.map((e) => Z(e, g.viewport, n)),
                  stroke: `var(--learning-block-color-primary)`,
                },
                {
                  id: `derivative`,
                  paths: g.derivativeSegments.map((e) => Z(e, g.viewport, n)),
                  stroke: U,
                  strokeDasharray: `6 4`,
                },
              ],
              points: [],
              showAxisLabels: !1,
              showHoverTooltip: !1,
              ariaLabel: D,
            })
          : (0, N.jsxs)(`div`, {
              className: `flex h-full w-full min-w-0 flex-col gap-1 pt-1 pb-1`,
              children: [
                (0, N.jsxs)(`div`, {
                  ref: d,
                  className: `relative mx-auto w-full cursor-crosshair px-0`,
                  onPointerMove: T,
                  onPointerDown: T,
                  onPointerLeave: () => o(null),
                  onWheel: E,
                  children: [
                    (0, N.jsx)(
                      p,
                      {
                        viewport: _.viewport,
                        series: [
                          {
                            id: `function`,
                            rpn: f,
                            constants: W,
                            stroke: `var(--learning-block-color-primary)`,
                            strokeWidth: 2,
                          },
                        ],
                        points: S,
                        geometrySegments: x ? [x] : [],
                        pathOverlays: [v],
                        showHoverTooltip: !1,
                        ariaLabel: D,
                        onViewportPan: E,
                        onViewportReset: () => l(null),
                      },
                      e,
                    ),
                    a
                      ? [a.functionTooltip, a.derivativeTooltip].map((e) =>
                          e
                            ? (0, N.jsx)(
                                c,
                                {
                                  "aria-hidden": !0,
                                  bodyHeight: e.tooltipHeight,
                                  bodyWidth: e.tooltipWidth,
                                  className: `pointer-events-none absolute z-[1] overflow-visible`,
                                  contentClassName: `text-center font-semibold text-[var(--learning-block-tooltip-text)]`,
                                  contentStyle: { lineHeight: `18px` },
                                  fill: e.fill,
                                  pointerOffset: e.pointerPlacement.offset,
                                  pointerSide: e.pointerPlacement.side,
                                  pointerTipOffset:
                                    e.pointerPlacement.tipOffset,
                                  stroke: `var(--bg-primary)`,
                                  strokeWidth: 2,
                                  style: { left: e.left, top: e.top },
                                  children: (0, N.jsx)(`span`, {
                                    className: `flex flex-col`,
                                    children: e.lines.map((e) =>
                                      (0, N.jsx)(`span`, { children: e }, e),
                                    ),
                                  }),
                                },
                                `${e.fill}-${e.lines.join(`|`)}`,
                              )
                            : null,
                        )
                      : null,
                  ],
                }),
                (0, N.jsx)(`div`, {
                  className: `text-token-text-secondary mx-auto flex min-h-5 w-full shrink-0 items-center justify-center px-0 text-center text-xs leading-4`,
                  "aria-live": `polite`,
                  children:
                    a && w
                      ? (0, N.jsx)(`strong`, {
                          className: `text-token-text-primary max-w-full text-xs font-semibold break-words`,
                          children: w,
                        })
                      : (0, N.jsx)(`span`, {
                          className: `max-w-full break-words`,
                          children: (0, N.jsx)(t, {
                            id: `learningBlock.derivative.hoverPrompt`,
                            defaultMessage: `Hover to inspect`,
                          }),
                        }),
                }),
              ],
            });
      }));
  }))();
}
Se();
export { xe as DerivativeVisualization };
//# sourceMappingURL=visualization-bc12127ba6c5.js.map
