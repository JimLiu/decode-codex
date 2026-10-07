import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { a, n as o, r as s, t as c } from "./control-panel-8a714d48e044.js";
import { n as l, t as u } from "./learning-block-katex-c3eca68090f3.js";
import { o as d, r as f } from "./input-selector-0899bf1ff342.js";
import { n as p, r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { n as g, t as _ } from "./learning-block-image-icon-22e99e57012f.js";
import { n as v, t as y } from "./svg-arrow-110061980a04.js";
var b;
function x() {
  return (x = e(() => {
    b =
      `` +
      new URL(
        `image-icon-lungs-v1@3x-fee927584162.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var S;
function C() {
  return (C = e(() => {
    (x(), (S = { lungs: { colorMode: `semantic`, source: b } }));
  }))();
}
var w, T;
function E() {
  return (E = e(() => {
    ((w = (e) =>
      Number.isFinite(e) ? Math.min(2, Math.max(0, Math.round(e))) : 0),
      (T = (e) => {
        let t = w(e);
        if (t === 2)
          return {
            selection: t,
            thoraxes: [
              {
                active: !0,
                flowing: !1,
                heading: `endInhale`,
                phase: `inhale`,
                pressure: `equal`,
              },
              {
                active: !0,
                flowing: !1,
                heading: `endExhale`,
                phase: `exhale`,
                pressure: `equal`,
              },
            ],
          };
        let n = t === 0 ? `inhale` : `exhale`,
          r = n === `inhale` ? `exhale` : `inhale`,
          i = (e, t) => ({
            active: t,
            flowing: !0,
            heading: e === `inhale` ? `inhalation` : `exhalation`,
            phase: e,
            pressure: e === `inhale` ? `below` : `above`,
          });
        return { selection: t, thoraxes: [i(n, !0), i(r, !1)] };
      }));
  }))();
}
var D, O, k, A, j, M, N;
function P() {
  return (P = e(() => {
    (n(),
      a(),
      d(),
      m(),
      l(),
      g(),
      v(),
      C(),
      E(),
      (D = i()),
      (O = ({ heading: e }) => {
        switch (e) {
          case `inhalation`:
            return (0, D.jsx)(t, {
              id: `learningBlock.breathingMechanics.inhalation`,
              defaultMessage: `Inhalation`,
            });
          case `exhalation`:
            return (0, D.jsx)(t, {
              id: `learningBlock.breathingMechanics.exhalation`,
              defaultMessage: `Exhalation`,
            });
          case `endInhale`:
            return (0, D.jsx)(t, {
              id: `learningBlock.breathingMechanics.endInhale`,
              defaultMessage: `End inhale`,
            });
          case `endExhale`:
            return (0, D.jsx)(t, {
              id: `learningBlock.breathingMechanics.endExhale`,
              defaultMessage: `End exhale`,
            });
        }
      }),
      (k = (e) =>
        `P_{\\mathrm{alv}} ${e === `below` ? `<` : e === `above` ? `>` : `=`} P_{\\mathrm{atm}}`),
      (A = ({ thorax: e }) => {
        let { active: t, flowing: n, phase: r, pressure: i } = e,
          a = r === `inhale`,
          o = t
            ? `var(--learning-block-accent)`
            : `var(--learning-block-color-companion)`,
          s = n ? o : `var(--learning-block-color-secondary)`,
          c = a ? 184 : 154,
          l = a ? 194 : 185,
          d = a ? 34 : 42,
          f = a ? 186 : 178;
        return (0, D.jsxs)(`div`, {
          className: `relative min-w-0 flex-1`,
          children: [
            (0, D.jsx)(`div`, {
              className: `text-token-text-primary flex min-h-5 items-center justify-center text-center text-xs font-semibold`,
              children: (0, D.jsx)(O, { heading: e.heading }),
            }),
            (0, D.jsxs)(`svg`, {
              "aria-hidden": `true`,
              className: `block h-auto w-full`,
              viewBox: `0 0 220 232`,
              children: [
                (0, D.jsx)(_, {
                  asset: S.lungs,
                  x: d + 9,
                  y: 43,
                  width: f - d - 18,
                  height: c - 41,
                }),
                (0, D.jsx)(`path`, {
                  d: `M 110 41 C ${a ? 58 : 67} 44 ${d} 68 ${d} 119 L ${d + 3} ${l} Q 110 ${l + 20} ${f - 3} ${l} L ${f} 119 C ${f} 68 ${a ? 162 : 153} 44 110 41`,
                  fill: `none`,
                  stroke: `var(--border-heavy)`,
                  strokeDasharray: `4 5`,
                  strokeWidth: `1.75`,
                }),
                (0, D.jsx)(`path`, {
                  d: `M 105 49 C 93 53 ${d + 13} 73 ${d + 16} 132 C ${d + 17} 155 ${d + 26} ${c - 1} 101 ${c - 5} L 106 67 Z`,
                  fill: `var(--learning-block-color-primary)`,
                  fillOpacity: `0.3`,
                }),
                (0, D.jsx)(`path`, {
                  d: `M 115 49 C 127 53 ${f - 13} 73 ${f - 16} 132 C ${f - 17} 155 ${f - 26} ${c - 1} 119 ${c - 5} L 114 67 Z`,
                  fill: `var(--learning-block-color-primary)`,
                  fillOpacity: `0.3`,
                }),
                (0, D.jsx)(`path`, {
                  d: `M 110 15 L 110 69 M 110 68 L 93 89 M 110 68 L 127 89`,
                  fill: `none`,
                  stroke: `var(--text-primary)`,
                  strokeLinecap: `round`,
                  strokeWidth: `4`,
                }),
                [82, 105, 128, 151].map((e, t) => {
                  let n = a ? 5 : -1,
                    r = a ? -7 : 8;
                  return (0, D.jsxs)(
                    `g`,
                    {
                      children: [
                        (0, D.jsx)(`path`, {
                          d: `M 104 ${e} Q 70 ${e + r} ${d + n + t * 2} ${e + 8}`,
                          fill: `none`,
                          stroke: `var(--learning-block-color-secondary)`,
                          strokeLinecap: `round`,
                          strokeWidth: `3`,
                        }),
                        (0, D.jsx)(`path`, {
                          d: `M 116 ${e} Q 150 ${e + r} ${f - n - t * 2} ${e + 8}`,
                          fill: `none`,
                          stroke: `var(--learning-block-color-secondary)`,
                          strokeLinecap: `round`,
                          strokeWidth: `3`,
                        }),
                      ],
                    },
                    e,
                  );
                }),
                (0, D.jsx)(`path`, {
                  d: `M ${d + 7} ${l} Q 110 ${c} ${f - 7} ${l}`,
                  fill: `none`,
                  stroke: s,
                  strokeLinecap: `round`,
                  strokeWidth: t ? 5.5 : 5,
                }),
                n &&
                  (0, D.jsxs)(D.Fragment, {
                    children: [
                      (0, D.jsx)(y, {
                        anchor: { x: 110, y: a ? 10 : 67 },
                        toward: { x: 110, y: a ? 69 : 10 },
                        size: 1,
                        strokeWidth: 3,
                        color: o,
                      }),
                      (0, D.jsx)(y, {
                        anchor: { x: a ? 39 : 22, y: a ? 78 : 55 },
                        toward: { x: a ? 18 : 42, y: a ? 54 : 79 },
                        size: 1,
                        strokeWidth: 2.5,
                        color: o,
                      }),
                      (0, D.jsx)(y, {
                        anchor: { x: a ? 181 : 198, y: a ? 78 : 55 },
                        toward: { x: a ? 202 : 178, y: a ? 54 : 79 },
                        size: 1,
                        strokeWidth: 2.5,
                        color: o,
                      }),
                      (0, D.jsx)(y, {
                        anchor: { x: 110, y: a ? 202 : 224 },
                        toward: { x: 110, y: a ? 230 : 188 },
                        size: 1,
                        strokeWidth: 2.5,
                        color: o,
                      }),
                    ],
                  }),
              ],
            }),
            (0, D.jsx)(`div`, {
              className: `text-token-text-secondary flex min-h-5 items-center justify-center text-center text-xs`,
              children: (0, D.jsx)(u, { latex: k(i) }),
            }),
          ],
        });
      }),
      (j = ({ values: e, presentationMode: n }) => {
        let i = r(),
          { selection: a, thoraxes: o } = T(e.phase),
          s =
            a === 0
              ? i.formatMessage({
                  id: `learningBlock.breathingMechanics.inhaleAria`,
                  defaultMessage: `Inhalation compared with exhalation: ribs move up and out, the diaphragm contracts and moves down, the lungs expand, alveolar pressure falls below atmospheric pressure, and air flows in.`,
                })
              : a === 1
                ? i.formatMessage({
                    id: `learningBlock.breathingMechanics.exhaleAria`,
                    defaultMessage: `Exhalation compared with inhalation: ribs move down and in, the diaphragm relaxes and rises, the partly inflated lungs recoil, alveolar pressure rises above atmospheric pressure, and air flows out.`,
                  })
                : i.formatMessage({
                    id: `learningBlock.breathingMechanics.turningAria`,
                    defaultMessage: `The ends of inhalation and exhalation: the lungs remain inflated, alveolar and atmospheric pressures are equal, and airflow stops at both turning points.`,
                  });
        return n === `thumbnail`
          ? (0, D.jsx)(`div`, {
              role: `img`,
              "aria-label": s,
              className: `text-token-text-primary h-full w-full p-1`,
              children: (0, D.jsx)(`svg`, {
                "aria-hidden": `true`,
                className: `h-full w-full`,
                viewBox: `0 0 100 88`,
                children: o.map((e, t) => {
                  let n = e.phase === `inhale`,
                    r = t === 0 ? 27 : 73,
                    i = n ? 17 : 13,
                    a = e.active
                      ? `var(--learning-block-accent)`
                      : `var(--learning-block-color-companion)`;
                  return (0, D.jsxs)(
                    `g`,
                    {
                      children: [
                        (0, D.jsx)(`path`, {
                          d: `M ${r} 15 C ${r - i} 17 ${r - i} 30 ${r - i + 1} 56 Q ${r} 66 ${r + i - 1} 56 C ${r + i} 30 ${r + i} 17 ${r} 15`,
                          fill: `var(--learning-block-color-primary)`,
                          fillOpacity: `0.8`,
                        }),
                        (0, D.jsx)(`path`, {
                          d: `M ${r} 8 L ${r} 29 M ${r} 27 L ${r - 6} 35 M ${r} 27 L ${r + 6} 35`,
                          fill: `none`,
                          stroke: `var(--text-primary)`,
                          strokeLinecap: `round`,
                          strokeWidth: `2.5`,
                        }),
                        [31, 42, 53].map((e) =>
                          (0, D.jsx)(
                            `path`,
                            {
                              d: `M ${r - i - 2} ${e} Q ${r} ${e + (n ? -3 : 3)} ${r + i + 2} ${e}`,
                              fill: `none`,
                              stroke: `var(--learning-block-color-secondary)`,
                              strokeLinecap: `round`,
                              strokeWidth: `2`,
                            },
                            e,
                          ),
                        ),
                        (0, D.jsx)(`path`, {
                          d: `M ${r - i - 1} 67 Q ${r} ${n ? 66 : 56} ${r + i + 1} 67`,
                          fill: `none`,
                          stroke: e.flowing
                            ? a
                            : `var(--learning-block-color-secondary)`,
                          strokeLinecap: `round`,
                          strokeWidth: `3`,
                        }),
                        e.flowing &&
                          (0, D.jsxs)(D.Fragment, {
                            children: [
                              (0, D.jsx)(y, {
                                anchor: { x: r, y: n ? 1 : 19 },
                                toward: { x: r, y: n ? 20 : 0 },
                                size: 1,
                                strokeWidth: 2,
                                minLength: 10,
                                maxLength: 16,
                                color: a,
                              }),
                              (0, D.jsx)(y, {
                                anchor: { x: r, y: n ? 72 : 82 },
                                toward: { x: r, y: n ? 86 : 68 },
                                size: 1,
                                strokeWidth: 2,
                                minLength: 8,
                                maxLength: 11,
                                color: a,
                              }),
                            ],
                          }),
                      ],
                    },
                    e.heading,
                  );
                }),
              }),
            })
          : (0, D.jsx)(`div`, {
              role: `img`,
              "aria-label": s,
              className: `text-token-text-primary mx-auto flex h-full min-h-0 w-full max-w-[720px] items-center justify-center px-6 pb-6`,
              children: (0, D.jsxs)(`div`, {
                className: `min-h-0 w-full`,
                children: [
                  (0, D.jsx)(`div`, {
                    className: `text-token-text-tertiary mb-1 flex items-center justify-center text-center text-xs`,
                    children: (0, D.jsx)(t, {
                      id: `learningBlock.breathingMechanics.airwayRibs`,
                      defaultMessage: `Airway · lungs · ribs · diaphragm`,
                    }),
                  }),
                  (0, D.jsx)(`div`, {
                    className: `flex items-start gap-2 sm:gap-5`,
                    children: o.map((e, t) =>
                      (0, D.jsx)(A, { thorax: e }, `${e.heading}-${t}`),
                    ),
                  }),
                ],
              }),
            });
      }),
      (M = ({ values: e, setValues: t }) => {
        let n = r(),
          i = { ...e, phase: w(e.phase) },
          a = n.formatMessage({
            id: `learningBlock.breathingMechanics.inhalationOption`,
            defaultMessage: `Inhalation`,
          }),
          o = n.formatMessage({
            id: `learningBlock.breathingMechanics.exhalationOption`,
            defaultMessage: `Exhalation`,
          }),
          c = n.formatMessage({
            id: `learningBlock.breathingMechanics.turningOption`,
            defaultMessage: `Turning points`,
          });
        return (0, D.jsx)(s, {
          children: (0, D.jsx)(h, {
            inputs: [
              p(`phase`, { min: 0, max: 2, step: 1 }, i, t, {
                options: f([
                  { value: 0, label: a },
                  { value: 1, label: o },
                  { value: 2, label: c },
                ]),
                ariaLabel: n.formatMessage({
                  id: `learningBlock.breathingMechanics.phaseSelector`,
                  defaultMessage: `Breathing phase`,
                }),
                variable: n.formatMessage({
                  id: `learningBlock.breathingMechanics.phase`,
                  defaultMessage: `Phase`,
                }),
              }),
            ],
          }),
        });
      }),
      (N = ({ values: e }) => {
        let n = w(e.phase);
        return (0, D.jsx)(c, {
          children: (0, D.jsx)(o, {
            content:
              n === 0
                ? (0, D.jsx)(t, {
                    id: `learningBlock.breathingMechanics.inhaleCaption`,
                    defaultMessage: `Active inhale: ribs rise, diaphragm contracts down; lungs expand and air flows in`,
                  })
                : n === 1
                  ? (0, D.jsx)(t, {
                      id: `learningBlock.breathingMechanics.exhaleCaption`,
                      defaultMessage: `Passive exhale: ribs settle, diaphragm relaxes up; lungs recoil and air flows out`,
                    })
                  : (0, D.jsx)(t, {
                      id: `learningBlock.breathingMechanics.turningCaption`,
                      defaultMessage: `At both turning points, pressures match and airflow stops`,
                    }),
          }),
        });
      }));
  }))();
}
P();
export { N as Caption, M as Controls, j as Visualization };
//# sourceMappingURL=visualization-4c57cead5029.js.map
