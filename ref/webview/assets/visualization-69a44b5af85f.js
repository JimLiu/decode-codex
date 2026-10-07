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
import { o as d, r as f } from "./input-selector-0899bf1ff342.js";
import { r as p, t as m } from "./input-selector-group-55b516b8b3e2.js";
import { i as h, r as g } from "./learning-block-stroke-9948196f3e51.js";
import { o as _, u as v } from "./learning-block-pointer-label-ef1d0378e54b.js";
import { n as y, t as b } from "./learning-block-path-6cee608f096f.js";
import { a as x, i as S, r as C, t as w } from "./model-456ae69d4c49.js";
var T, E, D, O, k, A, j, M, N, P, F, I, L, R, z, B, V;
function H() {
  return (H = e(() => {
    (o(),
      n(),
      s(),
      d(),
      p(),
      v(),
      y(),
      h(),
      C(),
      (T = i()),
      (E = `var(--learning-block-color-primary)`),
      (D = `var(--learning-block-color-secondary)`),
      (O = `var(--learning-block-color-third)`),
      (k = `var(--text-primary)`),
      (A = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (j = f([
        { label: `s-trans`, value: 0 },
        { label: `s-cis`, value: 1 },
      ])),
      (M = [`s-trans`, `s-cis`]),
      (N = (e, t) => {
        switch (t) {
          case `butadiene-and-methyl-vinyl-ketone`:
            return e.formatMessage({
              defaultMessage: `butadiene + methyl vinyl ketone`,
              id: `learningBlock.dielsAlder.example.methylVinylKetone`,
            });
          case `butadiene-and-maleic-anhydride`:
            return e.formatMessage({
              defaultMessage: `butadiene + maleic anhydride`,
              id: `learningBlock.dielsAlder.example.maleicAnhydride`,
            });
          default:
            return e.formatMessage({
              defaultMessage: `butadiene + ethene`,
              id: `learningBlock.dielsAlder.example.ethene`,
            });
        }
      }),
      (P = (e, t) =>
        t.conformation === `s-trans`
          ? e.formatMessage({
              defaultMessage: `s-trans: not aligned`,
              id: `learningBlock.dielsAlder.stage.trans`,
            })
          : t.stage === 0
            ? e.formatMessage({
                defaultMessage: `Aligned reactants`,
                id: `learningBlock.dielsAlder.stage.reactants`,
              })
            : t.stage === 1
              ? e.formatMessage({
                  defaultMessage: `Concerted step`,
                  id: `learningBlock.dielsAlder.stage.transition`,
                })
              : e.formatMessage({
                  defaultMessage: `Cyclohexene product`,
                  id: `learningBlock.dielsAlder.stage.product`,
                })),
      (F = ({ color: e, dashed: t, double: n, from: r, to: i }) => {
        let a = i.x - r.x,
          o = i.y - r.y,
          s = Math.hypot(a, o),
          c = n && s > 0 ? 8 : 0,
          l = s > 0 ? { x: (-o / s) * c, y: (a / s) * c } : { x: 0, y: 0 };
        return (0, T.jsxs)(`g`, {
          "aria-hidden": `true`,
          children: [
            (0, T.jsx)(g, {
              color: e,
              dashArray: t ? `6 4` : void 0,
              from: r,
              opacity: t ? 0.85 : 1,
              strokeWidth: t ? 2.4 : 2.8,
              to: i,
              variant: t ? `guideDashed` : `solidNeutral`,
            }),
            n &&
              (0, T.jsx)(g, {
                color: e,
                from: { x: r.x + l.x, y: r.y + l.y },
                strokeWidth: 2.8,
                to: { x: i.x + l.x, y: i.y + l.y },
                variant: `solidNeutral`,
              }),
          ],
        });
      }),
      (I = ({ state: e }) => {
        let t = e.conformation === `s-trans`,
          n = e.stage,
          r = t ? { x: 112, y: 66 } : { x: 246, y: 66 },
          i = { x: 174, y: 102 },
          a = { x: 174, y: 158 },
          o = { x: 246, y: 194 },
          s = { x: 330, y: 102 },
          c = { x: 330, y: 158 },
          l = n < 2;
        return (0, T.jsxs)(`g`, {
          children: [
            (0, T.jsx)(F, { color: E, double: l, from: r, to: i }),
            (0, T.jsx)(F, { color: E, double: n === 2, from: i, to: a }),
            (0, T.jsx)(F, { color: E, double: l, from: a, to: o }),
            (0, T.jsx)(F, { color: D, double: l, from: s, to: c }),
            n > 0 &&
              (0, T.jsxs)(T.Fragment, {
                children: [
                  (0, T.jsx)(F, { color: O, dashed: n === 1, from: r, to: s }),
                  (0, T.jsx)(F, { color: O, dashed: n === 1, from: o, to: c }),
                ],
              }),
            n === 1 &&
              (0, T.jsxs)(T.Fragment, {
                children: [
                  (0, T.jsx)(b, {
                    endTangent: {
                      from: { x: 205, y: 111 },
                      to: { x: 203, y: 132 },
                    },
                    path: `M 207 82 Q 191 102 203 132`,
                    strokeWidth: 2.1,
                    variant: `roundedArrowAccent`,
                  }),
                  (0, T.jsx)(b, {
                    endTangent: {
                      from: { x: 237, y: 161 },
                      to: { x: 259, y: 174 },
                    },
                    path: `M 198 151 Q 226 155 259 174`,
                    strokeWidth: 2.1,
                    variant: `roundedArrowAccent`,
                  }),
                  (0, T.jsx)(b, {
                    endTangent: {
                      from: { x: 308, y: 94 },
                      to: { x: 288, y: 81 },
                    },
                    path: `M 342 129 Q 352 93 288 81`,
                    strokeWidth: 2.1,
                    variant: `roundedArrowAccent`,
                  }),
                ],
              }),
            t &&
              (0, T.jsx)(b, {
                endTangent: {
                  from: { x: 196, y: 133 },
                  to: { x: 193, y: 146 },
                },
                path: `M 194 112 Q 213 127 193 146`,
                strokeWidth: 2,
                variant: `roundedArrowAccent`,
              }),
            e.example === `butadiene-and-methyl-vinyl-ketone` &&
              (0, T.jsxs)(T.Fragment, {
                children: [
                  (0, T.jsx)(F, { color: D, from: s, to: { x: 370, y: 80 } }),
                  (0, T.jsx)(F, {
                    color: k,
                    double: !0,
                    from: { x: 370, y: 80 },
                    to: { x: 370, y: 46 },
                  }),
                  (0, T.jsx)(F, {
                    color: k,
                    from: { x: 370, y: 80 },
                    to: { x: 414, y: 100 },
                  }),
                ],
              }),
            e.example === `butadiene-and-maleic-anhydride` &&
              (0, T.jsxs)(T.Fragment, {
                children: [
                  (0, T.jsx)(F, { color: D, from: s, to: { x: 380, y: 80 } }),
                  (0, T.jsx)(F, { color: D, from: c, to: { x: 380, y: 180 } }),
                  (0, T.jsx)(F, {
                    color: k,
                    double: !0,
                    from: { x: 380, y: 80 },
                    to: { x: 414, y: 52 },
                  }),
                  (0, T.jsx)(F, {
                    color: k,
                    double: !0,
                    from: { x: 380, y: 180 },
                    to: { x: 414, y: 208 },
                  }),
                  (0, T.jsx)(F, {
                    color: k,
                    from: { x: 380, y: 80 },
                    to: { x: 432, y: 130 },
                  }),
                  (0, T.jsx)(F, {
                    color: k,
                    from: { x: 432, y: 130 },
                    to: { x: 380, y: 180 },
                  }),
                ],
              }),
          ],
        });
      }),
      (L = ({ children: e, color: t, x: n, y: r }) =>
        (0, T.jsx)(_, {
          "aria-hidden": !0,
          bodyHeight: 18,
          className: `pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-1/2`,
          contentClassName: `text-xs font-semibold`,
          contentStyle: { color: t },
          fill: A,
          paddingX: 2,
          pointerHeight: 0,
          pointerSide: `bottom`,
          radius: 2,
          style: {
            left: `${((n - 100) / 360) * 100}%`,
            top: `${((r - 16) / 212) * 100}%`,
          },
          children: e,
        })),
      (R = ({ color: e, dashed: t }) =>
        (0, T.jsx)(`svg`, {
          "aria-hidden": !0,
          className: `h-1 w-5 shrink-0`,
          viewBox: `0 0 20 4`,
          children: (0, T.jsx)(g, {
            color: e,
            dashArray: t ? `4 3` : void 0,
            from: { x: 1, y: 2 },
            opacity: t ? 0.85 : 1,
            strokeWidth: 2.4,
            to: { x: 19, y: 2 },
            variant: t ? `guideDashed` : `solidNeutral`,
          }),
        })),
      (z = ({ presentationMode: e, values: n }) => {
        let i = r(),
          a = w(n),
          o = a.conformation === `s-trans`,
          s = N(i, a.example),
          c = i.formatMessage(
            {
              defaultMessage: `{example}, {stage}. The four diene carbons are C1 through C4 and the two dienophile carbons are C5 and C6. {detail}`,
              id: `learningBlock.dielsAlder.visual.aria`,
            },
            {
              detail: o
                ? i.formatMessage({
                    defaultMessage: `The s-trans termini are not aligned; rotation about the central single bond is required before cycloaddition.`,
                    id: `learningBlock.dielsAlder.visual.aria.trans`,
                  })
                : a.stage === 0
                  ? i.formatMessage({
                      defaultMessage: `The s-cis termini face the dienophile and all three original pi bonds are visible.`,
                      id: `learningBlock.dielsAlder.visual.aria.reactants`,
                    })
                  : a.stage === 1
                    ? i.formatMessage({
                        defaultMessage: `Two carbon-carbon bonds form together while three curved arrows show the cyclic movement of all six pi electrons.`,
                        id: `learningBlock.dielsAlder.visual.aria.transition`,
                      })
                    : i.formatMessage({
                        defaultMessage: `The product is a six-membered ring with new bonds C1 to C5 and C4 to C6 and the remaining double bond between C2 and C3.`,
                        id: `learningBlock.dielsAlder.visual.aria.product`,
                      }),
              example: s,
              stage: P(i, a),
            },
          );
        return e === `thumbnail`
          ? (0, T.jsx)(`div`, {
              "aria-label": c,
              className: `flex h-full w-full items-center justify-center p-1`,
              role: `img`,
              children: (0, T.jsx)(`svg`, {
                "aria-hidden": `true`,
                className: `h-full w-full`,
                preserveAspectRatio: `xMidYMid meet`,
                viewBox: `96 20 354 204`,
                children: (0, T.jsx)(I, { state: a }),
              }),
            })
          : (0, T.jsxs)(`div`, {
              "aria-label": c,
              className: `text-token-text-primary flex h-full min-h-0 w-full flex-col items-center justify-center gap-2 px-6 pb-6`,
              role: `img`,
              children: [
                (0, T.jsx)(`span`, {
                  className: `text-token-text-secondary w-full max-w-[500px] text-xs`,
                  children: s,
                }),
                (0, T.jsxs)(`div`, {
                  className: `relative aspect-[90/53] w-full max-w-[500px]`,
                  children: [
                    (0, T.jsx)(`svg`, {
                      "aria-hidden": `true`,
                      className: `h-full w-full`,
                      viewBox: `100 16 360 212`,
                      children: (0, T.jsx)(I, { state: a }),
                    }),
                    (0, T.jsx)(L, {
                      color: E,
                      x: o ? 108 : 250,
                      y: 57,
                      children: `C1`,
                    }),
                    (0, T.jsx)(L, { color: E, x: 160, y: 95, children: `C2` }),
                    (0, T.jsx)(L, { color: E, x: 160, y: 165, children: `C3` }),
                    (0, T.jsx)(L, { color: E, x: 250, y: 204, children: `C4` }),
                    (0, T.jsx)(L, { color: D, x: 344, y: 94, children: `C5` }),
                    (0, T.jsx)(L, { color: D, x: 344, y: 166, children: `C6` }),
                    a.stage === 0 &&
                      (0, T.jsx)(L, {
                        color: k,
                        x: 286,
                        y: 130,
                        children: `+`,
                      }),
                    a.example === `butadiene-and-methyl-vinyl-ketone` &&
                      (0, T.jsxs)(T.Fragment, {
                        children: [
                          (0, T.jsx)(L, {
                            color: k,
                            x: 370,
                            y: 35,
                            children: `O`,
                          }),
                          (0, T.jsx)(L, {
                            color: k,
                            x: 431,
                            y: 106,
                            children: `CH₃`,
                          }),
                        ],
                      }),
                    a.example === `butadiene-and-maleic-anhydride` &&
                      (0, T.jsxs)(T.Fragment, {
                        children: [
                          (0, T.jsx)(L, {
                            color: k,
                            x: 425,
                            y: 43,
                            children: `O`,
                          }),
                          (0, T.jsx)(L, {
                            color: k,
                            x: 447,
                            y: 130,
                            children: `O`,
                          }),
                          (0, T.jsx)(L, {
                            color: k,
                            x: 425,
                            y: 217,
                            children: `O`,
                          }),
                        ],
                      }),
                  ],
                }),
                (0, T.jsxs)(`div`, {
                  className: `flex w-full max-w-[500px] flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs`,
                  children: [
                    (0, T.jsxs)(`span`, {
                      className: `text-token-text-secondary inline-flex items-center gap-1.5`,
                      children: [
                        (0, T.jsx)(R, { color: E }),
                        a.stage === 2
                          ? (0, T.jsx)(t, {
                              defaultMessage: `from diene`,
                              id: `learningBlock.dielsAlder.legend.dieneDerived`,
                            })
                          : (0, T.jsx)(t, {
                              defaultMessage: `diene · 4π`,
                              id: `learningBlock.dielsAlder.legend.diene`,
                            }),
                      ],
                    }),
                    (0, T.jsxs)(`span`, {
                      className: `text-token-text-secondary inline-flex items-center gap-1.5`,
                      children: [
                        (0, T.jsx)(R, { color: D }),
                        a.stage === 2
                          ? (0, T.jsx)(t, {
                              defaultMessage: `from dienophile`,
                              id: `learningBlock.dielsAlder.legend.dienophileDerived`,
                            })
                          : (0, T.jsx)(t, {
                              defaultMessage: `dienophile · 2π`,
                              id: `learningBlock.dielsAlder.legend.dienophile`,
                            }),
                      ],
                    }),
                    a.stage > 0 &&
                      (0, T.jsxs)(`span`, {
                        className: `text-token-text-secondary inline-flex items-center gap-1.5`,
                        children: [
                          (0, T.jsx)(R, { color: O, dashed: a.stage === 1 }),
                          (0, T.jsx)(t, {
                            defaultMessage: `new bonds`,
                            id: `learningBlock.dielsAlder.legend.newBonds`,
                          }),
                        ],
                      }),
                  ],
                }),
              ],
            });
      }),
      (B = ({ setValues: e, values: n }) => {
        let i = r(),
          o = w(n);
        return (0, T.jsx)(l, {
          screenReaderContent: (0, T.jsx)(t, {
            defaultMessage: `Choose s-trans or s-cis, then move the reaction-stage control from reactants through the concerted transition state to product. Advancing rotates an s-trans diene into s-cis.`,
            id: `learningBlock.dielsAlder.controls.description`,
          }),
          children: (0, T.jsx)(m, {
            inputs: [
              {
                ariaLabel: i.formatMessage({
                  defaultMessage: `Diene conformation`,
                  id: `learningBlock.dielsAlder.controls.conformation`,
                }),
                max: 1,
                min: 0,
                onChange: (t) =>
                  e(
                    (e) => S(e, M[Math.round(t)]),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
                options: j,
                step: 1,
                value: +(o.conformation === `s-cis`),
                variable: i.formatMessage({
                  defaultMessage: `Diene`,
                  id: `learningBlock.dielsAlder.controls.conformation.visible`,
                }),
                variableFormat: `text`,
              },
              {
                ariaLabel: i.formatMessage({
                  defaultMessage: `Cycloaddition stage`,
                  id: `learningBlock.dielsAlder.controls.stage`,
                }),
                ariaValueText: P(i, o),
                max: 2,
                min: 0,
                onChange: (t) =>
                  e(
                    (e) => x(e, Math.round(t)),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
                showValueInput: !1,
                sliderStyle: `stepped`,
                step: 1,
                value: o.stage,
              },
            ],
          }),
        });
      }),
      (V = ({ values: e }) => {
        let n = r(),
          i = w(e);
        return (0, T.jsxs)(u, {
          reserveLines: 3,
          children: [
            (0, T.jsx)(c, { variant: `title`, children: P(n, i) }),
            (0, T.jsx)(c, {
              children:
                i.conformation === `s-trans`
                  ? (0, T.jsx)(t, {
                      defaultMessage: `The termini are too far apart; rotate the central single bond to reach s-cis.`,
                      id: `learningBlock.dielsAlder.caption.trans`,
                    })
                  : i.stage === 0
                    ? (0, T.jsx)(t, {
                        defaultMessage: `Both s-cis termini face the dienophile, aligning four plus two pi electrons.`,
                        id: `learningBlock.dielsAlder.caption.reactants`,
                      })
                    : i.stage === 1
                      ? (0, T.jsx)(t, {
                          defaultMessage: `C1–C5 and C4–C6 form together as all six pi electrons move cyclically.`,
                          id: `learningBlock.dielsAlder.caption.transition`,
                        })
                      : (0, T.jsx)(t, {
                          defaultMessage: `Two new sigma bonds close the ring; C2=C3 is the remaining double bond.`,
                          id: `learningBlock.dielsAlder.caption.product`,
                        }),
            }),
          ],
        });
      }));
  }))();
}
H();
export {
  V as DielsAlderCaption,
  B as DielsAlderControls,
  z as DielsAlderVisualization,
};
//# sourceMappingURL=visualization-69a44b5af85f.js.map
