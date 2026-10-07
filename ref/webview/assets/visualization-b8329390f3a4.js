import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  cfn as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { n as o, t as s } from "./visualization-animations-af8398eaaec2.js";
import { n as c, s as l } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as u,
  n as d,
  r as f,
  t as p,
} from "./control-panel-8a714d48e044.js";
import { r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
var g,
  _,
  v,
  y,
  b,
  x,
  S,
  C,
  w,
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
  z,
  B,
  V,
  H,
  U,
  W,
  G,
  K,
  q;
function J() {
  return (J = e(() => {
    (l(),
      (g = i()),
      n(),
      m(),
      u(),
      o(),
      (_ = a()),
      (v = { min: 0, max: 2, step: 1, defaultValue: 1 }),
      (y = [
        {
          key: `less`,
          direction: `in`,
          outsideSoluteIndexes: [1, 4, 7],
          cellScale: 1.16,
        },
        {
          key: `same`,
          direction: `balanced`,
          outsideSoluteIndexes: [0, 2, 3, 5, 6, 8, 9, 11, 12, 14],
          cellScale: 1,
        },
        {
          key: `more`,
          direction: `out`,
          outsideSoluteIndexes: [
            0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17,
          ],
          cellScale: 0.84,
        },
      ]),
      (b = 280),
      (x = 220),
      (S = 22),
      (C = 38),
      (w = 236),
      (T = 148),
      (E = 140),
      (D = 112),
      (O = 44),
      (k = 3),
      (A = 3.6),
      (j = [
        { x: 123, y: 91 },
        { x: 142, y: 84 },
        { x: 157, y: 95 },
        { x: 162, y: 112 },
        { x: 154, y: 130 },
        { x: 138, y: 139 },
        { x: 121, y: 129 },
        { x: 116, y: 111 },
        { x: 132, y: 101 },
        { x: 149, y: 118 },
      ]),
      (M = [
        { x: 56, y: 64 },
        { x: 48, y: 80 },
        { x: 70, y: 62 },
        { x: 124, y: 46 },
        { x: 102, y: 54 },
        { x: 178, y: 54 },
        { x: 156, y: 46 },
        { x: 210, y: 62 },
        { x: 232, y: 80 },
        { x: 238, y: 108 },
        { x: 230, y: 140 },
        { x: 210, y: 162 },
        { x: 156, y: 178 },
        { x: 178, y: 172 },
        { x: 102, y: 172 },
        { x: 124, y: 178 },
        { x: 70, y: 160 },
        { x: 48, y: 142 },
        { x: 42, y: 110 },
      ]),
      (N = [82, 110, 138]),
      (P = [82, 110, 138]),
      (F = (e, t, n) => Math.min(Math.max(e, t), n)),
      (I = (e) => ({
        outsideSoluteLevel: F(
          Math.round(e.outsideSoluteLevel ?? v.defaultValue),
          v.min,
          v.max,
        ),
      })),
      (L = (e) => y[F(Math.round(e), 0, y.length - 1)]),
      (R = (e, t) => {
        switch (t) {
          case `less`:
            return e.formatMessage({
              id: `learningBlock.osmosis.outsideSoluteButton.lower`,
              defaultMessage: `Lower`,
            });
          case `same`:
            return e.formatMessage({
              id: `learningBlock.osmosis.outsideSoluteButton.equal`,
              defaultMessage: `Equal`,
            });
          case `more`:
            return e.formatMessage({
              id: `learningBlock.osmosis.outsideSoluteButton.higher`,
              defaultMessage: `Higher`,
            });
        }
      }),
      (z = (e, t) => {
        switch (t) {
          case `less`:
            return e.formatMessage({
              id: `learningBlock.osmosis.outsideSoluteRelationship.lower`,
              defaultMessage: `outside lower than inside`,
            });
          case `same`:
            return e.formatMessage({
              id: `learningBlock.osmosis.outsideSoluteRelationship.equal`,
              defaultMessage: `outside equal to inside`,
            });
          case `more`:
            return e.formatMessage({
              id: `learningBlock.osmosis.outsideSoluteRelationship.higher`,
              defaultMessage: `outside higher than inside`,
            });
        }
      }),
      (B = (e, t) => {
        switch (t) {
          case `less`:
            return e.formatMessage({
              id: `learningBlock.osmosis.outsideSoluteSummary.hypotonic`,
              defaultMessage: `Hypotonic: water enters the cell.`,
            });
          case `same`:
            return e.formatMessage({
              id: `learningBlock.osmosis.outsideSoluteSummary.isotonic`,
              defaultMessage: `Isotonic: little net water movement.`,
            });
          case `more`:
            return e.formatMessage({
              id: `learningBlock.osmosis.outsideSoluteSummary.hypertonic`,
              defaultMessage: `Hypertonic: water leaves the cell.`,
            });
        }
      }),
      (V = (e, t) => {
        switch (e) {
          case `less`:
            return t
              ? t.formatMessage({
                  id: `learningBlock.osmosis.canonicalCondition.hypotonic`,
                  defaultMessage: `Hypotonic outside`,
                })
              : `Hypotonic outside`;
          case `same`:
            return t
              ? t.formatMessage({
                  id: `learningBlock.osmosis.canonicalCondition.isotonic`,
                  defaultMessage: `Isotonic outside`,
                })
              : `Isotonic outside`;
          case `more`:
            return t
              ? t.formatMessage({
                  id: `learningBlock.osmosis.canonicalCondition.hypertonic`,
                  defaultMessage: `Hypertonic outside`,
                })
              : `Hypertonic outside`;
        }
      }),
      (H = (e, t) => {
        switch (e) {
          case `less`:
            return t
              ? t.formatMessage({
                  id: `learningBlock.osmosis.canonicalMovement.enters`,
                  defaultMessage: `water enters`,
                })
              : `water enters`;
          case `same`:
            return t
              ? t.formatMessage({
                  id: `learningBlock.osmosis.canonicalMovement.littleNetMovement`,
                  defaultMessage: `little net movement`,
                })
              : `little net movement`;
          case `more`:
            return t
              ? t.formatMessage({
                  id: `learningBlock.osmosis.canonicalMovement.leaves`,
                  defaultMessage: `water leaves`,
                })
              : `water leaves`;
        }
      }),
      (U = (e, t) => {
        let n = L(I(e).outsideSoluteLevel);
        return `${V(n.key, t)} → ${H(n.key, t)}`;
      }),
      (W = (e) =>
        e === `in`
          ? { leftStartX: 38, leftEndX: 82, rightStartX: 242, rightEndX: 198 }
          : { leftStartX: 82, leftEndX: 38, rightStartX: 198, rightEndX: 242 }),
      (G = ({ values: e }) => {
        "use forget";
        let t = r();
        return (0, _.jsx)(p, { children: (0, _.jsx)(d, { content: U(e, t) }) });
      }),
      (K = ({ values: e, setValues: n }) => {
        "use forget";
        let i = I(e),
          a = r();
        return (0, _.jsx)(f, {
          screenReaderContent: (0, _.jsx)(_.Fragment, {
            children: (0, _.jsx)(t, {
              id: `learningBlock.osmosis.controlsDescription`,
              defaultMessage: `Choose whether the solute outside the membrane is lower, equal, or higher than inside. The diagram updates to show whether water moves inward, outward, or shows little net movement.`,
            }),
          }),
          children: (0, _.jsx)(h, {
            inputs: [
              {
                variable: `c_{out}`,
                min: v.min,
                max: v.max,
                step: v.step,
                value: i.outsideSoluteLevel,
                options: y.map((e, t) => ({ value: t, label: R(a, e.key) })),
                onChange: (e) => {
                  (0, g.startTransition)(() => {
                    n(
                      (t) => I({ ...t, outsideSoluteLevel: e }),
                      c.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    );
                  });
                },
              },
            ],
          }),
        });
      }),
      (q = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = (0, g.useDeferredValue)(e),
          a = I(i),
          o = L(a.outsideSoluteLevel),
          c = (0, g.useId)().replace(/:/g, ``),
          l = t === `thumbnail`,
          u = o.direction === `balanced` ? null : W(o.direction),
          d = z(n, o.key),
          f = B(n, o.key),
          p = n.formatMessage(
            {
              id: `learningBlock.osmosis.visualizationAriaLabel`,
              defaultMessage: `Osmosis visualization showing the outside solution as {relationship}. {summary}`,
            },
            { relationship: d, summary: f },
          );
        return (0, _.jsx)(`div`, {
          className: `flex h-full w-full items-center justify-center ${l ? `p-1` : `learning-block-wide-safe-spacing p-4`}`,
          children: (0, _.jsxs)(`svg`, {
            width: `100%`,
            height: `100%`,
            viewBox: `0 0 ${b} ${x}`,
            role: `img`,
            "aria-label": p,
            className: l
              ? `h-full max-h-none w-full max-w-none`
              : `max-h-[240px] max-w-[300px]`,
            children: [
              (0, _.jsxs)(`defs`, {
                children: [
                  (0, _.jsxs)(`radialGradient`, {
                    id: `${c}-cell-fill`,
                    cx: `40%`,
                    cy: `36%`,
                    r: `70%`,
                    children: [
                      (0, _.jsx)(`stop`, {
                        offset: `0%`,
                        stopColor: `var(--learning-block-color-primary)`,
                        stopOpacity: 0.16,
                      }),
                      (0, _.jsx)(`stop`, {
                        offset: `100%`,
                        stopColor: `var(--learning-block-color-primary)`,
                        stopOpacity: 0.05,
                      }),
                    ],
                  }),
                  (0, _.jsx)(`marker`, {
                    id: `${c}-arrow`,
                    markerWidth: `6`,
                    markerHeight: `6`,
                    refX: `5`,
                    refY: `3`,
                    orient: `auto`,
                    children: (0, _.jsx)(`path`, {
                      d: `M 0 0 L 6 3 L 0 6 Z`,
                      fill: `var(--learning-block-color-primary)`,
                    }),
                  }),
                ],
              }),
              (0, _.jsx)(`rect`, {
                x: S,
                y: C,
                width: w,
                height: T,
                rx: 26,
                fill: `var(--learning-block-color-primary)`,
                fillOpacity: 0.03,
                stroke: `var(--border-heavy)`,
                strokeWidth: 1.2,
              }),
              o.outsideSoluteIndexes.map((e) => {
                let t = M[e];
                return (0, _.jsx)(
                  `circle`,
                  {
                    cx: t.x,
                    cy: t.y,
                    r: A,
                    fill: `var(--learning-block-color-companion)`,
                    fillOpacity: 0.52,
                  },
                  `outside-solute-${e}`,
                );
              }),
              (0, _.jsxs)(`g`, {
                style: {
                  transform: `scale(${o.cellScale})`,
                  transformOrigin: `center`,
                  transformBox: `fill-box`,
                  transition: `transform 280ms ease-out`,
                },
                children: [
                  (0, _.jsx)(`circle`, {
                    cx: E,
                    cy: D,
                    r: O,
                    fill: `url(#${c}-cell-fill)`,
                    stroke: `var(--learning-block-color-primary)`,
                    strokeWidth: 2.2,
                  }),
                  j.map((e) =>
                    (0, _.jsx)(
                      `circle`,
                      {
                        cx: e.x,
                        cy: e.y,
                        r: A,
                        fill: `var(--learning-block-color-companion)`,
                        fillOpacity: 0.42,
                      },
                      `cell-solute-${e.x}-${e.y}`,
                    ),
                  ),
                ],
              }),
              u
                ? (0, _.jsxs)(_.Fragment, {
                    children: [
                      (0, _.jsx)(`line`, {
                        x1: u.leftStartX,
                        y1: D,
                        x2: u.leftEndX,
                        y2: D,
                        stroke: `var(--learning-block-color-primary)`,
                        strokeWidth: 1.8,
                        strokeOpacity: 0.55,
                        strokeLinecap: `round`,
                        markerEnd: `url(#${c}-arrow)`,
                      }),
                      (0, _.jsx)(`line`, {
                        x1: u.rightStartX,
                        y1: D,
                        x2: u.rightEndX,
                        y2: D,
                        stroke: `var(--learning-block-color-primary)`,
                        strokeWidth: 1.8,
                        strokeOpacity: 0.55,
                        strokeLinecap: `round`,
                        markerEnd: `url(#${c}-arrow)`,
                      }),
                    ],
                  })
                : null,
              o.direction === `balanced`
                ? null
                : N.map((e, t) => {
                    let n =
                        o.direction === `in`
                          ? (u?.leftStartX ?? 38)
                          : (u?.leftStartX ?? 82),
                      r =
                        o.direction === `in`
                          ? (u?.leftEndX ?? 82)
                          : (u?.leftEndX ?? 38);
                    return (0, _.jsx)(
                      `circle`,
                      {
                        cx: n,
                        cy: e,
                        r: k,
                        fill: `var(--learning-block-color-primary)`,
                        fillOpacity: 0.84 - t * 0.1,
                        children: (0, _.jsx)(s, {
                          attributeName: `cx`,
                          values: `${n};${r}`,
                          dur: `1.6s`,
                          begin: `-${(t * 0.28).toFixed(2)}s`,
                          repeatCount: `indefinite`,
                        }),
                      },
                      `left-water-${e}`,
                    );
                  }),
              o.direction === `balanced`
                ? null
                : P.map((e, t) => {
                    let n =
                        o.direction === `in`
                          ? (u?.rightStartX ?? 242)
                          : (u?.rightStartX ?? 198),
                      r =
                        o.direction === `in`
                          ? (u?.rightEndX ?? 198)
                          : (u?.rightEndX ?? 242);
                    return (0, _.jsx)(
                      `circle`,
                      {
                        cx: n,
                        cy: e,
                        r: k,
                        fill: `var(--learning-block-color-primary)`,
                        fillOpacity: 0.84 - t * 0.1,
                        children: (0, _.jsx)(s, {
                          attributeName: `cx`,
                          values: `${n};${r}`,
                          dur: `1.6s`,
                          begin: `-${(t * 0.32).toFixed(2)}s`,
                          repeatCount: `indefinite`,
                        }),
                      },
                      `right-water-${e}`,
                    );
                  }),
            ],
          }),
        });
      }));
  }))();
}
J();
export { G as OsmosisCaption, K as OsmosisControls, q as OsmosisVisualization };
//# sourceMappingURL=visualization-b8329390f3a4.js.map
