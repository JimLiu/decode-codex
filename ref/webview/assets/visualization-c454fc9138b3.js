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
import { i as u, o as d } from "./format-number-input-b026fe0339b2.js";
import { n as f, r as p, t as m } from "./input-selector-group-55b516b8b3e2.js";
import { a as h, n as g, t as _ } from "./math-block-plane-d8cc6fa3a926.js";
import {
  n as v,
  t as y,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import { n as b, t as x } from "./escape-latex-text-77b4ee5f398b.js";
import { n as S, t as C } from "./math-block-drag-point-7840c60eb654.js";
var w, T, E, D, O, k, A, j, M, N, P, F, I, L, R, z, B;
function V() {
  return (V = e(() => {
    (b(),
      u(),
      (w = i()),
      n(),
      p(),
      o(),
      v(),
      S(),
      h(),
      (T = a()),
      (E = {
        variable: `a`,
        variableFormat: `katex`,
        min: 0.5,
        max: 8,
        step: 0.1,
      }),
      (D = {
        variable: `b`,
        variableFormat: `katex`,
        min: 0.5,
        max: 8,
        step: 0.1,
      }),
      (O = {
        variable: `h`,
        variableFormat: `katex`,
        min: 0.5,
        max: 6,
        step: 0.1,
      }),
      (k = Math.max(E.max, D.max, O.max)),
      (A = k / 2),
      (j = 0.5),
      (M = 150),
      (N = (e, t, n) => Math.min(Math.max(e, t), n)),
      (P = (e, t, n) => N(Number.isFinite(e) ? e : t, t, n)),
      (F = (e, t, n) => {
        let r = e / 2,
          i = t / 2;
        return {
          bottomLeft: { x: A - r, y: 0 },
          bottomRight: { x: A + r, y: 0 },
          topRight: { x: A + i, y: n },
          topLeft: { x: A - i, y: n },
        };
      }),
      (I = (e, t, n) => {
        let {
          bottomLeft: r,
          bottomRight: i,
          topLeft: a,
          topRight: o,
        } = F(e, t, n);
        return [
          { kind: `highlight`, points: [r, i, o, a] },
          { kind: `outline`, points: [r, i, o, a] },
        ];
      }),
      (L = (e, t, n, r) => {
        let {
            bottomLeft: i,
            bottomRight: a,
            topLeft: o,
            topRight: s,
          } = F(e, t, n),
          c = Math.min(i.x, o.x) - j;
        return [
          {
            from: { x: i.x, y: -0.5 },
            to: { x: a.x, y: -0.5 },
            label: `a = ${r(e)}`,
            labelPlacement: `below`,
          },
          {
            from: { x: o.x, y: n + j },
            to: { x: s.x, y: n + j },
            label: `b = ${r(t)}`,
            labelPlacement: `above`,
          },
          {
            from: { x: c, y: 0 },
            to: { x: c, y: n },
            label: `h = ${r(n)}`,
            labelPlacement: `left`,
          },
        ];
      }),
      (R = ({ values: e }) => {
        "use forget";
        let n = r(),
          i = (e, t = 2) =>
            x(n.formatNumber(e, { maximumFractionDigits: t, useGrouping: !1 })),
          a = P(e.baseA, E.min, E.max),
          o = P(e.baseB, D.min, D.max),
          c = P(e.height, O.min, O.max),
          u = ((a + o) * c) / 2,
          f = (a + o) / 2;
        return (0, T.jsxs)(l, {
          reserveLines: 3,
          children: [
            (0, T.jsx)(s, {
              content: `A=\\frac{(${i(a)}+${i(o)})${i(c)}}{2}=${i(u)}`,
              format: `katex`,
            }),
            (0, T.jsx)(s, {
              children: (0, T.jsx)(t, {
                id: `learningBlock.trapezoidArea.areaCaption`,
                defaultMessage: `The average of bases a and b is {averageBase}, and multiplying by height {height} gives {areaCount, plural, one {{area} square unit} other {{area} square units}}.`,
                values: {
                  areaCount: d(u, { maximumFractionDigits: 3 }),
                  averageBase: n.formatNumber(f),
                  height: n.formatNumber(c),
                  area: n.formatNumber(u),
                },
              }),
            }),
          ],
        });
      }),
      (z = ({ values: e, setValues: n }) => {
        "use forget";
        let r = P(e.baseA, E.min, E.max),
          i = P(e.baseB, D.min, D.max),
          a = P(e.height, O.min, O.max);
        return (0, T.jsx)(c, {
          screenReaderContent: (0, T.jsx)(t, {
            id: `YBSTRu`,
            defaultMessage: `The base a, base b, and height sliders update the trapezoid and recalculate its area.`,
          }),
          children: (0, T.jsx)(m, {
            inputs: [
              f(`baseA`, E, e, n, { value: r }),
              f(`baseB`, D, e, n, { value: i }),
              f(`height`, O, e, n, { value: a }),
            ],
          }),
        });
      }),
      (B = ({ values: e, setValues: t, presentationMode: n }) => {
        "use forget";
        let i = r(),
          a = P(e.baseA, E.min, E.max),
          o = P(e.baseB, D.min, D.max),
          s = P(e.height, O.min, O.max),
          c = ((a + o) / 2) * s,
          l = i.formatMessage(
            {
              id: `learningBlock.trapezoidArea.areaAnnotation`,
              defaultMessage: `{area, number} {area, plural, one {square unit} other {square units}}`,
            },
            { area: c },
          ),
          {
            bottomLeft: u,
            bottomRight: d,
            topLeft: f,
            topRight: p,
          } = F(a, o, s),
          [m, h] = (0, w.useState)(null),
          v = (0, w.useRef)(null);
        (0, w.useEffect)(
          () => () => {
            v.current != null && window.clearTimeout(v.current);
          },
          [],
        );
        let b = (e) => {
            (h(e),
              v.current != null && window.clearTimeout(v.current),
              (v.current = window.setTimeout(() => {
                (h(null), (v.current = null));
              }, M)));
          },
          x = [
            { ...u, draggable: !0, active: m === `bottom` },
            { ...d, draggable: !0, active: m === `bottom` },
            { ...f, draggable: !0, active: m === `top` },
            { ...p, draggable: !0, active: m === `top` },
          ],
          S = C(t, (t, n, r) => {
            let i = t === 0 || t === 1;
            b(i ? `bottom` : `top`);
            let c = i ? P(Math.abs(r.x - A) * 2, E.min, E.max) : a,
              l = i ? o : P(Math.abs(r.x - A) * 2, D.min, D.max),
              u = i ? s : P(r.y, O.min, O.max);
            return c === a && l === o && u === s
              ? null
              : { ...e, baseA: c, baseB: l, height: u };
          }),
          j = [
            {
              kind: `horizontalLineWithLabel`,
              y: k + 1,
              label: l,
              anchor: `center`,
              line: `none`,
            },
          ],
          N = i.formatMessage(
            {
              id: `learningBlock.trapezoidArea.visualizationDescription`,
              defaultMessage: `Trapezoid area visualization on an eight by eight unit grid. Base a is {baseA, number} {baseA, plural, one {unit} other {units}}, base b is {baseB, number} {baseB, plural, one {unit} other {units}}, height is {height, number} {height, plural, one {unit} other {units}}, and the trapezoid covers {area, number} {area, plural, one {square unit} other {square units}}.`,
            },
            { baseA: a, baseB: o, height: s, area: c },
          );
        return (0, T.jsx)(`div`, {
          className: `mx-auto w-full max-w-[280px] sm:max-w-none`,
          children: (0, T.jsx)(g, {
            ...y(n),
            viewport: {
              mode: `bounds`,
              bounds: { xMin: 0, xMax: k, yMin: 0, yMax: k },
            },
            grid: _,
            polygons: I(a, o, s),
            rulers: L(a, o, s, (e) =>
              i.formatNumber(e, { maximumFractionDigits: 2 }),
            ),
            points: x,
            annotations: j,
            onDragPoint: S,
            ariaLabel: N,
          }),
        });
      }));
  }))();
}
V();
export {
  R as TrapezoidAreaCaption,
  z as TrapezoidAreaControls,
  B as TrapezoidAreaVisualization,
};
//# sourceMappingURL=visualization-c454fc9138b3.js.map
