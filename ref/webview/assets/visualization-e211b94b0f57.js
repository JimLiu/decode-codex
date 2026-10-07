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
import { n as f, t as p } from "./learning-block-katex-c3eca68090f3.js";
import { r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { i as g, r as _ } from "./learning-block-stroke-9948196f3e51.js";
import { o as v, u as y } from "./learning-block-pointer-label-ef1d0378e54b.js";
import { n as b, t as x } from "./learning-block-path-6cee608f096f.js";
import {
  a as S,
  i as C,
  n as w,
  o as T,
  r as E,
  s as D,
} from "./model-ffbb570f1ec8.js";
var O, k, A, j, M, N, P, F, I, L, R, z, B, V, H, U, W, G, K;
function q() {
  return (q = e(() => {
    (s(),
      r(),
      c(),
      m(),
      f(),
      y(),
      b(),
      g(),
      T(),
      (O = a()),
      (k = `var(--text-secondary)`),
      (A = `var(--border-heavy)`),
      (j = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (M = `var(--learning-block-color-secondary)`),
      (N = `var(--learning-block-color-companion)`),
      (P = `var(--learning-block-accent)`),
      (F = (e, t) =>
        t === `molten sodium chloride`
          ? e.formatMessage({
              id: `learningBlock.electrolyticCell.electrolyte.sodiumChloride`,
              defaultMessage: `Molten NaCl`,
            })
          : e.formatMessage({
              id: `learningBlock.electrolyticCell.electrolyte.leadBromide`,
              defaultMessage: `Molten PbBr₂`,
            })),
      (I = (e, t) => {
        switch (t) {
          case `power off`:
            return e.formatMessage({
              id: `learningBlock.electrolyticCell.stage.powerOff`,
              defaultMessage: `Power off`,
            });
          case `ion migration`:
            return e.formatMessage({
              id: `learningBlock.electrolyticCell.stage.ionMigration`,
              defaultMessage: `Ion migration`,
            });
          case `electrode reactions`:
            return e.formatMessage({
              id: `learningBlock.electrolyticCell.stage.electrodeReactions`,
              defaultMessage: `Electrode reactions`,
            });
          case `products formed`:
            return e.formatMessage({
              id: `learningBlock.electrolyticCell.stage.productsFormed`,
              defaultMessage: `Products formed`,
            });
        }
      }),
      (L = (e, t) => ({
        anode: e.formatMessage(
          {
            id: `learningBlock.electrolyticCell.product.gas`,
            defaultMessage: `{symbol} gas`,
          },
          { symbol: t.anodeProductSymbol },
        ),
        cathode: e.formatMessage(
          {
            id: `learningBlock.electrolyticCell.product.metal`,
            defaultMessage: `{symbol} metal`,
          },
          { symbol: t.cathodeProductSymbol },
        ),
      })),
      (R = (e, t, n) => {
        let r = S(t),
          i = L(e, r);
        switch (n) {
          case `power off`:
            return e.formatMessage(
              {
                id: `learningBlock.electrolyticCell.caption.powerOff`,
                defaultMessage: `{anion} and {cation} are mobile in the melt, but no applied potential drives electrolysis.`,
              },
              { anion: r.anion, cation: r.cation },
            );
          case `ion migration`:
            return e.formatMessage(
              {
                id: `learningBlock.electrolyticCell.caption.ionMigration`,
                defaultMessage: `{anion} moves to the positive anode and {cation} to the negative cathode; ions carry charge through the melt.`,
              },
              { anion: r.anion, cation: r.cation },
            );
          case `electrode reactions`:
            return e.formatMessage(
              {
                id: `learningBlock.electrolyticCell.caption.electrodeReactions`,
                defaultMessage: `{anion} is oxidized at the anode; {cation} is reduced at the cathode by electrons from the external circuit.`,
              },
              { anion: r.anion, cation: r.cation },
            );
          case `products formed`:
            return e.formatMessage(
              {
                id: `learningBlock.electrolyticCell.caption.productsFormed`,
                defaultMessage: `Electrical energy drives decomposition: {anodeProduct} forms at the anode and {cathodeProduct} at the cathode.`,
              },
              { anodeProduct: i.anode, cathodeProduct: i.cathode },
            );
        }
      }),
      (z = (e, t) =>
        `\\begin{gathered}${[`(+):\\;${e.anodeHalfEquationLatex}`, `(-):\\;${e.cathodeHalfEquationLatex}`, ...(t ? [e.overallEquationLatex] : [])].join(`\\\\`)}\\end{gathered}`),
      (B = ({ values: e }) => {
        let t = i(),
          n = D(e),
          r = w[n.stage],
          a = S(n.electrolyte),
          o = n.stage > 1;
        return (0, O.jsxs)(d, {
          children: [
            o
              ? (0, O.jsx)(l, { format: `katex`, children: z(a, n.stage > 2) })
              : null,
            (0, O.jsx)(l, { variant: `title`, children: I(t, r) }),
            (0, O.jsx)(l, { children: R(t, n.electrolyte, r) }),
          ],
        });
      }),
      (V = ({ values: e, setValues: t }) => {
        let r = i(),
          a = D(e),
          s = w[a.stage],
          c = r.formatMessage({
            id: `learningBlock.electrolyticCell.control.electrolyte`,
            defaultMessage: `Electrolyte`,
          }),
          l = r.formatMessage({
            id: `learningBlock.electrolyticCell.control.stage`,
            defaultMessage: `Electrolysis stage`,
          });
        return (0, O.jsx)(u, {
          screenReaderContent: (0, O.jsx)(n, {
            id: `learningBlock.electrolyticCell.control.instructions`,
            defaultMessage: `Choose a molten salt, then step through electrolysis.`,
          }),
          children: (0, O.jsx)(h, {
            inputs: [
              {
                min: 0,
                max: 1,
                step: 1,
                value: C(a.electrolyte),
                ariaLabel: c,
                options: [
                  { value: 0, label: F(r, `molten sodium chloride`) },
                  { value: 1, label: F(r, `molten lead(II) bromide`) },
                ],
                onChange: (e) =>
                  t(
                    (t) => D({ ...t, electrolyte: E(e) }),
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                min: 0,
                max: w.length - 1,
                step: 1,
                value: a.stage,
                sliderStyle: `stepped`,
                ariaLabel: l,
                ariaValueText: I(r, s),
                onChange: (e) =>
                  t(
                    (t) => D({ ...t, stage: e }),
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (H = ({ x: e, width: t, label: n, color: r }) =>
        (0, O.jsx)(`foreignObject`, {
          x: e,
          y: 69,
          width: t,
          height: 38,
          overflow: `visible`,
          children: (0, O.jsx)(`div`, {
            className: `flex h-full w-full items-start justify-center`,
            children: (0, O.jsx)(v, {
              contentClassName: `text-xs font-semibold`,
              contentStyle: { color: r },
              fill: j,
              pointerHeight: 5,
              pointerSide: `bottom`,
              stroke: r,
              strokeWidth: 1,
              children: n,
            }),
          }),
        })),
      (U = ({ x: e, y: t, latex: n, color: r, kind: i }) =>
        (0, O.jsxs)(`g`, {
          children: [
            i === `anion`
              ? (0, O.jsx)(`circle`, {
                  cx: e,
                  cy: t,
                  r: 14,
                  fill: j,
                  stroke: r,
                  strokeWidth: 2,
                })
              : (0, O.jsx)(`rect`, {
                  x: e - 15,
                  y: t - 13,
                  width: 30,
                  height: 26,
                  rx: 7,
                  fill: j,
                  stroke: r,
                  strokeWidth: 2,
                }),
            (0, O.jsx)(`foreignObject`, {
              x: e - 21,
              y: t - 10,
              width: 42,
              height: 20,
              overflow: `visible`,
              children: (0, O.jsx)(`div`, {
                className: `flex h-full w-full items-center justify-center text-xs font-semibold`,
                style: { color: r },
                children: (0, O.jsx)(p, { latex: n }),
              }),
            }),
          ],
        })),
      (W = (e, t, n, r) => {
        let i = F(e, t);
        if (n === `power off`)
          return e.formatMessage(
            {
              id: `learningBlock.electrolyticCell.visualization.ariaLabel.powerOff`,
              defaultMessage: `Electrolytic cell using {electrolyte}, power off. {anion} and {cation} are mobile in the melt, but there is no directed ion migration or driven electron flow in the external circuit.`,
            },
            { electrolyte: i, anion: r.anion, cation: r.cation },
          );
        if (n === `products formed`) {
          let t = L(e, r);
          return e.formatMessage(
            {
              id: `learningBlock.electrolyticCell.visualization.ariaLabel.products`,
              defaultMessage: `Electrolytic cell using {electrolyte}, products formed. {anion} moves to the positive anode and forms {anodeProduct}; {cation} moves to the negative cathode and forms {cathodeProduct}. Electrons leave the anode through the external circuit and enter the cathode.`,
            },
            {
              electrolyte: i,
              anion: r.anion,
              cation: r.cation,
              anodeProduct: t.anode,
              cathodeProduct: t.cathode,
            },
          );
        }
        return e.formatMessage(
          {
            id: `learningBlock.electrolyticCell.visualization.ariaLabel.powered`,
            defaultMessage: `Electrolytic cell using {electrolyte}, {stage}. {anion} moves to the positive anode for oxidation and {cation} moves to the negative cathode for reduction. Ions carry charge through the melt; electrons leave the anode through the external circuit and enter the cathode.`,
          },
          { electrolyte: i, stage: I(e, n), anion: r.anion, cation: r.cation },
        );
      }),
      (G = ({ powered: e, products: t, ariaLabel: n }) =>
        (0, O.jsxs)(`svg`, {
          viewBox: `0 0 160 126`,
          width: `100%`,
          height: `100%`,
          role: `img`,
          "aria-label": n,
          className: `h-full w-full`,
          children: [
            (0, O.jsx)(x, {
              path: `M45 66 V30 Q45 24 51 24 H63 M115 66 V30 Q115 24 109 24 H97`,
              color: e ? P : A,
              strokeWidth: 4,
            }),
            (0, O.jsx)(`rect`, {
              x: 63,
              y: 10,
              width: 34,
              height: 28,
              rx: 6,
              fill: j,
              stroke: e ? P : A,
              strokeWidth: 2,
            }),
            (0, O.jsx)(_, {
              from: { x: 72, y: 24 },
              to: { x: 80, y: 24 },
              color: e ? M : k,
              strokeWidth: 2,
            }),
            (0, O.jsx)(_, {
              from: { x: 76, y: 20 },
              to: { x: 76, y: 28 },
              color: e ? M : k,
              strokeWidth: 2,
            }),
            (0, O.jsx)(_, {
              from: { x: 84, y: 24 },
              to: { x: 92, y: 24 },
              color: e ? N : k,
              strokeWidth: 2,
            }),
            (0, O.jsx)(`rect`, {
              x: 12,
              y: 58,
              width: 136,
              height: 62,
              rx: 12,
              fill: `color-mix(in srgb, var(--learning-block-color-secondary) 12%, transparent)`,
              stroke: A,
              strokeWidth: 1.5,
            }),
            (0, O.jsx)(`rect`, {
              x: 38,
              y: 54,
              width: 15,
              height: 58,
              rx: 4,
              fill: A,
            }),
            (0, O.jsx)(`rect`, {
              x: 107,
              y: 54,
              width: 15,
              height: 58,
              rx: 4,
              fill: A,
            }),
            (0, O.jsx)(_, {
              from: { x: 80, y: 63 },
              to: { x: 80, y: 116 },
              color: j,
              strokeWidth: 3,
              variant: `guideDashed`,
              opacity: 1,
              dashArray: `2 4`,
            }),
            (0, O.jsx)(`circle`, {
              cx: 62,
              cy: 80,
              r: 9,
              fill: j,
              stroke: M,
              strokeWidth: 2,
            }),
            (0, O.jsx)(`rect`, {
              x: 91,
              y: 93,
              width: 18,
              height: 16,
              rx: 4,
              fill: j,
              stroke: N,
              strokeWidth: 2,
            }),
            e
              ? (0, O.jsxs)(O.Fragment, {
                  children: [
                    (0, O.jsx)(_, {
                      from: { x: 72, y: 96 },
                      to: { x: 56, y: 96 },
                      color: M,
                      strokeWidth: 2.5,
                      variant: `roundedArrowAccent`,
                    }),
                    (0, O.jsx)(_, {
                      from: { x: 88, y: 80 },
                      to: { x: 104, y: 80 },
                      color: N,
                      strokeWidth: 2.5,
                      variant: `roundedArrowAccent`,
                    }),
                  ],
                })
              : null,
            t
              ? (0, O.jsxs)(O.Fragment, {
                  children: [
                    (0, O.jsx)(`circle`, { cx: 57, cy: 68, r: 3, fill: M }),
                    (0, O.jsx)(`circle`, { cx: 58, cy: 108, r: 2.5, fill: M }),
                    (0, O.jsx)(`path`, {
                      d: `M103 91 H108 V112 H103 Z`,
                      fill: N,
                      fillOpacity: 0.8,
                    }),
                  ],
                })
              : null,
          ],
        })),
      (K = ({ values: e, presentationMode: n = `standard` }) => {
        let r = i(),
          a = D(e),
          o = S(a.electrolyte),
          s = w[a.stage],
          c = a.stage > 0,
          l = a.stage > 2,
          u = W(r, a.electrolyte, s, o);
        if (n === `thumbnail`)
          return (0, O.jsx)(G, { powered: c, products: l, ariaLabel: u });
        let d = r.formatMessage(
            t(
              c
                ? {
                    id: `learningBlock.electrolyticCell.anode.powered`,
                    defaultMessage: `Anode (+)`,
                  }
                : {
                    id: `learningBlock.electrolyticCell.anode.off`,
                    defaultMessage: `Anode`,
                  },
            ),
          ),
          f = r.formatMessage(
            t(
              c
                ? {
                    id: `learningBlock.electrolyticCell.cathode.powered`,
                    defaultMessage: `Cathode (−)`,
                  }
                : {
                    id: `learningBlock.electrolyticCell.cathode.off`,
                    defaultMessage: `Cathode`,
                  },
            ),
          ),
          p = c
            ? [
                { x: 162, y: 143 },
                { x: 190, y: 207 },
                { x: 190, y: 143 },
                { x: 162, y: 207 },
              ]
            : [
                { x: 165, y: 146 },
                { x: 244, y: 204 },
                { x: 164, y: 211 },
                { x: 248, y: 145 },
              ],
          m = c
            ? [
                { x: 257, y: 143 },
                { x: 237, y: 205 },
              ]
            : [
                { x: 174, y: 184 },
                { x: 247, y: 176 },
              ];
        return (0, O.jsx)(`div`, {
          className: `text-token-text-primary flex h-full min-h-0 w-full items-center justify-center px-6 pb-6`,
          children: (0, O.jsxs)(`svg`, {
            viewBox: `0 0 420 250`,
            width: `100%`,
            height: `100%`,
            role: `img`,
            "aria-label": u,
            className: `h-full max-h-[250px] w-full max-w-[560px]`,
            children: [
              (0, O.jsx)(x, {
                path: `M131 111 V38 Q131 29 140 29 H154 M289 111 V38 Q289 29 280 29 H266`,
                color: c ? P : A,
                strokeWidth: 3,
              }),
              (0, O.jsx)(`rect`, {
                x: 154,
                y: 1,
                width: 112,
                height: 56,
                rx: 8,
                fill: j,
                stroke: c ? P : A,
                strokeWidth: 2,
              }),
              (0, O.jsx)(`foreignObject`, {
                x: 158,
                y: 5,
                width: 104,
                height: 48,
                overflow: `visible`,
                children: (0, O.jsxs)(`div`, {
                  className: `flex h-full w-full flex-col items-center justify-center px-1 text-center`,
                  children: [
                    (0, O.jsx)(`span`, {
                      className: `text-xs leading-4 font-semibold whitespace-normal`,
                      children: r.formatMessage({
                        id: `learningBlock.electrolyticCell.source`,
                        defaultMessage: `DC source`,
                      }),
                    }),
                    (0, O.jsxs)(`span`, {
                      className: `flex w-12 items-center justify-between text-xs font-semibold`,
                      style: { color: c ? P : k },
                      children: [
                        (0, O.jsx)(`span`, { children: `+` }),
                        (0, O.jsx)(`span`, { children: `−` }),
                      ],
                    }),
                  ],
                }),
              }),
              c
                ? (0, O.jsxs)(O.Fragment, {
                    children: [
                      (0, O.jsx)(_, {
                        from: { x: 131, y: 88 },
                        to: { x: 131, y: 60 },
                        color: P,
                        strokeWidth: 2.5,
                        variant: `roundedArrowAccent`,
                        label: `e⁻`,
                        labelColor: k,
                        labelPlacement: `left`,
                      }),
                      (0, O.jsx)(_, {
                        from: { x: 289, y: 60 },
                        to: { x: 289, y: 88 },
                        color: P,
                        strokeWidth: 2.5,
                        variant: `roundedArrowAccent`,
                        label: `e⁻`,
                        labelColor: k,
                        labelPlacement: `right`,
                      }),
                    ],
                  })
                : null,
              (0, O.jsx)(`rect`, {
                x: 26,
                y: 108,
                width: 368,
                height: 124,
                rx: 15,
                fill: `color-mix(in srgb, var(--learning-block-color-secondary) 12%, transparent)`,
                stroke: A,
                strokeWidth: 1.5,
              }),
              (0, O.jsx)(`rect`, {
                x: 118,
                y: 104,
                width: 26,
                height: 116,
                rx: 5,
                fill: A,
              }),
              (0, O.jsx)(`rect`, {
                x: 276,
                y: 104,
                width: 26,
                height: 116,
                rx: 5,
                fill: A,
              }),
              (0, O.jsx)(`rect`, {
                x: 205,
                y: 114,
                width: 10,
                height: 113,
                rx: 3,
                fill: j,
                stroke: j,
                strokeWidth: 1,
                strokeDasharray: `1.5 3`,
              }),
              (0, O.jsx)(H, { x: 2, width: 196, label: d, color: c ? M : k }),
              (0, O.jsx)(H, { x: 222, width: 196, label: f, color: c ? N : k }),
              p
                .slice(0, o.anionCount)
                .map((e, t) =>
                  (0, O.jsx)(
                    U,
                    { ...e, latex: o.anionLatex, color: M, kind: `anion` },
                    `anion-${t}`,
                  ),
                ),
              m
                .slice(0, o.cationCount)
                .map((e, t) =>
                  (0, O.jsx)(
                    U,
                    { ...e, latex: o.cationLatex, color: N, kind: `cation` },
                    `cation-${t}`,
                  ),
                ),
              c
                ? (0, O.jsxs)(O.Fragment, {
                    children: [
                      (0, O.jsx)(_, {
                        from: { x: 196, y: 176 },
                        to: { x: 151, y: 176 },
                        color: M,
                        strokeWidth: 2.5,
                        variant: `roundedArrowAccent`,
                      }),
                      (0, O.jsx)(_, {
                        from: { x: 224, y: 176 },
                        to: { x: 269, y: 176 },
                        color: N,
                        strokeWidth: 2.5,
                        variant: `roundedArrowAccent`,
                      }),
                    ],
                  })
                : null,
              l
                ? (0, O.jsxs)(O.Fragment, {
                    children: [
                      [
                        { x: 151, y: 133, r: 4 },
                        { x: 155, y: 155, r: 3.5 },
                        { x: 151, y: 193, r: 3 },
                        { x: 154, y: 212, r: 2.5 },
                      ].map((e, t) =>
                        (0, O.jsx)(
                          `circle`,
                          {
                            cx: e.x,
                            cy: e.y,
                            r: e.r,
                            fill: M,
                            fillOpacity: 0.8,
                          },
                          `bubble-${t}`,
                        ),
                      ),
                      (0, O.jsx)(`path`, {
                        d: `M268 143 Q272 138 276 143 V216 H268 Z`,
                        fill: N,
                        fillOpacity: 0.8,
                      }),
                    ],
                  })
                : null,
              (0, O.jsx)(`foreignObject`, {
                x: 120,
                y: 232,
                width: 180,
                height: 18,
                overflow: `visible`,
                children: (0, O.jsx)(`div`, {
                  className: `flex h-full w-full items-center justify-center text-xs font-semibold whitespace-normal`,
                  style: { color: k },
                  children: F(r, a.electrolyte),
                }),
              }),
            ],
          }),
        });
      }));
  }))();
}
q();
export { B as Caption, V as Controls, K as Visualization };
//# sourceMappingURL=visualization-e211b94b0f57.js.map
