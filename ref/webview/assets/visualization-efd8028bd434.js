import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Oin as n,
  Rin as r,
  cfn as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import {
  a as o,
  n as s,
  r as c,
  t as l,
} from "./control-panel-8a714d48e044.js";
import { o as u, r as d } from "./input-selector-0899bf1ff342.js";
import { n as f, r as p, t as m } from "./input-selector-group-55b516b8b3e2.js";
import { n as h, t as g } from "./svg-arrow-110061980a04.js";
var _, v, y, b, x, S, C, w, T, E, D, O, k, A, j, M, N, P, F, I, L, R, z;
function B() {
  return (B = e(() => {
    ((_ = `_scene_rv7e1_1`),
      (v = `_context_rv7e1_12`),
      (y = `_reactionGrid_rv7e1_20`),
      (b = `_side_rv7e1_40`),
      (x = `_sideLabel_rv7e1_50`),
      (S = `_chain_rv7e1_55`),
      (C = `_unit_rv7e1_63`),
      (w = `_gap_rv7e1_81`),
      (T = `_ends_rv7e1_90`),
      (E = `_endLeft_rv7e1_98`),
      (D = `_endRight_rv7e1_99`),
      (O = `_bond_rv7e1_115`),
      (k = `_waterRow_rv7e1_122`),
      (A = `_water_rv7e1_122`),
      (j = `_center_rv7e1_152`),
      (M = `_verticalArrow_rv7e1_162`),
      (N = `_direction_rv7e1_168`),
      (P = `_thumbnail_rv7e1_173`),
      (F = `_thumbnailMiddle_rv7e1_206`),
      (I = `_thumbnailArrow_rv7e1_213`),
      (L = `_thumbnailDrops_rv7e1_219`),
      (R = `_thumbnailDrop_rv7e1_219`),
      (z = {
        scene: _,
        context: v,
        reactionGrid: y,
        side: b,
        sideLabel: x,
        chain: S,
        unit: C,
        gap: w,
        ends: T,
        endLeft: E,
        endRight: D,
        bond: O,
        waterRow: k,
        water: A,
        center: j,
        verticalArrow: M,
        direction: N,
        thumbnail: P,
        thumbnailMiddle: F,
        thumbnailArrow: I,
        thumbnailDrops: L,
        thumbnailDrop: R,
      }));
  }))();
}
var V, H, U, W, G, K, q, J, Y, X, Z;
function Q() {
  return (Q = e(() => {
    ((V = i()),
      n(),
      o(),
      u(),
      p(),
      h(),
      B(),
      (H = a()),
      (U = (e) => {
        let t = Number.isFinite(e.subunits)
          ? Math.max(2, Math.min(5, Math.round(e.subunits)))
          : 3;
        return {
          example:
            e.example === `carbohydrate` || e.example === `protein`
              ? e.example
              : `generic monomers`,
          hydrolysis: Number.isFinite(e.reaction) && e.reaction >= 0.5,
          subunits: t,
          linkages: t - 1,
        };
      }),
      (W = d([
        { value: 0, label: `Dehydration` },
        { value: 1, label: `Hydrolysis` },
      ])),
      (G = d([
        { value: 2, label: `2` },
        { value: 3, label: `3` },
        { value: 4, label: `4` },
        { value: 5, label: `5` },
      ])),
      (K = t({
        waterConsumed: {
          id: `learningBlocks.dehydrationSynthesisVsHydrolysis.waterConsumed`,
          defaultMessage: `Hydrolysis · H₂O consumed`,
        },
        waterReleased: {
          id: `learningBlocks.dehydrationSynthesisVsHydrolysis.waterReleased`,
          defaultMessage: `Dehydration synthesis · H₂O released`,
        },
        visualHydrolysisAria: {
          id: `learningBlocks.dehydrationSynthesisVsHydrolysis.visualHydrolysisAria`,
          defaultMessage: `Hydrolysis consumes {water} {water, plural, one {water molecule} other {water molecules}} to cleave {bonds} {bonds, plural, one {covalent linkage} other {covalent linkages}}, restoring OH and H to {subunits} separated subunits.`,
        },
        visualDehydrationAria: {
          id: `learningBlocks.dehydrationSynthesisVsHydrolysis.visualDehydrationAria`,
          defaultMessage: `Dehydration synthesis joins {subunits} subunits, forming {bonds} {bonds, plural, one {covalent linkage} other {covalent linkages}} and releasing {water} {water, plural, one {water molecule} other {water molecules}} from the reacting OH and H ends.`,
        },
        dehydrationOption: {
          id: `learningBlocks.dehydrationSynthesisVsHydrolysis.dehydrationOption`,
          defaultMessage: `Dehydration`,
        },
        hydrolysisOption: {
          id: `learningBlocks.dehydrationSynthesisVsHydrolysis.hydrolysisOption`,
          defaultMessage: `Hydrolysis`,
        },
        hydrolysisCaption: {
          id: `learningBlocks.dehydrationSynthesisVsHydrolysis.hydrolysisCaption`,
          defaultMessage: `{subunits} subunits · {bonds} {bonds, plural, one {linkage} other {linkages}} cleaved · {water} H₂O consumed`,
        },
        dehydrationCaption: {
          id: `learningBlocks.dehydrationSynthesisVsHydrolysis.dehydrationCaption`,
          defaultMessage: `{subunits} subunits · {bonds} {bonds, plural, one {linkage} other {linkages}} formed · {water} H₂O released`,
        },
      })),
      (q = ({ count: e, linked: t, formatNumber: n }) =>
        (0, H.jsx)(`div`, {
          className: z.chain,
          children: Array.from({ length: e }, (r, i) =>
            (0, H.jsxs)(
              V.Fragment,
              {
                children: [
                  (0, H.jsx)(`div`, {
                    className: `${z.unit} text-xs font-semibold`,
                    children: n(i + 1),
                  }),
                  i < e - 1
                    ? (0, H.jsx)(`div`, {
                        className: z.gap,
                        children: t
                          ? (0, H.jsx)(`span`, { className: z.bond })
                          : (0, H.jsxs)(`span`, {
                              className: `${z.ends} text-xs font-semibold`,
                              children: [
                                (0, H.jsx)(`span`, {
                                  className: z.endLeft,
                                  children: `OH`,
                                }),
                                (0, H.jsx)(`span`, {
                                  className: z.endRight,
                                  children: `H`,
                                }),
                              ],
                            }),
                      })
                    : null,
                ],
              },
              i,
            ),
          ),
        })),
      (J = ({ count: e }) =>
        (0, H.jsx)(`div`, {
          className: z.waterRow,
          children: Array.from({ length: e }, (e, t) =>
            (0, H.jsx)(
              `span`,
              {
                className: `${z.water} text-xs font-semibold`,
                children: `H₂O`,
              },
              t,
            ),
          ),
        })),
      (Y = ({ presentationMode: e, values: t }) => {
        let n = r(),
          i = U(t),
          a = e === `thumbnail`,
          o = (e) => n.formatNumber(e),
          s =
            i.example === `carbohydrate`
              ? n.formatMessage({
                  id: `learningBlocks.dehydrationSynthesisVsHydrolysis.carbohydrateContext`,
                  defaultMessage: `Sugar subunits · glycosidic linkage`,
                })
              : i.example === `protein`
                ? n.formatMessage({
                    id: `learningBlocks.dehydrationSynthesisVsHydrolysis.proteinContext`,
                    defaultMessage: `Amino acids · peptide linkage`,
                  })
                : null,
          c = n.formatMessage({
            id: `learningBlocks.dehydrationSynthesisVsHydrolysis.freeSubunits`,
            defaultMessage: `Separate subunits`,
          }),
          l = n.formatMessage({
            id: `learningBlocks.dehydrationSynthesisVsHydrolysis.linkedChain`,
            defaultMessage: `Linked chain`,
          }),
          u = n.formatMessage(i.hydrolysis ? K.waterConsumed : K.waterReleased),
          d = n.formatMessage(
            i.hydrolysis ? K.visualHydrolysisAria : K.visualDehydrationAria,
            { bonds: i.linkages, subunits: i.subunits, water: i.linkages },
          );
        return a
          ? (0, H.jsxs)(`div`, {
              className: z.thumbnail,
              role: `img`,
              "aria-label": d,
              children: [
                (0, H.jsx)(q, {
                  count: i.subunits,
                  linked: !1,
                  formatNumber: o,
                }),
                (0, H.jsxs)(`span`, {
                  className: z.thumbnailMiddle,
                  "aria-hidden": `true`,
                  children: [
                    (0, H.jsx)(`svg`, {
                      className: z.thumbnailArrow,
                      viewBox: `0 0 18 26`,
                      children: (0, H.jsx)(g, {
                        anchor: i.hydrolysis ? { x: 9, y: 23 } : { x: 9, y: 3 },
                        toward: i.hydrolysis ? { x: 9, y: 2 } : { x: 9, y: 24 },
                        size: 1,
                        minLength: 20,
                        maxLength: 20,
                        strokeWidth: 2,
                        color: `var(--learning-block-accent, var(--icon-accent))`,
                      }),
                    }),
                    (0, H.jsx)(`span`, {
                      className: z.thumbnailDrops,
                      children: Array.from({ length: i.linkages }, (e, t) =>
                        (0, H.jsx)(`span`, { className: z.thumbnailDrop }, t),
                      ),
                    }),
                  ],
                }),
                (0, H.jsx)(q, {
                  count: i.subunits,
                  linked: !0,
                  formatNumber: o,
                }),
              ],
            })
          : (0, H.jsxs)(`div`, {
              "data-learning-block-wide-width": `full`,
              className: z.scene,
              role: `img`,
              "aria-label": d,
              children: [
                s
                  ? (0, H.jsx)(`div`, {
                      className: `${z.context} text-xs font-semibold`,
                      children: s,
                    })
                  : null,
                (0, H.jsxs)(`div`, {
                  className: z.reactionGrid,
                  "data-count": i.subunits,
                  children: [
                    (0, H.jsxs)(`div`, {
                      className: z.side,
                      children: [
                        (0, H.jsx)(`div`, {
                          className: `${z.sideLabel} text-xs font-semibold`,
                          children: c,
                        }),
                        (0, H.jsx)(q, {
                          count: i.subunits,
                          linked: !1,
                          formatNumber: o,
                        }),
                      ],
                    }),
                    (0, H.jsxs)(`div`, {
                      className: z.center,
                      children: [
                        (0, H.jsx)(`div`, {
                          className: `${z.direction} text-xs font-semibold`,
                          children: u,
                        }),
                        (0, H.jsx)(`svg`, {
                          className: z.verticalArrow,
                          viewBox: `0 0 34 58`,
                          "aria-hidden": `true`,
                          children: (0, H.jsx)(g, {
                            anchor: i.hydrolysis
                              ? { x: 17, y: 50 }
                              : { x: 17, y: 8 },
                            toward: i.hydrolysis
                              ? { x: 17, y: 6 }
                              : { x: 17, y: 52 },
                            size: 1,
                            minLength: 44,
                            maxLength: 44,
                            strokeWidth: 2.5,
                            color: `var(--learning-block-accent, var(--icon-accent))`,
                          }),
                        }),
                      ],
                    }),
                    (0, H.jsxs)(`div`, {
                      className: z.side,
                      children: [
                        (0, H.jsx)(`div`, {
                          className: `${z.sideLabel} text-xs font-semibold`,
                          children: l,
                        }),
                        (0, H.jsx)(q, {
                          count: i.subunits,
                          linked: !0,
                          formatNumber: o,
                        }),
                        (0, H.jsx)(J, { count: i.linkages }),
                      ],
                    }),
                  ],
                }),
              ],
            });
      }),
      (X = ({ setValues: e, values: t }) => {
        let n = r(),
          i = U(t),
          a = W.map((e) => ({
            ...e,
            label: n.formatMessage(
              e.value === 0 ? K.dehydrationOption : K.hydrolysisOption,
            ),
          })),
          o = G.map((e) => ({ ...e, label: n.formatNumber(e.value) }));
        return (0, H.jsx)(c, {
          screenReaderContent: n.formatMessage({
            id: `learningBlocks.dehydrationSynthesisVsHydrolysis.controlsHelp`,
            defaultMessage: `Choose a reaction direction and number of subunits to compare one water molecule for each covalent linkage.`,
          }),
          children: (0, H.jsx)(m, {
            inputs: [
              f(`reaction`, { min: 0, max: 1, step: 1 }, t, e, {
                value: +!!i.hydrolysis,
                options: a,
                optionLabelFormat: `text`,
                variable: n.formatMessage({
                  id: `learningBlocks.dehydrationSynthesisVsHydrolysis.reactionControl`,
                  defaultMessage: `Mode`,
                }),
                variableFormat: `text`,
                ariaLabel: n.formatMessage({
                  id: `learningBlocks.dehydrationSynthesisVsHydrolysis.reactionAria`,
                  defaultMessage: `Reaction direction`,
                }),
              }),
              f(`subunits`, { min: 2, max: 5, step: 1 }, t, e, {
                value: i.subunits,
                options: o,
                optionLabelFormat: `text`,
                variable: n.formatMessage({
                  id: `learningBlocks.dehydrationSynthesisVsHydrolysis.subunitControl`,
                  defaultMessage: `Count`,
                }),
                variableFormat: `text`,
                ariaLabel: n.formatMessage({
                  id: `learningBlocks.dehydrationSynthesisVsHydrolysis.subunitAria`,
                  defaultMessage: `Number of subunits`,
                }),
                ariaValueText: n.formatMessage(
                  {
                    id: `learningBlocks.dehydrationSynthesisVsHydrolysis.subunitValue`,
                    defaultMessage: `{subunits} subunits, {bonds} {bonds, plural, one {linkage} other {linkages}}, {water} {water, plural, one {water molecule} other {water molecules}}`,
                  },
                  {
                    bonds: i.linkages,
                    subunits: i.subunits,
                    water: i.linkages,
                  },
                ),
              }),
            ],
          }),
        });
      }),
      (Z = ({ values: e }) => {
        let t = r(),
          n = U(e),
          i = t.formatMessage(
            n.hydrolysis ? K.hydrolysisCaption : K.dehydrationCaption,
            { bonds: n.linkages, subunits: n.subunits, water: n.linkages },
          );
        return (0, H.jsx)(l, { children: (0, H.jsx)(s, { content: i }) });
      }));
  }))();
}
Q();
export { Z as Caption, X as Controls, Y as Visualization };
//# sourceMappingURL=visualization-efd8028bd434.js.map
