import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  cfn as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import {
  a as o,
  n as s,
  r as c,
  t as l,
} from "./control-panel-8a714d48e044.js";
import { n as u, r as d, t as f } from "./input-selector-group-55b516b8b3e2.js";
import { a as p, n as m, t as h } from "./math-block-plane-d8cc6fa3a926.js";
import {
  n as g,
  t as _,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import { n as v, t as y } from "./math-block-drag-point-7840c60eb654.js";
var b, x, S, C, w, T, E, D, O, k, A, j, M, N, P, F, I;
function L() {
  return (L = e(() => {
    ((b = i()),
      n(),
      d(),
      o(),
      g(),
      v(),
      p(),
      (x = a()),
      (S = {
        variable: `w`,
        variableFormat: `katex`,
        min: 1,
        max: 8,
        step: 1,
        defaultValue: 6,
        thumbnailDefaultValue: 8,
      }),
      (C = {
        variable: `l`,
        variableFormat: `katex`,
        min: 1,
        max: 8,
        step: 1,
        defaultValue: 4,
        thumbnailDefaultValue: 6,
      }),
      (w = Math.max(S.max, C.max)),
      (T = (e, t, n) => Math.min(Math.max(e, t), n)),
      (E = (e, t, n) => T(Math.round(e), t, n)),
      (D = (e) => e.toFixed(0)),
      (O = ({ values: e }) => {
        let n = E(e.width, S.min, S.max),
          r = E(e.length, C.min, C.max),
          i = `A=${D(n)}\\times${D(r)}=${D(n * r)}`;
        return (0, x.jsxs)(l, {
          children: [
            (0, x.jsx)(s, { content: i, format: `katex` }),
            (0, x.jsx)(s, {
              children: (0, x.jsx)(t, {
                id: `learningBlock.rectangleArea.countCaption`,
                defaultMessage: `{length, plural, one {# row} other {# rows}} by {width, plural, one {# column} other {# columns}} = {area, plural, one {# square unit} other {# square units}}.`,
                values: { width: n, length: r, area: n * r },
              }),
            }),
          ],
        });
      }),
      (k = !1),
      (A = new Set()),
      (j = (e) => {
        k = e;
        for (let t of A) t(e);
      }),
      (M = (e) => (
        A.add(e),
        e(k),
        () => {
          A.delete(e);
        }
      )),
      (N = (e, t) => [
        ...Array.from({ length: t }, (n, r) =>
          Array.from({ length: e }, (e, n) => ({
            kind: `highlight`,
            points: [
              { x: n, y: t - r - 1 },
              { x: n + 1, y: t - r - 1 },
              { x: n + 1, y: t - r },
              { x: n, y: t - r },
            ],
            opacity: (r + n) % 2 == 0 ? 0.18 : 0.28,
          })),
        ).flat(),
        {
          kind: `outline`,
          points: [
            { x: 0, y: 0 },
            { x: e, y: 0 },
            { x: e, y: t },
            { x: 0, y: t },
          ],
        },
      ]),
      (P = (e, t) => {
        let n = -0.5,
          r = -0.5,
          i = `w = ${D(e)}`,
          a = `l = ${D(t)}`;
        return [
          {
            from: { x: 0, y: n },
            to: { x: e, y: n },
            label: i,
            labelPlacement: `below`,
          },
          {
            from: { x: r, y: 0 },
            to: { x: r, y: t },
            label: a,
            labelPlacement: `left`,
          },
        ];
      }),
      (F = ({ values: e, setValues: n }) => {
        "use forget";
        let r = E(e.width, S.min, S.max),
          i = E(e.length, C.min, C.max);
        return (0, x.jsx)(c, {
          screenReaderContent: (0, x.jsx)(t, {
            id: `RO3MRQ`,
            defaultMessage: `The width and length sliders update the rectangle and the number of unit squares inside it.`,
          }),
          children: (0, x.jsx)(f, {
            inputs: [
              u(`width`, S, e, n, { value: r, onActiveChange: j }),
              u(`length`, C, e, n, { value: i, onActiveChange: j }),
            ],
          }),
        });
      }),
      (I = ({ values: e, setValues: t, presentationMode: n }) => {
        "use forget";
        let i = r(),
          a = E(e.width, S.min, S.max),
          o = E(e.length, C.min, C.max),
          s = a * o,
          [c, l] = (0, b.useState)(!1),
          u = i.formatMessage(
            {
              id: `learningBlock.rectangleArea.areaAnnotation`,
              defaultMessage: `{area, number} {area, plural, one {square unit} other {square units}}`,
            },
            { area: s },
          );
        (0, b.useEffect)(() => M(l), []);
        let d = [{ x: a, y: o, draggable: !0, active: c }],
          f = [
            {
              kind: `horizontalLineWithLabel`,
              y: C.max + 1,
              label: u,
              anchor: `center`,
              line: `none`,
            },
          ],
          p = y(t, (t, n, r) => {
            let i = E(r.x, S.min, S.max),
              s = E(r.y, C.min, C.max);
            return i === a && s === o ? null : { ...e, width: i, length: s };
          }),
          g = i.formatMessage(
            {
              id: `learningBlock.rectangleArea.visualizationDescription`,
              defaultMessage: `Rectangle area visualization on an eight by eight unit grid. Width is {width, plural, one {# unit} other {# units}} and length is {length, plural, one {# unit} other {# units}}, so the rectangle covers {area, plural, one {# unit square} other {# unit squares}}. Drag the top-right corner to change the dimensions.`,
            },
            { width: a, length: o, area: s },
          );
        return (0, x.jsx)(m, {
          ..._(n),
          viewport: {
            mode: `bounds`,
            paddingUnits: 3,
            bounds: { xMin: 0, xMax: w, yMin: 0, yMax: w },
          },
          grid: h,
          polygons: N(a, o),
          rulers: P(a, o),
          points: d,
          annotations: f,
          onDragPoint: p,
          ariaLabel: g,
        });
      }));
  }))();
}
L();
export {
  O as RectangleAreaCaption,
  F as RectangleAreaControls,
  I as RectangleAreaVisualization,
};
//# sourceMappingURL=visualization-6771f2fa1b4c.js.map
