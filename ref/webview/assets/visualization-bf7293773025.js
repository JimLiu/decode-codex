import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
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
import {
  a as _,
  c as v,
  i as y,
  l as b,
  n as x,
  o as S,
  r as C,
  s as w,
  t as T,
} from "./model-9c56b533bfd3.js";
var E, D, O, k, A, j, M, N, P, F, I, L, R, z, B;
function V() {
  return (V = e(() => {
    (o(),
      n(),
      s(),
      d(),
      p(),
      h(),
      y(),
      (E = i()),
      (D = t({
        example: {
          id: `learningBlock.iupacHydrocarbonNaming.example`,
          defaultMessage: `Example`,
        },
        alkane: {
          id: `learningBlock.iupacHydrocarbonNaming.alkane`,
          defaultMessage: `Alkane`,
        },
        alkene: {
          id: `learningBlock.iupacHydrocarbonNaming.alkene`,
          defaultMessage: `Alkene`,
        },
        alkyne: {
          id: `learningBlock.iupacHydrocarbonNaming.alkyne`,
          defaultMessage: `Alkyne`,
        },
        stepLabel: {
          id: `learningBlock.iupacHydrocarbonNaming.stepLabel`,
          defaultMessage: `Naming step`,
        },
        stepValue: {
          id: `learningBlock.iupacHydrocarbonNaming.stepValue`,
          defaultMessage: `{step} of 4: {stage}`,
        },
        controlsDescription: {
          id: `learningBlock.iupacHydrocarbonNaming.controlsDescription`,
          defaultMessage: `Choose a hydrocarbon, then move through parent chain, numbering, substituents, and assembled name.`,
        },
        parentStage: {
          id: `learningBlock.iupacHydrocarbonNaming.parentStage`,
          defaultMessage: `Parent chain`,
        },
        numberingStage: {
          id: `learningBlock.iupacHydrocarbonNaming.numberingStage`,
          defaultMessage: `Numbering`,
        },
        substituentStage: {
          id: `learningBlock.iupacHydrocarbonNaming.substituentStage`,
          defaultMessage: `Substituents & locants`,
        },
        nameStage: {
          id: `learningBlock.iupacHydrocarbonNaming.nameStage`,
          defaultMessage: `Assembled name`,
        },
        validParent: {
          id: `learningBlock.iupacHydrocarbonNaming.validParent`,
          defaultMessage: `{count}-carbon parent`,
        },
        numberFromLeft: {
          id: `learningBlock.iupacHydrocarbonNaming.numberFromLeft`,
          defaultMessage: `Number →`,
        },
        bondLocant: {
          id: `learningBlock.iupacHydrocarbonNaming.bondLocant`,
          defaultMessage: `{bond} locant {locant}`,
        },
        doubleBond: {
          id: `learningBlock.iupacHydrocarbonNaming.doubleBond`,
          defaultMessage: `C=C`,
        },
        tripleBond: {
          id: `learningBlock.iupacHydrocarbonNaming.tripleBond`,
          defaultMessage: `C≡C`,
        },
        parentCaption: {
          id: `learningBlock.iupacHydrocarbonNaming.parentCaption`,
          defaultMessage: `The highlighted {count}-carbon path is the parent; branches stay outside it.`,
        },
        unsaturatedParentCaption: {
          id: `learningBlock.iupacHydrocarbonNaming.unsaturatedParentCaption`,
          defaultMessage: `The highlighted {count}-carbon parent contains the {bond}; the branch stays outside it.`,
        },
        alkaneNumberCaption: {
          id: `learningBlock.iupacHydrocarbonNaming.alkaneNumberCaption`,
          defaultMessage: `Branch locants {forward} beat {reverse} at the first lower locant.`,
        },
        unsaturatedNumberCaption: {
          id: `learningBlock.iupacHydrocarbonNaming.unsaturatedNumberCaption`,
          defaultMessage: `Give {bond} locant {forward}, not {reverse}; branch locants are {branchForward} from this end and {branchReverse} from the other.`,
        },
        substituentCaption: {
          id: `learningBlock.iupacHydrocarbonNaming.substituentCaption`,
          defaultMessage: `Use {prefixes}: alphabetize ethyl before methyl and keep both methyl locants.`,
        },
        singleSubstituentCaption: {
          id: `learningBlock.iupacHydrocarbonNaming.singleSubstituentCaption`,
          defaultMessage: `{prefix} attaches at carbon {locant}; the parent is {parent}.`,
        },
        assembledCaption: {
          id: `learningBlock.iupacHydrocarbonNaming.assembledCaption`,
          defaultMessage: `{name} combines {prefixes} with {parent}.`,
        },
        aria: {
          id: `learningBlock.iupacHydrocarbonNaming.aria`,
          defaultMessage: `{stage}. {name}. The highlighted parent has {count} carbons; branch locants are {locants}.`,
        },
        unsaturatedAria: {
          id: `learningBlock.iupacHydrocarbonNaming.unsaturatedAria`,
          defaultMessage: `{stage}. {name}. The highlighted parent has {count} carbons; branch locants are {locants}; {bond} has locant {bondLocant}.`,
        },
      })),
      (O = [D.parentStage, D.numberingStage, D.substituentStage, D.nameStage]),
      (k = [D.alkane, D.alkene, D.alkyne]),
      (A = 32),
      (j = 216),
      (M = (e) => ({
        left: `${(e.x / 676) * 100}%`,
        top: `${((e.y - A) / j) * 100}%`,
      })),
      (N = (e, t, n) => {
        let r = Math.hypot(t.x - e.x, t.y - e.y);
        return {
          from: {
            x: e.x - ((t.y - e.y) / r) * n,
            y: e.y + ((t.x - e.x) / r) * n,
          },
          to: {
            x: t.x - ((t.y - e.y) / r) * n,
            y: t.y + ((t.x - e.x) / r) * n,
          },
        };
      }),
      (P = (e, t, n) => {
        let r = Math.hypot(t.x - e.x, t.y - e.y),
          i = Math.min(n, r / 3),
          a = ((t.x - e.x) / r) * i,
          o = ((t.y - e.y) / r) * i;
        return {
          from: { x: e.x + a, y: e.y + o },
          to: { x: t.x - a, y: t.y - o },
        };
      }),
      (F = (e, t) => e.branches.find((e) => e.atoms.includes(t))),
      (I = (e, t) =>
        e.formatList(
          t.map((t) => e.formatNumber(t)),
          { type: `conjunction` },
        )),
      (L = ({ model: e, step: t, thumbnail: n }) => {
        let r = t >= 1 && !n,
          i = t >= 2;
        return (0, E.jsxs)(`div`, {
          className: n
            ? `relative h-full w-full`
            : `relative mx-auto w-full max-w-[560px]`,
          style: n ? void 0 : { aspectRatio: `676 / ${j}` },
          children: [
            (0, E.jsxs)(`svg`, {
              "aria-hidden": `true`,
              className: `absolute inset-0 h-full w-full`,
              viewBox: n ? `0 0 676 260` : `0 ${A} 676 ${j}`,
              preserveAspectRatio: `xMidYMid meet`,
              children: [
                e.bonds.flatMap((t, r) => {
                  let i = t.from < e.parentLength && t.to < e.parentLength;
                  return (
                    t.order === 1
                      ? [0]
                      : t.order === 2
                        ? n
                          ? [-12, 12]
                          : [-3.5, 3.5]
                        : n
                          ? [-16, 0, 16]
                          : [-6, 0, 6]
                  ).map((a, o) => {
                    let s = N(e.atoms[t.from], e.atoms[t.to], a),
                      c = n ? s : P(s.from, s.to, 13);
                    return (0, E.jsx)(
                      g,
                      {
                        from: c.from,
                        to: c.to,
                        color: i
                          ? `var(--learning-block-color-primary)`
                          : `var(--text-secondary)`,
                        strokeWidth: n
                          ? i
                            ? 12
                            : 9
                          : i
                            ? t.order === 1
                              ? 3.5
                              : 2.7
                            : 2.2,
                      },
                      `${r}-${o}`,
                    );
                  });
                }),
                n
                  ? e.atoms.map((t, n) => {
                      let r = n < e.parentLength;
                      return (0, E.jsx)(
                        `circle`,
                        {
                          cx: t.x,
                          cy: t.y,
                          r: r ? 11 : 8,
                          fill: r
                            ? `var(--learning-block-color-primary)`
                            : `var(--text-secondary)`,
                        },
                        `thumbnail-atom-${n}`,
                      );
                    })
                  : null,
              ],
            }),
            n
              ? null
              : e.atoms.map((t, n) => {
                  let r = n < e.parentLength,
                    a = F(e, n);
                  return (0, E.jsx)(
                    `span`,
                    {
                      className: r
                        ? `text-token-text-primary absolute -translate-x-1/2 -translate-y-1/2 rounded px-0.5 text-xs font-semibold sm:text-lg`
                        : i
                          ? `absolute -translate-x-1/2 -translate-y-1/2 rounded px-0.5 text-xs font-semibold text-[var(--learning-block-accent)] sm:text-lg`
                          : `text-token-text-secondary absolute -translate-x-1/2 -translate-y-1/2 rounded px-0.5 text-xs sm:text-lg`,
                      style: {
                        ...M(t),
                        backgroundColor: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                      },
                      title: a ? `${a.locant}-${a.name}` : void 0,
                      children: t.label,
                    },
                    `atom-${n}`,
                  );
                }),
            r
              ? e.atoms.slice(0, e.parentLength).map((e, t) =>
                  (0, E.jsx)(
                    `span`,
                    {
                      className: `absolute flex h-4 min-w-4 -translate-x-1/2 items-center justify-center rounded-full bg-[var(--learning-block-accent-surface)] px-0.5 text-xs font-semibold text-[var(--learning-block-accent)]`,
                      style: {
                        left: M(e).left,
                        top: `${((e.y + 17 - A) / j) * 100}%`,
                      },
                      children: t + 1,
                    },
                    `number-${t}`,
                  ),
                )
              : null,
          ],
        });
      }),
      (R = ({ values: e, presentationMode: t }) => {
        let n = r(),
          i = x(e.initial_example),
          a = b(e.step),
          o = t === `thumbnail`,
          s = _(i),
          c = n.formatMessage(O[o ? 3 : a]),
          l = n.formatMessage(i.bondOrder === 2 ? D.doubleBond : D.tripleBond),
          u = I(
            n,
            i.branches.map((e) => e.locant).sort((e, t) => e - t),
          ),
          d =
            i.bondLocant === void 0
              ? n.formatMessage(D.aria, {
                  count: i.parentLength,
                  locants: u,
                  name: s.full,
                  stage: c,
                })
              : n.formatMessage(D.unsaturatedAria, {
                  bond: l,
                  bondLocant: i.bondLocant,
                  count: i.parentLength,
                  locants: u,
                  name: s.full,
                  stage: c,
                });
        return o
          ? (0, E.jsx)(`div`, {
              role: `img`,
              "aria-label": d,
              className: `text-token-text-primary h-full w-full`,
              children: (0, E.jsx)(L, { model: i, step: 3, thumbnail: !0 }),
            })
          : (0, E.jsxs)(`div`, {
              role: `img`,
              "aria-label": d,
              "data-learning-block-wide-width": `44rem`,
              className: `text-token-text-primary mx-auto flex h-full w-full max-w-[720px] min-w-0 flex-col justify-center px-6 pb-4`,
              "data-iupac-example": i.id,
              "data-iupac-step": a,
              children: [
                (0, E.jsxs)(`div`, {
                  className: `mx-auto flex min-h-10 w-full max-w-[560px] flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center text-xs sm:min-h-6 sm:justify-between`,
                  children: [
                    (0, E.jsx)(`span`, {
                      className: `font-semibold text-[var(--learning-block-color-primary)]`,
                      children: n.formatMessage(D.validParent, {
                        count: i.parentLength,
                      }),
                    }),
                    a === 1
                      ? (0, E.jsx)(`span`, {
                          className: `font-semibold text-[var(--learning-block-accent)]`,
                          children: n.formatMessage(D.numberFromLeft),
                        })
                      : null,
                    a >= 1 && i.bondLocant !== void 0
                      ? (0, E.jsx)(`span`, {
                          className: `font-semibold text-[var(--learning-block-accent)]`,
                          children: n.formatMessage(D.bondLocant, {
                            bond: l,
                            locant: i.bondLocant,
                          }),
                        })
                      : null,
                  ],
                }),
                (0, E.jsx)(L, { model: i, step: a, thumbnail: !1 }),
              ],
            });
      }),
      (z = ({ values: e, setValues: t }) => {
        let n = r(),
          i = v(e.initial_example),
          o = T.indexOf(i),
          s = b(e.step),
          c = f(k.map((e, t) => ({ value: t, label: n.formatMessage(e) })));
        return (0, E.jsx)(l, {
          screenReaderContent: n.formatMessage(D.controlsDescription),
          children: (0, E.jsx)(m, {
            inputs: [
              {
                min: 0,
                max: 2,
                step: 1,
                value: o,
                variable: n.formatMessage(D.example),
                variableFormat: `text`,
                ariaLabel: n.formatMessage(D.example),
                options: c,
                optionLabelFormat: `text`,
                onChange: (e) =>
                  t(
                    (t) => ({
                      ...t,
                      initial_example: T[Math.round(e)] ?? T[0],
                    }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                min: 0,
                max: 3,
                step: 1,
                value: s,
                sliderStyle: `stepped`,
                ariaLabel: n.formatMessage(D.stepLabel),
                ariaValueText: n.formatMessage(D.stepValue, {
                  step: s + 1,
                  stage: n.formatMessage(O[s]),
                }),
                onChange: (e) =>
                  t(
                    (t) => ({ ...t, step: b(e) }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (B = ({ values: e }) => {
        let t = r(),
          n = x(e.initial_example),
          i = b(e.step),
          a = _(n),
          o = C(n),
          s = t.formatMessage(n.bondOrder === 2 ? D.doubleBond : D.tripleBond),
          l;
        return (
          (l =
            i === 0
              ? n.bondLocant === void 0
                ? t.formatMessage(D.parentCaption, { count: n.parentLength })
                : t.formatMessage(D.unsaturatedParentCaption, {
                    bond: s,
                    count: n.parentLength,
                  })
              : i === 1
                ? n.bondLocant === void 0
                  ? t.formatMessage(D.alkaneNumberCaption, {
                      forward: I(
                        t,
                        n.branches.map((e) => e.locant).sort((e, t) => e - t),
                      ),
                      reverse: I(t, w(n)),
                    })
                  : t.formatMessage(D.unsaturatedNumberCaption, {
                      bond: s,
                      branchForward: I(
                        t,
                        n.branches.map((e) => e.locant).sort((e, t) => e - t),
                      ),
                      branchReverse: I(t, w(n)),
                      forward: n.bondLocant,
                      reverse: S(n),
                    })
                : i === 2 && o.length > 1
                  ? t.formatMessage(D.substituentCaption, {
                      prefixes: t.formatList(a.prefixes, {
                        type: `conjunction`,
                      }),
                    })
                  : i === 2
                    ? t.formatMessage(D.singleSubstituentCaption, {
                        locant: n.branches[0].locant,
                        parent: a.parent,
                        prefix: a.prefixes[0],
                      })
                    : t.formatMessage(D.assembledCaption, {
                        name: a.full,
                        parent: a.parent,
                        prefixes: t.formatList(a.prefixes, {
                          type: `conjunction`,
                        }),
                      })),
          (0, E.jsxs)(u, {
            reserveLines: 3,
            children: [
              (0, E.jsx)(c, {
                variant: `title`,
                content: t.formatMessage(O[i]),
              }),
              (0, E.jsx)(c, { content: l }),
            ],
          })
        );
      }));
  }))();
}
V();
export { B as Caption, z as Controls, R as Visualization };
//# sourceMappingURL=visualization-bf7293773025.js.map
