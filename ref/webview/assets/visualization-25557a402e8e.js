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
import { i as u, r as d, t as f } from "./format-number-input-b026fe0339b2.js";
import { n as p, r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { a as g, t as _ } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  n as v,
  t as y,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import { n as b, t as x } from "./escape-latex-text-77b4ee5f398b.js";
import { n as S, t as C } from "./math-block-drag-point-7840c60eb654.js";
var w, T, E, D, O, k, A, j, M, N, P, F, I, L, R, z, B;
function V() {
  return (V = e(() => {
    ((w = i()),
      n(),
      m(),
      o(),
      g(),
      v(),
      S(),
      b(),
      u(),
      (T = a()),
      (E = { min: -180, max: 180, step: 1, defaultValue: 45 }),
      (D = 1.25),
      (O = 1),
      (k = D),
      (A = 150),
      (j = (e, t, n) => Math.min(Math.max(e, t), n)),
      (M = (e) => (e * Math.PI) / 180),
      (N = (e) => (e * 180) / Math.PI),
      (P = (e, t, n = 2) =>
        f(e, t, { maximumFractionDigits: n, useGrouping: !1 })),
      (F = (e) =>
        j(
          typeof e == `number` && Number.isFinite(e) ? e : E.defaultValue,
          E.min,
          E.max,
        )),
      (I = (e) => j(Math.round(e / E.step) * E.step, E.min, E.max)),
      (L = (e) => ({ x: Math.cos(e), y: Math.sin(e) })),
      (R = ({ values: e }) => {
        let n = r(),
          i = F(e.angleDeg),
          a = M(i),
          o = L(a);
        return (0, T.jsxs)(l, {
          children: [
            (0, T.jsx)(s, {
              content: `e^{i${x(P(n, i, 0))}^\\circ}=\\cos(${x(P(n, i, 0))}^\\circ)+i\\sin(${x(P(n, i, 0))}^\\circ)\\approx ${x(P(n, o.x))}${o.y >= 0 ? `+` : `-`}${x(P(n, Math.abs(o.y)))}i`,
              format: `katex`,
            }),
            (0, T.jsx)(s, {
              content: `\\theta=${x(P(n, i, 0))}^\\circ\\approx ${x(P(n, a))}\\text{ rad}`,
              format: `katex`,
            }),
            (0, T.jsx)(s, {
              children: (0, T.jsx)(t, {
                id: `learningBlock.eulerFormula.pointSummary`,
                defaultMessage: `The point is (cos θ, sin θ) = ({cosValue}, {sinValue}) on the unit circle.`,
                values: { cosValue: P(n, o.x), sinValue: P(n, o.y) },
              }),
            }),
          ],
        });
      }),
      (z = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = F(e.angleDeg);
        return (0, T.jsx)(c, {
          screenReaderContent: (0, T.jsx)(t, {
            id: `learningBlock.eulerFormula.theSliderRotatesAVectorOnThe`,
            defaultMessage: `The slider rotates a vector on the unit circle and shows its real and imaginary projections.`,
          }),
          children: (0, T.jsx)(h, {
            inputs: [
              p(`angleDeg`, E, e, n, {
                variable: `\\theta`,
                unit: `°`,
                value: a,
                ...d(i),
              }),
            ],
          }),
        });
      }),
      (B = ({ values: e, setValues: t, content: n, presentationMode: i }) => {
        "use forget";
        let a = r(),
          o = F(e.angleDeg),
          s = M(o),
          c = L(s),
          l = s < 0 ? `clockwise` : `counterclockwise`,
          u = `${P(a, o, 0)}°`,
          d = (0, w.useRef)(o),
          [f, p] = (0, w.useState)(!1);
        (0, w.useEffect)(() => {
          if (d.current === o) return;
          ((d.current = o), p(!0));
          let e = window.setTimeout(() => {
            p(!1);
          }, A);
          return () => window.clearTimeout(e);
        }, [o]);
        let m = C(t, (t, n, r) => {
            let i = I(N(Math.atan2(r.y, r.x)));
            return i === o ? null : { ...e, angleDeg: i };
          }),
          h = [
            {
              id: `positive-real-axis`,
              kind: `axis`,
              from: { x: 0, y: 0 },
              to: { x: k, y: 0 },
              stroke: `transparent`,
            },
            {
              id: `cos-projection`,
              kind: `measurement`,
              from: { x: 0, y: 0 },
              to: { x: c.x, y: 0 },
              label: `cos θ`,
              labelPlacement: c.y >= 0 ? `below` : `above`,
              labelOffsetPx: 19,
            },
            {
              id: `sin-projection`,
              kind: `guide`,
              from: { x: c.x, y: 0 },
              to: c,
              label: `sin θ`,
              labelPlacement: c.x >= 0 ? `right` : `left`,
            },
            { kind: `guide`, from: { x: 0, y: c.y }, to: c },
            { id: `radius`, from: { x: 0, y: 0 }, to: c },
          ],
          g = [{ segmentIds: [`positive-real-axis`, `radius`], direction: l }],
          v = [
            {
              ...c,
              draggable: !0,
              variableName: `θ`,
              label: u,
              labelStyle: `interactive_pill`,
              active: f,
            },
          ],
          b =
            n ||
            a.formatMessage(
              {
                id: `learningBlock.eulerFormula.eulerFormulaUnitCircleThetaIsAngle`,
                defaultMessage: `Euler formula unit circle. Theta is {angleCount, plural, one {{angle} degree} other {{angle} degrees}}, cosine is {cosine}, and sine is {sine}.`,
              },
              {
                angleCount: Number(o.toFixed(0)),
                angle: P(a, o, 0),
                cosine: P(a, c.x),
                sine: P(a, c.y),
              },
            );
        return (0, T.jsx)(_, {
          ...y(i),
          viewport: {
            mode: `bounds`,
            bounds: { xMin: -1.25, xMax: D, yMin: -1.25, yMax: D },
            equalScale: !0,
            equalScaleMode: `preserve-bounds`,
            paddingUnits: 0.1,
          },
          xAxisLabel: `Re`,
          yAxisLabel: `Im`,
          axisLabelPlacement: `axis`,
          squarePlot: !0,
          showCoordinateTooltip: !1,
          circles: [
            { center: { x: 0, y: 0 }, radius: O, kind: `outline` },
            ...(f
              ? [
                  {
                    center: c,
                    radius: 0.08,
                    kind: `outline`,
                    stroke: `var(--learning-block-accent)`,
                    opacity: 0.55,
                  },
                ]
              : []),
          ],
          segments: h,
          angles: g,
          points: v,
          onDragPoint: i === `thumbnail` ? void 0 : m,
          ariaLabel: b,
        });
      }));
  }))();
}
V();
export {
  R as EulerFormulaCaption,
  z as EulerFormulaControls,
  B as EulerFormulaVisualization,
};
//# sourceMappingURL=visualization-25557a402e8e.js.map
