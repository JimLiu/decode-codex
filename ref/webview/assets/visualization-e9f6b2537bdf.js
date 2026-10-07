import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Nin as n,
  Oin as r,
  Rin as i,
  cfn as a,
  eln as o,
} from "./app-shared-122c56612a72.js";
import {
  n as s,
  t as c,
} from "./use-learning-block-time-state-f74d8abc1740.js";
import { i as l, n as u } from "./visualization-animations-af8398eaaec2.js";
import { n as d, s as f } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as p,
  n as m,
  r as h,
  t as g,
} from "./control-panel-8a714d48e044.js";
import { n as ee, t as _ } from "./use-learning-block-drag-fe2770a378b9.js";
import { n as v, r as y, t as b } from "./button-a9047f567576.js";
import { t as te } from "./interactive-chart-a6cd716b321f.js";
import { n as x, t as S } from "./math-block-graph-13be93175bba.js";
import { t as ne } from "./math-block-graph-a434ba164e72.js";
import {
  a as C,
  n as re,
  r as ie,
} from "./math-block-graph-thumbnail-6ff2494315d2.js";
import { n as w, t as ae } from "./math-block-drag-point-7840c60eb654.js";
import {
  a as oe,
  c as se,
  d as T,
  i as ce,
  l as le,
  o as E,
  r as D,
  s as O,
  t as k,
  u as ue,
} from "./model-17f47a9d9054.js";
var A, j, M, N, P, F, I, L, R, z, B, V, H, U, W, G, K, q, J, Y, X, Z, Q, $;
function de() {
  return (de = e(() => {
    (f(),
      (A = a()),
      r(),
      y(),
      p(),
      x(),
      S(),
      C(),
      w(),
      _(),
      c(),
      u(),
      O(),
      (j = o()),
      (M = `var(--text-tertiary)`),
      (N = `var(--text-tertiary)`),
      (P = `var(--learning-block-color-primary)`),
      (F = `var(--learning-block-color-secondary)`),
      (I = `var(--learning-block-color-secondary)`),
      (L = `var(--learning-block-color-third)`),
      (R = { x: 0, y: 0 }),
      (z = 1.2),
      (B = 360 / 220),
      (V = 1e-8),
      (H = { "--learning-block-accent": M }),
      (U = t({
        dragInstruction: {
          id: `learningBlock.changeOfBasis.dragInstruction`,
          defaultMessage: `Drag either basis vector`,
        },
        basisHandle: {
          id: `learningBlock.changeOfBasis.basisHandle`,
          defaultMessage: `Basis vector {index}, coordinates ({x}, {y}). Use the arrow keys to move its tip.`,
        },
        changeVector: {
          id: `learningBlock.changeOfBasis.changeVector`,
          defaultMessage: `Change v`,
        },
        actionGroup: {
          id: `learningBlock.changeOfBasis.actionGroup`,
          defaultMessage: `Vector controls`,
        },
        dependentBasis: {
          id: `learningBlock.changeOfBasis.dependentBasis`,
          defaultMessage: `Basis vectors are dependent; custom coordinates are undefined`,
        },
        visualization: {
          id: `learningBlock.changeOfBasis.visualization`,
          defaultMessage: `The fixed geometric vector has standard coordinates ({vectorX}, {vectorY}) and custom-basis coordinates ({coordinateX}, {coordinateY}). Basis vector one is ({basis1X}, {basis1Y}); basis vector two is ({basis2X}, {basis2Y}).`,
        },
        singularVisualization: {
          id: `learningBlock.changeOfBasis.singularVisualization`,
          defaultMessage: `The fixed geometric vector has standard coordinates ({vectorX}, {vectorY}). The custom basis vectors ({basis1X}, {basis1Y}) and ({basis2X}, {basis2Y}) are linearly dependent, so its custom coordinates are undefined.`,
        },
      })),
      (W = (e, t) => {
        let n = Math.abs(t) < 1e-10 ? 0 : t;
        if (Math.abs(n) >= 1e4) {
          let [t, r] = n.toExponential(2).split(`e`);
          return `${e.formatNumber(Number(t))}\\times10^{${Number(r)}}`;
        }
        return e.formatNumber(n, {
          maximumFractionDigits: 1,
          minimumFractionDigits: 0,
          useGrouping: !1,
        });
      }),
      (G = (e, t) =>
        `\\begin{bmatrix}${W(e, t.x)}\\\\${W(e, t.y)}\\end{bmatrix}`),
      (K = (e, t) =>
        `\\begin{bmatrix}${W(e, t[0].x)}&${W(e, t[1].x)}\\\\${W(e, t[0].y)}&${W(e, t[1].y)}\\end{bmatrix}`),
      (q = (e, t, n, r, i, a) => {
        let o = { x: n.x - t.x, y: n.y - t.y },
          s = Math.hypot(o.x, o.y);
        if (s <= V) return [];
        let c = { x: o.x / s, y: o.y / s },
          l = Math.min(0.34, s * 0.34),
          u = Math.min(0.16, s * 0.16),
          d = { x: n.x - c.x * l, y: n.y - c.y * l },
          f = { x: -c.y, y: c.x };
        return [
          {
            id: e,
            from: t,
            to: n,
            stroke: r,
            strokeWidth: i,
            strokeDasharray: a,
          },
          {
            id: `${e}-arrow-left`,
            from: n,
            to: { x: d.x + f.x * u, y: d.y + f.y * u },
            stroke: r,
            strokeWidth: i,
          },
          {
            id: `${e}-arrow-right`,
            from: n,
            to: { x: d.x - f.x * u, y: d.y - f.y * u },
            stroke: r,
            strokeWidth: i,
          },
        ];
      }),
      (J = (e, t, n) => ({
        x:
          n.padding +
          ((e.x - t.xDomain[0]) / (t.xDomain[1] - t.xDomain[0])) *
            (n.width - n.padding * 2),
        y:
          n.height -
          n.padding -
          ((e.y - t.yDomain[0]) / (t.yDomain[1] - t.yDomain[0])) *
            (n.height - n.padding * 2),
      })),
      (Y = (e, t, n) => {
        let r = J(e.from, t, n),
          i = J(e.to, t, n);
        return `M ${r.x} ${r.y} L ${i.x} ${i.y}`;
      }),
      (X = ({ values: e }) => {
        let t = i(),
          n = D(e);
        if (!n.coordinates)
          return (0, j.jsx)(g, {
            reserveLines: 1,
            children: (0, j.jsx)(m, {
              content: t.formatMessage(U.dependentBasis),
            }),
          });
        let r = W(t, n.coordinates.x),
          a = W(t, Math.abs(n.coordinates.y)),
          o = n.coordinates.y < 0 ? `-` : `+`,
          s = [
            n.coordinates.x,
            n.coordinates.y,
            n.basis[0].x,
            n.basis[0].y,
            n.basis[1].x,
            n.basis[1].y,
            n.target.x,
            n.target.y,
          ].every((e) => Math.abs(e * 10 - Math.round(e * 10)) < 1e-9)
            ? `=`
            : `\\approx`,
          c = `${r}${G(t, n.basis[0])}${o}${a}${G(t, n.basis[1])}${s}${K(t, n.basis)}${G(t, n.coordinates)}${s}${G(t, n.target)}`;
        return (0, j.jsx)(g, {
          reserveLines: 1,
          children: (0, j.jsx)(m, {
            className: `text-base leading-6`,
            content: c,
            format: `katex`,
          }),
        });
      }),
      (Z = ({ values: e, setValues: t }) => {
        let r = i(),
          a = T(e);
        return (0, j.jsx)(h, {
          screenReaderContent: (0, j.jsx)(n, {
            id: `learningBlock.changeOfBasis.controlsDescription`,
            defaultMessage: `Drag either basis vector or use its arrow keys. The geometric target stays fixed while its custom coordinates change. Select Change v to choose a different integer input vector.`,
          }),
          children: (0, j.jsx)(v, {
            "aria-label": r.formatMessage(U.actionGroup),
            children: (0, j.jsx)(b, {
              onClick: () =>
                t(E(a), d.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE),
              children: r.formatMessage(U.changeVector),
            }),
          }),
        });
      }),
      (Q = ({ values: e, setValues: t, presentationMode: r }) => {
        let a = i(),
          o = (0, A.useRef)(null),
          [c, u] = (0, A.useState)(B),
          [d, f] = (0, A.useState)(!1),
          p = T(e),
          m = D(p),
          h = r === `thumbnail`,
          g = l(),
          _ = p.gridMode === `standard` && !h && g,
          v = s({
            durationSeconds: z,
            timeStepSeconds: 0.05,
            enabled: _,
            autoplay: _,
            loop: !1,
          }),
          y = ue(h ? 1 : c, 1);
        (0, A.useEffect)(() => {
          if (h) return;
          let e = v.containerRef.current;
          if (!e || typeof ResizeObserver > `u`) return;
          let t = (e, t) => {
              if (e <= 0 || t <= 0) return;
              let n = e / t;
              u((e) => (Math.abs(e - n) < 0.005 ? e : n));
            },
            n = e.getBoundingClientRect();
          t(n.width, n.height);
          let r = new ResizeObserver(([e]) => {
            e && t(e.contentRect.width, e.contentRect.height);
          });
          return (r.observe(e), () => r.disconnect());
        }, [h, v.containerRef]);
        let b = p.gridMode === `standard` ? (h ? 1 : v.progress) : 0,
          x = se(m.basis, b),
          S = {
            xMin: y.xDomain[0],
            xMax: y.xDomain[1],
            yMin: y.yDomain[0],
            yMax: y.yDomain[1],
          },
          C = [
            ...oe(x, S).map((e, t) => ({
              id: `basis-grid-${e.family}-${t}`,
              from: e.from,
              to: e.to,
              stroke: e.family === `first` ? I : L,
              strokeWidth: h ? 1.25 : 1.75,
              opacity: h ? 0.18 : 0.2,
            })),
            ...ce(m).flatMap((e, t) =>
              q(
                `basis-component-${t + 1}`,
                e.from,
                e.to,
                F,
                h ? 1.8 : 2.25,
                `6 4`,
              ),
            ),
            {
              id: `basis-vector-one`,
              from: R,
              to: x[0],
              stroke: M,
              strokeWidth: h ? 2 : 2.5,
            },
            {
              id: `basis-vector-two`,
              from: R,
              to: x[1],
              stroke: N,
              strokeWidth: h ? 2 : 2.5,
            },
            ...q(`fixed-target-vector`, R, m.target, P, h ? 2.4 : 3),
          ],
          w = [...x],
          E = {
            vectorX: m.target.x,
            vectorY: m.target.y,
            coordinateX: m.coordinates?.x,
            coordinateY: m.coordinates?.y,
            basis1X: m.basis[0].x,
            basis1Y: m.basis[0].y,
            basis2X: m.basis[1].x,
            basis2Y: m.basis[1].y,
          },
          O = a.formatMessage(
            m.coordinates ? U.visualization : U.singularVisualization,
            E,
          ),
          V = ae(t, (e, t, n) => le(p, e, n)),
          W = ee({
            elementRef: v.containerRef,
            disabled: h,
            shouldThrottle: () => !1,
            onDrag: ({ bounds: e, clientX: t, clientY: n, target: r }) => {
              let i = o.current;
              if (
                ((o.current = { index: r, clientX: t, clientY: n }),
                !i || i.index !== r)
              )
                return;
              let a = x[r];
              if (!a) return;
              let s = {
                dx: ((t - i.clientX) / e.width) * (y.xDomain[1] - y.xDomain[0]),
                dy:
                  -((n - i.clientY) / e.height) * (y.yDomain[1] - y.yDomain[0]),
              };
              (s.dx !== 0 || s.dy !== 0) &&
                (f(!0), V(r, s, { x: a.x + s.dx, y: a.y + s.dy }));
            },
          });
        if (h) {
          let e = re(r),
            t = C.map((t) => ({
              id: t.id,
              paths: [Y(t, y, e)],
              stroke: t.stroke,
              strokeWidth: t.strokeWidth,
              strokeDasharray: t.strokeDasharray,
              opacity: t.opacity,
            }));
          return (0, j.jsx)(ne, {
            ...ie(r),
            viewport: y,
            series: t,
            points: w,
            showPointLabels: !1,
            showHoverTooltip: !1,
            svgStyle: H,
            ariaLabel: O,
          });
        }
        let G = (e, t) => {
            let n = {
                ArrowDown: { x: 0, y: -k.step },
                ArrowLeft: { x: -k.step, y: 0 },
                ArrowRight: { x: k.step, y: 0 },
                ArrowUp: { x: 0, y: k.step },
              }[e.key],
              r = x[t];
            n &&
              r &&
              (e.preventDefault(),
              f(!0),
              V(t, { dx: n.x, dy: n.y }, { x: r.x + n.x, y: r.y + n.y }));
          },
          K = (e, t) => {
            W.startDrag(t, e);
          },
          J = (e) => {
            if (e.buttons === 0) {
              W.handlePointerEnd(e) && (o.current = null);
              return;
            }
            W.handlePointerMove(e);
          },
          X = (e) => {
            W.handlePointerEnd(e) && (o.current = null);
          };
        return (0, j.jsxs)(`div`, {
          ref: v.containerRef,
          className: `text-token-text-primary relative flex h-full w-full min-w-0 items-center justify-center`,
          style: H,
          onPointerMove: J,
          onPointerUp: X,
          onPointerCancel: X,
          onLostPointerCapture: X,
          children: [
            (0, j.jsx)(te, {
              viewport: y,
              points: w,
              geometrySegments: C,
              showPointLabels: !1,
              showHoverTooltip: !1,
              enableViewportGestures: !1,
              ariaLabel: O,
            }),
            d
              ? null
              : (0, j.jsx)(`div`, {
                  className: `text-token-text-secondary pointer-events-none absolute start-4 top-3 z-10 text-xs`,
                  children: (0, j.jsx)(n, { ...U.dragInstruction }),
                }),
            x.map((e, t) => {
              let n =
                  ((e.x - y.xDomain[0]) / (y.xDomain[1] - y.xDomain[0])) * 100,
                r =
                  ((y.yDomain[1] - e.y) / (y.yDomain[1] - y.yDomain[0])) * 100;
              return (0, j.jsx)(
                `button`,
                {
                  type: `button`,
                  className: `absolute z-10 size-7 -translate-x-1/2 -translate-y-1/2 cursor-grab touch-none rounded-full border-0 bg-transparent p-0 focus-visible:outline-2 focus-visible:outline-[var(--learning-block-color-primary)] active:cursor-grabbing`,
                  "aria-label": a.formatMessage(U.basisHandle, {
                    index: t + 1,
                    x: e.x,
                    y: e.y,
                  }),
                  style: { left: `${n}%`, top: `${r}%` },
                  onKeyDown: (e) => G(e, t),
                  onPointerDown: (e) => K(e, t),
                },
                `basis-handle-${t}`,
              );
            }),
          ],
        });
      }),
      ($ = ({ values: e, setValues: t, presentationMode: n }) => {
        let r = T(e);
        return (0, j.jsx)(
          Q,
          { values: r, setValues: t, presentationMode: n },
          r.gridMode,
        );
      }));
  }))();
}
de();
export {
  X as ChangeOfBasisCaption,
  Z as ChangeOfBasisControls,
  $ as ChangeOfBasisVisualization,
};
//# sourceMappingURL=visualization-e9f6b2537bdf.js.map
