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
import { o as f, r as p } from "./input-selector-0899bf1ff342.js";
import { r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { i as g, r as _ } from "./learning-block-stroke-9948196f3e51.js";
import { i as v, n as y, r as b, t as x } from "./model-38ab54fedb73.js";
var S, C, w, T, E, D, O, k, A, j, M, N, P, F, I, L, R;
function z() {
  return (z = e(() => {
    (s(),
      (S = i()),
      n(),
      c(),
      f(),
      m(),
      g(),
      v(),
      (C = a()),
      (w = 600),
      (T = 278),
      (E = `var(--learning-block-color-primary)`),
      (D = `var(--learning-block-accent)`),
      (O = `var(--learning-block-color-secondary)`),
      (k = (e, t) => {
        switch (t) {
          case `ethene`:
            return e.formatMessage({
              id: `learningBlock.polymerization.monomer.ethene`,
              defaultMessage: `Ethene`,
            });
          case `propene`:
            return e.formatMessage({
              id: `learningBlock.polymerization.monomer.propene`,
              defaultMessage: `Propene`,
            });
          case `chloroethene`:
            return e.formatMessage({
              id: `learningBlock.polymerization.monomer.chloroethene`,
              defaultMessage: `Chloroethene`,
            });
          case `tetrafluoroethene`:
            return e.formatMessage({
              id: `learningBlock.polymerization.monomer.tetrafluoroethene`,
              defaultMessage: `Tetrafluoroethene`,
            });
        }
      }),
      (A = (e, t) => {
        switch (t) {
          case `ethene`:
            return e.formatMessage({
              id: `learningBlock.polymerization.polymer.polyethene`,
              defaultMessage: `poly(ethene)`,
            });
          case `propene`:
            return e.formatMessage({
              id: `learningBlock.polymerization.polymer.polypropene`,
              defaultMessage: `poly(propene)`,
            });
          case `chloroethene`:
            return e.formatMessage({
              id: `learningBlock.polymerization.polymer.polychloroethene`,
              defaultMessage: `poly(chloroethene)`,
            });
          case `tetrafluoroethene`:
            return e.formatMessage({
              id: `learningBlock.polymerization.polymer.polytetrafluoroethene`,
              defaultMessage: `poly(tetrafluoroethene)`,
            });
        }
      }),
      (j = (e, t) => ({ left: `${(e / w) * 100}%`, top: `${(t / T) * 100}%` })),
      (M = ({ value: e, x: t, y: n }) =>
        (0, C.jsx)(`span`, {
          className: `text-token-text-primary pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 text-xs font-semibold whitespace-nowrap`,
          style: j(t, n),
          children: e,
        })),
      (N = ({ children: e, x: t, y: n }) =>
        (0, C.jsx)(`span`, {
          className: `text-token-text-secondary pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 text-xs whitespace-nowrap`,
          style: j(t, n),
          children: e,
        })),
      (P = ({ state: e }) => {
        let t = e.monomer !== `ethene`,
          n = e.monomer === `tetrafluoroethene`;
        return (0, C.jsx)(`div`, {
          className: `size-20 overflow-hidden`,
          children: (0, C.jsxs)(`svg`, {
            "aria-hidden": `true`,
            className: `size-full`,
            viewBox: `0 0 80 80`,
            children: [
              [17, 22].map((e) =>
                (0, C.jsx)(
                  _,
                  {
                    from: { x: 29, y: e },
                    to: { x: 51, y: e },
                    variant: e === 22 ? `solidAccent` : `solidNeutral`,
                    color: e === 22 ? D : E,
                    strokeWidth: 2,
                  },
                  `double-${e}`,
                ),
              ),
              [
                [28, 16, 21, 10],
                [28, 23, 21, 29],
                [52, 16, 59, 10],
                [52, 23, 59, 29],
              ].map(([e, r, i, a], o) =>
                (0, C.jsx)(
                  _,
                  {
                    from: { x: e, y: r },
                    to: { x: i, y: a },
                    variant: `solidNeutral`,
                    color: n || (t && o === 2) ? O : `var(--text-tertiary)`,
                    strokeWidth: 2,
                  },
                  `monomer-branch-${o}`,
                ),
              ),
              (0, C.jsx)(_, {
                from: { x: 40, y: 33 },
                to: { x: 40, y: 43 },
                variant: `roundedArrowAccent`,
                color: D,
                strokeWidth: 2,
                arrowHeadLength: 4,
                arrowHeadHalfWidth: 3,
              }),
              (0, C.jsx)(_, {
                from: { x: 17, y: 57 },
                to: { x: 28, y: 57 },
                variant: `solidAccent`,
                color: D,
                strokeWidth: 2,
              }),
              (0, C.jsx)(_, {
                from: { x: 29, y: 57 },
                to: { x: 51, y: 57 },
                variant: `solidNeutral`,
                color: E,
                strokeWidth: 2,
              }),
              (0, C.jsx)(_, {
                from: { x: 52, y: 57 },
                to: { x: 63, y: 57 },
                variant: `solidAccent`,
                color: D,
                strokeWidth: 2,
              }),
              [
                [28, 53, 28, 47],
                [28, 61, 28, 67],
                [52, 53, 52, 47],
                [52, 61, 52, 67],
              ].map(([e, r, i, a], o) =>
                (0, C.jsx)(
                  _,
                  {
                    from: { x: e, y: r },
                    to: { x: i, y: a },
                    variant: `solidNeutral`,
                    color: n || (t && o === 2) ? O : `var(--text-tertiary)`,
                    strokeWidth: 2,
                  },
                  `repeat-branch-${o}`,
                ),
              ),
              [
                [22, 45, 17, 45],
                [17, 45, 17, 71],
                [17, 71, 22, 71],
                [58, 45, 63, 45],
                [63, 45, 63, 71],
                [63, 71, 58, 71],
              ].map(([e, t, n, r], i) =>
                (0, C.jsx)(
                  _,
                  {
                    from: { x: e, y: t },
                    to: { x: n, y: r },
                    variant: `solidNeutral`,
                    color: `var(--text-tertiary)`,
                  },
                  `bracket-${i}`,
                ),
              ),
            ],
          }),
        });
      }),
      (F = ({ state: e, compact: t }) => {
        let n = Math.min(e.units, 3),
          r = t ? 94 : 38,
          i = ((t ? 506 : 562) - r) / n,
          a = Math.min(t ? 52 : 62, i * 0.48),
          o = t ? Math.min(e.units, 4) : e.units,
          s = Math.min(
            t ? 50 : 64,
            ((t ? 482 : 546) - (t ? 118 : 54)) / Math.max(1, o * 2 - 1),
          ),
          c = s * (o * 2 - 1),
          l = (w - c) / 2,
          u = l + c;
        return (0, C.jsxs)(`div`, {
          className: `text-token-text-primary relative mx-auto h-[278px] w-full max-w-[720px] overflow-hidden max-sm:h-[266px]`,
          children: [
            (0, C.jsxs)(`svg`, {
              "aria-hidden": `true`,
              className: `absolute inset-0 size-full`,
              viewBox: `0 0 ${w} ${T}`,
              preserveAspectRatio: `none`,
              children: [
                Array.from({ length: n }, (e, t) => {
                  let n = r + i * (t + 0.5),
                    o = n - a / 2,
                    s = n + a / 2;
                  return (0, C.jsxs)(
                    S.Fragment,
                    {
                      children: [
                        (0, C.jsx)(_, {
                          from: { x: o + 6, y: 45 },
                          to: { x: s - 6, y: 45 },
                          variant: `solidNeutral`,
                          color: E,
                        }),
                        (0, C.jsx)(_, {
                          from: { x: o + 6, y: 52 },
                          to: { x: s - 6, y: 52 },
                          variant: `solidAccent`,
                          color: D,
                        }),
                        (0, C.jsx)(_, {
                          from: { x: o - 4, y: 43 },
                          to: { x: o - 13, y: 30 },
                          variant: `solidNeutral`,
                          color: O,
                        }),
                        (0, C.jsx)(_, {
                          from: { x: o - 4, y: 54 },
                          to: { x: o - 13, y: 66 },
                          variant: `solidNeutral`,
                          color: O,
                        }),
                        (0, C.jsx)(_, {
                          from: { x: s + 4, y: 43 },
                          to: { x: s + 13, y: 30 },
                          variant: `solidNeutral`,
                          color: O,
                        }),
                        (0, C.jsx)(_, {
                          from: { x: s + 4, y: 54 },
                          to: { x: s + 13, y: 66 },
                          variant: `solidNeutral`,
                          color: O,
                        }),
                      ],
                    },
                    `monomer-${t}`,
                  );
                }),
                (0, C.jsx)(_, {
                  from: { x: w / 2, y: 85 },
                  to: { x: w / 2, y: 107 },
                  variant: `roundedArrowAccent`,
                  color: D,
                  strokeWidth: 2.5,
                  arrowHeadLength: 7,
                  arrowHeadHalfWidth: 5,
                }),
                (0, C.jsx)(_, {
                  from: { x: l - 25, y: 149 },
                  to: { x: l - 8, y: 149 },
                  variant: `solidAccent`,
                  color: D,
                }),
                Array.from({ length: o * 2 - 1 }, (e, t) => {
                  let n = l + s * t,
                    r = t % 2 == 1;
                  return (0, C.jsx)(
                    _,
                    {
                      from: { x: n + 7, y: 149 },
                      to: { x: n + s - 7, y: 149 },
                      variant: r ? `solidAccent` : `solidNeutral`,
                      color: r ? D : E,
                      strokeWidth: r ? 2.5 : 2,
                    },
                    `chain-bond-${t}`,
                  );
                }),
                (0, C.jsx)(_, {
                  from: { x: u + 8, y: 149 },
                  to: { x: u + 25, y: 149 },
                  variant: `solidAccent`,
                  color: D,
                }),
                Array.from({ length: o * 2 }, (e, t) => {
                  let n = l + s * t;
                  return (0, C.jsxs)(
                    S.Fragment,
                    {
                      children: [
                        (0, C.jsx)(_, {
                          from: { x: n, y: 141 },
                          to: { x: n, y: 127 },
                          variant: `solidNeutral`,
                          color: O,
                        }),
                        (0, C.jsx)(_, {
                          from: { x: n, y: 157 },
                          to: { x: n, y: 171 },
                          variant: `solidNeutral`,
                          color: O,
                        }),
                      ],
                    },
                    `chain-substituent-${t}`,
                  );
                }),
                (0, C.jsx)(_, {
                  from: { x: 250, y: 224 },
                  to: { x: 267, y: 224 },
                  variant: `solidAccent`,
                  color: D,
                }),
                (0, C.jsx)(_, {
                  from: { x: 284, y: 224 },
                  to: { x: 316, y: 224 },
                  variant: `solidNeutral`,
                  color: E,
                }),
                (0, C.jsx)(_, {
                  from: { x: 333, y: 224 },
                  to: { x: 350, y: 224 },
                  variant: `solidAccent`,
                  color: D,
                }),
                [276, 324].map((e) =>
                  (0, C.jsxs)(
                    S.Fragment,
                    {
                      children: [
                        (0, C.jsx)(_, {
                          from: { x: e, y: 216 },
                          to: { x: e, y: 206 },
                          variant: `solidNeutral`,
                          color: O,
                        }),
                        (0, C.jsx)(_, {
                          from: { x: e, y: 232 },
                          to: { x: e, y: 242 },
                          variant: `solidNeutral`,
                          color: O,
                        }),
                      ],
                    },
                    `repeat-substituent-${e}`,
                  ),
                ),
                (0, C.jsx)(_, {
                  from: { x: 255, y: 196 },
                  to: { x: 247, y: 196 },
                  variant: `solidNeutral`,
                  color: `var(--text-tertiary)`,
                }),
                (0, C.jsx)(_, {
                  from: { x: 247, y: 196 },
                  to: { x: 247, y: 252 },
                  variant: `solidNeutral`,
                  color: `var(--text-tertiary)`,
                }),
                (0, C.jsx)(_, {
                  from: { x: 247, y: 252 },
                  to: { x: 255, y: 252 },
                  variant: `solidNeutral`,
                  color: `var(--text-tertiary)`,
                }),
                (0, C.jsx)(_, {
                  from: { x: 345, y: 196 },
                  to: { x: 353, y: 196 },
                  variant: `solidNeutral`,
                  color: `var(--text-tertiary)`,
                }),
                (0, C.jsx)(_, {
                  from: { x: 353, y: 196 },
                  to: { x: 353, y: 252 },
                  variant: `solidNeutral`,
                  color: `var(--text-tertiary)`,
                }),
                (0, C.jsx)(_, {
                  from: { x: 353, y: 252 },
                  to: { x: 345, y: 252 },
                  variant: `solidNeutral`,
                  color: `var(--text-tertiary)`,
                }),
              ],
            }),
            Array.from({ length: n }, (t, o) => {
              let s = r + i * (o + 0.5),
                c = s - a / 2,
                l = s + a / 2;
              return (0, C.jsxs)(
                S.Fragment,
                {
                  children: [
                    (0, C.jsx)(M, { value: `C`, x: c, y: 48 }),
                    (0, C.jsx)(M, { value: `C`, x: l, y: 48 }),
                    (0, C.jsx)(M, { value: e.leftTop, x: c - 18, y: 23 }),
                    (0, C.jsx)(M, { value: e.leftBottom, x: c - 18, y: 74 }),
                    (0, C.jsx)(M, { value: e.rightTop, x: l + 18, y: 23 }),
                    (0, C.jsx)(M, { value: e.rightBottom, x: l + 18, y: 74 }),
                    o < n - 1
                      ? (0, C.jsx)(N, {
                          x: r + i * (o + 1),
                          y: 48,
                          children: `+`,
                        })
                      : null,
                  ],
                },
                `monomer-label-${o}`,
              );
            }),
            e.units > n
              ? (0, C.jsx)(N, { x: t ? 494 : 533, y: 48, children: `⋯` })
              : null,
            Array.from({ length: o * 2 }, (t, n) => {
              let r = l + s * n,
                i = n % 2 == 0;
              return (0, C.jsxs)(
                S.Fragment,
                {
                  children: [
                    (0, C.jsx)(M, { value: `C`, x: r, y: 149 }),
                    (0, C.jsx)(M, {
                      value: i ? e.leftTop : e.rightTop,
                      x: r,
                      y: 120,
                    }),
                    (0, C.jsx)(M, {
                      value: i ? e.leftBottom : e.rightBottom,
                      x: r,
                      y: 178,
                    }),
                  ],
                },
                `chain-label-${n}`,
              );
            }),
            t && e.units > o
              ? (0, C.jsx)(N, { x: u + 34, y: 149, children: `⋯` })
              : null,
            (0, C.jsx)(M, { value: `C`, x: 276, y: 224 }),
            (0, C.jsx)(M, { value: `C`, x: 324, y: 224 }),
            (0, C.jsx)(M, { value: e.leftTop, x: 276, y: 201 }),
            (0, C.jsx)(M, { value: e.leftBottom, x: 276, y: 247 }),
            (0, C.jsx)(M, { value: e.rightTop, x: 324, y: 201 }),
            (0, C.jsx)(M, { value: e.rightBottom, x: 324, y: 247 }),
            (0, C.jsx)(N, { x: 365, y: 246, children: `n` }),
          ],
        });
      }),
      (I = ({ values: e, presentationMode: t }) => {
        let n = r(),
          i = b(e),
          a = t === `thumbnail`,
          o = n.formatMessage(
            {
              id: `learningBlock.polymerization.visual.aria`,
              defaultMessage: `{units, plural, one {# {monomer} monomer with a carbon-carbon double bond forms a {polymer} repeat unit} other {# {monomer} monomers with carbon-carbon double bonds form a continuous {polymer} chain with # repeat units}}. Each double bond becomes a single bond, substituents are retained, and the chain continues at both ends.`,
            },
            {
              monomer: k(n, i.monomer),
              polymer: A(n, i.monomer),
              units: i.units,
            },
          );
        return (0, C.jsx)(`div`, {
          role: `img`,
          "aria-label": o,
          className: `w-full min-w-0`,
          children: a
            ? (0, C.jsx)(P, { state: i })
            : (0, C.jsx)(F, { state: i, compact: !1 }),
        });
      }),
      (L = ({ values: e, setValues: n }) => {
        let i = r(),
          a = b(e),
          s = p(x.map((e, t) => ({ value: t, label: k(i, e) })));
        return (0, C.jsx)(u, {
          screenReaderContent: (0, C.jsx)(t, {
            id: `learningBlock.polymerization.controls.instructions`,
            defaultMessage: `Choose an alkene, then change the number of linked repeat units shown.`,
          }),
          children: (0, C.jsx)(h, {
            inputs: [
              {
                min: 0,
                max: x.length - 1,
                step: 1,
                value: x.indexOf(a.monomer),
                options: s,
                optionLabelFormat: `text`,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.polymerization.controls.monomer`,
                  defaultMessage: `Alkene monomer`,
                }),
                onChange: (e) => {
                  let t = x[Math.round(e)] ?? `ethene`;
                  n(
                    (e) => ({ ...e, monomer: t }),
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
              {
                min: 0,
                max: y.length - 1,
                step: 1,
                value: a.unitStage,
                sliderStyle: `stepped`,
                showValueInput: !1,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.polymerization.controls.units`,
                  defaultMessage: `Linked repeat units shown`,
                }),
                ariaValueText: i.formatMessage(
                  {
                    id: `learningBlock.polymerization.controls.units.value`,
                    defaultMessage: `{units, plural, one {# repeat unit} other {# repeat units}}`,
                  },
                  { units: a.units },
                ),
                onChange: (e) => {
                  n(
                    (t) => ({ ...t, unitStage: Math.round(e) }),
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
            ],
          }),
        });
      }),
      (R = ({ values: e }) => {
        let t = r(),
          n = b(e);
        return (0, C.jsx)(d, {
          children: (0, C.jsx)(l, {
            content: t.formatMessage(
              {
                id: `learningBlock.polymerization.caption`,
                defaultMessage: `{units, plural, one {# {monomer} monomer forms # {polymer} repeat unit} other {# {monomer} monomers form # {polymer} repeat units}}`,
              },
              {
                monomer: k(t, n.monomer),
                polymer: A(t, n.monomer),
                units: n.units,
              },
            ),
          }),
        });
      }));
  }))();
}
z();
export { R as Caption, L as Controls, I as Visualization };
//# sourceMappingURL=visualization-ce2c16c78d61.js.map
