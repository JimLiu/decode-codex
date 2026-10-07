import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Oin as t,
  Rin as n,
  cfn as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { n as a, s as o } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as s,
  n as c,
  r as l,
  t as u,
} from "./control-panel-8a714d48e044.js";
import { o as d, r as f } from "./input-selector-0899bf1ff342.js";
import { r as p, t as m } from "./input-selector-group-55b516b8b3e2.js";
import { a as h, t as g } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  n as _,
  t as v,
} from "./use-learning-block-wide-layout-e19667543b03.js";
import { n as y, t as b } from "./math-block-drag-point-7840c60eb654.js";
import {
  a as x,
  i as S,
  n as C,
  r as w,
  t as T,
} from "./model-adb41ae5837c.js";
var E, D, O, k, A, j, M, N, P;
function F() {
  return (F = e(() => {
    (o(),
      (E = r()),
      t(),
      s(),
      d(),
      p(),
      h(),
      y(),
      v(),
      S(),
      (D = i()),
      (O = {
        "single-hill": [100, 120, 160, 200, 240],
        "two-hills-and-saddle": [100, 120, 160, 200],
        "valley-and-ridge": [100, 120, 160, 200, 240],
      }),
      (k = (e, t) => (e.x - t.x) ** 2 + (e.y - t.y) ** 2),
      (A = (e, t, n) => {
        let r = n.x - t.x,
          i = n.y - t.y,
          a = r ** 2 + i ** 2;
        if (a === 0) return k(e, t);
        let o = Math.min(
          1,
          Math.max(0, ((e.x - t.x) * r + (e.y - t.y) * i) / a),
        );
        return k(e, { x: t.x + r * o, y: t.y + i * o });
      }),
      (j = (e, t, n, r) => {
        let i = e.points.filter(
            (e) => e.x >= 8 && e.x <= 92 && e.y >= 5 && e.y <= 55,
          ),
          a = (i.length > 0 ? i : e.points).filter((e) => A(e, t, n) >= 64);
        return a.length === 0
          ? null
          : a.reduce(
              (e, i) => {
                let a = r.reduce((e, t) => Math.min(e, k(i, t)), 1 / 0),
                  o = Math.min(A(i, t, n), a);
                return o > e.score ? { point: i, score: o } : e;
              },
              { point: a[0], score: -1 / 0 },
            ).point;
      }),
      (M = ({ values: e, setValues: t, presentationMode: r }) => {
        let i = n(),
          a = C(e),
          { state: o, crossings: s, samples: c } = a,
          l = r === `thumbnail`,
          { isWideLayout: u, visualizationRef: d } = _({
            disabled: l,
            minWidth: 480,
          }),
          f = (0, E.useMemo)(() => w(o.terrain_example), [o.terrain_example]),
          p = { x: o.ax, y: o.ay },
          m = { x: o.bx, y: o.by },
          h = [],
          v = l
            ? []
            : f
                .filter((e) => O[o.terrain_example].includes(e.level))
                .filter((e) => u || e.level === 200)
                .flatMap((e) => {
                  let t = j(e, p, m, h);
                  if (!t) return [];
                  h.push(t);
                  let n = (m.x - p.x) * (t.y - p.y) - (m.y - p.y) * (t.x - p.x);
                  return [
                    {
                      from: { x: t.x - 0.2, y: t.y },
                      to: { x: t.x + 0.2, y: t.y },
                      label: `${i.formatNumber(e.level)} m`,
                      labelStyle: `background_text`,
                      labelPlacement: n >= 0 ? `above` : `below`,
                      stroke: `transparent`,
                    },
                  ];
                }),
          y = [
            {
              ...p,
              label: `A`,
              labelStyle: `interactive_pill`,
              labelPosition: `above`,
              draggable: !l,
              keyboardStep: 2,
              ariaLabel: i.formatMessage({
                id: `learningBlock.contourLinesAndRelief.endpointA`,
                defaultMessage: `Route endpoint A. Use arrow keys to move A.`,
              }),
            },
            {
              ...m,
              label: `B`,
              labelStyle: `interactive_pill`,
              labelPosition:
                k(p, m) < 4 ? `right` : o.by > 50 ? `below` : `above`,
              draggable: !l,
              keyboardStep: 2,
              ariaLabel: i.formatMessage({
                id: `learningBlock.contourLinesAndRelief.endpointB`,
                defaultMessage: `Route endpoint B. Use arrow keys to move B.`,
              }),
            },
          ],
          S = s.map((e) => ({
            ...e.point,
            appearance: {
              radius: 3,
              fill: `var(--learning-block-visualization-surface, var(--bg-primary))`,
              stroke: `var(--learning-block-accent)`,
              strokeWidth: 1.5,
            },
          })),
          T = l ? [] : [...y, ...S],
          A = [
            ...(l ? f.filter((e) => e.level % 40 == 0) : f).map((e) => ({
              kind: `polyline`,
              points: e.points,
              stroke: `var(--learning-block-color-secondary)`,
              strokeWidth: l ? 2.2 : 1.6,
            })),
            {
              kind: `line-segment`,
              from: p,
              to: m,
              stroke: `var(--learning-block-accent)`,
              strokeWidth: l ? 2.8 : 2.5,
            },
          ],
          M = i.formatMessage(
            {
              id: `learningBlock.contourLinesAndRelief.mapAria`,
              defaultMessage: `Contour map with an interval of {interval, plural, one {# metre} other {# metres}}. Route A to B crosses {crossings, number} contours and reaches elevations from {minimum, number} to {maximum, plural, one {# metre} other {# metres}}.`,
            },
            {
              interval: 20,
              crossings: s.length,
              minimum: Math.round(a.minimum),
              maximum: Math.round(a.maximum),
            },
          ),
          N = b(t, (e, t, n) =>
            e !== 0 && e !== 1
              ? null
              : (t) =>
                  x(
                    e === 0
                      ? { ...t, ax: n.x, ay: n.y }
                      : { ...t, bx: n.x, by: n.y },
                  ),
          );
        if (l)
          return (0, D.jsx)(`div`, {
            className: `text-token-text-primary w-full`,
            children: (0, D.jsx)(g, {
              viewport: {
                mode: `bounds`,
                bounds: { xMin: 0, xMax: 100, yMin: 0, yMax: 60 },
                equalScale: !0,
                paddingUnits: 0,
              },
              series: A,
              presentationMode: r,
              showCoordinateTooltip: !1,
              axisStroke: `transparent`,
              ariaLabel: M,
            }),
          });
        let P = [
            {
              kind: `polyline`,
              points: c.map((e) => ({ x: e.distance, y: e.elevation })),
              stroke: `var(--learning-block-color-primary)`,
              strokeWidth: 2.5,
            },
          ],
          F = s.map((e) => ({
            x: e.distance,
            y: e.elevation,
            appearance: {
              radius: 3,
              fill: `var(--learning-block-visualization-surface, var(--bg-primary))`,
              stroke: `var(--learning-block-accent)`,
              strokeWidth: 1.5,
            },
          })),
          I = [120, 200].map((e) => ({
            kind: `horizontalLineWithLabel`,
            y: e,
            label: `${i.formatNumber(e)} m`,
            labelFormat: `text`,
            labelStyle: `background_text`,
            anchor: `left`,
            line: `dashed`,
          })),
          L = i.formatMessage(
            {
              id: `learningBlock.contourLinesAndRelief.profileAria`,
              defaultMessage: `Elevation profile along route A to B. The route ranges from {minimum, number} to {maximum, plural, one {# metre} other {# metres}} and crosses {crossings, number} contours.`,
            },
            {
              crossings: s.length,
              minimum: Math.round(a.minimum),
              maximum: Math.round(a.maximum),
            },
          );
        return (0, D.jsxs)(`div`, {
          ref: d,
          "data-learning-block-wide-width": `44rem`,
          className: `text-token-text-primary flex w-full flex-col`,
          children: [
            (0, D.jsxs)(`div`, {
              className: `text-token-text-secondary flex min-w-0 items-baseline justify-between gap-3 text-xs`,
              children: [
                (0, D.jsx)(`span`, {
                  className: `font-semibold`,
                  children: i.formatMessage(
                    {
                      id: `learningBlock.contourLinesAndRelief.mapHeading`,
                      defaultMessage: `Contour map · {interval, number} m interval`,
                    },
                    { interval: 20 },
                  ),
                }),
                (0, D.jsx)(`span`, {
                  className: `shrink-0`,
                  children: i.formatMessage({
                    id: `learningBlock.contourLinesAndRelief.dragInstruction`,
                    defaultMessage: `Drag A or B`,
                  }),
                }),
              ],
            }),
            (0, D.jsx)(g, {
              canvasSize: u
                ? { width: 700, height: 184, padding: 10 }
                : { width: 360, height: 174, padding: 10 },
              viewport: {
                mode: `bounds`,
                bounds: { xMin: 0, xMax: 100, yMin: 0, yMax: 60 },
                equalScale: !0,
                paddingUnits: 0,
              },
              series: A,
              segments: v,
              points: T,
              onDragPoint: N,
              presentationMode: r,
              showAxisLabels: !1,
              showCoordinateTooltip: !1,
              axisStroke: `transparent`,
              ariaLabel: M,
            }),
            (0, D.jsx)(`div`, {
              className: `text-token-text-secondary text-xs font-semibold`,
              children: i.formatMessage({
                id: `learningBlock.contourLinesAndRelief.profileHeading`,
                defaultMessage: `Elevation profile (m) · distance A-B`,
              }),
            }),
            (0, D.jsx)(g, {
              canvasSize: u
                ? { width: 700, height: 104, padding: 10 }
                : { width: 360, height: 126, padding: 10 },
              viewport: {
                mode: `bounds`,
                bounds: { xMin: 0, xMax: 1, yMin: 60, yMax: 280 },
                equalScale: !1,
                paddingUnits: 0,
              },
              series: P,
              points: F,
              annotations: I,
              presentationMode: r,
              xAxisLabel: i.formatMessage({
                id: `learningBlock.contourLinesAndRelief.distanceAxis`,
                defaultMessage: `Distance A-B`,
              }),
              xAxisLabelFormat: `text`,
              showAxisLabels: !1,
              showCoordinateTooltip: !1,
              formatCoordinateValue: (e) =>
                i.formatNumber(e, {
                  minimumFractionDigits: +(Math.abs(e) <= 1),
                  maximumFractionDigits: +(Math.abs(e) <= 1),
                }),
              ariaLabel: L,
            }),
          ],
        });
      }),
      (N = ({ values: e, setValues: t }) => {
        let r = n(),
          i = x(e),
          o = [
            r.formatMessage({
              id: `learningBlock.contourLinesAndRelief.singleHill`,
              defaultMessage: `Single hill`,
            }),
            r.formatMessage({
              id: `learningBlock.contourLinesAndRelief.twoHills`,
              defaultMessage: `Hills + saddle`,
            }),
            r.formatMessage({
              id: `learningBlock.contourLinesAndRelief.valleyRidge`,
              defaultMessage: `Valley + ridge`,
            }),
          ],
          s = f(o.map((e, t) => ({ value: t, label: e, ariaLabel: e })));
        return (0, D.jsx)(l, {
          children: (0, D.jsx)(m, {
            inputs: [
              {
                min: 0,
                max: T.length - 1,
                step: 1,
                value: T.indexOf(i.terrain_example),
                options: s,
                variable: r.formatMessage({
                  id: `learningBlock.contourLinesAndRelief.terrainLabel`,
                  defaultMessage: `Terrain`,
                }),
                variableFormat: `text`,
                ariaLabel: r.formatMessage({
                  id: `learningBlock.contourLinesAndRelief.terrainAria`,
                  defaultMessage: `Choose a terrain example`,
                }),
                onChange: (e) =>
                  t(
                    (t) => ({ ...t, terrain_example: T[Math.round(e)] }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (P = ({ values: e }) => {
        let t = n(),
          r = C(e),
          i =
            r.crossings.length === 0
              ? t.formatMessage(
                  {
                    id: `learningBlock.contourLinesAndRelief.noCrossings`,
                    defaultMessage: `A-B: {minimum, number}-{maximum, number} m · route stays between contour levels`,
                  },
                  {
                    minimum: Math.round(r.minimum),
                    maximum: Math.round(r.maximum),
                  },
                )
              : t.formatMessage(
                  {
                    id: `learningBlock.contourLinesAndRelief.crossings`,
                    defaultMessage: `A-B: {minimum, number}-{maximum, number} m · {count, plural, one {# crossing} other {# crossings}}; closer successive contours = steeper`,
                  },
                  {
                    count: r.crossings.length,
                    minimum: Math.round(r.minimum),
                    maximum: Math.round(r.maximum),
                  },
                );
        return (0, D.jsx)(u, {
          reserveLines: 2,
          children: (0, D.jsx)(c, { children: i }),
        });
      }));
  }))();
}
F();
export { P as Caption, N as Controls, M as Visualization };
//# sourceMappingURL=visualization-976f2260789f.js.map
