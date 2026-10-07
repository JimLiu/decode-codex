import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { n as a, s as o } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as s,
  n as c,
  r as l,
  t as u,
} from "./control-panel-8a714d48e044.js";
import { r as d, t as f } from "./input-selector-group-55b516b8b3e2.js";
import {
  a as p,
  i as m,
  n as h,
  o as g,
  r as _,
  t as v,
} from "./model-2050d7dfdf59.js";
var y, b, x, S, C, w, T, E, D, O, k, A, j;
function M() {
  return (M = e(() => {
    (o(),
      n(),
      s(),
      d(),
      p(),
      (y = i()),
      (b = 360),
      (x = 270),
      (S = 5),
      (C = `40 34 280 204`),
      (w = `fill-token-text-secondary text-[12px] font-semibold`),
      (T = [
        { x: 90, y: 86 },
        { x: 67, y: 112 },
        { x: 101, y: 121 },
        { x: 72, y: 147 },
        { x: 111, y: 154 },
        { x: 89, y: 180 },
        { x: 131, y: 94 },
        { x: 132, y: 184 },
        { x: 53, y: 137 },
        { x: 118, y: 70 },
        { x: 112, y: 205 },
        { x: 53, y: 166 },
      ]),
      (E = [
        { x: 180, y: 78 },
        { x: 165, y: 100 },
        { x: 195, y: 100 },
        { x: 157, y: 128 },
        { x: 180, y: 128 },
        { x: 203, y: 128 },
        { x: 157, y: 156 },
        { x: 180, y: 156 },
        { x: 203, y: 156 },
        { x: 165, y: 184 },
        { x: 195, y: 184 },
        { x: 180, y: 208 },
      ]),
      (D = [
        { x: 270, y: 86 },
        { x: 247, y: 112 },
        { x: 286, y: 121 },
        { x: 248, y: 147 },
        { x: 286, y: 154 },
        { x: 270, y: 180 },
        { x: 228, y: 184 },
        { x: 307, y: 137 },
        { x: 242, y: 70 },
        { x: 248, y: 205 },
        { x: 307, y: 108 },
        { x: 309, y: 166 },
      ]),
      (O = (e, t, n, r) =>
        e
          .slice(0, t)
          .map((e, t) =>
            (0, y.jsx)(
              `circle`,
              { className: n, cx: e.x, cy: e.y, r: S },
              `${r}-${t}`,
            ),
          )),
      (k = ({ values: e }) => {
        "use forget";
        let n = m(g(e));
        return (0, y.jsx)(`div`, {
          className: `min-w-0 overflow-hidden`,
          children: (0, y.jsxs)(u, {
            children: [
              (0, y.jsx)(c, {
                content: `\\lvert A \\cup B \\rvert = ${n.setACount} + ${n.setBCount} - ${n.overlapCount} = ${n.unionCount}`,
                format: `katex`,
              }),
              (0, y.jsx)(c, {
                children: (0, y.jsx)(t, {
                  id: `learningBlock.vennDiagramTwoSetCounting.duplicateCountingExplanation`,
                  defaultMessage: `{overlapCount, plural, =0 {No shared dots are counted in both totals, so subtract 0 once} one {# shared dot is counted in both totals, so subtract it once} other {# shared dots are counted in both totals, so subtract them once}}`,
                  values: { overlapCount: n.overlapCount },
                }),
              }),
            ],
          }),
        });
      }),
      (A = ({ values: e, setValues: n }) => {
        "use forget";
        let r = g(e),
          i = (e) => {
            n(g({ ...r, ...e }), a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE);
          };
        return (0, y.jsx)(`div`, {
          className: `min-w-0 overflow-hidden`,
          children: (0, y.jsx)(l, {
            screenReaderContent: (0, y.jsx)(t, {
              id: `learningBlock.vennDiagramTwoSetCounting.controlsDescription`,
              defaultMessage: `Change either set total or the shared overlap count. The diagram moves dots among the two exclusive regions and the intersection, and the union count subtracts the overlap once.`,
            }),
            children: (0, y.jsx)(f, {
              inputs: [
                {
                  variable: `\\lvert A \\rvert`,
                  variableFormat: `katex`,
                  min: h.min,
                  max: h.max,
                  step: h.step,
                  value: r.setACount,
                  onChange: (e) => {
                    i({ setACount: e });
                  },
                },
                {
                  variable: `\\lvert B \\rvert`,
                  variableFormat: `katex`,
                  min: _.min,
                  max: _.max,
                  step: _.step,
                  value: r.setBCount,
                  onChange: (e) => {
                    i({ setBCount: e });
                  },
                },
                {
                  variable: `\\lvert A \\cap B \\rvert`,
                  variableFormat: `katex`,
                  min: v.min,
                  max: v.max,
                  step: v.step,
                  value: r.overlapCount,
                  onChange: (e) => {
                    i({ overlapCount: e });
                  },
                },
              ],
            }),
          }),
        });
      }),
      (j = ({ values: e, presentationMode: n }) => {
        "use forget";
        let i = r(),
          a = n === `thumbnail`,
          o = g(e),
          s = m(o),
          c = i.formatMessage(
            {
              id: `learningBlock.vennDiagramTwoSetCounting.ariaSummary`,
              defaultMessage: `Two-set Venn diagram. Set A has {setACount, plural, one {# dot} other {# dots}}. Set B has {setBCount, plural, one {# dot} other {# dots}}. {overlapCount, plural, one {# dot is shared} other {# dots are shared}}. The union count is {unionCount}.`,
            },
            s,
          ),
          l = (0, y.jsxs)(`div`, {
            className: `text-token-text-primary relative w-full max-w-[360px] min-w-0`,
            role: `img`,
            "aria-label": c,
            children: [
              (0, y.jsxs)(`svg`, {
                className: a ? `h-full w-full` : `h-auto w-full`,
                viewBox: a ? C : `0 0 ${b} ${x}`,
                children: [
                  (0, y.jsx)(`circle`, {
                    cx: `132`,
                    cy: `136`,
                    r: `92`,
                    fill: `var(--learning-block-color-primary)`,
                    fillOpacity: `0.12`,
                  }),
                  (0, y.jsx)(`circle`, {
                    cx: `228`,
                    cy: `136`,
                    r: `92`,
                    fill: `var(--learning-block-color-companion)`,
                    fillOpacity: `0.1`,
                  }),
                  (0, y.jsx)(`circle`, {
                    cx: `132`,
                    cy: `136`,
                    r: `92`,
                    fill: `none`,
                    stroke: `var(--learning-block-color-primary)`,
                    strokeOpacity: `0.72`,
                    strokeWidth: `2`,
                  }),
                  (0, y.jsx)(`circle`, {
                    cx: `228`,
                    cy: `136`,
                    r: `92`,
                    fill: `none`,
                    stroke: `var(--learning-block-color-companion)`,
                    strokeOpacity: `0.72`,
                    strokeWidth: `2`,
                  }),
                  O(
                    T,
                    s.onlyACount,
                    `fill-[var(--learning-block-color-primary)]`,
                    `only-a`,
                  ),
                  E.slice(0, s.overlapCount).map((e, t) =>
                    (0, y.jsxs)(
                      `g`,
                      {
                        children: [
                          (0, y.jsx)(`path`, {
                            d: `M ${e.x} ${e.y - S} A ${S} ${S} 0 0 0 ${e.x} ${e.y + S} Z`,
                            fill: `var(--learning-block-color-primary)`,
                          }),
                          (0, y.jsx)(`path`, {
                            d: `M ${e.x} ${e.y - S} A ${S} ${S} 0 0 1 ${e.x} ${e.y + S} Z`,
                            fill: `var(--learning-block-color-companion)`,
                          }),
                        ],
                      },
                      `overlap-${t}`,
                    ),
                  ),
                  O(
                    D,
                    s.onlyBCount,
                    `fill-[var(--learning-block-color-companion)]`,
                    `only-b`,
                  ),
                  a
                    ? null
                    : (0, y.jsxs)(y.Fragment, {
                        children: [
                          (0, y.jsx)(`text`, {
                            x: `105`,
                            y: `248`,
                            textAnchor: `middle`,
                            className: w,
                            children: (0, y.jsx)(t, {
                              id: `learningBlock.vennDiagramTwoSetCounting.setATotalLabel`,
                              defaultMessage: `A total: {count}`,
                              values: { count: s.setACount },
                            }),
                          }),
                          (0, y.jsx)(`text`, {
                            x: `180`,
                            y: `248`,
                            textAnchor: `middle`,
                            className: w,
                            children: (0, y.jsx)(t, {
                              id: `learningBlock.vennDiagramTwoSetCounting.sharedCountLabel`,
                              defaultMessage: `shared: {count}`,
                              values: { count: s.overlapCount },
                            }),
                          }),
                          (0, y.jsx)(`text`, {
                            x: `255`,
                            y: `248`,
                            textAnchor: `middle`,
                            className: w,
                            children: (0, y.jsx)(t, {
                              id: `learningBlock.vennDiagramTwoSetCounting.setBTotalLabel`,
                              defaultMessage: `B total: {count}`,
                              values: { count: s.setBCount },
                            }),
                          }),
                        ],
                      }),
                ],
              }),
              a
                ? null
                : (0, y.jsxs)(y.Fragment, {
                    children: [
                      (0, y.jsx)(`span`, {
                        className: `text-token-text-secondary pointer-events-none absolute -translate-x-1/2 text-xs font-semibold`,
                        style: { left: `28.5%`, top: `20%` },
                        children: `A`,
                      }),
                      (0, y.jsx)(`span`, {
                        className: `text-token-text-secondary pointer-events-none absolute -translate-x-1/2 text-xs font-semibold`,
                        style: { left: `71.5%`, top: `20%` },
                        children: `B`,
                      }),
                      s.overlapCount === 0
                        ? (0, y.jsx)(`span`, {
                            className: `text-token-text-secondary pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 text-xs font-semibold`,
                            style: { left: `50%`, top: `48%` },
                            children: `0`,
                          })
                        : null,
                    ],
                  }),
            ],
          });
        return a
          ? (0, y.jsx)(`div`, {
              className: `relative flex h-full w-full items-center justify-center overflow-hidden`,
              children: (0, y.jsx)(`div`, {
                className: `h-[72%] w-[72%]`,
                children: l,
              }),
            })
          : (0, y.jsx)(`div`, {
              className: `flex h-full w-full min-w-0 items-center justify-center overflow-hidden px-2 py-1`,
              children: l,
            });
      }));
  }))();
}
M();
export {
  k as VennDiagramTwoSetCountingCaption,
  A as VennDiagramTwoSetCountingControls,
  j as VennDiagramTwoSetCountingVisualization,
};
//# sourceMappingURL=visualization-23458cd8fd44.js.map
