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
var b, x, S, C, w, T, E, D, O, k, A, j, M, N, P;
function F() {
  return (F = e(() => {
    ((b = i()),
      n(),
      d(),
      o(),
      g(),
      v(),
      p(),
      (x = a()),
      (S = {
        variable: `s`,
        variableFormat: `katex`,
        min: 1,
        max: 8,
        step: 1,
        defaultValue: 4,
        thumbnailDefaultValue: 8,
      }),
      (C = S.max),
      (w = (e, t, n) => Math.min(Math.max(e, t), n)),
      (T = (e) => w(Math.round(e), S.min, S.max)),
      (E = !1),
      (D = new Set()),
      (O = (e) => {
        E = e;
        for (let t of D) t(e);
      }),
      (k = (e) => (
        D.add(e),
        e(E),
        () => {
          D.delete(e);
        }
      )),
      (A = (e) => [
        ...Array.from({ length: e }, (t, n) =>
          Array.from({ length: e }, (t, r) => ({
            kind: `highlight`,
            points: [
              { x: r, y: e - n - 1 },
              { x: r + 1, y: e - n - 1 },
              { x: r + 1, y: e - n },
              { x: r, y: e - n },
            ],
            opacity: (n + r) % 2 == 0 ? 0.18 : 0.28,
          })),
        ).flat(),
        {
          kind: `outline`,
          points: [
            { x: 0, y: 0 },
            { x: e, y: 0 },
            { x: e, y: e },
            { x: 0, y: e },
          ],
        },
      ]),
      (j = (e) => {
        let t = `s = ${e}`,
          n = -0.5,
          r = -0.5;
        return [
          {
            from: { x: 0, y: n },
            to: { x: e, y: n },
            label: t,
            labelPlacement: `below`,
          },
          {
            from: { x: r, y: 0 },
            to: { x: r, y: e },
            label: t,
            labelPlacement: `left`,
          },
        ];
      }),
      (M = ({ values: e }) => {
        "use forget";
        let n = T(e.sideLength);
        return (0, x.jsxs)(l, {
          children: [
            (0, x.jsx)(s, { content: `A=${n}^2=${n * n}`, format: `katex` }),
            (0, x.jsx)(s, {
              children: (0, x.jsx)(t, {
                id: `learningBlock.squareArea.countCaption`,
                defaultMessage: `{sideLength, plural, one {# row} other {# rows}} by {sideLength, plural, one {# column} other {# columns}} = {area, plural, one {# square unit} other {# square units}}.`,
                values: { sideLength: n, area: n * n },
              }),
            }),
          ],
        });
      }),
      (N = ({ values: e, setValues: n }) => {
        "use forget";
        let r = T(e.sideLength);
        return (0, x.jsx)(c, {
          screenReaderContent: (0, x.jsx)(t, {
            id: `m/im1E`,
            defaultMessage: `The side-length slider updates the square and the number of unit squares inside it.`,
          }),
          children: (0, x.jsx)(f, {
            inputs: [u(`sideLength`, S, e, n, { value: r, onActiveChange: O })],
          }),
        });
      }),
      (P = ({ values: e, setValues: t, presentationMode: n }) => {
        "use forget";
        let i = r(),
          a = T(e.sideLength),
          o = a * a,
          [s, c] = (0, b.useState)(!1),
          l = i.formatMessage(
            {
              id: `learningBlock.squareArea.areaAnnotation`,
              defaultMessage: `{area, number} {area, plural, one {square unit} other {square units}}`,
            },
            { area: o },
          );
        (0, b.useEffect)(() => k(c), []);
        let u = [
            {
              kind: `horizontalLineWithLabel`,
              y: C + 1,
              label: l,
              anchor: `center`,
              line: `none`,
            },
          ],
          d = y(t, (t, n, r) => {
            let i = w(Math.round(Math.max(r.x, r.y)), S.min, S.max);
            return i === a ? null : { ...e, sideLength: i };
          }),
          f = i.formatMessage(
            {
              id: `learningBlock.squareArea.visualizationDescription`,
              defaultMessage: `Square area visualization on an eight by eight unit grid. Side length is {sideLength, plural, one {# unit} other {# units}}, so the square covers {area, plural, one {# unit square} other {# unit squares}}. Drag the top-right corner to change the side length.`,
            },
            { sideLength: a, area: o },
          ),
          p = [{ x: a, y: a, draggable: !0, active: s }];
        return (0, x.jsx)(m, {
          ..._(n),
          viewport: {
            mode: `bounds`,
            paddingUnits: 3,
            bounds: { xMin: 0, xMax: C, yMin: 0, yMax: C },
          },
          grid: h,
          polygons: A(a),
          rulers: j(a),
          points: p,
          annotations: u,
          onDragPoint: d,
          ariaLabel: f,
        });
      }));
  }))();
}
F();
export {
  M as SquareAreaCaption,
  N as SquareAreaControls,
  P as SquareAreaVisualization,
};
//# sourceMappingURL=visualization-e32c48357d10.js.map
