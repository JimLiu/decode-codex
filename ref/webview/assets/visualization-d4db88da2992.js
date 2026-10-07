import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ein as t,
  Nin as n,
  Oin as r,
  Rin as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import {
  a as o,
  n as s,
  r as c,
  t as l,
} from "./control-panel-8a714d48e044.js";
import { n as u, r as d, t as f } from "./input-selector-group-55b516b8b3e2.js";
import { a as p, n as m } from "./math-block-plane-d8cc6fa3a926.js";
import {
  n as h,
  t as g,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
var _, v, y, b, x, S;
function C() {
  return (C = e(() => {
    ((_ = 1e-6),
      (v = (e, t, n) => Math.min(Math.max(e, t), n)),
      (y = (e) => {
        let t = Number(e.toFixed(10));
        return Math.abs(t) < _ ? 0 : t;
      }),
      (b = (e) => ({
        angleDeg: v(
          typeof e.angleDeg == `number` && Number.isFinite(e.angleDeg)
            ? e.angleDeg
            : 55,
          0,
          180,
        ),
      })),
      (x = (e) => {
        let { angleDeg: t } = b(e),
          n = (t * Math.PI) / 180,
          r = y(6 * Math.cos(n));
        return {
          angleDeg: t,
          angleRadians: n,
          vectorTip: { x: r, y: y(6 * Math.sin(n)) },
          projectionTip: { x: r, y: 0 },
          scalarComponent: r,
          direction: r === 0 ? `zero` : r > 0 ? `same` : `opposite`,
        };
      }),
      (S = (e) => {
        let t = Math.round(e * 10) / 10;
        return Object.is(t, -0) ? `0` : t.toFixed(1).replace(/\.0$/, ``);
      }));
  }))();
}
var w, T, E, D, O, k, A, j, M, N;
function P() {
  return (P = e(() => {
    (r(),
      d(),
      o(),
      h(),
      p(),
      C(),
      (w = a()),
      (T = `var(--learning-block-color-primary)`),
      (E = `var(--learning-block-color-accent)`),
      (D = `var(--learning-block-color-companion)`),
      (O = `var(--learning-block-color-secondary)`),
      (k = { fill: `transparent`, stroke: `transparent`, radius: 0 }),
      (A = {
        variable: `\\theta`,
        variableFormat: `katex`,
        unit: `°`,
        min: 0,
        max: 180,
        step: 1,
      }),
      (j = ({ values: e, setValues: t }) => {
        "use forget";
        let r = i(),
          a = b(e),
          o = r.formatMessage({
            id: `learningBlock.vectorProjection.angleLabel`,
            defaultMessage: `Angle between a and b`,
          });
        return (0, w.jsx)(c, {
          screenReaderContent: (0, w.jsx)(n, {
            id: `learningBlock.vectorProjection.controlsDescription`,
            defaultMessage: `Adjust the angle between vectors a and b. The diagram updates the perpendicular foot, projection vector, and signed scalar component.`,
          }),
          children: (0, w.jsx)(f, {
            inputs: [
              u(`angleDeg`, A, a, t, {
                ariaLabel: o,
                ariaValueText: r.formatMessage(
                  {
                    id: `learningBlock.vectorProjection.angleValue`,
                    defaultMessage: `{angle, plural, one {# degree} other {# degrees}}`,
                  },
                  { angle: Math.round(a.angleDeg) },
                ),
              }),
            ],
          }),
        });
      }),
      (M = ({ values: e }) => {
        "use forget";
        let t = x(e),
          r = `\\operatorname{comp}_{\\mathbf b}(\\mathbf a)=6\\cos(${S(t.angleDeg)}^\\circ)=${S(t.scalarComponent)}`;
        return (0, w.jsxs)(l, {
          children: [
            (0, w.jsx)(s, {
              content: `\\mathbf a=\\mathbf p+\\mathbf r,\\qquad \\mathbf r\\perp\\mathbf b`,
              format: `katex`,
            }),
            (0, w.jsx)(s, { content: r, format: `katex` }),
            (0, w.jsx)(s, {
              children:
                t.angleDeg === 0
                  ? (0, w.jsx)(n, {
                      id: `learningBlock.vectorProjection.parallelSameCaption`,
                      defaultMessage: `The vectors point the same way, so the projection equals a`,
                    })
                  : t.angleDeg === 180
                    ? (0, w.jsx)(n, {
                        id: `learningBlock.vectorProjection.parallelOppositeCaption`,
                        defaultMessage: `The vectors point in opposite directions, so the projection points opposite b`,
                      })
                    : t.direction === `same`
                      ? (0, w.jsx)(n, {
                          id: `learningBlock.vectorProjection.sameDirectionCaption`,
                          defaultMessage: `The acute angle gives a positive component, so the projection points with b`,
                        })
                      : t.direction === `opposite`
                        ? (0, w.jsx)(n, {
                            id: `learningBlock.vectorProjection.oppositeDirectionCaption`,
                            defaultMessage: `The obtuse angle gives a negative component, so the projection points opposite b`,
                          })
                        : (0, w.jsx)(n, {
                            id: `learningBlock.vectorProjection.zeroCaption`,
                            defaultMessage: `At a right angle, a has no component along b`,
                          }),
            }),
          ],
        });
      }),
      (N = ({ values: e, presentationMode: n }) => {
        "use forget";
        let r = i(),
          a = x(e),
          { vectorTip: o, projectionTip: s } = a,
          c = Math.abs(o.y) > 0.05,
          l = Math.abs(s.x) > 0.05,
          u = l ? s.x / 2 : 0,
          d = o.x >= 0 ? `right` : `left`,
          f = a.angleDeg < 25 || a.angleDeg > 155 ? `above` : `right`,
          p = S(a.angleDeg),
          h = S(a.scalarComponent),
          _ = r.formatMessage(
            a.direction === `same`
              ? t({
                  id: `learningBlock.vectorProjection.sameDirectionAria`,
                  defaultMessage: `with b`,
                })
              : a.direction === `opposite`
                ? t({
                    id: `learningBlock.vectorProjection.oppositeDirectionAria`,
                    defaultMessage: `opposite b`,
                  })
                : t({
                    id: `learningBlock.vectorProjection.zeroDirectionAria`,
                    defaultMessage: `zero length`,
                  }),
          ),
          v = [
            {
              id: `direction-line`,
              kind: `axis`,
              from: { x: -7, y: 0 },
              to: { x: 7, y: 0 },
              stroke: `var(--text-tertiary)`,
              strokeWidth: 1.2,
              opacity: 0.55,
            },
            {
              id: `b-vector`,
              from: { x: 0, y: 0 },
              to: { x: 4.8, y: 0 },
              stroke: D,
              strokeWidth: 3,
              endMarker: `arrow`,
            },
            ...(l
              ? [
                  {
                    id: `projection-vector`,
                    from: { x: 0, y: 0 },
                    to: s,
                    stroke: E,
                    strokeWidth: 5,
                    opacity: 0.5,
                    endMarker: `arrow`,
                  },
                ]
              : []),
            {
              id: `a-vector`,
              from: { x: 0, y: 0 },
              to: o,
              stroke: T,
              strokeWidth: 3,
              endMarker: `arrow`,
            },
            ...(c
              ? [
                  {
                    id: `remainder`,
                    kind: `guide`,
                    from: s,
                    to: o,
                    stroke: O,
                    strokeWidth: 2,
                    strokeDasharray: `5 4`,
                    opacity: 0.9,
                  },
                  {
                    id: `right-angle-axis`,
                    from: s,
                    to: { x: s.x + 1, y: 0 },
                    stroke: `transparent`,
                    strokeWidth: 0,
                  },
                ]
              : []),
          ],
          y = [
            {
              segmentIds: [`b-vector`, `a-vector`],
              label: `${p}°`,
              variableName: `θ`,
              labelStyle: `derived_pill`,
            },
            ...(c ? [{ segmentIds: [`right-angle-axis`, `remainder`] }] : []),
          ],
          b = [
            {
              x: o.x,
              y: o.y,
              label: `a`,
              labelPosition: f,
              labelStyle: `derived_pill`,
              appearance: k,
            },
            {
              x: 4.8,
              y: 0,
              label: `b`,
              labelPosition: `below`,
              labelStyle: `derived_pill`,
              appearance: k,
            },
            {
              x: s.x,
              y: s.y,
              appearance: {
                fill: E,
                stroke: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                strokeWidth: 2,
                radius: 4,
              },
            },
            {
              x: u,
              y: l ? 0 : -0.15,
              label: `p`,
              labelPosition: `below`,
              labelStyle: `active_pill`,
              appearance: k,
            },
            ...(c
              ? [
                  {
                    x: s.x,
                    y: o.y * 0.72,
                    label: `r`,
                    labelPosition: d,
                    labelStyle: `derived_pill`,
                    appearance: k,
                  },
                ]
              : []),
          ],
          C = r.formatMessage(
            {
              id: `learningBlock.vectorProjection.ariaLabel`,
              defaultMessage: `Vector a makes an angle of {angleCount, plural, one {{angle} degree} other {{angle} degrees}} with vector b. Its signed scalar component along b is {component}. The projection direction is {direction}, and the remainder from the projection point to the tip of a is perpendicular to b.`,
            },
            {
              angleCount: Math.round(a.angleDeg * 10) / 10,
              angle: r.formatNumber(Math.round(a.angleDeg * 10) / 10),
              component: h,
              direction: _,
            },
          );
        return (0, w.jsx)(m, {
          ...g(n),
          className: n === `thumbnail` ? void 0 : `max-h-[270px]`,
          viewport: {
            mode: `bounds`,
            bounds: { xMin: -7, xMax: 7, yMin: -1.5, yMax: 7 },
            paddingUnits: 0.45,
          },
          segments: v,
          angles: y,
          points: b,
          ariaLabel: C,
        });
      }));
  }))();
}
P();
export {
  M as VectorProjectionCaption,
  j as VectorProjectionControls,
  N as VectorProjectionVisualization,
};
//# sourceMappingURL=visualization-d4db88da2992.js.map
