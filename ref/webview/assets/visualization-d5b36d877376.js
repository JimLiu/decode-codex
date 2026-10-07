import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  cfn as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { n as o, t as s } from "./linear-679e303fb101.js";
import { n as c, s as l } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as u,
  n as d,
  r as f,
  t as p,
} from "./control-panel-8a714d48e044.js";
import { r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { i as g, r as _ } from "./learning-block-stroke-9948196f3e51.js";
import {
  a as v,
  i as y,
  n as b,
  o as x,
  r as S,
  s as C,
} from "./model-9d831e60e68f.js";
var w, T, E, D, O, k, A, j, M, N, P, F, I, L, R, z, B, V, H, U, W, G;
function K() {
  return (K = e(() => {
    (l(),
      s(),
      (w = i()),
      n(),
      u(),
      m(),
      g(),
      x(),
      (T = a()),
      (E = { width: 360, height: 352 }),
      (D = { left: 64, right: 296, top: 56, bottom: 288 }),
      (O = 12),
      (k = 20),
      (A = 304),
      (j = 328),
      (M = `var(--learning-block-color-primary)`),
      (N = `var(--learning-block-color-companion)`),
      (P = `var(--text-primary)`),
      (F = {
        a: `color-mix(in srgb, ${M} 14%, transparent)`,
        b: `color-mix(in srgb, ${N} 14%, transparent)`,
        tie: `color-mix(in srgb, var(--text-primary) 7%, transparent)`,
      }),
      (I = o().domain([b.xMin, b.xMax]).range([D.left, D.right])),
      (L = o().domain([b.yMin, b.yMax]).range([D.bottom, D.top])),
      (R = (e) => (e === `a` ? M : e === `b` ? N : P)),
      (z = (e, t) => (e === `a` ? t.classA : e === `b` ? t.classB : t.tie)),
      (B = ({
        children: e,
        className: t,
        color: n,
        dataRole: r,
        height: i,
        textAlign: a = `center`,
        width: o,
        x: s,
        y: c,
      }) =>
        (0, T.jsx)(`foreignObject`, {
          x: s,
          y: c,
          width: o,
          height: i,
          "data-i18n-role": r,
          children: (0, T.jsx)(`div`, {
            dir: `auto`,
            className: t,
            style: {
              alignItems: `center`,
              color: n,
              display: `flex`,
              height: `100%`,
              justifyContent:
                a === `center`
                  ? `center`
                  : a === `right`
                    ? `flex-end`
                    : `flex-start`,
              overflowWrap: `anywhere`,
              textAlign: a,
              width: `100%`,
            },
            children: (0, T.jsx)(`span`, {
              style: {
                maxWidth: `100%`,
                minWidth: 0,
                overflowWrap: `anywhere`,
                whiteSpace: `normal`,
              },
              children: e,
            }),
          }),
        })),
      (V = (e, t) => {
        if (!t) return null;
        let n = t.getBoundingClientRect();
        if (!n.width || !n.height) return null;
        let r = ((e.clientX - n.left) / n.width) * E.width,
          i = ((e.clientY - n.top) / n.height) * E.height;
        return r < D.left || r > D.right || i < D.top || i > D.bottom
          ? null
          : { x: I.invert(r), y: L.invert(i) };
      }),
      (H = (e, t) => {
        let n = t ? 20 : 36,
          r = n,
          i = (b.xMax - b.xMin) / n,
          a = (b.yMax - b.yMin) / r,
          o = (D.right - D.left) / n + 0.35,
          s = (D.bottom - D.top) / r + 0.35;
        return Array.from({ length: n * r }, (t, r) => {
          let c = r % n,
            l = Math.floor(r / n),
            u = b.xMin + (c + 0.5) * i,
            d = b.yMax - (l + 0.5) * a,
            f = v({ x: u, y: d }, e);
          return {
            id: `${c}-${l}`,
            x: D.left + c * o,
            y: D.top + l * s,
            width: o,
            height: s,
            winner: f.winner,
          };
        });
      }),
      (U = ({ values: e }) => {
        "use forget";
        let n = C(e),
          r = v({ x: n.queryX, y: n.queryY }, n.k);
        return (0, T.jsx)(p, {
          children: (0, T.jsx)(d, {
            children:
              r.winner === `tie`
                ? (0, T.jsx)(t, {
                    id: `learningBlock.knnNeighborVoting.tieCaption`,
                    defaultMessage: `k = {k}: The {classAVotes}–{classBVotes} tie leaves no majority.`,
                    values: {
                      classAVotes: r.votes.a,
                      classBVotes: r.votes.b,
                      k: n.k,
                    },
                  })
                : r.winner === `a`
                  ? (0, T.jsx)(t, {
                      id: `learningBlock.knnNeighborVoting.classAWinnerCaption`,
                      defaultMessage: `k = {k}: Class A wins {classAVotes}–{classBVotes}; the point is Class A.`,
                      values: {
                        classAVotes: r.votes.a,
                        classBVotes: r.votes.b,
                        k: n.k,
                      },
                    })
                  : (0, T.jsx)(t, {
                      id: `learningBlock.knnNeighborVoting.classBWinnerCaption`,
                      defaultMessage: `k = {k}: Class B wins {classBVotes}–{classAVotes}; the point is Class B.`,
                      values: {
                        classAVotes: r.votes.a,
                        classBVotes: r.votes.b,
                        k: n.k,
                      },
                    }),
          }),
        });
      }),
      (W = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = C(e);
        return (0, T.jsx)(f, {
          screenReaderContent: (0, T.jsx)(t, {
            id: `learningBlock.knnNeighborVoting.controlsDescription`,
            defaultMessage: `Change {kVariable} to choose how many nearby labeled points vote. Drag the query point in the plot to classify a new location.`,
            values: { kVariable: `k` },
          }),
          children: (0, T.jsx)(h, {
            inputs: [
              {
                variable: `k`,
                min: S.min,
                max: S.max,
                step: S.step,
                value: a.k,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.knnNeighborVoting.kSliderAriaLabel`,
                  defaultMessage: `Number of nearest neighbors`,
                }),
                ariaValueText: i.formatMessage(
                  {
                    id: `learningBlock.knnNeighborVoting.kSliderAriaValueText`,
                    defaultMessage: `{k} nearest neighbors`,
                  },
                  { k: a.k },
                ),
                onChange: (e) =>
                  n(
                    C({ ...a, k: e }),
                    c.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (G = ({ values: e, setValues: t, presentationMode: n }) => {
        "use forget";
        let i = r(),
          a = (0, w.useId)().replace(/:/g, ``),
          o = (0, w.useRef)(null),
          s = (0, w.useRef)(null),
          [l, u] = (0, w.useState)(!1),
          [d, f] = (0, w.useState)(!1),
          p = C(e),
          m = n === `thumbnail`,
          h = v({ x: p.queryX, y: p.queryY }, p.k),
          g = new Set(h.neighbors.map((e) => e.id)),
          x = (0, w.useMemo)(() => H(p.k, m), [m, p.k]),
          S = I(p.queryX),
          P = L(p.queryY),
          U = {
            classA: i.formatMessage(
              {
                id: `learningBlock.knnNeighborVoting.classA`,
                defaultMessage: `Class {classLabel}`,
              },
              { classLabel: `A` },
            ),
            classB: i.formatMessage(
              {
                id: `learningBlock.knnNeighborVoting.classB`,
                defaultMessage: `Class {classLabel}`,
              },
              { classLabel: `B` },
            ),
            tie: i.formatMessage({
              id: `learningBlock.knnNeighborVoting.tie`,
              defaultMessage: `Tie`,
            }),
            prediction: i.formatMessage({
              id: `learningBlock.knnNeighborVoting.prediction`,
              defaultMessage: `Prediction`,
            }),
          },
          W = z(h.winner, U),
          G = i.formatNumber(p.queryX, { maximumFractionDigits: 1 }),
          K = i.formatNumber(p.queryY, { maximumFractionDigits: 1 }),
          q = i.formatMessage(
            {
              id: `learningBlock.knnNeighborVoting.visualizationDescription`,
              defaultMessage: `K-nearest neighbors scatterplot. The query point is at {xVariable} {queryX}, {yVariable} {queryY}. With {kVariable} equal to {k}, {classALabel} has {classAVotes} votes and {classBLabel} has {classBVotes} votes. The prediction is {prediction}.`,
            },
            {
              classALabel: U.classA,
              queryX: G,
              classBLabel: U.classB,
              queryY: K,
              kVariable: `k`,
              k: p.k,
              classAVotes: h.votes.a,
              classBVotes: h.votes.b,
              prediction: W,
              xVariable: `x`,
              yVariable: `y`,
            },
          ),
          J = (e) => {
            t(
              C({ ...p, queryX: e.x, queryY: e.y }),
              c.CHATGPT_MATH_BLOCK_EDIT_TYPE_DRAG_POINT,
            );
          },
          Y = (e) => {
            if (m) return;
            let t = V(e, o.current);
            if (t) {
              ((s.current = e.pointerId), u(!0), J(t));
              try {
                o.current?.setPointerCapture(e.pointerId);
              } catch {}
              e.preventDefault();
            }
          },
          X = (e) => {
            if (s.current !== e.pointerId) return;
            let t = V(e, o.current);
            (t && J(t), e.preventDefault());
          },
          Z = (e) => {
            if (s.current === e.pointerId) {
              ((s.current = null), u(!1));
              try {
                o.current?.releasePointerCapture(e.pointerId);
              } catch {}
            }
          },
          Q = (e) => {
            let t = e.shiftKey ? 1 : 0.2,
              n = {
                ArrowLeft: [-t, 0],
                ArrowRight: [t, 0],
                ArrowUp: [0, t],
                ArrowDown: [0, -t],
              }[e.key];
            n &&
              (J({ x: p.queryX + n[0], y: p.queryY + n[1] }),
              e.preventDefault(),
              e.stopPropagation());
          },
          $ = R(h.winner);
        return (0, T.jsx)(`div`, {
          className: `flex h-full w-full items-center justify-center ${m ? `p-6` : `learning-block-wide-safe-spacing p-6`}`,
          children: (0, T.jsxs)(`svg`, {
            ref: o,
            viewBox: m ? `0 40 ${E.width} 320` : `0 0 ${E.width} ${E.height}`,
            role: `group`,
            "aria-label": q,
            className: m
              ? `block h-full max-h-none w-full max-w-none select-none`
              : `block h-auto max-h-full w-full max-w-[560px] select-none`,
            style: {
              touchAction: m ? void 0 : `none`,
              cursor: m ? void 0 : l ? `grabbing` : `crosshair`,
            },
            onPointerDown: Y,
            onPointerMove: X,
            onPointerUp: Z,
            onPointerCancel: Z,
            children: [
              (0, T.jsx)(`defs`, {
                children: (0, T.jsx)(`clipPath`, {
                  id: a,
                  children: (0, T.jsx)(`rect`, {
                    x: D.left,
                    y: D.top,
                    width: D.right - D.left,
                    height: D.bottom - D.top,
                  }),
                }),
              }),
              m
                ? null
                : (0, T.jsxs)(`g`, {
                    "aria-hidden": !0,
                    children: [
                      (0, T.jsx)(`circle`, { cx: 124, cy: O, r: 4, fill: M }),
                      (0, T.jsx)(B, {
                        className: `text-xs`,
                        x: 84,
                        y: k,
                        width: 80,
                        height: 32,
                        color: `var(--text-secondary)`,
                        dataRole: `legend-class-a`,
                        children: U.classA,
                      }),
                      (0, T.jsx)(`rect`, {
                        x: 232,
                        y: 8,
                        width: 8,
                        height: 8,
                        rx: 1,
                        transform: `rotate(45 236 ${O})`,
                        fill: N,
                      }),
                      (0, T.jsx)(B, {
                        className: `text-xs`,
                        x: 196,
                        y: k,
                        width: 80,
                        height: 32,
                        color: `var(--text-secondary)`,
                        dataRole: `legend-class-b`,
                        children: U.classB,
                      }),
                    ],
                  }),
              (0, T.jsxs)(`g`, {
                clipPath: `url(#${a})`,
                children: [
                  x.map((e) =>
                    (0, T.jsx)(
                      `rect`,
                      {
                        x: e.x,
                        y: e.y,
                        width: e.width,
                        height: e.height,
                        fill: F[e.winner],
                      },
                      e.id,
                    ),
                  ),
                  m
                    ? null
                    : h.neighbors.map((e) =>
                        (0, T.jsx)(
                          _,
                          {
                            from: { x: S, y: P },
                            to: { x: I(e.x), y: L(e.y) },
                            variant: `guideDashed`,
                            color: e.className === `a` ? M : N,
                            strokeWidth: 1.1,
                            dashArray: `3 3`,
                            opacity: 0.72,
                          },
                          `spoke-${e.id}`,
                        ),
                      ),
                  y.map((e) => {
                    let t = I(e.x),
                      n = L(e.y),
                      r = g.has(e.id),
                      i = e.className === `a` ? M : N;
                    return (0, T.jsx)(
                      `g`,
                      {
                        opacity: r ? 1 : 0.72,
                        children:
                          e.className === `a`
                            ? (0, T.jsx)(`circle`, {
                                cx: t,
                                cy: n,
                                r: r ? 5 : 4,
                                fill: i,
                              })
                            : (0, T.jsx)(`rect`, {
                                x: t - (r ? 4.5 : 4),
                                y: n - (r ? 4.5 : 4),
                                width: r ? 9 : 8,
                                height: r ? 9 : 8,
                                rx: 1,
                                transform: `rotate(45 ${t} ${n})`,
                                fill: i,
                              }),
                      },
                      e.id,
                    );
                  }),
                ],
              }),
              (0, T.jsxs)(`g`, {
                "data-query-handle": !0,
                role: m ? void 0 : `slider`,
                tabIndex: m ? void 0 : 0,
                "aria-valuemin": m ? void 0 : b.xMin,
                "aria-valuemax": m ? void 0 : b.xMax,
                "aria-valuenow": m ? void 0 : p.queryX,
                "aria-label": m
                  ? void 0
                  : i.formatMessage({
                      id: `learningBlock.knnNeighborVoting.queryPointAriaLabel`,
                      defaultMessage: `Query point position`,
                    }),
                "aria-valuetext": m
                  ? void 0
                  : i.formatMessage(
                      {
                        id: `learningBlock.knnNeighborVoting.queryPointAriaValue`,
                        defaultMessage: `{xVariable} {x}, {yVariable} {y}`,
                      },
                      { x: G, xVariable: `x`, y: K, yVariable: `y` },
                    ),
                onKeyDown: m ? void 0 : Q,
                onFocus: m ? void 0 : () => f(!0),
                onBlur: m ? void 0 : () => f(!1),
                style: { cursor: m ? void 0 : `grab`, outline: `none` },
                children: [
                  d
                    ? (0, T.jsx)(`circle`, {
                        cx: S,
                        cy: P,
                        r: 16,
                        fill: `color-mix(in srgb, var(--text-primary) 12%, transparent)`,
                      })
                    : null,
                  h.winner === `tie`
                    ? (0, T.jsxs)(T.Fragment, {
                        children: [
                          (0, T.jsx)(`path`, {
                            d: `M ${S} ${P - 11} A 11 11 0 0 0 ${S} ${P + 11} Z`,
                            fill: M,
                          }),
                          (0, T.jsx)(`path`, {
                            d: `M ${S} ${P - 11} A 11 11 0 0 1 ${S} ${P + 11} Z`,
                            fill: N,
                          }),
                        ],
                      })
                    : (0, T.jsx)(`circle`, { cx: S, cy: P, r: 11, fill: $ }),
                  (0, T.jsx)(`circle`, {
                    cx: S,
                    cy: P,
                    r: 17,
                    fill: `transparent`,
                  }),
                ],
              }),
              m
                ? null
                : (0, T.jsxs)(`g`, {
                    children: [
                      (0, T.jsx)(B, {
                        className: `text-xs`,
                        x: 64,
                        y: A,
                        width: 232,
                        height: 20,
                        color: `var(--text-secondary)`,
                        dataRole: `prediction-label`,
                        children: U.prediction,
                      }),
                      (0, T.jsx)(B, {
                        className: `text-xs font-semibold`,
                        x: 64,
                        y: j,
                        width: 232,
                        height: 24,
                        color: $,
                        dataRole: `prediction-value`,
                        children: W,
                      }),
                    ],
                  }),
            ],
          }),
        });
      }));
  }))();
}
K();
export {
  U as KnnNeighborVotingCaption,
  W as KnnNeighborVotingControls,
  G as KnnNeighborVotingVisualization,
};
//# sourceMappingURL=visualization-d5b36d877376.js.map
