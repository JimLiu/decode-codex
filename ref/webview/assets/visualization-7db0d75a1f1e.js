import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ein as t,
  Nin as n,
  Oin as r,
  Rin as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { n as o, s } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as c,
  n as l,
  r as u,
  t as d,
} from "./control-panel-8a714d48e044.js";
import { o as f, r as p } from "./input-selector-0899bf1ff342.js";
import { r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { i as g, r as _ } from "./learning-block-stroke-9948196f3e51.js";
import { n as v, t as y } from "./learning-block-path-6cee608f096f.js";
var b, x;
function S() {
  return (S = e(() => {
    ((b = `_diagram_1awqz_2`), (x = { diagram: b }));
  }))();
}
var C, w, T, E, D, O, k, A, j, M, N, P, F, I, L, R;
function z() {
  return (z = e(() => {
    (s(),
      r(),
      c(),
      f(),
      m(),
      v(),
      g(),
      S(),
      (C = a()),
      (w = [
        `vessel injury`,
        `vasoconstriction`,
        `platelet plug`,
        `fibrin-stabilized clot`,
      ]),
      (T = (e, t) =>
        Number.isFinite(e) ? Math.min(t, Math.max(0, Math.round(e))) : 0),
      (E = (e) => ({
        stageIndex: Math.max(0, w.indexOf(e.initial_stage)),
        pathwayIndex: T(e.pathwayIndex, 2),
      })),
      (D = (e, t) => {
        switch (t) {
          case `vessel injury`:
            return e.formatMessage({
              id: `learningBlock.hemostasis.stage.injury`,
              defaultMessage: `Vessel injury`,
            });
          case `vasoconstriction`:
            return e.formatMessage({
              id: `learningBlock.hemostasis.stage.vasoconstriction`,
              defaultMessage: `Vasoconstriction`,
            });
          case `platelet plug`:
            return e.formatMessage({
              id: `learningBlock.hemostasis.stage.plateletPlug`,
              defaultMessage: `Platelet plug`,
            });
          case `fibrin-stabilized clot`:
            return e.formatMessage({
              id: `learningBlock.hemostasis.stage.fibrinClot`,
              defaultMessage: `Fibrin-stabilized clot`,
            });
        }
      }),
      (O = (e, t) => {
        switch (t) {
          case 0:
            return e.formatMessage({
              id: `learningBlock.hemostasis.summary.injury`,
              defaultMessage: `Blood escapes; collagen, von Willebrand factor, and tissue factor are exposed.`,
            });
          case 1:
            return e.formatMessage({
              id: `learningBlock.hemostasis.summary.vasoconstriction`,
              defaultMessage: `The vessel narrows, slowing blood loss as platelets adhere to the exposed wall.`,
            });
          case 2:
            return e.formatMessage({
              id: `learningBlock.hemostasis.summary.plateletPlug`,
              defaultMessage: `Activated platelets recruit and bind more platelets, forming a rapid, fragile plug.`,
            });
          default:
            return e.formatMessage({
              id: `learningBlock.hemostasis.summary.fibrinClot`,
              defaultMessage: `Thrombin converts fibrinogen to fibrin; factor XIIIa cross-links the mesh that stabilizes the plug.`,
            });
        }
      }),
      (k = (e, t) => {
        switch (t) {
          case 0:
            return e.formatMessage({
              id: `learningBlock.hemostasis.stage.injuryShort`,
              defaultMessage: `Injury`,
            });
          case 1:
            return e.formatMessage({
              id: `learningBlock.hemostasis.stage.vasoconstrictionShort`,
              defaultMessage: `Narrowing`,
            });
          case 2:
            return e.formatMessage({
              id: `learningBlock.hemostasis.stage.plateletPlugShort`,
              defaultMessage: `Plug`,
            });
          default:
            return e.formatMessage({
              id: `learningBlock.hemostasis.stage.fibrinClotShort`,
              defaultMessage: `Fibrin clot`,
            });
        }
      }),
      (A = (e, t) => {
        switch (t) {
          case 1:
            return e.formatMessage({
              id: `learningBlock.hemostasis.pathway.intrinsic`,
              defaultMessage: `Intrinsic`,
            });
          case 2:
            return e.formatMessage({
              id: `learningBlock.hemostasis.pathway.extrinsic`,
              defaultMessage: `Extrinsic`,
            });
          default:
            return e.formatMessage({
              id: `learningBlock.hemostasis.pathway.both`,
              defaultMessage: `Both pathways`,
            });
        }
      }),
      (j = (e, t) => {
        switch (t) {
          case 1:
            return e.formatMessage({
              id: `learningBlock.hemostasis.pathwayDescription.intrinsic`,
              defaultMessage: `The intrinsic route runs from factor XII through XI to IX, with VIIIa joining IXa before factor X.`,
            });
          case 2:
            return e.formatMessage({
              id: `learningBlock.hemostasis.pathwayDescription.extrinsic`,
              defaultMessage: `The extrinsic route begins with tissue factor and factor VIIa before factor X; tissue-factor exposure normally initiates clotting.`,
            });
          default:
            return e.formatMessage({
              id: `learningBlock.hemostasis.pathwayDescription.both`,
              defaultMessage: `The intrinsic route runs from factor XII through XI to IX with VIIIa, and the tissue-factor extrinsic route uses VIIa; both reach factor X, while tissue-factor exposure normally initiates clotting.`,
            });
        }
      }),
      (M = ({ stage: e, active: t }) => {
        let n = e > 0,
          r = n
            ? `M6 10 C62 10 104 10 132 17 L141 17 M159 17 L168 17 C196 10 238 10 294 10 M6 50 C62 50 104 50 132 43 L141 43 M159 43 L168 43 C196 50 238 50 294 50`
            : `M6 10 L141 10 M159 10 L294 10 M6 50 L141 50 M159 50 L294 50`,
          i = e >= 2 ? (e === 2 ? 12 : 15) : e === 1 ? 4 : 0;
        return (0, C.jsxs)(`svg`, {
          "aria-hidden": `true`,
          className: `h-7 w-full sm:h-11`,
          preserveAspectRatio: `none`,
          viewBox: `0 0 300 64`,
          children: [
            (0, C.jsxs)(`g`, {
              opacity: t ? 1 : 0.82,
              children: [
                (0, C.jsx)(y, {
                  color: `var(--text-secondary)`,
                  path: r,
                  strokeWidth: 7,
                }),
                (0, C.jsx)(y, {
                  color: `var(--learning-block-color-pink)`,
                  path: r,
                  strokeWidth: 4,
                }),
              ],
            }),
            [32, 69, 108, 192, 231, 268].map((e, n) =>
              (0, C.jsx)(
                `ellipse`,
                {
                  cx: e,
                  cy: 30 + (n % 2 == 0 ? -5 : 5),
                  fill: `var(--learning-block-color-pink)`,
                  opacity: t ? 0.92 : 0.76,
                  rx: `6.5`,
                  ry: `4.2`,
                  stroke: `var(--text-secondary)`,
                  strokeOpacity: t ? 0.42 : 0.32,
                  strokeWidth: `0.8`,
                },
                e,
              ),
            ),
            e < 2
              ? Array.from({ length: e === 0 ? 5 : 3 }, (n, r) =>
                  (0, C.jsx)(
                    `circle`,
                    {
                      cx: 150 + (r % 2 == 0 ? -4 : 4),
                      cy: 41 + r * 4.5,
                      fill: `var(--learning-block-color-pink)`,
                      opacity: t ? 0.9 - r * 0.1 : 0.78 - r * 0.08,
                      r: e === 0 ? 3.3 : 2.7,
                      stroke: `var(--text-secondary)`,
                      strokeOpacity: `0.32`,
                      strokeWidth: `0.7`,
                    },
                    r,
                  ),
                )
              : null,
            Array.from({ length: i }, (e, n) => {
              let r = n % 4,
                i = Math.floor(n / 4),
                a = 140 + r * 6.5 + (i % 2 ? 2 : 0),
                o = 21 + i * 5.5;
              return (0, C.jsx)(
                `ellipse`,
                {
                  cx: a,
                  cy: o,
                  fill: `var(--learning-block-color-companion)`,
                  opacity: t ? 1 : 0.88,
                  rx: `4`,
                  ry: `2.6`,
                  transform: `rotate(${(n % 3) * 22 - 20} ${a} ${o})`,
                },
                n,
              );
            }),
            e === 3
              ? (0, C.jsx)(y, {
                  color: `var(--learning-block-accent)`,
                  path: `M136 17 L165 44 M136 26 L163 47 M138 40 L164 17 M137 46 L165 25 M144 17 L150 47 M159 17 L153 47`,
                  strokeWidth: 2,
                })
              : null,
            (0, C.jsx)(y, {
              color: `var(--text-secondary)`,
              path: n
                ? `M141 13 L145 19 M159 13 L155 19 M141 47 L145 41 M159 47 L155 41`
                : `M141 6 L145 12 M159 6 L155 12 M141 54 L145 48 M159 54 L155 48`,
              strokeWidth: 1.4,
            }),
          ],
        });
      }),
      (N = ({ traced: e }) =>
        (0, C.jsx)(`svg`, {
          "aria-hidden": `true`,
          className: `mx-auto h-3 w-5`,
          viewBox: `0 0 20 16`,
          children: (0, C.jsx)(_, {
            color: e ? `var(--learning-block-accent)` : `var(--text-tertiary)`,
            from: { x: 10, y: 1 },
            strokeWidth: 1.6,
            to: { x: 10, y: 14 },
            variant: `roundedArrowAccent`,
          }),
        })),
      (P = ({ intrinsic: e, extrinsic: t }) =>
        (0, C.jsxs)(`svg`, {
          "aria-hidden": `true`,
          className: `mx-auto h-4 w-full`,
          preserveAspectRatio: `none`,
          viewBox: `0 0 180 20`,
          children: [
            (0, C.jsx)(_, {
              color: e
                ? `var(--learning-block-accent)`
                : `var(--text-tertiary)`,
              from: { x: 46, y: 1 },
              strokeWidth: 1.6,
              to: { x: 86, y: 17 },
              variant: `roundedArrowAccent`,
            }),
            (0, C.jsx)(_, {
              color: t
                ? `var(--learning-block-accent)`
                : `var(--text-tertiary)`,
              from: { x: 134, y: 1 },
              strokeWidth: 1.6,
              to: { x: 94, y: 17 },
              variant: `roundedArrowAccent`,
            }),
          ],
        })),
      (F = ({ traced: e, complete: t = !1, children: n, emphasis: r = !1 }) =>
        (0, C.jsx)(`div`, {
          className: `mx-auto flex min-h-5 w-fit max-w-full flex-col items-center justify-center rounded-full border px-1.5 text-center text-xs leading-4 ${r ? `font-semibold` : ``}`,
          style: {
            borderColor: e
              ? `var(--learning-block-accent)`
              : `var(--border-heavy)`,
            color: e ? `var(--text-primary)` : `var(--text-secondary)`,
            backgroundColor: t
              ? `var(--learning-block-accent-surface)`
              : `transparent`,
          },
          children: n,
        })),
      (I = ({ values: e, presentationMode: r }) => {
        "use forget";
        let a = i(),
          { stageIndex: o, pathwayIndex: s } = E(e),
          c = s !== 2,
          l = s !== 1,
          u = o === 3,
          d = r === `thumbnail`,
          f = d
            ? a.formatMessage(
                {
                  id: `learningBlock.hemostasis.thumbnailAria`,
                  defaultMessage: `Hemostasis vessel thumbnail, {stage}. {summary}`,
                },
                { stage: D(a, w[o] ?? w[0]), summary: O(a, o) },
              )
            : a.formatMessage(
                {
                  id: `learningBlock.hemostasis.visualizationAria`,
                  defaultMessage: `Hemostasis diagram, {stage}. {summary} {pathway} {commonPathway}`,
                },
                {
                  stage: D(a, w[o] ?? w[0]),
                  summary: O(a, o),
                  pathway: j(a, s),
                  commonPathway: a.formatMessage(
                    t(
                      u
                        ? {
                            id: `learningBlock.hemostasis.commonPathwayDescription.complete`,
                            defaultMessage: `Activated factor X joins Va to generate thrombin from prothrombin; thrombin converts fibrinogen to fibrin, and XIIIa cross-links the clot.`,
                          }
                        : {
                            id: `learningBlock.hemostasis.commonPathwayDescription.traced`,
                            defaultMessage: `The selected route is traced through factor X and the common pathway; the fibrin-stabilized clot has not yet formed.`,
                          },
                    ),
                  ),
                },
              );
        return d
          ? (0, C.jsx)(`div`, {
              "aria-label": f,
              className: `text-token-text-primary flex h-full w-full items-center px-1`,
              role: `img`,
              children: (0, C.jsx)(M, { active: !0, stage: o }),
            })
          : (0, C.jsx)(`div`, {
              "aria-label": f,
              "data-learning-block-wide-width": `full`,
              className: `text-token-text-primary flex w-full items-center justify-center px-6 pb-3 sm:pb-6`,
              role: `img`,
              children: (0, C.jsxs)(`div`, {
                className: `${x.diagram} grid w-full max-w-3xl items-start gap-3 sm:gap-8`,
                children: [
                  (0, C.jsxs)(`div`, {
                    className: `min-w-0`,
                    children: [
                      (0, C.jsx)(`div`, {
                        className: `text-token-text-secondary mb-1 text-xs font-semibold`,
                        children: (0, C.jsx)(n, {
                          id: `learningBlock.hemostasis.vesselSequence`,
                          defaultMessage: `Injured vessel`,
                        }),
                      }),
                      (0, C.jsx)(`div`, {
                        className: `grid grid-cols-2 gap-x-3 gap-y-1 sm:block sm:space-y-0.5`,
                        children: w.map((e, t) =>
                          (0, C.jsxs)(
                            `div`,
                            {
                              className: `min-w-0`,
                              children: [
                                (0, C.jsxs)(`div`, {
                                  className: `min-h-4 text-xs leading-4 ${t === o ? `text-token-text-primary font-semibold` : `text-token-text-secondary`}`,
                                  children: [t + 1, `. `, k(a, t)],
                                }),
                                (0, C.jsx)(M, { active: t === o, stage: t }),
                              ],
                            },
                            e,
                          ),
                        ),
                      }),
                      (0, C.jsxs)(`div`, {
                        className: `text-token-text-secondary mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs`,
                        children: [
                          (0, C.jsxs)(`span`, {
                            className: `inline-flex items-center gap-1`,
                            children: [
                              (0, C.jsx)(`span`, {
                                className: `inline-block h-1.5 w-3 rounded-full`,
                                style: {
                                  backgroundColor: `var(--learning-block-color-companion)`,
                                },
                              }),
                              (0, C.jsx)(n, {
                                id: `learningBlock.hemostasis.legend.platelets`,
                                defaultMessage: `platelets`,
                              }),
                            ],
                          }),
                          (0, C.jsxs)(`span`, {
                            className: `inline-flex items-center gap-1`,
                            children: [
                              (0, C.jsx)(`span`, {
                                className: `inline-block h-0.5 w-3`,
                                style: {
                                  backgroundColor: `var(--learning-block-accent)`,
                                },
                              }),
                              (0, C.jsx)(n, {
                                id: `learningBlock.hemostasis.legend.fibrin`,
                                defaultMessage: `fibrin`,
                              }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                  (0, C.jsxs)(`div`, {
                    className: `min-w-0`,
                    children: [
                      (0, C.jsx)(`div`, {
                        className: `text-token-text-secondary mb-1 text-center text-xs font-semibold`,
                        children: (0, C.jsx)(n, {
                          id: `learningBlock.hemostasis.cascade`,
                          defaultMessage: `Coagulation cascade`,
                        }),
                      }),
                      (0, C.jsxs)(`div`, {
                        className: `grid grid-cols-2 gap-3 sm:gap-4`,
                        children: [
                          (0, C.jsxs)(`div`, {
                            className: `min-w-0 text-center`,
                            children: [
                              (0, C.jsx)(`div`, {
                                className: `text-xs leading-4 font-semibold ${c ? `text-token-text-primary` : `text-token-text-secondary`}`,
                                children: (0, C.jsx)(n, {
                                  id: `learningBlock.hemostasis.branch.intrinsic`,
                                  defaultMessage: `Intrinsic`,
                                }),
                              }),
                              (0, C.jsxs)(F, {
                                complete: u && c,
                                traced: c,
                                children: [
                                  (0, C.jsx)(`span`, {
                                    children: `XII → XI → IX`,
                                  }),
                                  (0, C.jsx)(`span`, {
                                    children: `IXa + VIIIa`,
                                  }),
                                ],
                              }),
                            ],
                          }),
                          (0, C.jsxs)(`div`, {
                            className: `min-w-0 text-center`,
                            children: [
                              (0, C.jsx)(`div`, {
                                className: `text-xs leading-4 font-semibold ${l ? `text-token-text-primary` : `text-token-text-secondary`}`,
                                children: (0, C.jsx)(n, {
                                  id: `learningBlock.hemostasis.branch.extrinsic`,
                                  defaultMessage: `Extrinsic`,
                                }),
                              }),
                              (0, C.jsx)(F, {
                                complete: u && l,
                                traced: l,
                                children: `TF + VIIa`,
                              }),
                              (0, C.jsx)(`div`, {
                                className: `text-token-text-secondary mt-0.5 text-xs leading-4`,
                                children: (0, C.jsx)(n, {
                                  id: `learningBlock.hemostasis.branch.tfInitiates`,
                                  defaultMessage: `TF starts`,
                                }),
                              }),
                            ],
                          }),
                        ],
                      }),
                      (0, C.jsx)(P, { extrinsic: l, intrinsic: c }),
                      (0, C.jsx)(F, {
                        complete: u,
                        emphasis: !0,
                        traced: !0,
                        children: `X → Xa`,
                      }),
                      (0, C.jsx)(N, { traced: !0 }),
                      (0, C.jsxs)(F, {
                        complete: u,
                        traced: !0,
                        children: [
                          (0, C.jsx)(`span`, {
                            className: `font-semibold`,
                            children: `Xa + Va`,
                          }),
                          (0, C.jsx)(n, {
                            id: `learningBlock.hemostasis.factor.prothrombin`,
                            defaultMessage: `II → IIa · prothrombin → thrombin`,
                          }),
                        ],
                      }),
                      (0, C.jsx)(N, { traced: !0 }),
                      (0, C.jsx)(F, {
                        complete: u,
                        traced: !0,
                        children: (0, C.jsx)(n, {
                          id: `learningBlock.hemostasis.factor.fibrinogen`,
                          defaultMessage: `Fibrinogen → fibrin`,
                        }),
                      }),
                      (0, C.jsx)(N, { traced: !0 }),
                      (0, C.jsx)(F, {
                        complete: u,
                        emphasis: !0,
                        traced: !0,
                        children: (0, C.jsx)(n, {
                          id: `learningBlock.hemostasis.factor.crossLinkedFibrin`,
                          defaultMessage: `XIIIa · fibrin cross-links`,
                        }),
                      }),
                      (0, C.jsx)(`div`, {
                        className: `text-token-text-secondary mt-1 text-center text-xs sm:mt-2`,
                        children: (0, C.jsx)(n, {
                          id: `learningBlock.hemostasis.commonPathway`,
                          defaultMessage: `Common pathway`,
                        }),
                      }),
                    ],
                  }),
                ],
              }),
            });
      }),
      (L = ({ values: e }) => {
        "use forget";
        let t = i(),
          { stageIndex: n } = E(e);
        return (0, C.jsxs)(d, {
          reserveLines: 3,
          children: [
            (0, C.jsx)(l, { content: D(t, w[n] ?? w[0]), variant: `title` }),
            (0, C.jsx)(l, { content: O(t, n) }),
          ],
        });
      }),
      (R = ({ values: e, setValues: t }) => {
        "use forget";
        let r = i(),
          { stageIndex: a, pathwayIndex: s } = E(e),
          c = p([
            { value: 0, label: A(r, 0) },
            { value: 1, label: A(r, 1) },
            { value: 2, label: A(r, 2) },
          ]);
        return (0, C.jsx)(u, {
          screenReaderContent: (0, C.jsx)(n, {
            id: `learningBlock.hemostasis.controlsDescription`,
            defaultMessage: `Move the stage slider to follow hemostasis, then select a pathway to trace its route to factor X and the common pathway.`,
          }),
          children: (0, C.jsx)(h, {
            inputs: [
              {
                ariaLabel: r.formatMessage({
                  id: `learningBlock.hemostasis.control.stage`,
                  defaultMessage: `Hemostasis stage`,
                }),
                ariaValueText: D(r, w[a] ?? w[0]),
                min: 1,
                max: w.length,
                step: 1,
                sliderStyle: `stepped`,
                value: a + 1,
                onChange: (e) =>
                  t(
                    (t) => ({
                      ...t,
                      initial_stage: w[T(e - 1, w.length - 1)] ?? w[0],
                    }),
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                ariaLabel: r.formatMessage({
                  id: `learningBlock.hemostasis.control.pathway`,
                  defaultMessage: `Coagulation pathway`,
                }),
                min: 0,
                max: 2,
                step: 1,
                options: c,
                optionLabelFormat: `text`,
                value: s,
                onChange: (e) =>
                  t(
                    (t) => ({ ...t, pathwayIndex: T(e, 2) }),
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }));
  }))();
}
z();
export {
  L as HemostasisCaption,
  R as HemostasisControls,
  I as HemostasisVisualization,
};
//# sourceMappingURL=visualization-7db0d75a1f1e.js.map
