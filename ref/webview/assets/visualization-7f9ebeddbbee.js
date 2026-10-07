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
import { n as p, t as m } from "./learning-block-path-6cee608f096f.js";
var h, g, _, v, y, b, x, S, C, w, T, E, D;
function O() {
  return (O = e(() => {
    (o(),
      n(),
      s(),
      d(),
      p(),
      (h = i()),
      (g = `var(--learning-block-color-primary)`),
      (_ = `var(--learning-block-color-companion)`),
      (v = `var(--learning-block-accent)`),
      (y = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (b = `var(--text-tertiary)`),
      (x = (e) =>
        Number.isFinite(e) ? Math.min(2, Math.max(0, Math.round(e))) : 0),
      (S = (e, t) => {
        switch (t) {
          case 1:
            return {
              title: e.formatMessage({
                id: `learningBlock.crossingOver.stage.crossover.title`,
                defaultMessage: `Crossover at chiasma`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.crossingOver.stage.crossover.summary`,
                defaultMessage: `Two non-sister chromatids exchange matching segments between B/b and C/c.`,
              }),
              ariaDetail: e.formatMessage({
                id: `learningBlock.crossingOver.stage.crossover.ariaDetail`,
                defaultMessage: `The maternal C segment crosses to the paternal side and the paternal c segment crosses to the maternal side.`,
              }),
            };
          case 2:
            return {
              title: e.formatMessage({
                id: `learningBlock.crossingOver.stage.recombinant.title`,
                defaultMessage: `Recombinant chromatids`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.crossingOver.stage.recombinant.summary`,
                defaultMessage: `The inner chromatids are ABc and abC; the outer chromatids stay ABC and abc.`,
              }),
              ariaDetail: e.formatMessage({
                id: `learningBlock.crossingOver.stage.recombinant.ariaDetail`,
                defaultMessage: `The two recombinant chromatids are A B c and a b C. The two unchanged chromatids are A B C and a b c.`,
              }),
            };
          default:
            return {
              title: e.formatMessage({
                id: `learningBlock.crossingOver.stage.paired.title`,
                defaultMessage: `Paired homologs`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.crossingOver.stage.paired.summary`,
                defaultMessage: `Corresponding A/a, B/b, and C/c loci align across the four chromatids.`,
              }),
              ariaDetail: e.formatMessage({
                id: `learningBlock.crossingOver.stage.paired.ariaDetail`,
                defaultMessage: `The maternal sister chromatids are A B C and A B C. The paternal sister chromatids are a b c and a b c.`,
              }),
            };
        }
      }),
      (C = ({ children: e, left: t, top: n }) =>
        (0, h.jsx)(`span`, {
          className: `absolute text-xs font-semibold`,
          style: {
            left: t,
            top: n,
            color: `var(--text-secondary)`,
            transform: `translate(-50%, -50%)`,
          },
          children: e,
        })),
      (w = ({ stage: e }) =>
        (0, h.jsxs)(h.Fragment, {
          children: [
            (0, h.jsx)(C, { left: `5%`, top: `51%`, children: `A` }),
            (0, h.jsx)(C, { left: `5%`, top: `68%`, children: `B` }),
            (0, h.jsx)(C, { left: `5%`, top: `90%`, children: `C` }),
            (0, h.jsx)(C, { left: `30%`, top: `51%`, children: `A` }),
            (0, h.jsx)(C, { left: `30%`, top: `68%`, children: `B` }),
            (0, h.jsx)(C, {
              left: `30%`,
              top: `90%`,
              children: e === 0 ? `C` : `c`,
            }),
            (0, h.jsx)(C, { left: `70%`, top: `51%`, children: `a` }),
            (0, h.jsx)(C, { left: `70%`, top: `68%`, children: `b` }),
            (0, h.jsx)(C, {
              left: `70%`,
              top: `90%`,
              children: e === 0 ? `c` : `C`,
            }),
            (0, h.jsx)(C, { left: `95%`, top: `51%`, children: `a` }),
            (0, h.jsx)(C, { left: `95%`, top: `68%`, children: `b` }),
            (0, h.jsx)(C, { left: `95%`, top: `90%`, children: `c` }),
          ],
        })),
      (T = ({ values: e, presentationMode: n }) => {
        "use forget";
        let i = r(),
          a = x(e.stageIndex),
          o = n === `thumbnail`,
          s = S(i, a),
          c = i.formatMessage(
            {
              id: `learningBlock.crossingOver.visualization.ariaLabel`,
              defaultMessage: `Crossing over during prophase I: {stage}. {summary} {detail}`,
            },
            { stage: s.title, summary: s.summary, detail: s.ariaDetail },
          );
        return (0, h.jsx)(`div`, {
          "aria-label": c,
          "data-learning-block-wide-width": `36rem`,
          className: `text-token-text-primary relative mx-auto w-full`,
          role: `img`,
          style: {
            height: o ? 80 : `clamp(270px, 42vw, 304px)`,
            maxWidth: o ? 360 : 680,
          },
          children: (0, h.jsxs)(`div`, {
            className: o
              ? `relative flex h-full min-h-0 w-full flex-col`
              : `flex h-full min-h-0 w-full flex-col px-6 pb-6`,
            children: [
              !o &&
                (0, h.jsxs)(`div`, {
                  className: `flex shrink-0 flex-col items-center gap-1`,
                  children: [
                    (0, h.jsx)(`div`, {
                      className: `text-token-text-secondary text-center text-xs font-semibold`,
                      children: (0, h.jsx)(t, {
                        id: `learningBlock.crossingOver.visualization.prophase`,
                        defaultMessage: `Prophase I · homologous pair`,
                      }),
                    }),
                    (0, h.jsxs)(`div`, {
                      className: `flex w-full flex-wrap items-start justify-center gap-x-6 gap-y-1 text-xs font-semibold`,
                      children: [
                        (0, h.jsxs)(`span`, {
                          className: `inline-flex min-w-0 items-center gap-1.5 text-center`,
                          children: [
                            (0, h.jsx)(`span`, {
                              "aria-hidden": !0,
                              className: `h-2.5 w-2.5 shrink-0 rounded-full`,
                              style: { background: g },
                            }),
                            (0, h.jsx)(t, {
                              id: `learningBlock.crossingOver.visualization.maternal`,
                              defaultMessage: `Maternal homolog`,
                            }),
                          ],
                        }),
                        (0, h.jsxs)(`span`, {
                          className: `inline-flex min-w-0 items-center gap-1.5 text-center`,
                          children: [
                            (0, h.jsx)(`span`, {
                              "aria-hidden": !0,
                              className: `h-2.5 w-2.5 shrink-0 rounded-full`,
                              style: { background: _ },
                            }),
                            (0, h.jsx)(t, {
                              id: `learningBlock.crossingOver.visualization.paternal`,
                              defaultMessage: `Paternal homolog`,
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
              (0, h.jsxs)(`div`, {
                className: `relative min-h-0 w-full flex-1`,
                children: [
                  (0, h.jsxs)(`svg`, {
                    "aria-hidden": !0,
                    className: `absolute inset-0 h-full w-full`,
                    preserveAspectRatio: o ? `xMidYMid meet` : `none`,
                    viewBox: o ? `70 0 340 220` : `60 0 360 220`,
                    children: [
                      !o &&
                        (0, h.jsx)(m, {
                          color: b,
                          dashArray: `4 5`,
                          path: `M 168 112 L 312 112 M 168 150 L 312 150 M 168 198 L 312 198`,
                          strokeWidth: 1.5,
                        }),
                      (0, h.jsx)(m, {
                        color: g,
                        path: `M 100 15 C 92 46, 97 64, 122 84 C 99 115, 96 160, 101 207`,
                        strokeWidth: 21,
                        vectorEffect: o ? void 0 : `non-scaling-stroke`,
                      }),
                      (0, h.jsx)(m, {
                        color: _,
                        path: `M 380 15 C 388 46, 383 64, 358 84 C 381 115, 384 160, 379 207`,
                        strokeWidth: 21,
                        vectorEffect: o ? void 0 : `non-scaling-stroke`,
                      }),
                      a === 1
                        ? (0, h.jsxs)(h.Fragment, {
                            children: [
                              (0, h.jsx)(m, {
                                color: g,
                                path: `M 145 15 C 153 46, 148 64, 122 84 C 145 108, 145 132, 154 150 C 184 162, 211 172, 240 176 C 278 186, 309 200, 334 207`,
                                strokeWidth: 21,
                                vectorEffect: o ? void 0 : `non-scaling-stroke`,
                              }),
                              (0, h.jsx)(m, {
                                color: _,
                                path: `M 335 15 C 327 46, 332 64, 358 84 C 335 108, 335 132, 326 150 C 296 162, 269 172, 240 176 C 202 186, 171 200, 146 207`,
                                strokeWidth: 21,
                                vectorEffect: o ? void 0 : `non-scaling-stroke`,
                              }),
                              (0, h.jsx)(`circle`, {
                                cx: `240`,
                                cy: `176`,
                                fill: y,
                                r: `14`,
                                stroke: v,
                                strokeWidth: `2`,
                              }),
                              (0, h.jsx)(`circle`, {
                                cx: `240`,
                                cy: `176`,
                                fill: v,
                                r: `4`,
                              }),
                              !o &&
                                (0, h.jsx)(m, {
                                  color: v,
                                  dashArray: `3 4`,
                                  path: `M 240 161 L 240 61`,
                                  strokeWidth: 1.5,
                                }),
                            ],
                          })
                        : (0, h.jsxs)(h.Fragment, {
                            children: [
                              (0, h.jsx)(m, {
                                color: a === 2 ? _ : g,
                                path: `M 144 171 C 146 186, 146 198, 145 207`,
                                strokeWidth: 21,
                                vectorEffect: o ? void 0 : `non-scaling-stroke`,
                              }),
                              (0, h.jsx)(m, {
                                color: g,
                                path: `M 145 15 C 153 46, 148 64, 122 84 C 145 108, 143 144, 144 171`,
                                strokeWidth: 21,
                                vectorEffect: o ? void 0 : `non-scaling-stroke`,
                              }),
                              (0, h.jsx)(m, {
                                color: a === 2 ? g : _,
                                path: `M 336 171 C 334 186, 334 198, 335 207`,
                                strokeWidth: 21,
                                vectorEffect: o ? void 0 : `non-scaling-stroke`,
                              }),
                              (0, h.jsx)(m, {
                                color: _,
                                path: `M 335 15 C 327 46, 332 64, 358 84 C 335 108, 337 144, 336 171`,
                                strokeWidth: 21,
                                vectorEffect: o ? void 0 : `non-scaling-stroke`,
                              }),
                            ],
                          }),
                      (0, h.jsx)(`ellipse`, {
                        cx: `122`,
                        cy: `84`,
                        fill: y,
                        rx: `14`,
                        ry: `8`,
                      }),
                      (0, h.jsx)(`ellipse`, {
                        cx: `358`,
                        cy: `84`,
                        fill: y,
                        rx: `14`,
                        ry: `8`,
                      }),
                    ],
                  }),
                  !o && (0, h.jsx)(w, { stage: a }),
                  a === 1 &&
                    !o &&
                    (0, h.jsx)(`span`, {
                      className: `absolute max-w-[42%] text-center text-xs font-semibold break-words`,
                      style: {
                        color: v,
                        left: `50%`,
                        top: `20%`,
                        transform: `translate(-50%, -50%)`,
                      },
                      children: (0, h.jsx)(t, {
                        id: `learningBlock.crossingOver.visualization.chiasma`,
                        defaultMessage: `Chiasma`,
                      }),
                    }),
                ],
              }),
            ],
          }),
        });
      }),
      (E = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = x(e.stageIndex),
          s = S(i, o);
        return (0, h.jsx)(l, {
          screenReaderContent: (0, h.jsx)(t, {
            id: `learningBlock.crossingOver.controls.description`,
            defaultMessage: `Move the stage slider to follow the homologous pair through crossing over.`,
          }),
          children: (0, h.jsx)(f, {
            inputs: [
              {
                ariaLabel: i.formatMessage({
                  id: `learningBlock.crossingOver.controls.stage`,
                  defaultMessage: `Crossing over stage`,
                }),
                ariaValueText: s.title,
                min: 0,
                max: 2,
                step: 1,
                sliderStyle: `stepped`,
                value: o,
                onChange: (e) =>
                  n(
                    { stageIndex: x(e) },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (D = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = S(t, x(e.stageIndex));
        return (0, h.jsxs)(u, {
          reserveLines: 3,
          children: [
            (0, h.jsx)(c, { content: n.title, variant: `title` }),
            (0, h.jsx)(c, { content: n.summary }),
          ],
        });
      }));
  }))();
}
O();
export {
  D as CrossingOverCaption,
  E as CrossingOverControls,
  T as CrossingOverVisualization,
};
//# sourceMappingURL=visualization-7f9ebeddbbee.js.map
