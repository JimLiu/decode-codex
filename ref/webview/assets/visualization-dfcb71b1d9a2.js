import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Oin as t,
  Rin as n,
  cfn as r,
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
import { n as p, t as m } from "./type-ea91da6d3b05.js";
var h, g, _, v, y;
function b() {
  return (b = e(() => {
    (m(),
      (h = p.parameters.initial_sample.allowedValues),
      (g = (e) => ({
        initial_sample: h.includes(e.initial_sample)
          ? e.initial_sample
          : p.parameters.initial_sample.defaultValue,
      })),
      (_ = (e, t) => Array.from({ length: t }, () => e)),
      (v = (e) => {
        switch (e) {
          case `monatomic element`:
            return _([`A`], 12);
          case `diatomic element`:
            return _([`A`, `A`], 12);
          case `molecular compound`:
            return _([`A`, `B`], 12);
          case `mixture of elements`:
            return [
              [`A`, `A`],
              [`B`],
              [`A`, `A`],
              [`B`],
              [`B`],
              [`A`, `A`],
              [`B`],
              [`A`, `A`],
              [`A`, `A`],
              [`B`],
              [`A`, `A`],
              [`B`],
            ];
          case `mixture of element and compound`:
            return [
              [`A`, `B`],
              [`C`, `C`],
              [`A`, `B`],
              [`C`, `C`],
              [`C`, `C`],
              [`A`, `B`],
              [`C`, `C`],
              [`A`, `B`],
              [`A`, `B`],
              [`C`, `C`],
              [`A`, `B`],
              [`C`, `C`],
            ];
          case `mixture of compounds`:
            return [
              [`A`, `B`],
              [`A`, `C`, `A`],
              [`A`, `B`],
              [`A`, `C`, `A`],
              [`A`, `C`, `A`],
              [`A`, `B`],
              [`A`, `C`, `A`],
              [`A`, `B`],
              [`A`, `B`],
              [`A`, `C`, `A`],
              [`A`, `B`],
              [`A`, `C`, `A`],
            ];
        }
      }),
      (y = (e) =>
        e === `monatomic element` || e === `diatomic element`
          ? `element`
          : e === `molecular compound`
            ? `compound`
            : `mixture`));
  }))();
}
var x, S, C, w, T, E, D, O, k, A, j, M, N;
function P() {
  return (P = e(() => {
    (o(),
      (x = r()),
      t(),
      s(),
      d(),
      b(),
      (S = i()),
      (C = [
        [70, 59],
        [170, 51],
        [270, 59],
        [370, 51],
        [104, 116],
        [204, 124],
        [304, 116],
        [404, 124],
        [70, 185],
        [170, 177],
        [270, 185],
        [370, 177],
      ]),
      (w = [
        [72, 68],
        [173, 58],
        [274, 68],
        [375, 58],
        [476, 68],
        [577, 58],
        [80, 167],
        [181, 177],
        [282, 167],
        [383, 177],
        [484, 167],
        [585, 177],
      ]),
      (T = [
        [66, 64],
        [150, 54],
        [234, 64],
        [66, 166],
        [150, 176],
        [234, 166],
      ]),
      (E = {
        A: `var(--learning-block-color-primary)`,
        B: `var(--learning-block-color-secondary)`,
        C: `var(--learning-block-color-third)`,
      }),
      (D = (e, t) => {
        switch (t) {
          case `monatomic element`:
            return e.formatMessage({
              id: `learningBlock.elementCompoundMixture.option.monatomicElement`,
              defaultMessage: `Monatomic element`,
            });
          case `diatomic element`:
            return e.formatMessage({
              id: `learningBlock.elementCompoundMixture.option.diatomicElement`,
              defaultMessage: `Diatomic element`,
            });
          case `molecular compound`:
            return e.formatMessage({
              id: `learningBlock.elementCompoundMixture.option.molecularCompound`,
              defaultMessage: `Molecular compound`,
            });
          case `mixture of elements`:
            return e.formatMessage({
              id: `learningBlock.elementCompoundMixture.option.mixtureOfElements`,
              defaultMessage: `Mixture of elements`,
            });
          case `mixture of element and compound`:
            return e.formatMessage({
              id: `learningBlock.elementCompoundMixture.option.mixtureElementCompound`,
              defaultMessage: `Element + compound`,
            });
          case `mixture of compounds`:
            return e.formatMessage({
              id: `learningBlock.elementCompoundMixture.option.mixtureOfCompounds`,
              defaultMessage: `Mixture of compounds`,
            });
        }
      }),
      (O = (e, t) => {
        switch (t) {
          case `monatomic element`:
            return e.formatMessage({
              id: `learningBlock.elementCompoundMixture.caption.monatomic`,
              defaultMessage: `Element: every particle is one atom of the same type`,
            });
          case `diatomic element`:
            return e.formatMessage({
              id: `learningBlock.elementCompoundMixture.caption.diatomic`,
              defaultMessage: `Element: every particle is the same bonded pair of one atom type`,
            });
          case `molecular compound`:
            return e.formatMessage({
              id: `learningBlock.elementCompoundMixture.caption.compound`,
              defaultMessage: `Compound: every particle has the same two different atoms joined together`,
            });
          case `mixture of elements`:
            return e.formatMessage({
              id: `learningBlock.elementCompoundMixture.caption.elements`,
              defaultMessage: `Mixture: two elemental particle types are together but not joined to each other`,
            });
          case `mixture of element and compound`:
            return e.formatMessage({
              id: `learningBlock.elementCompoundMixture.caption.elementCompound`,
              defaultMessage: `Mixture: an elemental molecule and a compound molecule keep their separate identities`,
            });
          case `mixture of compounds`:
            return e.formatMessage({
              id: `learningBlock.elementCompoundMixture.caption.compounds`,
              defaultMessage: `Mixture: two different compound particles coexist without joining into one new particle`,
            });
        }
      }),
      (k = (e, t) => {
        let n = y(t);
        return n === `element`
          ? e.formatMessage({
              id: `learningBlock.elementCompoundMixture.summary.element`,
              defaultMessage: `Pure element · one particle type`,
            })
          : n === `compound`
            ? e.formatMessage({
                id: `learningBlock.elementCompoundMixture.summary.compound`,
                defaultMessage: `Pure compound · one particle type`,
              })
            : e.formatMessage({
                id: `learningBlock.elementCompoundMixture.summary.mixture`,
                defaultMessage: `Mixture · two particle types`,
              });
      }),
      (A = ({
        className: e,
        particles: t,
        positions: n,
        sample: r,
        variant: i,
        width: a,
      }) =>
        (0, S.jsxs)(`svg`, {
          "aria-hidden": `true`,
          className: e,
          "data-element-compound-mixture-diagram": i,
          viewBox: `0 0 ${a} 230`,
          preserveAspectRatio: `xMidYMid meet`,
          children: [
            (0, S.jsx)(`rect`, {
              x: 16,
              y: 13,
              width: a - 32,
              height: 204,
              rx: 15,
              fill: `var(--bg-secondary)`,
              stroke: `var(--border-heavy)`,
              strokeWidth: 1.5,
            }),
            t.map((e, t) => {
              let [i, a] = n[t] ?? n[0] ?? [0, 0],
                o = i - ((e.length - 1) * 28) / 2;
              return (0, S.jsxs)(
                `g`,
                {
                  children: [
                    e.slice(0, -1).map((e, t) =>
                      (0, S.jsx)(
                        `line`,
                        {
                          x1: o + t * 28 + 10,
                          y1: a,
                          x2: o + (t + 1) * 28 - 10,
                          y2: a,
                          stroke: `var(--text-secondary)`,
                          strokeWidth: 3,
                          strokeLinecap: `round`,
                        },
                        `bond-${t}`,
                      ),
                    ),
                    e.map((e, t) => {
                      let n = o + t * 28;
                      return (0, S.jsxs)(
                        `g`,
                        {
                          children: [
                            (0, S.jsx)(`circle`, {
                              cx: n,
                              cy: a,
                              r: 14,
                              fill: E[e],
                              stroke: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                              strokeWidth: 1.5,
                            }),
                            e === `B`
                              ? (0, S.jsx)(`circle`, {
                                  cx: n,
                                  cy: a,
                                  r: 4,
                                  fill: `none`,
                                  stroke: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                                  strokeWidth: 1.5,
                                })
                              : null,
                            e === `C`
                              ? (0, S.jsx)(`circle`, {
                                  cx: n,
                                  cy: a,
                                  r: 2.5,
                                  fill: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                                })
                              : null,
                          ],
                        },
                        `atom-${t}`,
                      );
                    }),
                  ],
                },
                `${r}-${t}`,
              );
            }),
          ],
        })),
      (j = ({ values: e, presentationMode: t }) => {
        "use forget";
        let r = n(),
          { initial_sample: i } = g(e),
          a = v(i),
          o = t === `thumbnail`,
          s = Array.from(new Set(a.flat()));
        return (0, S.jsxs)(`div`, {
          className: o
            ? `text-token-text-primary h-full w-full p-1`
            : `text-token-text-primary mx-auto flex w-full max-w-[680px] flex-col px-6 pb-2`,
          "data-learning-block-wide-width": `44rem`,
          "data-element-compound-mixture-visualization": !0,
          role: `img`,
          "aria-label": r.formatMessage(
            {
              id: `learningBlock.elementCompoundMixture.visual.aria`,
              defaultMessage: `{sample}. {summary}. {explanation}`,
            },
            { sample: D(r, i), summary: k(r, i), explanation: O(r, i) },
          ),
          children: [
            o
              ? null
              : (0, S.jsxs)(`div`, {
                  className: `mb-2 flex min-h-5 flex-wrap items-center justify-between gap-x-3 gap-y-1`,
                  children: [
                    (0, S.jsx)(`span`, {
                      className: `text-token-text-primary text-xs font-semibold`,
                      children: k(r, i),
                    }),
                    (0, S.jsxs)(`span`, {
                      className: `text-token-text-secondary flex items-center gap-1.5 text-xs`,
                      children: [
                        s.map((e) =>
                          (0, S.jsx)(
                            `span`,
                            {
                              className: `inline-flex h-3 w-3 items-center justify-center rounded-full`,
                              style: { background: E[e] },
                              children:
                                e === `A`
                                  ? null
                                  : (0, S.jsx)(`span`, {
                                      className:
                                        e === `B`
                                          ? `h-1.5 w-1.5 rounded-full border`
                                          : `h-1 w-1 rounded-full`,
                                      style: {
                                        borderColor: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                                        background:
                                          e === `C`
                                            ? `var(--learning-block-visualization-surface, var(--bg-primary))`
                                            : `transparent`,
                                      },
                                    }),
                            },
                            e,
                          ),
                        ),
                        r.formatMessage({
                          id: `learningBlock.elementCompoundMixture.legend`,
                          defaultMessage: `atom types in this sample`,
                        }),
                      ],
                    }),
                  ],
                }),
            (0, S.jsx)(A, {
              className: o ? `h-full w-full` : `h-auto w-full`,
              particles: o ? a.slice(0, 6) : a,
              positions: o ? T : C,
              sample: i,
              variant: o ? `thumbnail` : `narrow`,
              width: o ? 300 : 480,
            }),
            o
              ? null
              : (0, S.jsx)(A, {
                  className: `h-auto w-full`,
                  particles: a,
                  positions: w,
                  sample: i,
                  variant: `wide`,
                  width: 654,
                }),
          ],
        });
      }),
      (M = ({ values: e }) => {
        "use forget";
        let t = n(),
          { initial_sample: r } = g(e);
        return (0, S.jsx)(u, {
          children: (0, S.jsx)(c, { children: O(t, r) }),
        });
      }),
      (N = ({ values: e, setValues: t }) => {
        "use forget";
        let r = n(),
          i = g(e),
          o = h.indexOf(i.initial_sample);
        return (0, S.jsx)(l, {
          screenReaderContent: r.formatMessage({
            id: `learningBlock.elementCompoundMixture.control.help`,
            defaultMessage: `Choose a sample. A bond joins atoms inside one particle; separate groups are different particles in the sample.`,
          }),
          children: (0, S.jsx)(f, {
            inputs: [
              {
                ariaLabel: r.formatMessage({
                  id: `learningBlock.elementCompoundMixture.control.label`,
                  defaultMessage: `Particle sample`,
                }),
                min: 0,
                max: h.length - 1,
                step: 1,
                value: o,
                options: h.map((e, t) => ({ value: t, label: D(r, e) })),
                onChange: (e) => {
                  let n = h[Math.round(e)] ?? i.initial_sample;
                  (0, x.startTransition)(() => {
                    t(
                      (e) => g({ ...e, initial_sample: n }),
                      a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    );
                  });
                },
              },
            ],
          }),
        });
      }));
  }))();
}
P();
export { M as Caption, N as Controls, j as Visualization };
//# sourceMappingURL=visualization-dfcb71b1d9a2.js.map
