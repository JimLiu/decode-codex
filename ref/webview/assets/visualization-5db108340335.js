import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { n as a, s as o } from "./chatgpt_math_blocks-1c0e05f75070.js";
import { a as s, r as c } from "./control-panel-8a714d48e044.js";
import { n as l, t as u } from "./learning-block-katex-c3eca68090f3.js";
import { r as d, t as f } from "./input-selector-group-55b516b8b3e2.js";
import {
  a as p,
  n as m,
  o as h,
  r as g,
  t as _,
} from "./model-4dfc962979f9.js";
var v, y, b, x, S, C, w, T, E, D, O, k;
function A() {
  return (A = e(() => {
    (o(),
      n(),
      s(),
      d(),
      l(),
      g(),
      (v = i()),
      (y = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (b = `
.learning-block-color-scope:has([data-integration-by-parts-visualization]) .katex {
  direction: ltr;
  unicode-bidi: isolate;
}
`),
      (x = [
        `d(uv)=u\\,dv+v\\,du`,
        `d(uv)-v\\,du=u\\,dv`,
        `\\int\\left(d(uv)-v\\,du\\right)=\\int u\\,dv`,
        `\\int d(uv)-\\int v\\,du=\\int u\\,dv`,
        `uv-\\int v\\,du=\\int u\\,dv`,
      ]),
      (S = [
        `d(uv)=u\\,dv+v\\,du`,
        `\\begin{aligned}d(uv)-v\\,du\\\\={}&u\\,dv\\end{aligned}`,
        `\\begin{aligned}\\int(d(uv)-v\\,du)\\\\={}&\\int u\\,dv\\end{aligned}`,
        `\\begin{aligned}\\int d(uv)-\\int v\\,du\\\\={}&\\int u\\,dv\\end{aligned}`,
        `\\begin{aligned}uv-\\int v\\,du\\\\={}&\\int u\\,dv\\end{aligned}`,
      ]),
      (C = [
        `product-rule`,
        `subtract-v-du`,
        `integrate-both-sides`,
        `split-integrals`,
        `finish-rule`,
      ]),
      (w = (e) => String(p(e) + 1)),
      (T = (e) => Number.parseFloat(e) - 1),
      (E = () => {
        let e = r();
        return [
          {
            label: e.formatMessage({
              id: `learningBlock.integrationByParts.stageProductRule`,
              defaultMessage: `Product rule`,
            }),
            title: e.formatMessage({
              id: `learningBlock.integrationByParts.titleProductRule`,
              defaultMessage: `Product rule for derivatives`,
            }),
          },
          {
            label: e.formatMessage({
              id: `learningBlock.integrationByParts.stageSubtract`,
              defaultMessage: `Subtract v du`,
            }),
            title: e.formatMessage({
              id: `learningBlock.integrationByParts.titleSubtract`,
              defaultMessage: `Subtract v du from both sides`,
            }),
          },
          {
            label: e.formatMessage({
              id: `learningBlock.integrationByParts.stageIntegrate`,
              defaultMessage: `Integrate`,
            }),
            title: e.formatMessage({
              id: `learningBlock.integrationByParts.titleIntegrate`,
              defaultMessage: `Take the integral of both sides`,
            }),
          },
          {
            label: e.formatMessage({
              id: `learningBlock.integrationByParts.stageSplit`,
              defaultMessage: `Split integrals`,
            }),
            title: e.formatMessage({
              id: `learningBlock.integrationByParts.titleSplit`,
              defaultMessage: `Split up the integrals`,
            }),
          },
          {
            label: e.formatMessage({
              id: `learningBlock.integrationByParts.stageFinish`,
              defaultMessage: `Finish`,
            }),
            title: e.formatMessage({
              id: `learningBlock.integrationByParts.titleFinish`,
              defaultMessage: `Simplify`,
            }),
          },
        ];
      }),
      (D = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = E(),
          { stage: s } = h(e),
          l = i.formatMessage({
            id: `learningBlock.integrationByParts.stageControlLabel`,
            defaultMessage: `Proof step`,
          }),
          u = i.formatMessage(
            {
              id: `learningBlock.integrationByParts.stageControlValue`,
              defaultMessage: `Step {current} of {total}: {label}`,
            },
            { current: s + 1, total: _, label: o[s].label },
          );
        return (0, v.jsx)(c, {
          screenReaderContent: (0, v.jsx)(t, {
            id: `learningBlock.integrationByParts.controlsDescription`,
            defaultMessage: `Use the proof-step slider to move through the text proof of integration by parts.`,
          }),
          children: (0, v.jsx)(f, {
            inputs: [
              {
                ariaLabel: l,
                ariaValueText: u,
                min: m.min,
                max: m.max,
                step: m.step,
                value: s,
                displayValue: s,
                sliderStyle: `stepped`,
                formatValueForInput: w,
                parseInputValue: T,
                onChange: (t) =>
                  n(
                    { ...e, stage: p(t) },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (O = () => {
        "use forget";
        return null;
      }),
      (k = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = E(),
          { stage: a } = h(e),
          o = t === `thumbnail`,
          s = i[a],
          c = n.formatMessage(
            {
              id: `learningBlock.integrationByParts.visualizationDescription`,
              defaultMessage: `Integration by parts text proof with five equations in order: d of u v equals u d v plus v d u; d of u v minus v d u equals u d v; the integral of d of u v minus v d u equals the integral of u d v; the integral of d of u v minus the integral of v d u equals the integral of u d v; and u v minus the integral of v d u equals the integral of u d v. Current focus is step {current} of {total}: {title}.`,
            },
            { current: a + 1, total: _, title: s.title },
          );
        return (0, v.jsxs)(`div`, {
          "data-integration-by-parts-visualization": !0,
          "data-ibp-stage": a,
          "data-ibp-compact": o ? `true` : void 0,
          className: `text-token-text-primary flex h-full w-full items-center justify-center p-6`,
          role: `img`,
          "aria-label": c,
          children: [
            (0, v.jsx)(`style`, { children: b }),
            o
              ? (0, v.jsx)(`div`, {
                  className: `flex max-h-[360px] w-full max-w-[560px] min-w-0`,
                  children: (0, v.jsxs)(`section`, {
                    "data-ibp-text-step": !0,
                    "data-ibp-formula": C[a],
                    "data-formula": x[a],
                    className: `flex min-h-[170px] w-full min-w-0 flex-col items-center p-4 text-center`,
                    style: { background: y },
                    children: [
                      (0, v.jsx)(`div`, {
                        className: `text-token-text-secondary w-full text-center text-xs font-semibold uppercase`,
                        children: s.title,
                      }),
                      (0, v.jsx)(`div`, {
                        className: `flex w-full min-w-0 flex-1 items-center justify-center overflow-x-auto py-3 [&_.katex]:text-[1.45em] max-[520px]:[&_.katex]:text-[1.12em]`,
                        children: (0, v.jsx)(u, { latex: x[a] }),
                      }),
                    ],
                  }),
                })
              : (0, v.jsx)(`section`, {
                  "data-ibp-step-list": !0,
                  className: `flex w-full max-w-[620px] min-w-0 flex-col gap-1`,
                  style: { background: y },
                  children: x.map((e, t) => {
                    let n = t === a;
                    return (0, v.jsxs)(
                      `div`,
                      {
                        "data-ibp-text-step": !0,
                        "data-ibp-formula": C[t],
                        "data-formula": e,
                        "data-ibp-active": n ? `true` : void 0,
                        "aria-current": n ? `step` : void 0,
                        className: [
                          `flex min-w-0 items-center gap-3 rounded-md px-3 py-1.5 max-[520px]:gap-2 max-[520px]:px-2`,
                          n ? `bg-token-main-surface-secondary` : ``,
                        ].join(` `),
                        children: [
                          (0, v.jsx)(`div`, {
                            className: [
                              `flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold`,
                              n
                                ? `border-token-border-heavy text-token-text-primary border`
                                : `text-token-text-secondary`,
                            ].join(` `),
                            "aria-hidden": `true`,
                            children: t + 1,
                          }),
                          (0, v.jsxs)(`div`, {
                            className: `flex min-w-0 flex-1 flex-col items-start`,
                            children: [
                              n
                                ? (0, v.jsx)(`div`, {
                                    className: `text-token-text-secondary text-xs font-semibold uppercase`,
                                    children: i[t].title,
                                  })
                                : null,
                              (0, v.jsx)(`div`, {
                                className: `w-full min-w-0 overflow-x-auto py-0.5 max-[520px]:hidden [&_.katex]:text-[1.08em]`,
                                children: (0, v.jsx)(u, { latex: e }),
                              }),
                              (0, v.jsx)(`div`, {
                                className: `hidden w-full min-w-0 py-0.5 max-[520px]:block max-[520px]:[&_.katex]:text-[0.82em]`,
                                children: (0, v.jsx)(u, { latex: S[t] }),
                              }),
                            ],
                          }),
                        ],
                      },
                      C[t],
                    );
                  }),
                }),
          ],
        });
      }));
  }))();
}
A();
export {
  O as IntegrationByPartsCaption,
  D as IntegrationByPartsControls,
  k as IntegrationByPartsVisualization,
};
//# sourceMappingURL=visualization-5db108340335.js.map
