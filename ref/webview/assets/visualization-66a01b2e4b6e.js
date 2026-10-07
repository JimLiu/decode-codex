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
import { n as f, t as p } from "./learning-block-katex-c3eca68090f3.js";
import { o as m, t as h } from "./input-selector-0899bf1ff342.js";
import {
  a as g,
  i as _,
  n as v,
  o as y,
  r as b,
} from "./model-ec0b6a77f077.js";
var x, S, C, w, T, E, D, O, k, A, j, M, N, P, F, I, L, R, z, B;
function V() {
  return (V = e(() => {
    (s(),
      (x = i()),
      n(),
      c(),
      m(),
      f(),
      g(),
      (S = a()),
      (C = 380),
      (w = 292),
      (T = 354),
      (E = 166),
      (D = 297),
      (O = 144),
      (k = { x: 32, y: 52, width: 316, height: 214, rx: 10 }),
      (A = { cx: 142, cy: 164, r: 76 }),
      (j = { cx: 238, cy: 164, r: 76 }),
      (M = `var(--learning-block-accent-surface)`),
      (N = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (P = [
        { value: 0, label: `A \\cup B` },
        { value: 1, label: `A \\cap B` },
        { value: 2, label: `A \\setminus B` },
        { value: 3, label: `B \\setminus A` },
        { value: 4, label: `A^{c}` },
        { value: 5, label: `B^{c}` },
      ]),
      (F = (e, t) => {
        switch (e) {
          case `union`:
            return t.formatMessage({
              id: `learningBlock.setOperationsVennRegions.unionName`,
              defaultMessage: `A union B`,
            });
          case `intersection`:
            return t.formatMessage({
              id: `learningBlock.setOperationsVennRegions.intersectionName`,
              defaultMessage: `A intersection B`,
            });
          case `a_minus_b`:
            return t.formatMessage({
              id: `learningBlock.setOperationsVennRegions.aMinusBName`,
              defaultMessage: `A minus B`,
            });
          case `b_minus_a`:
            return t.formatMessage({
              id: `learningBlock.setOperationsVennRegions.bMinusAName`,
              defaultMessage: `B minus A`,
            });
          case `a_complement`:
            return t.formatMessage({
              id: `learningBlock.setOperationsVennRegions.aComplementName`,
              defaultMessage: `complement of A in U`,
            });
          case `b_complement`:
            return t.formatMessage({
              id: `learningBlock.setOperationsVennRegions.bComplementName`,
              defaultMessage: `complement of B in U`,
            });
        }
      }),
      (I = (e, t) => {
        switch (e) {
          case `union`:
            return t.formatMessage({
              id: `learningBlock.setOperationsVennRegions.unionExplanation`,
              defaultMessage: `The union selects everything in A or B, including the overlap`,
            });
          case `intersection`:
            return t.formatMessage({
              id: `learningBlock.setOperationsVennRegions.intersectionExplanation`,
              defaultMessage: `The intersection selects only elements shared by A and B`,
            });
          case `a_minus_b`:
            return t.formatMessage({
              id: `learningBlock.setOperationsVennRegions.aMinusBExplanation`,
              defaultMessage: `A minus B keeps the part of A outside B`,
            });
          case `b_minus_a`:
            return t.formatMessage({
              id: `learningBlock.setOperationsVennRegions.bMinusAExplanation`,
              defaultMessage: `B minus A keeps the part of B outside A`,
            });
          case `a_complement`:
            return t.formatMessage({
              id: `learningBlock.setOperationsVennRegions.aComplementExplanation`,
              defaultMessage: `The complement of A selects every element in U that is outside A`,
            });
          case `b_complement`:
            return t.formatMessage({
              id: `learningBlock.setOperationsVennRegions.bComplementExplanation`,
              defaultMessage: `The complement of B selects every element in U that is outside B`,
            });
        }
      }),
      (L = ({ compact: e, labelFor: t, latex: n, x: r, y: i }) =>
        (0, S.jsx)(`div`, {
          "aria-hidden": !0,
          "data-set-label": t,
          className: e
            ? `text-token-text-secondary pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 text-xs`
            : `text-token-text-secondary pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 text-xs font-semibold`,
          style: { left: `${(r / C) * 100}%`, top: `${(i / w) * 100}%` },
          children: (0, S.jsx)(p, { latex: n }),
        })),
      (R = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = _(e);
        return (0, S.jsxs)(d, {
          children: [
            (0, S.jsx)(l, { content: n.resultLatex, format: `katex` }),
            (0, S.jsx)(l, { children: I(n.operation, t) }),
          ],
        });
      }),
      (z = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = y(e),
          s = v.indexOf(a.operation),
          c = i.formatMessage({
            id: `learningBlock.setOperationsVennRegions.operationControl`,
            defaultMessage: `Set operation`,
          });
        return (0, S.jsx)(u, {
          screenReaderContent: (0, S.jsx)(t, {
            id: `learningBlock.setOperationsVennRegions.controlsDescription`,
            defaultMessage: `Choose a set operation. The shaded regions, emphasized elements, and result set update together.`,
          }),
          children: (0, S.jsx)(h, {
            min: 0,
            max: v.length - 1,
            step: 1,
            value: s,
            options: P,
            optionLabelFormat: `katex`,
            sliderStyle: `stepped`,
            ariaLabel: c,
            ariaValueText: F(a.operation, i),
            onChange: (e) => {
              let t = v[e];
              t &&
                n(
                  { operation: t },
                  o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                );
            },
          }),
        });
      }),
      (B = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = _(e),
          a = new Set(i.selectedElements),
          o = `${(0, x.useId)().replaceAll(`:`, ``)}-clip-b`,
          s = F(i.operation, n),
          c = n.formatList(i.selectedElements.map((e) => String(e))),
          l = n.formatMessage(
            {
              id: `learningBlock.setOperationsVennRegions.ariaSummary`,
              defaultMessage: `Two-set Venn diagram for {operation}. The shaded regions contain elements {elements}. Those elements are emphasized and match the result set.`,
            },
            { operation: s, elements: c },
          ),
          u = t === `thumbnail`;
        return (0, S.jsx)(`div`, {
          className: u
            ? `flex w-full items-center justify-center p-2`
            : `learning-block-wide-safe-spacing flex w-full items-center justify-center p-3`,
          style: { height: u ? O : D },
          children: (0, S.jsxs)(`div`, {
            className: `relative max-w-full shrink-0`,
            style: { aspectRatio: `${C} / ${w}`, width: u ? E : T },
            role: `img`,
            "aria-label": l,
            children: [
              (0, S.jsxs)(`svg`, {
                "aria-hidden": !0,
                className: `absolute inset-0 h-full w-full`,
                viewBox: `0 0 ${C} ${w}`,
                children: [
                  (0, S.jsx)(`defs`, {
                    children: (0, S.jsx)(`clipPath`, {
                      id: o,
                      children: (0, S.jsx)(`circle`, { ...j }),
                    }),
                  }),
                  (0, S.jsx)(`rect`, {
                    "data-universe-boundary": !0,
                    ...k,
                    fill: N,
                    stroke: `var(--border-light)`,
                    strokeWidth: `2`,
                  }),
                  i.operation === `union`
                    ? (0, S.jsxs)(S.Fragment, {
                        children: [
                          (0, S.jsx)(`circle`, { ...A, fill: M }),
                          (0, S.jsx)(`circle`, { ...j, fill: M }),
                        ],
                      })
                    : null,
                  i.operation === `intersection`
                    ? (0, S.jsx)(`circle`, {
                        ...A,
                        clipPath: `url(#${o})`,
                        fill: M,
                      })
                    : null,
                  i.operation === `a_minus_b`
                    ? (0, S.jsxs)(S.Fragment, {
                        children: [
                          (0, S.jsx)(`circle`, { ...A, fill: M }),
                          (0, S.jsx)(`circle`, { ...j, fill: N }),
                        ],
                      })
                    : null,
                  i.operation === `b_minus_a`
                    ? (0, S.jsxs)(S.Fragment, {
                        children: [
                          (0, S.jsx)(`circle`, { ...j, fill: M }),
                          (0, S.jsx)(`circle`, { ...A, fill: N }),
                        ],
                      })
                    : null,
                  i.operation === `a_complement`
                    ? (0, S.jsxs)(S.Fragment, {
                        children: [
                          (0, S.jsx)(`rect`, { ...k, fill: M }),
                          (0, S.jsx)(`circle`, { ...A, fill: N }),
                        ],
                      })
                    : null,
                  i.operation === `b_complement`
                    ? (0, S.jsxs)(S.Fragment, {
                        children: [
                          (0, S.jsx)(`rect`, { ...k, fill: M }),
                          (0, S.jsx)(`circle`, { ...j, fill: N }),
                        ],
                      })
                    : null,
                  (0, S.jsx)(`circle`, {
                    "data-set-boundary": `A`,
                    ...A,
                    fill: `none`,
                    stroke: `var(--learning-block-color-primary)`,
                    strokeWidth: `2.5`,
                  }),
                  (0, S.jsx)(`circle`, {
                    "data-set-boundary": `B`,
                    ...j,
                    fill: `none`,
                    stroke: `var(--learning-block-color-companion)`,
                    strokeWidth: `2.5`,
                  }),
                ],
              }),
              (0, S.jsx)(L, {
                compact: u,
                labelFor: `U`,
                latex: `U`,
                x: 42,
                y: 33,
              }),
              (0, S.jsx)(L, {
                compact: u,
                labelFor: `A`,
                latex: `A`,
                x: 142,
                y: 71,
              }),
              (0, S.jsx)(L, {
                compact: u,
                labelFor: `B`,
                latex: `B`,
                x: 238,
                y: 71,
              }),
              b
                .filter((e) => !u || a.has(e.value))
                .map((e) => {
                  let t = a.has(e.value);
                  return (0, S.jsx)(
                    `span`,
                    {
                      "aria-hidden": !0,
                      className: t
                        ? u
                          ? `text-token-text-primary absolute flex size-5 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[var(--learning-block-accent)] bg-[var(--learning-block-accent-surface)] text-xs font-semibold`
                          : `text-token-text-primary absolute flex size-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[var(--learning-block-accent)] bg-[var(--learning-block-accent-surface)] text-xs font-semibold`
                        : u
                          ? `text-token-text-secondary absolute flex size-5 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--border-light)] bg-[var(--learning-block-visualization-surface,var(--bg-primary))] text-xs`
                          : `text-token-text-secondary absolute flex size-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--border-light)] bg-[var(--learning-block-visualization-surface,var(--bg-primary))] text-xs`,
                      style: {
                        left: `${(e.x / C) * 100}%`,
                        top: `${(e.y / w) * 100}%`,
                      },
                      children: e.value,
                    },
                    e.value,
                  );
                }),
            ],
          }),
        });
      }));
  }))();
}
V();
export {
  R as SetOperationsVennRegionsCaption,
  z as SetOperationsVennRegionsControls,
  B as SetOperationsVennRegionsVisualization,
};
//# sourceMappingURL=visualization-66a01b2e4b6e.js.map
