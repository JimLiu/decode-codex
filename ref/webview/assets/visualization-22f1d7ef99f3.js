import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as t,
  Nin as n,
  Oin as r,
  Rin as i,
  Ucn as a,
  cfn as o,
  eln as s,
} from "./app-shared-122c56612a72.js";
import { n as c, s as l } from "./chatgpt_math_blocks-1c0e05f75070.js";
import { a as u, r as d } from "./control-panel-8a714d48e044.js";
import { n as f, t as p } from "./learning-block-katex-c3eca68090f3.js";
import { r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { n as g, t as _ } from "./interactive-chart-a6cd716b321f.js";
import { n as v, t as y } from "./math-block-graph-a434ba164e72.js";
import {
  a as b,
  r as x,
  t as S,
} from "./math-block-graph-thumbnail-6ff2494315d2.js";
import { n as C, r as w } from "./tokenize-math-block-92dba400da42.js";
import { n as T, t as E } from "./null-throws-c7a886463bcb.js";
import {
  a as D,
  c as O,
  d as k,
  i as A,
  n as j,
  r as M,
  s as N,
  t as P,
} from "./model-8a27f8f6715b.js";
var F, I, L, R;
function z() {
  return (z = e(() => {
    (l(),
      a(),
      (F = o()),
      r(),
      m(),
      u(),
      C(),
      f(),
      g(),
      v(),
      b(),
      E(),
      N(),
      (I = s()),
      (L = ({ values: e, setValues: t }) => {
        "use forget";
        let r = k(e);
        return (0, I.jsx)(d, {
          screenReaderContent: (0, I.jsx)(I.Fragment, {
            children: (0, I.jsx)(n, {
              id: `learningBlock.taylorSeriesExpansion.theNSliderIncreasesOrDecreasesThe`,
              defaultMessage: `The n slider increases or decreases the number of Taylor series terms and updates the approximation formula and graph.`,
            }),
          }),
          children: (0, I.jsx)(h, {
            inputs: [
              {
                variable: `n`,
                min: P.min,
                max: P.max,
                step: P.step,
                value: r.n,
                onChange: (e) =>
                  t(
                    { ...r, n: e },
                    c.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (R = ({ content: e, values: n, presentationMode: r, setContent: a }) => {
        "use forget";
        let o = i(),
          s = k(n),
          l = j[s.functionKey],
          u = (0, F.useMemo)(() => D(s.functionKey, s.n), [s.functionKey, s.n]),
          d = (0, F.useMemo)(() => A(s.functionKey, s.n), [s.functionKey, s.n]),
          f = (0, F.useMemo)(
            () => T(w(`y = ${l.actualExpression}`)),
            [l.actualExpression],
          ),
          m = (0, F.useMemo)(() => M(s.functionKey, s.n), [s.functionKey, s.n]),
          h = (0, F.useMemo)(() => T(w(`y = ${m}`)), [m]),
          g = (0, F.useMemo)(
            () => S(f, void 0, l.graphDomain, r),
            [f, l.graphDomain, r],
          ),
          v = (0, F.useMemo)(
            () => (r === `thumbnail` ? S(h, void 0, l.graphDomain, r) : null),
            [h, l.graphDomain, r],
          ),
          b = (0, F.useMemo)(
            () => [
              {
                id: `function`,
                rpn: f,
                stroke: `var(--learning-block-color-primary)`,
                opacity: 0.85,
              },
              {
                id: `approximation`,
                rpn: h,
                stroke: `var(--learning-block-color-companion)`,
                strokeDasharray: `5 3`,
                opacity: 0.95,
              },
            ],
            [f, h],
          );
        if (
          ((0, F.useEffect)(() => {
            r !== `thumbnail` &&
              O(e) !== O(u) &&
              a(u, c.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE);
          }, [e, u, r, a]),
          !g || (r === `thumbnail` && !v))
        )
          return null;
        let C = o.formatMessage(
          {
            id: `learningBlock.taylorSeriesExpansion.visualizationLabel`,
            defaultMessage: `{expression} compared with its Taylor approximation using n equals {n}.`,
          },
          { expression: l.canonicalContent, n: s.n },
        );
        return (0, I.jsxs)(`div`, {
          className: t(
            `flex h-full w-full min-w-0 flex-col overflow-hidden border-s`,
            r === `thumbnail` &&
              `bg-[rgba(0,0,0,0.024)] dark:bg-[rgba(255,255,255,0.04)]`,
          ),
          children: [
            r === `thumbnail`
              ? null
              : (0, I.jsxs)(`div`, {
                  className: `text-token-text-secondary flex items-center gap-4 px-3 pt-3 text-[10px]`,
                  children: [
                    (0, I.jsxs)(`div`, {
                      className: `flex items-center gap-1.5`,
                      children: [
                        (0, I.jsx)(`span`, {
                          className: `h-[2px] w-4 rounded-full bg-[var(--learning-block-color-primary)]`,
                        }),
                        (0, I.jsx)(p, {
                          className: `katex leading-none`,
                          latex: l.canonicalLatex,
                        }),
                      ],
                    }),
                    (0, I.jsxs)(`div`, {
                      className: `flex items-center gap-1.5`,
                      children: [
                        (0, I.jsx)(`span`, {
                          className: `h-[2px] w-4 rounded-full border-t-2 border-dashed border-[var(--learning-block-color-companion)]`,
                        }),
                        (0, I.jsx)(p, {
                          className: `katex leading-none`,
                          latex: d,
                        }),
                      ],
                    }),
                  ],
                }),
            r === `thumbnail`
              ? (0, I.jsx)(y, {
                  ...x(r),
                  viewport: g,
                  series: [
                    {
                      id: `function`,
                      paths: g.paths,
                      rpn: f,
                      stroke: `var(--learning-block-color-primary)`,
                      opacity: 0.85,
                    },
                    {
                      id: `approximation`,
                      paths: v?.paths ?? [],
                      rpn: h,
                      stroke: `var(--learning-block-color-companion)`,
                      strokeDasharray: `5 3`,
                      opacity: 0.95,
                    },
                  ],
                  points: [],
                  showHoverTooltip: !1,
                  ariaLabel: C,
                })
              : (0, I.jsx)(_, {
                  className: `min-h-0 flex-1`,
                  viewport: g,
                  series: b,
                  points: [],
                  showHoverTooltip: !1,
                  ariaLabel: C,
                }),
          ],
        });
      }));
  }))();
}
z();
export {
  L as TaylorSeriesExpansionControls,
  R as TaylorSeriesExpansionVisualization,
};
//# sourceMappingURL=visualization-22f1d7ef99f3.js.map
