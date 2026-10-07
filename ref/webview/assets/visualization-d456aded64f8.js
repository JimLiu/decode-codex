import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Nin as n,
  Oin as r,
  Rin as i,
  cfn as a,
  eln as o,
} from "./app-shared-122c56612a72.js";
import {
  n as s,
  t as c,
} from "./use-learning-block-time-state-f74d8abc1740.js";
import { i as l, n as u } from "./visualization-animations-af8398eaaec2.js";
import { n as d, s as f } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as p,
  n as m,
  r as h,
  t as g,
} from "./control-panel-8a714d48e044.js";
import { r as _, t as v } from "./input-selector-group-55b516b8b3e2.js";
import { n as y, r as b, t as x } from "./button-a9047f567576.js";
import { n as S, t as C } from "./multivariable-scene-91f13d9a2cdf.js";
import { a as w, i as T, n as E, r as D } from "./model-b86e7b9561e2.js";
var O, k, A, j, M, N, P, F, I, L, R, z, B, V;
function H() {
  return (H = e(() => {
    (f(),
      (O = a()),
      r(),
      b(),
      p(),
      _(),
      S(),
      c(),
      u(),
      T(),
      (k = o()),
      (A = `var(--learning-block-color-secondary)`),
      (j = `var(--learning-block-color-primary)`),
      (M = 1.25),
      (N = t({
        rankSelector: {
          id: `learningBlock.nullSpace.rankSelector`,
          defaultMessage: `Matrix rank`,
        },
        rankOption: {
          id: `learningBlock.nullSpace.rankOption`,
          defaultMessage: `Rank {rank}`,
        },
        transform: {
          id: `learningBlock.nullSpace.transform`,
          defaultMessage: `Transform`,
        },
        reset: { id: `learningBlock.nullSpace.reset`, defaultMessage: `Reset` },
        actionGroup: {
          id: `learningBlock.nullSpace.actionGroup`,
          defaultMessage: `Matrix transformation`,
        },
        nullSpaceLegend: {
          id: `learningBlock.nullSpace.nullSpaceLegend`,
          defaultMessage: `Null space`,
        },
        columnSpaceLegend: {
          id: `learningBlock.nullSpace.columnSpaceLegend`,
          defaultMessage: `Column space`,
        },
        plane: { id: `learningBlock.nullSpace.plane`, defaultMessage: `plane` },
        line: { id: `learningBlock.nullSpace.line`, defaultMessage: `line` },
        space: {
          id: `learningBlock.nullSpace.space`,
          defaultMessage: `three-dimensional space`,
        },
        origin: {
          id: `learningBlock.nullSpace.origin`,
          defaultMessage: `origin only`,
        },
        visualization: {
          id: `learningBlock.nullSpace.visualization`,
          defaultMessage: `Rank {rank}, nullity {nullity}; their sum is {dimension}. The null space is a {nullSpace}, and the column space is a {columnSpace}. Every null-space vector maps to the origin.`,
        },
        collapsedVisualization: {
          id: `learningBlock.nullSpace.collapsedVisualization`,
          defaultMessage: `Rank {rank}, nullity {nullity}; their sum is {dimension}. The null space has collapsed to the origin, and every other input lies in the {columnSpace} column space.`,
        },
      })),
      (P = (e, t) =>
        e.formatNumber(Object.is(t, -0) ? 0 : t, {
          maximumFractionDigits: 0,
          useGrouping: !1,
        })),
      (F = (e, t) =>
        `\\begin{bmatrix}${P(e, t.x)}\\\\${P(e, t.y)}\\\\${P(e, t.z)}\\end{bmatrix}`),
      (I = (e, t) =>
        `\\begin{bmatrix}${t.map((t) => t.map((t) => P(e, t)).join(`&`)).join(`\\\\`)}\\end{bmatrix}`),
      (L = (e, t) =>
        t.length === 0
          ? `\\{\\mathbf{0}\\}`
          : `\\operatorname{span}\\left\\{${t.map((t) => F(e, t)).join(`,`)}\\right\\}`),
      (R = ({ values: e }) => {
        let t = i(),
          n = E(e),
          r = `A=${I(t, n.matrix)},`,
          a = `\\operatorname{Null}(A)=` + L(t, n.nullBasis);
        return (0, k.jsx)(g, {
          reserveLines: 1,
          children: (0, k.jsxs)(`div`, {
            className: `flex max-w-full flex-wrap items-center justify-center gap-x-2 gap-y-1`,
            children: [
              (0, k.jsx)(`div`, {
                className: `shrink-0`,
                children: (0, k.jsx)(m, { content: r, format: `katex` }),
              }),
              (0, k.jsx)(`div`, {
                className: `shrink-0`,
                children: (0, k.jsx)(m, { content: a, format: `katex` }),
              }),
            ],
          }),
        });
      }),
      (z = ({ values: e, setValues: t }) => {
        let r = i(),
          a = w(e);
        return (0, k.jsxs)(h, {
          screenReaderContent: (0, k.jsx)(n, {
            id: `learningBlock.nullSpace.controlsDescription`,
            defaultMessage: `Choose matrix rank one, two, or three. Transform the input space to send every null-space vector to the origin while other inputs move into the column space.`,
          }),
          children: [
            (0, k.jsx)(v, {
              inputs: [
                {
                  min: 1,
                  max: 3,
                  step: 1,
                  value: a.rank,
                  ariaLabel: r.formatMessage(N.rankSelector),
                  options: [1, 2, 3].map((e) => ({
                    value: e,
                    label: r.formatMessage(N.rankOption, { rank: P(r, e) }),
                  })),
                  onChange: (e) =>
                    t(
                      { ...a, rank: e, collapseVersion: 0, isCollapsed: !1 },
                      d.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    ),
                },
              ],
            }),
            (0, k.jsx)(y, {
              "aria-label": r.formatMessage(N.actionGroup),
              children: (0, k.jsx)(x, {
                onClick: () =>
                  t(
                    {
                      ...a,
                      collapseVersion: a.collapseVersion + 1,
                      isCollapsed: !a.isCollapsed,
                    },
                    d.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
                children: r.formatMessage(
                  a.isCollapsed ? N.reset : N.transform,
                ),
              }),
            }),
          ],
        });
      }),
      (B = ({ values: e, presentationMode: t }) => {
        let r = i(),
          a = w(e),
          o = E(a),
          c = t === `thumbnail`,
          u = l(),
          d = a.isCollapsed && !c && u,
          f = s({
            durationSeconds: M,
            timeStepSeconds: 0.05,
            enabled: d,
            autoplay: d,
            loop: !1,
          });
        (0, O.useEffect)(() => {
          d && f.restart();
        }, [a.collapseVersion, d, f.restart]);
        let p = c ? 0 : a.isCollapsed ? (u ? f.progress : 1) : 0,
          m = D(o, p),
          h = r.formatMessage(N[o.nullSpaceShape]),
          g = r.formatMessage(N[o.columnSpaceShape]),
          _ = r.formatMessage(
            a.isCollapsed && p >= 1
              ? N.collapsedVisualization
              : N.visualization,
            {
              rank: P(r, o.rank),
              nullity: P(r, o.nullity),
              dimension: P(r, o.rank + o.nullity),
              nullSpace: h,
              columnSpace: g,
            },
          );
        return (0, k.jsxs)(`div`, {
          ref: f.containerRef,
          className: c ? `relative h-full w-full` : `relative w-full`,
          children: [
            (0, k.jsx)(C, { scene: m, ariaLabel: _, presentationMode: t }),
            c
              ? null
              : (0, k.jsxs)(`div`, {
                  "aria-hidden": `true`,
                  className: `pointer-events-none absolute start-3 top-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs`,
                  children: [
                    (0, k.jsxs)(`span`, {
                      className: `flex items-center gap-1.5`,
                      children: [
                        (0, k.jsx)(`span`, {
                          className: `size-2 rounded-full`,
                          style: { backgroundColor: A },
                        }),
                        (0, k.jsx)(n, { ...N.nullSpaceLegend }),
                      ],
                    }),
                    (0, k.jsxs)(`span`, {
                      className: `flex items-center gap-1.5`,
                      children: [
                        (0, k.jsx)(`span`, {
                          className: `size-2 rounded-full`,
                          style: { backgroundColor: j },
                        }),
                        (0, k.jsx)(n, { ...N.columnSpaceLegend }),
                      ],
                    }),
                  ],
                }),
          ],
        });
      }),
      (V = ({ values: e, presentationMode: t }) => {
        let n = w(e);
        return (0, k.jsx)(B, { values: n, presentationMode: t });
      }));
  }))();
}
H();
export {
  R as NullSpaceCaption,
  z as NullSpaceControls,
  V as NullSpaceVisualization,
};
//# sourceMappingURL=visualization-d456aded64f8.js.map
