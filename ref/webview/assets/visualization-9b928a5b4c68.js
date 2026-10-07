import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  a as i,
  n as a,
  r as o,
  t as s,
} from "./control-panel-8a714d48e044.js";
import { n as c, t as l } from "./learning-block-katex-c3eca68090f3.js";
import { o as u, r as d } from "./input-selector-0899bf1ff342.js";
import { n as f, r as p, t as m } from "./input-selector-group-55b516b8b3e2.js";
import { i as h, r as g } from "./learning-block-stroke-9948196f3e51.js";
import { n as _, t as v } from "./learning-block-path-6cee608f096f.js";
import { n as y, r as b, t as x } from "./model-a0d2b57a7427.js";
var S, C, w;
function T() {
  return (T = e(() => {
    ((S = `_molecule_z4ihg_2`),
      (C = `_reactionArrow_z4ihg_7`),
      (w = { molecule: S, reactionArrow: C }));
  }))();
}
var E, D, O, k, A, j, M, N, P, F;
function I() {
  return (I = e(() => {
    (t(),
      i(),
      u(),
      p(),
      c(),
      _(),
      h(),
      y(),
      T(),
      (E = r()),
      (D = d([
        { value: 0, label: `syn · hydroboration` },
        { value: 1, label: `anti · halogenation` },
        { value: 2, label: `non-specific · HBr` },
      ])),
      (O = {
        H: `\\mathrm{H}`,
        OH: `\\mathrm{OH}`,
        Br: `\\mathrm{Br}`,
        BH2: `\\mathrm{BH_2}`,
        "Br+": `\\mathrm{Br^+}`,
        "Br-": `\\mathrm{Br^-}`,
        "C+": `\\mathrm{C^+}`,
      }),
      (k = ({ color: e, group: t, style: n }) =>
        (0, E.jsx)(l, {
          className: `text-token-text-secondary absolute text-xs font-semibold`,
          latex: O[t] ?? `\\mathrm{${t}}`,
          style: { ...n, ...(e ? { color: e } : {}) },
        })),
      (A = ({ color: e, from: t, to: n }) =>
        [0.18, 0.34, 0.5, 0.66, 0.82, 0.98].map((r, i) => {
          let a = t.x + (n.x - t.x) * r,
            o = t.y + (n.y - t.y) * r,
            s = 1 + i * 0.75;
          return (0, E.jsx)(
            g,
            {
              color: e,
              from: { x: a - s, y: o },
              strokeWidth: 1.6,
              to: { x: a + s, y: o },
              variant: `solidNeutral`,
            },
            r,
          );
        })),
      (j = ({ kind: e, label: t, leftGroup: n, rightGroup: r }) => {
        let i = `var(--learning-block-color-primary)`,
          a = `var(--learning-block-color-companion)`,
          o = `var(--text-secondary)`,
          s = e === `alkene`,
          c = e === `cis` || e === `trans`,
          l = e === `outcome`,
          u = e === `syn-event`,
          d = e === `anti-event`,
          f = e === `both-event`;
        return (0, E.jsxs)(`div`, {
          className: `flex min-w-0 flex-1 flex-col items-center gap-1`,
          children: [
            (0, E.jsxs)(`div`, {
              className: `relative mx-auto h-[146px] w-full max-w-[168px] shrink-0 ${w.molecule}`,
              children: [
                (0, E.jsxs)(`svg`, {
                  "aria-hidden": `true`,
                  className: `absolute inset-0 h-full w-full`,
                  preserveAspectRatio: `xMidYMid meet`,
                  viewBox: `0 0 160 150`,
                  children: [
                    (0, E.jsx)(v, {
                      color: o,
                      path: `M 54 54 L 106 54 L 132 90 L 106 126 L 54 126 L 28 90 Z`,
                      strokeWidth: 2.2,
                      variant: `solidNeutral`,
                    }),
                    s
                      ? (0, E.jsx)(g, {
                          color: i,
                          from: { x: 61, y: 61 },
                          strokeWidth: 2.2,
                          to: { x: 99, y: 61 },
                          variant: `solidNeutral`,
                        })
                      : null,
                    (0, E.jsx)(g, {
                      color: o,
                      from: { x: 54, y: 54 },
                      strokeWidth: 2,
                      to: { x: 31, y: 38 },
                      variant: `solidNeutral`,
                    }),
                    (0, E.jsx)(g, {
                      color: o,
                      from: { x: 106, y: 54 },
                      strokeWidth: 2,
                      to: { x: 129, y: 38 },
                      variant: `solidNeutral`,
                    }),
                    (0, E.jsx)(`circle`, { cx: 54, cy: 54, fill: i, r: 3.5 }),
                    (0, E.jsx)(`circle`, { cx: 106, cy: 54, fill: a, r: 3.5 }),
                    l
                      ? (0, E.jsxs)(E.Fragment, {
                          children: [
                            (0, E.jsx)(g, {
                              color: i,
                              dashArray: `4 3`,
                              from: { x: 54, y: 54 },
                              opacity: 0.75,
                              strokeWidth: 1.8,
                              to: { x: 65, y: 22 },
                              variant: `guideDashed`,
                            }),
                            (0, E.jsx)(g, {
                              color: a,
                              dashArray: `4 3`,
                              from: { x: 106, y: 54 },
                              opacity: 0.75,
                              strokeWidth: 1.8,
                              to: { x: 95, y: 22 },
                              variant: `guideDashed`,
                            }),
                          ],
                        })
                      : null,
                    u
                      ? (0, E.jsxs)(E.Fragment, {
                          children: [
                            (0, E.jsx)(v, {
                              color: i,
                              endTangent: {
                                from: { x: 50, y: 35 },
                                to: { x: 54, y: 54 },
                              },
                              path: `M 63 14 C 53 20, 49 31, 54 54`,
                              strokeWidth: 2.2,
                              variant: `roundedArrowAccent`,
                            }),
                            (0, E.jsx)(v, {
                              color: a,
                              endTangent: {
                                from: { x: 110, y: 35 },
                                to: { x: 106, y: 54 },
                              },
                              path: `M 97 14 C 107 20, 111 31, 106 54`,
                              strokeWidth: 2.2,
                              variant: `roundedArrowAccent`,
                            }),
                          ],
                        })
                      : null,
                    d
                      ? (0, E.jsxs)(E.Fragment, {
                          children: [
                            (0, E.jsx)(v, {
                              color: i,
                              path: `M 54 54 L 80 26 L 106 54`,
                              strokeWidth: 2.4,
                              variant: `solidAccent`,
                            }),
                            (0, E.jsx)(v, {
                              color: a,
                              dashArray: `4 3`,
                              endTangent: {
                                from: { x: 119, y: 61 },
                                to: { x: 106, y: 54 },
                              },
                              path: `M 146 94 C 149 74, 134 62, 106 54`,
                              strokeWidth: 2.2,
                              variant: `roundedArrowAccent`,
                            }),
                          ],
                        })
                      : null,
                    f
                      ? (0, E.jsxs)(E.Fragment, {
                          children: [
                            (0, E.jsx)(`path`, {
                              d: `M 54 54 L 57 21 L 67 24 Z`,
                              fill: i,
                            }),
                            (0, E.jsx)(v, {
                              color: a,
                              endTangent: {
                                from: { x: 119, y: 41 },
                                to: { x: 106, y: 54 },
                              },
                              path: `M 146 44 C 133 42, 120 42, 106 54`,
                              strokeWidth: 2.2,
                              variant: `roundedArrowAccent`,
                            }),
                            (0, E.jsx)(v, {
                              color: a,
                              dashArray: `4 3`,
                              endTangent: {
                                from: { x: 120, y: 60 },
                                to: { x: 106, y: 54 },
                              },
                              path: `M 148 99 C 152 75, 134 62, 106 54`,
                              strokeWidth: 2.2,
                              variant: `roundedArrowAccent`,
                            }),
                          ],
                        })
                      : null,
                    c
                      ? (0, E.jsxs)(E.Fragment, {
                          children: [
                            (0, E.jsx)(`path`, {
                              d: `M 54 54 L 57 21 L 67 24 Z`,
                              fill: i,
                            }),
                            e === `cis`
                              ? (0, E.jsx)(`path`, {
                                  d: `M 106 54 L 93 24 L 103 21 Z`,
                                  fill: a,
                                })
                              : (0, E.jsx)(A, {
                                  color: a,
                                  from: { x: 106, y: 54 },
                                  to: { x: 97, y: 22 },
                                }),
                          ],
                        })
                      : null,
                  ],
                }),
                (0, E.jsx)(k, {
                  group: `Me`,
                  style: { left: `5%`, top: `16%` },
                }),
                (0, E.jsx)(k, {
                  group: `Me`,
                  style: { right: `5%`, top: `16%` },
                }),
                l || c
                  ? (0, E.jsxs)(E.Fragment, {
                      children: [
                        (0, E.jsx)(k, {
                          color: i,
                          group: n,
                          style: {
                            left: `34%`,
                            top: 0,
                            transform: `translateX(-50%)`,
                          },
                        }),
                        (0, E.jsx)(k, {
                          color: a,
                          group: r,
                          style: {
                            right: `34%`,
                            top: 0,
                            transform: `translateX(50%)`,
                          },
                        }),
                      ],
                    })
                  : null,
                u
                  ? (0, E.jsxs)(E.Fragment, {
                      children: [
                        (0, E.jsx)(k, {
                          color: i,
                          group: `H`,
                          style: {
                            left: `34%`,
                            top: 0,
                            transform: `translateX(-50%)`,
                          },
                        }),
                        (0, E.jsx)(k, {
                          color: a,
                          group: `BH2`,
                          style: {
                            right: `29%`,
                            top: 0,
                            transform: `translateX(50%)`,
                          },
                        }),
                      ],
                    })
                  : null,
                d
                  ? (0, E.jsxs)(E.Fragment, {
                      children: [
                        (0, E.jsx)(k, {
                          color: i,
                          group: `Br+`,
                          style: {
                            left: `50%`,
                            top: `4%`,
                            transform: `translateX(-50%)`,
                          },
                        }),
                        (0, E.jsx)(k, {
                          color: a,
                          group: `Br-`,
                          style: { right: 0, top: `56%` },
                        }),
                      ],
                    })
                  : null,
                f
                  ? (0, E.jsxs)(E.Fragment, {
                      children: [
                        (0, E.jsx)(k, {
                          color: i,
                          group: `H`,
                          style: {
                            left: `34%`,
                            top: 0,
                            transform: `translateX(-50%)`,
                          },
                        }),
                        (0, E.jsx)(k, {
                          color: a,
                          group: `C+`,
                          style: {
                            left: `61%`,
                            top: `40%`,
                            transform: `translateX(-50%)`,
                          },
                        }),
                        (0, E.jsx)(k, {
                          color: a,
                          group: `Br-`,
                          style: { right: 0, top: `56%` },
                        }),
                      ],
                    })
                  : null,
              ],
            }),
            (0, E.jsx)(`span`, {
              className: `text-token-text-secondary w-full text-center text-xs font-semibold`,
              children: t,
            }),
          ],
        });
      }),
      (M = ({ cx: e, cy: t, r: n, relation: r }) => {
        let i = `var(--learning-block-color-primary)`,
          a = `var(--learning-block-color-companion)`,
          o = { x: e - n * 0.55, y: t - n * 0.72 },
          s = { x: e + n * 0.55, y: t - n * 0.72 };
        return (0, E.jsxs)(`g`, {
          children: [
            (0, E.jsx)(v, {
              color: `var(--text-secondary)`,
              path: `M ${o.x} ${o.y} L ${s.x} ${s.y} L ${e + n} ${t} L ${e + n * 0.55} ${t + n * 0.72} L ${e - n * 0.55} ${t + n * 0.72} L ${e - n} ${t} Z`,
              strokeWidth: 1.8,
              variant: `solidNeutral`,
            }),
            (0, E.jsx)(g, {
              color: `var(--text-secondary)`,
              from: o,
              strokeWidth: 1.5,
              to: { x: o.x - n * 0.35, y: o.y - n * 0.25 },
              variant: `solidNeutral`,
            }),
            (0, E.jsx)(g, {
              color: `var(--text-secondary)`,
              from: s,
              strokeWidth: 1.5,
              to: { x: s.x + n * 0.35, y: s.y - n * 0.25 },
              variant: `solidNeutral`,
            }),
            r == null
              ? (0, E.jsx)(g, {
                  color: i,
                  from: { x: o.x + 4, y: o.y + 4 },
                  strokeWidth: 1.8,
                  to: { x: s.x - 4, y: s.y + 4 },
                  variant: `solidNeutral`,
                })
              : (0, E.jsxs)(E.Fragment, {
                  children: [
                    (0, E.jsx)(`path`, {
                      d: `M ${o.x} ${o.y} L ${o.x + 1} ${o.y - n * 0.52} L ${o.x + 5} ${o.y - n * 0.44} Z`,
                      fill: i,
                    }),
                    r === `cis`
                      ? (0, E.jsx)(`path`, {
                          d: `M ${s.x} ${s.y} L ${s.x - 5} ${s.y - n * 0.44} L ${s.x - 1} ${s.y - n * 0.52} Z`,
                          fill: a,
                        })
                      : [0.24, 0.46, 0.68, 0.9].map((e, t) => {
                          let r = s.x - n * 0.12 * e,
                            i = s.y - n * 0.5 * e,
                            o = 0.7 + t * 0.55;
                          return (0, E.jsx)(
                            g,
                            {
                              color: a,
                              from: { x: r - o, y: i },
                              strokeWidth: 1.2,
                              to: { x: r + o, y: i },
                              variant: `solidNeutral`,
                            },
                            e,
                          );
                        }),
                  ],
                }),
          ],
        });
      }),
      (N = ({ values: e, presentationMode: t = `standard` }) => {
        let r = n(),
          i = b(e),
          a = t === `thumbnail`,
          o = i.stage === 2 && i.relation === `both`,
          s = r.formatMessage({
            id: `learningBlocks.alkeneStereochemicalAdditions.reactant.planar`,
            defaultMessage: `planar C=C`,
          }),
          c = r.formatMessage({
            id: `learningBlocks.alkeneStereochemicalAdditions.outcome.label`,
            defaultMessage: `new bonds`,
          }),
          l =
            i.relation === `cis`
              ? r.formatMessage({
                  id: `learningBlocks.alkeneStereochemicalAdditions.event.syn`,
                  defaultMessage: `concerted`,
                })
              : i.relation === `trans`
                ? r.formatMessage({
                    id: `learningBlocks.alkeneStereochemicalAdditions.event.anti`,
                    defaultMessage: `Br⁺ bridge`,
                  })
                : r.formatMessage({
                    id: `learningBlocks.alkeneStereochemicalAdditions.event.both`,
                    defaultMessage: `planar C⁺`,
                  }),
          u = r.formatMessage({
            id: `learningBlocks.alkeneStereochemicalAdditions.product.cis`,
            defaultMessage: `cis`,
          }),
          d = r.formatMessage({
            id: `learningBlocks.alkeneStereochemicalAdditions.product.trans`,
            defaultMessage: `trans`,
          }),
          f =
            i.stage === 0
              ? r.formatMessage(
                  {
                    id: `learningBlocks.alkeneStereochemicalAdditions.visual.stage.alkene`,
                    defaultMessage: `The two substituted alkene carbons are planar; {leftGroup} and {rightGroup} will add across them.`,
                  },
                  { leftGroup: i.leftGroup, rightGroup: i.rightGroup },
                )
              : i.stage === 1 && i.relation === `cis`
                ? r.formatMessage({
                    id: `learningBlocks.alkeneStereochemicalAdditions.visual.stage.syn`,
                    defaultMessage: `H and B approach the two alkene carbons from the same face during concerted hydroboration.`,
                  })
                : i.stage === 1 && i.relation === `trans`
                  ? r.formatMessage({
                      id: `learningBlocks.alkeneStereochemicalAdditions.visual.stage.anti`,
                      defaultMessage: `A bridged bromonium ion blocks one face and bromide opens it from the opposite face.`,
                    })
                  : i.stage === 1
                    ? r.formatMessage({
                        id: `learningBlocks.alkeneStereochemicalAdditions.visual.stage.both`,
                        defaultMessage: `After H adds, bromide can attack the planar carbocation from either face.`,
                      })
                    : i.relation === `cis`
                      ? r.formatMessage({
                          id: `learningBlocks.alkeneStereochemicalAdditions.visual.product.syn`,
                          defaultMessage: `H and OH are on the same face: a cis product.`,
                        })
                      : i.relation === `trans`
                        ? r.formatMessage({
                            id: `learningBlocks.alkeneStereochemicalAdditions.visual.product.anti`,
                            defaultMessage: `The two Br bonds are on opposite faces: a trans product.`,
                          })
                        : r.formatMessage({
                            id: `learningBlocks.alkeneStereochemicalAdditions.visual.product.both`,
                            defaultMessage: `Attack from either face gives distinct cis and trans H/Br products.`,
                          }),
          p = r.formatMessage(
            {
              id: `learningBlocks.alkeneStereochemicalAdditions.visual.aria`,
              defaultMessage: `A symmetric, dimethyl-substituted cyclic alkene reacts with {reagent}. {stageText}`,
            },
            { reagent: i.reagent, stageText: f },
          );
        if (a)
          return (0, E.jsx)(`div`, {
            "aria-label": p,
            className: `text-token-text-primary relative mx-auto w-full overflow-hidden`,
            role: `img`,
            style: { height: 76 },
            children: (0, E.jsxs)(`svg`, {
              "aria-hidden": `true`,
              className: `absolute inset-0 h-full w-full`,
              preserveAspectRatio: `xMidYMid meet`,
              viewBox: `0 0 180 92`,
              children: [
                (0, E.jsx)(M, { cx: 40, cy: 56, r: 23 }),
                (0, E.jsx)(g, {
                  from: { x: 78, y: 56 },
                  strokeWidth: 2,
                  to: { x: 106, y: 56 },
                  variant: `roundedArrowAccent`,
                }),
                i.relation === `both`
                  ? (0, E.jsxs)(E.Fragment, {
                      children: [
                        (0, E.jsx)(M, {
                          cx: 139,
                          cy: 41,
                          r: 15,
                          relation: `cis`,
                        }),
                        (0, E.jsx)(M, {
                          cx: 158,
                          cy: 67,
                          r: 15,
                          relation: `trans`,
                        }),
                      ],
                    })
                  : (0, E.jsx)(M, {
                      cx: 147,
                      cy: 56,
                      r: 23,
                      relation: i.relation,
                    }),
              ],
            }),
          });
        let m =
          i.relation === `cis`
            ? `syn-event`
            : i.relation === `trans`
              ? `anti-event`
              : `both-event`;
        return (0, E.jsx)(`div`, {
          "aria-label": p,
          "data-learning-block-wide-width": `44rem`,
          className: `text-token-text-primary mx-auto flex h-[252px] w-full items-center justify-center px-6 pb-3`,
          role: `img`,
          children: (0, E.jsxs)(`div`, {
            className: `flex h-full min-h-0 w-full max-w-[760px] flex-col items-center justify-center gap-1`,
            children: [
              (0, E.jsx)(`span`, {
                className: `text-center text-xs font-semibold`,
                style: { color: `var(--learning-block-accent)` },
                children: i.reagent,
              }),
              (0, E.jsxs)(`div`, {
                className: `flex min-h-0 w-full items-center gap-1 sm:gap-3`,
                children: [
                  (0, E.jsx)(j, {
                    kind: `alkene`,
                    label: s,
                    leftGroup: i.leftGroup,
                    rightGroup: i.rightGroup,
                  }),
                  (0, E.jsx)(`svg`, {
                    "aria-hidden": `true`,
                    className: `h-6 w-7 shrink-0 ${w.reactionArrow}`,
                    preserveAspectRatio: `none`,
                    viewBox: `0 0 56 24`,
                    children: (0, E.jsx)(g, {
                      from: { x: 2, y: 12 },
                      strokeWidth: 2.4,
                      to: { x: 53, y: 12 },
                      variant: `roundedArrowAccent`,
                    }),
                  }),
                  i.stage === 0
                    ? (0, E.jsx)(j, {
                        kind: `outcome`,
                        label: c,
                        leftGroup: i.leftGroup,
                        rightGroup: i.rightGroup,
                      })
                    : i.stage === 1
                      ? (0, E.jsx)(j, {
                          kind: m,
                          label: l,
                          leftGroup: i.leftGroup,
                          rightGroup: i.rightGroup,
                        })
                      : o
                        ? (0, E.jsxs)(E.Fragment, {
                            children: [
                              (0, E.jsx)(j, {
                                kind: `cis`,
                                label: u,
                                leftGroup: i.leftGroup,
                                rightGroup: i.rightGroup,
                              }),
                              (0, E.jsx)(j, {
                                kind: `trans`,
                                label: d,
                                leftGroup: i.leftGroup,
                                rightGroup: i.rightGroup,
                              }),
                            ],
                          })
                        : (0, E.jsx)(j, {
                            kind: i.relation === `cis` ? `cis` : `trans`,
                            label: i.relation === `cis` ? u : d,
                            leftGroup: i.leftGroup,
                            rightGroup: i.rightGroup,
                          }),
                ],
              }),
            ],
          }),
        });
      }),
      (P = ({ values: e, setValues: t }) => {
        let r = n(),
          { addition: i, stage: a } = b(e),
          s = [
            r.formatMessage({
              id: `learningBlocks.alkeneStereochemicalAdditions.option.syn`,
              defaultMessage: `syn · hydroboration`,
            }),
            r.formatMessage({
              id: `learningBlocks.alkeneStereochemicalAdditions.option.anti`,
              defaultMessage: `anti · halogenation`,
            }),
            r.formatMessage({
              id: `learningBlocks.alkeneStereochemicalAdditions.option.both`,
              defaultMessage: `non-specific · HBr`,
            }),
          ],
          c = [
            r.formatMessage({
              id: `learningBlocks.alkeneStereochemicalAdditions.stage.alkene`,
              defaultMessage: `Alkene`,
            }),
            r.formatMessage({
              id: `learningBlocks.alkeneStereochemicalAdditions.stage.formation`,
              defaultMessage: `Bond formation`,
            }),
            r.formatMessage({
              id: `learningBlocks.alkeneStereochemicalAdditions.stage.product`,
              defaultMessage: `Product`,
            }),
          ];
        return (0, E.jsx)(o, {
          screenReaderContent: r.formatMessage({
            id: `learningBlocks.alkeneStereochemicalAdditions.controls.help`,
            defaultMessage: `Choose an alkene-addition pathway, then move from the planar alkene through bond formation to the product.`,
          }),
          children: (0, E.jsx)(m, {
            inputs: [
              f(`initial_addition`, { min: 0, max: 2, step: 1 }, e, t, {
                ariaLabel: r.formatMessage({
                  id: `learningBlocks.alkeneStereochemicalAdditions.controls.pathway`,
                  defaultMessage: `Addition pathway`,
                }),
                mapValue: (e) => x[Math.round(e)],
                options: D.map((e, t) => ({ ...e, label: s[t] })),
                value: x.indexOf(i),
                variable: ``,
              }),
              f(`stage`, { min: 0, max: 2, step: 1 }, e, t, {
                ariaLabel: r.formatMessage({
                  id: `learningBlocks.alkeneStereochemicalAdditions.controls.stage`,
                  defaultMessage: `Alkene-addition step`,
                }),
                ariaValueText: c[a],
                sliderStyle: `stepped`,
                value: a,
                variable: ``,
              }),
            ],
          }),
        });
      }),
      (F = ({ values: e }) => {
        let t = n(),
          { relation: r, stage: i } = b(e),
          o =
            i === 0
              ? t.formatMessage({
                  id: `learningBlocks.alkeneStereochemicalAdditions.caption.alkene.title`,
                  defaultMessage: `Planar alkene`,
                })
              : i === 1 && r === `cis`
                ? t.formatMessage({
                    id: `learningBlocks.alkeneStereochemicalAdditions.caption.formation.syn.title`,
                    defaultMessage: `Same-face addition`,
                  })
                : i === 1 && r === `trans`
                  ? t.formatMessage({
                      id: `learningBlocks.alkeneStereochemicalAdditions.caption.formation.anti.title`,
                      defaultMessage: `Backside opening`,
                    })
                  : i === 1
                    ? t.formatMessage({
                        id: `learningBlocks.alkeneStereochemicalAdditions.caption.formation.both.title`,
                        defaultMessage: `Either-face attack`,
                      })
                    : r === `cis`
                      ? t.formatMessage({
                          id: `learningBlocks.alkeneStereochemicalAdditions.caption.product.syn.title`,
                          defaultMessage: `Cis product`,
                        })
                      : r === `trans`
                        ? t.formatMessage({
                            id: `learningBlocks.alkeneStereochemicalAdditions.caption.product.anti.title`,
                            defaultMessage: `Trans product`,
                          })
                        : t.formatMessage({
                            id: `learningBlocks.alkeneStereochemicalAdditions.caption.product.both.title`,
                            defaultMessage: `Cis + trans products`,
                          }),
          c =
            i === 0
              ? t.formatMessage({
                  id: `learningBlocks.alkeneStereochemicalAdditions.caption.alkene.body`,
                  defaultMessage: `The two substituted alkene carbons expose two faces for addition.`,
                })
              : i === 1 && r === `cis`
                ? t.formatMessage({
                    id: `learningBlocks.alkeneStereochemicalAdditions.caption.formation.syn`,
                    defaultMessage: `H and B add from one face; oxidation retains the OH face.`,
                  })
                : i === 1 && r === `trans`
                  ? t.formatMessage({
                      id: `learningBlocks.alkeneStereochemicalAdditions.caption.formation.anti`,
                      defaultMessage: `The Br⁺ bridge forces Br⁻ to open from the other face.`,
                    })
                  : i === 1
                    ? t.formatMessage({
                        id: `learningBlocks.alkeneStereochemicalAdditions.caption.formation.both`,
                        defaultMessage: `Br⁻ can attack the planar carbocation from either face.`,
                      })
                    : r === `cis`
                      ? t.formatMessage({
                          id: `learningBlocks.alkeneStereochemicalAdditions.caption.product.syn`,
                          defaultMessage: `H and OH share one face, giving the cis product.`,
                        })
                      : r === `trans`
                        ? t.formatMessage({
                            id: `learningBlocks.alkeneStereochemicalAdditions.caption.product.anti`,
                            defaultMessage: `The two Br bonds point to opposite faces: trans.`,
                          })
                        : t.formatMessage({
                            id: `learningBlocks.alkeneStereochemicalAdditions.caption.product.both`,
                            defaultMessage: `Either-face attack gives distinct cis and trans products.`,
                          });
        return (0, E.jsxs)(s, {
          reserveLines: 3,
          children: [
            (0, E.jsx)(a, { content: o, variant: `title` }),
            (0, E.jsx)(a, { content: c }),
          ],
        });
      }));
  }))();
}
I();
export { F as Caption, P as Controls, N as Visualization };
//# sourceMappingURL=visualization-9b928a5b4c68.js.map
