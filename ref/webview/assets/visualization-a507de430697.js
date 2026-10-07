import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Hcn as n,
  Nin as r,
  Oin as i,
  Rin as a,
  Ucn as o,
  eln as s,
} from "./app-shared-122c56612a72.js";
import { n as c, s as l } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as u,
  n as d,
  r as f,
  t as p,
} from "./control-panel-8a714d48e044.js";
import { n as m, t as h } from "./learning-block-katex-c3eca68090f3.js";
import { r as g, t as _ } from "./input-selector-group-55b516b8b3e2.js";
import { n as v, t as y } from "./learning-block-path-6cee608f096f.js";
var b;
function x() {
  return (x = e(() => {
    b = (e) => {
      let t = Number.isFinite(e.stage) ? Math.round(e.stage) : 1;
      return { stage: Math.max(0, Math.min(2, t)) };
    };
  }))();
}
var S, C, w, T, E, D, O, k;
function A() {
  return (A = e(() => {
    (l(),
      o(),
      i(),
      u(),
      g(),
      m(),
      v(),
      x(),
      (S = s()),
      (C = t({
        reactants: {
          id: `learningBlock.redoxElectronTransfer.stageReactants`,
          defaultMessage: `Reactants`,
        },
        transfer: {
          id: `learningBlock.redoxElectronTransfer.stageTransfer`,
          defaultMessage: `Electron transfer`,
        },
        products: {
          id: `learningBlock.redoxElectronTransfer.stageProducts`,
          defaultMessage: `Products`,
        },
      })),
      (w = (e) => (e === 0 ? C.reactants : e === 2 ? C.products : C.transfer)),
      (T = ({ values: e, setValues: t }) => {
        "use forget";
        let n = a(),
          { stage: i } = b(e);
        return (0, S.jsx)(f, {
          screenReaderContent: (0, S.jsx)(r, {
            id: `learningBlock.redoxElectronTransfer.controlsDescription`,
            defaultMessage: `Move through reactants, electron transfer, and products to follow the same two electrons from zinc to copper.`,
          }),
          children: (0, S.jsx)(_, {
            inputs: [
              {
                min: 0,
                max: 2,
                step: 1,
                value: i,
                sliderStyle: `stepped`,
                showValueInput: !1,
                ariaLabel: n.formatMessage({
                  id: `learningBlock.redoxElectronTransfer.stageControl`,
                  defaultMessage: `Reaction stage`,
                }),
                ariaValueText: n.formatMessage(w(i)),
                onChange: (e) =>
                  t(
                    (t) => ({ ...t, stage: e }),
                    c.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (E = ({ kind: e, active: t }) =>
        (0, S.jsxs)(`div`, {
          className: n(
            `absolute inset-x-0 z-10 flex flex-wrap items-center justify-center gap-x-1 text-center text-xs font-semibold`,
            t ? `text-token-text-primary` : `text-token-text-secondary`,
          ),
          style: e === `oxidation` ? { top: 0 } : { top: 156 },
          children: [
            (0, S.jsx)(`span`, {
              children:
                e === `oxidation`
                  ? (0, S.jsx)(r, {
                      id: `learningBlock.redoxElectronTransfer.oxidation`,
                      defaultMessage: `Oxidation · loses`,
                    })
                  : (0, S.jsx)(r, {
                      id: `learningBlock.redoxElectronTransfer.reduction`,
                      defaultMessage: `Reduction · gains`,
                    }),
            }),
            (0, S.jsx)(h, { latex: `2e^-` }),
          ],
        })),
      (D = ({ latex: e, emphasized: t }) =>
        (0, S.jsx)(h, {
          latex: e,
          className: n(
            `transition-opacity duration-200`,
            t ? `opacity-100` : `opacity-70`,
          ),
        })),
      (O = ({ values: e, presentationMode: t = `standard` }) => {
        "use forget";
        let n = a(),
          { stage: i } = b(e),
          o = t === `thumbnail`,
          s = i !== 2,
          c = i !== 0,
          l = i === 1,
          u = `var(--learning-block-color-primary)`,
          d = `var(--learning-block-color-secondary)`,
          f = `var(--learning-block-accent, var(--learning-block-color-primary))`;
        return o
          ? (0, S.jsx)(`div`, {
              role: `img`,
              "aria-label": n.formatMessage(
                {
                  id: `learningBlock.redoxElectronTransfer.thumbnailDescription`,
                  defaultMessage: `{stage}. Zinc loses two electrons and copper two plus gains them.`,
                },
                { stage: n.formatMessage(w(i)) },
              ),
              className: `text-token-text-primary relative h-20 w-20`,
              children: (0, S.jsxs)(`svg`, {
                "aria-hidden": `true`,
                className: `absolute inset-0 h-20 w-20`,
                viewBox: `0 0 80 80`,
                children: [
                  (0, S.jsx)(y, {
                    points: [
                      { x: 13, y: 40 },
                      { x: 67, y: 40 },
                    ],
                    endTangent: {
                      from: { x: 57, y: 40 },
                      to: { x: 67, y: 40 },
                    },
                    color: f,
                    strokeWidth: 2.5,
                    variant: `roundedArrowAccent`,
                  }),
                  (0, S.jsx)(`circle`, {
                    cx: `35`,
                    cy: `40`,
                    r: `2.5`,
                    fill: f,
                  }),
                  (0, S.jsx)(`circle`, {
                    cx: `43`,
                    cy: `40`,
                    r: `2.5`,
                    fill: f,
                  }),
                  (0, S.jsx)(`circle`, {
                    cx: `13`,
                    cy: `12`,
                    r: `3.5`,
                    fill: u,
                  }),
                  (0, S.jsx)(`circle`, {
                    cx: `21`,
                    cy: `12`,
                    r: `3.5`,
                    fill: u,
                  }),
                  (0, S.jsx)(`circle`, {
                    cx: `17`,
                    cy: `20`,
                    r: `3.5`,
                    fill: u,
                  }),
                  (0, S.jsx)(`circle`, {
                    cx: `61`,
                    cy: `16`,
                    r: `10`,
                    fill: `none`,
                    stroke: d,
                    strokeWidth: `2`,
                  }),
                  (0, S.jsx)(y, {
                    path: `M 56 16 L 60 16 M 58 14 L 58 18 M 62 16 L 66 16 M 64 14 L 64 18`,
                    color: d,
                    strokeWidth: 1.5,
                  }),
                  (0, S.jsx)(`circle`, {
                    cx: `17`,
                    cy: `64`,
                    r: `10`,
                    fill: `none`,
                    stroke: u,
                    strokeWidth: `2`,
                  }),
                  (0, S.jsx)(y, {
                    path: `M 12 64 L 16 64 M 14 62 L 14 66 M 18 64 L 22 64 M 20 62 L 20 66`,
                    color: u,
                    strokeWidth: 1.5,
                  }),
                  (0, S.jsx)(`circle`, {
                    cx: `57`,
                    cy: `60`,
                    r: `3.5`,
                    fill: d,
                  }),
                  (0, S.jsx)(`circle`, {
                    cx: `65`,
                    cy: `60`,
                    r: `3.5`,
                    fill: d,
                  }),
                  (0, S.jsx)(`circle`, {
                    cx: `61`,
                    cy: `68`,
                    r: `3.5`,
                    fill: d,
                  }),
                ],
              }),
            })
          : (0, S.jsx)(`div`, {
              role: `img`,
              "aria-label": n.formatMessage(
                {
                  id: `learningBlock.redoxElectronTransfer.visualDescription`,
                  defaultMessage: `{stage}. Zinc goes from oxidation state zero to plus two and loses two electrons; copper two plus goes to copper and gains the same two electrons.`,
                },
                { stage: n.formatMessage(w(i)) },
              ),
              className: `text-token-text-primary flex h-[286px] w-full items-center justify-center px-6 pb-6`,
              style: { height: 286 },
              children: (0, S.jsxs)(`div`, {
                className: `relative h-full w-full max-w-[680px]`,
                style: { maxWidth: 680 },
                children: [
                  (0, S.jsxs)(`svg`, {
                    "aria-hidden": `true`,
                    className: `absolute inset-x-0 top-0 h-[182px] w-full`,
                    style: { height: 182 },
                    viewBox: `0 0 720 182`,
                    preserveAspectRatio: `none`,
                    children: [
                      (0, S.jsx)(y, {
                        points: [
                          { x: 102, y: 104 },
                          { x: 102, y: 34 },
                          { x: 508, y: 34 },
                          { x: 508, y: 92 },
                        ],
                        endTangent: {
                          from: { x: 508, y: 74 },
                          to: { x: 508, y: 92 },
                        },
                        color: u,
                        strokeWidth: l ? 3 : 2.2,
                        opacity: i === 0 ? 0.68 : 1,
                        variant: `roundedArrowAccent`,
                      }),
                      (0, S.jsx)(y, {
                        points: [
                          { x: 238, y: 112 },
                          { x: 238, y: 144 },
                          { x: 620, y: 144 },
                          { x: 620, y: 116 },
                        ],
                        endTangent: {
                          from: { x: 620, y: 132 },
                          to: { x: 620, y: 116 },
                        },
                        color: d,
                        strokeWidth: l ? 3 : 2.2,
                        opacity: i === 0 ? 0.68 : 1,
                        variant: `roundedArrowAccent`,
                      }),
                      l
                        ? (0, S.jsxs)(S.Fragment, {
                            children: [
                              (0, S.jsx)(y, {
                                points: [
                                  { x: 124, y: 76 },
                                  { x: 216, y: 76 },
                                ],
                                endTangent: {
                                  from: { x: 198, y: 76 },
                                  to: { x: 216, y: 76 },
                                },
                                color: f,
                                strokeWidth: 2.5,
                                variant: `roundedArrowAccent`,
                              }),
                              (0, S.jsx)(`circle`, {
                                cx: `162`,
                                cy: `76`,
                                r: `4.5`,
                                fill: f,
                              }),
                              (0, S.jsx)(`circle`, {
                                cx: `180`,
                                cy: `76`,
                                r: `4.5`,
                                fill: f,
                              }),
                            ],
                          })
                        : null,
                    ],
                  }),
                  (0, S.jsx)(E, { kind: `oxidation`, active: i !== 0 }),
                  (0, S.jsx)(E, { kind: `reduction`, active: i !== 0 }),
                  (0, S.jsxs)(`div`, {
                    className: `absolute inset-x-0 z-10 flex items-center justify-center gap-x-1 text-center text-xs whitespace-nowrap sm:gap-x-2 sm:text-lg`,
                    style: { top: 96 },
                    children: [
                      (0, S.jsx)(D, {
                        latex: `\\mathrm{Zn(s)}`,
                        emphasized: s,
                      }),
                      (0, S.jsx)(`span`, {
                        className: `text-token-text-secondary text-xs`,
                        children: `+`,
                      }),
                      (0, S.jsx)(D, {
                        latex: `\\mathrm{Cu^{2+}(aq)}`,
                        emphasized: s,
                      }),
                      (0, S.jsx)(h, {
                        latex: `\\longrightarrow`,
                        className: `text-token-text-primary px-1`,
                      }),
                      (0, S.jsx)(D, {
                        latex: `\\mathrm{Zn^{2+}(aq)}`,
                        emphasized: c,
                      }),
                      (0, S.jsx)(`span`, {
                        className: `text-token-text-secondary text-xs`,
                        children: `+`,
                      }),
                      (0, S.jsx)(D, {
                        latex: `\\mathrm{Cu(s)}`,
                        emphasized: c,
                      }),
                    ],
                  }),
                  (0, S.jsxs)(`div`, {
                    className: `absolute inset-x-0 bottom-0 grid grid-cols-1 gap-y-0.5 text-center`,
                    children: [
                      (0, S.jsxs)(`div`, {
                        className: `flex items-center justify-center gap-x-2 text-xs`,
                        children: [
                          (0, S.jsx)(`span`, {
                            className: `text-token-text-secondary font-semibold`,
                            children: (0, S.jsx)(r, {
                              id: `learningBlock.redoxElectronTransfer.oxidationHalf`,
                              defaultMessage: `Oxidation`,
                            }),
                          }),
                          (0, S.jsx)(h, {
                            latex:
                              i === 2
                                ? `\\mathrm{Zn \\rightarrow Zn^{2+} + \\cancel{2e^-}}`
                                : `\\mathrm{Zn \\rightarrow Zn^{2+} + 2e^-}`,
                          }),
                        ],
                      }),
                      (0, S.jsxs)(`div`, {
                        className: `flex items-center justify-center gap-x-2 text-xs`,
                        children: [
                          (0, S.jsx)(`span`, {
                            className: `text-token-text-secondary font-semibold`,
                            children: (0, S.jsx)(r, {
                              id: `learningBlock.redoxElectronTransfer.reductionHalf`,
                              defaultMessage: `Reduction`,
                            }),
                          }),
                          (0, S.jsx)(h, {
                            latex:
                              i === 2
                                ? `\\mathrm{Cu^{2+} + \\cancel{2e^-} \\rightarrow Cu}`
                                : `\\mathrm{Cu^{2+} + 2e^- \\rightarrow Cu}`,
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
            });
      }),
      (k = ({ values: e }) => {
        "use forget";
        let { stage: t } = b(e);
        return (0, S.jsxs)(p, {
          reserveLines: 3,
          children: [
            (0, S.jsx)(d, {
              variant: `title`,
              children: (0, S.jsx)(r, { ...w(t) }),
            }),
            (0, S.jsx)(d, {
              children:
                t === 0
                  ? (0, S.jsx)(r, {
                      id: `learningBlock.redoxElectronTransfer.captionReactants`,
                      defaultMessage: `Zn starts at 0; Cu²⁺ starts at +2.`,
                    })
                  : t === 1
                    ? (0, S.jsx)(r, {
                        id: `learningBlock.redoxElectronTransfer.captionTransfer`,
                        defaultMessage: `Zn donates two electrons; Cu²⁺ accepts them.`,
                      })
                    : (0, S.jsx)(r, {
                        id: `learningBlock.redoxElectronTransfer.captionProducts`,
                        defaultMessage: `Zn is the reducing agent; Cu²⁺ is the oxidizing agent.`,
                      }),
            }),
          ],
        });
      }));
  }))();
}
A();
export { k as Caption, T as Controls, O as Visualization };
//# sourceMappingURL=visualization-a507de430697.js.map
