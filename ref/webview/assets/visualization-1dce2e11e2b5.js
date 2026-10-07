import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  cfn as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { n as o, s } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as c,
  n as l,
  r as u,
  t as d,
} from "./control-panel-8a714d48e044.js";
import { r as f, t as p } from "./input-selector-group-55b516b8b3e2.js";
import {
  a as m,
  n as h,
  o as g,
} from "./adaptive-slider-field-38d0711e14bf.js";
import { a as _, n as v, r as y, t as b } from "./type-e574ac8a1abb.js";
var x, S, C, w, T, E, D, O, k, A, j, M, N, P, F, I;
function L() {
  return (L = e(() => {
    (s(),
      (x = i()),
      n(),
      h(),
      f(),
      c(),
      _(),
      b(),
      (S = a()),
      (C = 320),
      (w = 240),
      (T = C / 2),
      (E = 124),
      (D = 86),
      (O = 6),
      (k = 120),
      (A = v.parameters.n),
      (j = { baseMin: y.min, baseMax: y.max, step: y.step }),
      (M = { maxFractionDigits: 0 }),
      (N = (e, t, n, r) => {
        let i = (2 * Math.PI) / e,
          a = -Math.PI / 2;
        return Array.from({ length: e }, (e, o) => {
          let s = a + o * i;
          return { x: t + r * Math.cos(s), y: n + r * Math.sin(s) };
        });
      }),
      (P = ({ values: e }) => {
        let t = Math.round(
            Math.min(Math.max(e.n ?? y.defaultValue, A.min), A.max),
          ),
          n = `(${t}-2)\\cdot180^\\circ=${(t - 2) * 180}^\\circ`;
        return (0, S.jsx)(d, {
          children: (0, S.jsx)(l, { content: n, format: `katex` }),
        });
      }),
      (F = ({ values: e, valuesVersion: n, setValues: r }) => {
        "use forget";
        let { inputSelectorProps: i, safeValue: a } = m({
          allowed: A,
          control: j,
          onChange: (t) =>
            r(
              { ...e, n: Math.round(t) },
              o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
            ),
          options: M,
          value: Math.round(e.n ?? y.defaultValue),
          valuesVersion: n,
        });
        return (0, S.jsx)(u, {
          screenReaderContent: (0, S.jsx)(S.Fragment, {
            children: (0, S.jsx)(t, {
              id: `learningBlock.polygonInteriorAngleSum.theNSliderChangesTheNumberOf`,
              defaultMessage: `The n slider changes the number of polygon sides and updates the interior-angle sum.`,
            }),
          }),
          children: (0, S.jsx)(p, { inputs: [{ variable: y.label, ...i }] }),
        });
      }),
      (I = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = t === `thumbnail`,
          { safeValue: a } = g({
            allowed: A,
            control: j,
            options: M,
            value: Math.round(e.n ?? y.defaultValue),
          }),
          o = Math.round(a),
          s = Math.max(1, o - 2),
          c = s * 180,
          l = Math.min(o, k),
          u = Math.max(1, l - 2),
          d = (0, x.useMemo)(() => N(l, T, E, D), [l]),
          f = (0, x.useMemo)(
            () =>
              Array.from({ length: u }, (e, t) => ({
                a: d[0],
                b: d[t + 1],
                c: d[t + 2],
              })).filter((e) => e.b && e.c),
            [d, u],
          ),
          p = (0, x.useMemo)(
            () =>
              d
                .slice(2, -1)
                .map((e) => ({ from: d[0], to: e }))
                .filter((e) => e.from && e.to),
            [d],
          ),
          m = (0, x.useMemo)(
            () => d.map((e) => `${e.x},${e.y}`).join(` `),
            [d],
          ),
          h = n.formatMessage(
            { id: `26qnJ4`, defaultMessage: `n = {n}` },
            { n: String(o) },
          ),
          _ = n.formatMessage(
            {
              id: `learningBlock.polygonInteriorAngleSum.trianglesTriangles`,
              defaultMessage: `triangles = {triangles}`,
            },
            { triangles: String(s) },
          ),
          v = n.formatMessage(
            {
              id: `learningBlock.polygonInteriorAngleSum.aNSidedPolygonSplitFromOne`,
              defaultMessage: `A {n}-sided polygon split from one vertex into {triangles} triangles. The interior angle sum is {sumCount, plural, one {{sum} degree} other {{sum} degrees}}.`,
            },
            {
              n: String(o),
              triangles: String(s),
              sumCount: c,
              sum: n.formatNumber(c, { useGrouping: !1 }),
            },
          );
        return (0, S.jsx)(`div`, {
          className: `flex h-full w-full items-center justify-center ${i ? `p-1` : `p-4`}`,
          children: (0, S.jsx)(`svg`, {
            width: `100%`,
            height: `100%`,
            viewBox: `0 0 ${C} ${w}`,
            role: `img`,
            "aria-label": v,
            className: i
              ? `h-full max-h-none w-full max-w-none`
              : `max-h-[260px] max-w-[300px]`,
            children: (0, S.jsxs)(`g`, {
              transform: i ? `translate(0 ${O})` : void 0,
              children: [
                f.map((e, t) =>
                  (0, S.jsx)(
                    `polygon`,
                    {
                      points: `${e.a.x},${e.a.y} ${e.b.x},${e.b.y} ${e.c.x},${e.c.y}`,
                      fill: `var(--learning-block-accent)`,
                      fillOpacity: Math.min(0.06 + t * 0.03, 0.3),
                      stroke: `none`,
                    },
                    `triangle-${t}`,
                  ),
                ),
                p.map((e, t) =>
                  (0, S.jsx)(
                    `line`,
                    {
                      x1: e.from.x,
                      y1: e.from.y,
                      x2: e.to.x,
                      y2: e.to.y,
                      stroke: `var(--learning-block-accent)`,
                      strokeWidth: 1.2,
                      strokeDasharray: `3 2`,
                      opacity: 0.7,
                    },
                    `diagonal-${t}`,
                  ),
                ),
                (0, S.jsx)(`polygon`, {
                  points: m,
                  fill: `none`,
                  stroke: `var(--learning-block-accent)`,
                  strokeWidth: 2,
                }),
                d.map((e, t) =>
                  (0, S.jsx)(
                    `circle`,
                    {
                      cx: e.x,
                      cy: e.y,
                      r: t === 0 ? 4 : 2.6,
                      fill: `var(--learning-block-accent)`,
                    },
                    `vertex-${t}`,
                  ),
                ),
                (0, S.jsx)(`text`, {
                  x: 14,
                  y: 20,
                  fill: `var(--text-primary)`,
                  className: `text-[11px]`,
                  textAnchor: `start`,
                  children: h,
                }),
                (0, S.jsx)(`text`, {
                  x: 14,
                  y: 36,
                  fill: `var(--text-primary)`,
                  className: `text-[11px]`,
                  textAnchor: `start`,
                  children: _,
                }),
              ],
            }),
          }),
        });
      }));
  }))();
}
L();
export {
  P as PolygonInteriorAngleSumCaption,
  F as PolygonInteriorAngleSumControls,
  I as PolygonInteriorAngleSumVisualization,
};
//# sourceMappingURL=visualization-1dce2e11e2b5.js.map
