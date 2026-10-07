import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import { n as i, s as a } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as o,
  n as s,
  r as c,
  t as l,
} from "./control-panel-8a714d48e044.js";
import { o as u, r as d } from "./input-selector-0899bf1ff342.js";
import { n as f, r as p, t as m } from "./input-selector-group-55b516b8b3e2.js";
import { i as h, r as g } from "./learning-block-stroke-9948196f3e51.js";
import { n as _, t as v } from "./learning-block-path-6cee608f096f.js";
import { i as y, n as b, r as x, t as S } from "./model-f7b896cb4e3e.js";
var C, w, T, E, D, O, k, A, j, M, N, P, F, I, L, R, z;
function B() {
  return (B = e(() => {
    (a(),
      t(),
      o(),
      u(),
      p(),
      _(),
      h(),
      b(),
      (C = r()),
      (w = d([
        { value: 0, label: `3° weak → E1` },
        { value: 1, label: `3° strong → E2` },
        { value: 2, label: `1° strong/bulky → E2` },
      ])),
      (T = `var(--learning-block-color-primary)`),
      (E = `var(--learning-block-color-companion)`),
      (D = `var(--learning-block-accent)`),
      (O = (e, t) => {
        switch (e) {
          case `tertiary-weak-base-e1`:
            return t({
              id: `learningBlocks.e1VsE2.control.condition.tertiaryWeak`,
              defaultMessage: `3° weak → E1`,
            });
          case `tertiary-strong-base-e2`:
            return t({
              id: `learningBlocks.e1VsE2.control.condition.tertiaryStrong`,
              defaultMessage: `3° strong → E2`,
            });
          case `primary-strong-base-e2`:
            return t({
              id: `learningBlocks.e1VsE2.control.condition.primaryBulky`,
              defaultMessage: `1° strong/bulky → E2`,
            });
        }
      }),
      (k = (e, t) => {
        switch (e) {
          case `tertiary-weak-base-e1`:
            return t({
              id: `learningBlocks.e1VsE2.visual.condition.tertiaryWeak`,
              defaultMessage: `tertiary substrate with a weak base`,
            });
          case `tertiary-strong-base-e2`:
            return t({
              id: `learningBlocks.e1VsE2.visual.condition.tertiaryStrong`,
              defaultMessage: `tertiary substrate with a strong base`,
            });
          case `primary-strong-base-e2`:
            return t({
              id: `learningBlocks.e1VsE2.visual.condition.primaryBulky`,
              defaultMessage: `primary substrate with a strong, bulky base`,
            });
        }
      }),
      (A = ({ left: e, top: t, children: n, className: r = ``, color: i }) =>
        (0, C.jsx)(`div`, {
          className: `absolute -translate-x-1/2 -translate-y-1/2 text-xs whitespace-nowrap ${r}`,
          style: { color: i, left: `${e}%`, top: t },
          children: n,
        })),
      (j = ({ from: e, to: t, active: n = !0, dashed: r = !1 }) =>
        (0, C.jsx)(g, {
          color: n ? T : `var(--text-tertiary)`,
          dashArray: r ? `4 4` : void 0,
          from: e,
          opacity: n ? 1 : 0.75,
          strokeWidth: 2,
          to: t,
          variant: `solidNeutral`,
        })),
      (M = ({ path: e, from: t, to: n }) =>
        (0, C.jsx)(v, {
          color: D,
          endTangent: { from: t, to: n },
          path: e,
          strokeWidth: 2,
          variant: `roundedArrowAccent`,
        })),
      (N = ({ active: e, color: t, mechanism: n, detail: r }) =>
        (0, C.jsxs)(`div`, {
          className: `flex min-h-5 items-start gap-2 text-xs`,
          children: [
            (0, C.jsx)(`span`, {
              className: `shrink-0 font-semibold`,
              style: { color: t },
              children: n,
            }),
            (0, C.jsx)(`span`, {
              className: e
                ? `text-token-text-primary font-semibold`
                : `text-token-text-secondary`,
              children: r,
            }),
          ],
        })),
      (P = ({ active: e, stage: t, tertiary: n, alkeneLabel: r }) => {
        let i = e && t === 1,
          a = e && t === 2,
          o = e && t === 3,
          s = !n;
        return (0, C.jsxs)(`div`, {
          className: `relative h-[86px] w-full`,
          style: { opacity: e ? 1 : 0.82 },
          children: [
            (0, C.jsxs)(`svg`, {
              "aria-hidden": `true`,
              className: `absolute inset-0 h-full w-full`,
              preserveAspectRatio: `none`,
              viewBox: `0 0 760 102`,
              children: [
                (0, C.jsx)(j, {
                  from: { x: 58, y: 50 },
                  to: { x: 116, y: 50 },
                }),
                (0, C.jsx)(j, { from: { x: 58, y: 50 }, to: { x: 36, y: 24 } }),
                (0, C.jsx)(j, {
                  active: !o,
                  dashed: i,
                  from: { x: 116, y: 50 },
                  to: { x: 141, y: 24 },
                }),
                n
                  ? (0, C.jsxs)(C.Fragment, {
                      children: [
                        (0, C.jsx)(j, {
                          from: { x: 116, y: 50 },
                          to: { x: 137, y: 75 },
                        }),
                        (0, C.jsx)(j, {
                          from: { x: 116, y: 50 },
                          to: { x: 101, y: 79 },
                        }),
                      ],
                    })
                  : null,
                (0, C.jsx)(g, {
                  color: i ? D : E,
                  from: { x: 164, y: 50 },
                  opacity: s ? 0.55 : 1,
                  to: { x: 235, y: 50 },
                  variant: `roundedArrowAccent`,
                }),
                i
                  ? (0, C.jsx)(M, {
                      from: { x: 125, y: 29 },
                      path: `M 128 35 C 151 44, 162 34, 150 16`,
                      to: { x: 150, y: 16 },
                    })
                  : null,
                (0, C.jsx)(j, {
                  active: !s,
                  from: { x: 270, y: 50 },
                  to: { x: 330, y: 50 },
                }),
                (0, C.jsx)(j, {
                  active: !s,
                  from: { x: 270, y: 50 },
                  to: { x: 247, y: 24 },
                }),
                n
                  ? (0, C.jsxs)(C.Fragment, {
                      children: [
                        (0, C.jsx)(j, {
                          active: !s,
                          from: { x: 330, y: 50 },
                          to: { x: 352, y: 75 },
                        }),
                        (0, C.jsx)(j, {
                          active: !s,
                          from: { x: 330, y: 50 },
                          to: { x: 315, y: 79 },
                        }),
                      ],
                    })
                  : null,
                (0, C.jsx)(g, {
                  color: a ? D : E,
                  from: { x: 377, y: 50 },
                  opacity: s ? 0.55 : 1,
                  to: { x: 451, y: 50 },
                  variant: `roundedArrowAccent`,
                }),
                a
                  ? (0, C.jsxs)(C.Fragment, {
                      children: [
                        (0, C.jsx)(M, {
                          from: { x: 202, y: 84 },
                          path: `M 210 83 C 212 56, 228 29, 247 24`,
                          to: { x: 247, y: 24 },
                        }),
                        (0, C.jsx)(M, {
                          from: { x: 252, y: 33 },
                          path: `M 254 34 C 273 19, 300 24, 302 42`,
                          to: { x: 302, y: 42 },
                        }),
                      ],
                    })
                  : null,
                (0, C.jsx)(j, {
                  active: o,
                  from: { x: 492, y: 46 },
                  to: { x: 561, y: 46 },
                }),
                (0, C.jsx)(j, {
                  active: o,
                  from: { x: 492, y: 54 },
                  to: { x: 561, y: 54 },
                }),
                n
                  ? (0, C.jsxs)(C.Fragment, {
                      children: [
                        (0, C.jsx)(j, {
                          active: o,
                          from: { x: 561, y: 50 },
                          to: { x: 584, y: 26 },
                        }),
                        (0, C.jsx)(j, {
                          active: o,
                          from: { x: 561, y: 50 },
                          to: { x: 585, y: 75 },
                        }),
                      ],
                    })
                  : null,
              ],
            }),
            (0, C.jsx)(A, {
              color: D,
              left: 4.7,
              top: 13,
              className: `font-semibold`,
              children: `Hβ`,
            }),
            (0, C.jsx)(A, {
              color: E,
              left: 18.6,
              top: 13,
              className: `font-semibold`,
              children: `X`,
            }),
            (0, C.jsx)(A, { color: T, left: 7.6, top: 55, children: `β-C` }),
            (0, C.jsx)(A, { color: T, left: 15.3, top: 55, children: `α-C` }),
            (0, C.jsx)(A, {
              left: 15.3,
              top: 79,
              className: `text-token-text-secondary font-semibold`,
              children: n ? `3°` : `1°`,
            }),
            (0, C.jsx)(A, {
              color: i ? D : E,
              left: 26.3,
              top: 26,
              className: `font-semibold`,
              children: `1`,
            }),
            (0, C.jsx)(A, {
              color: D,
              left: 32.5,
              top: 13,
              className: `font-semibold`,
              children: `Hβ`,
            }),
            (0, C.jsx)(A, {
              color: E,
              left: 47.8,
              top: 14,
              className: `font-semibold`,
              children: `X⁻`,
            }),
            (0, C.jsx)(A, { color: T, left: 35.5, top: 55, children: `β-C` }),
            (0, C.jsx)(A, { color: T, left: 43.5, top: 55, children: `α-C⁺` }),
            s
              ? (0, C.jsx)(A, {
                  left: 43.5,
                  top: 77,
                  className: `text-token-text-secondary font-semibold`,
                  children: `×`,
                })
              : null,
            (0, C.jsx)(A, {
              color: a ? D : E,
              left: 27.6,
              top: 79,
              className: `font-semibold`,
              children: `:B`,
            }),
            (0, C.jsx)(A, {
              color: a ? D : E,
              left: 54.5,
              top: 26,
              className: `font-semibold`,
              children: `2`,
            }),
            (0, C.jsx)(A, {
              color: T,
              left: 69.2,
              top: 15,
              className: `font-semibold`,
              children: r,
            }),
            (0, C.jsx)(A, {
              color: E,
              left: 87.2,
              top: 44,
              className: `font-semibold`,
              children: `BH⁺ + X⁻`,
            }),
          ],
        });
      }),
      (F = ({ active: e, stage: t, tertiary: n, alkeneLabel: r }) => {
        let i = e && t === 1,
          a = e && t === 2;
        return (0, C.jsxs)(`div`, {
          className: `relative h-[86px] w-full`,
          style: { opacity: e ? 1 : 0.82 },
          children: [
            (0, C.jsxs)(`svg`, {
              "aria-hidden": `true`,
              className: `absolute inset-0 h-full w-full`,
              preserveAspectRatio: `none`,
              viewBox: `0 0 760 102`,
              children: [
                (0, C.jsx)(j, {
                  active: !a,
                  from: { x: 140, y: 50 },
                  to: { x: 220, y: 50 },
                }),
                (0, C.jsx)(j, {
                  active: !a,
                  dashed: i,
                  from: { x: 140, y: 50 },
                  to: { x: 110, y: 22 },
                }),
                (0, C.jsx)(j, {
                  active: !a,
                  dashed: i,
                  from: { x: 220, y: 50 },
                  to: { x: 251, y: 78 },
                }),
                n
                  ? (0, C.jsxs)(C.Fragment, {
                      children: [
                        (0, C.jsx)(j, {
                          active: !a,
                          from: { x: 220, y: 50 },
                          to: { x: 250, y: 22 },
                        }),
                        (0, C.jsx)(j, {
                          active: !a,
                          from: { x: 220, y: 50 },
                          to: { x: 203, y: 81 },
                        }),
                      ],
                    })
                  : null,
                (0, C.jsx)(g, {
                  color: i ? D : E,
                  from: { x: 304, y: 50 },
                  to: { x: 442, y: 50 },
                  variant: `roundedArrowAccent`,
                }),
                i
                  ? (0, C.jsxs)(C.Fragment, {
                      children: [
                        (0, C.jsx)(M, {
                          from: { x: 52, y: 38 },
                          path: `M 58 43 C 69 17, 89 10, 110 22`,
                          to: { x: 110, y: 22 },
                        }),
                        (0, C.jsx)(M, {
                          from: { x: 116, y: 29 },
                          path: `M 118 30 C 134 10, 181 14, 183 42`,
                          to: { x: 183, y: 42 },
                        }),
                        (0, C.jsx)(M, {
                          from: { x: 234, y: 64 },
                          path: `M 236 63 C 257 46, 279 58, 257 81`,
                          to: { x: 257, y: 81 },
                        }),
                      ],
                    })
                  : null,
                (0, C.jsx)(j, {
                  active: a,
                  from: { x: 490, y: 46 },
                  to: { x: 560, y: 46 },
                }),
                (0, C.jsx)(j, {
                  active: a,
                  from: { x: 490, y: 54 },
                  to: { x: 560, y: 54 },
                }),
                n
                  ? (0, C.jsxs)(C.Fragment, {
                      children: [
                        (0, C.jsx)(j, {
                          active: a,
                          from: { x: 560, y: 50 },
                          to: { x: 584, y: 26 },
                        }),
                        (0, C.jsx)(j, {
                          active: a,
                          from: { x: 560, y: 50 },
                          to: { x: 584, y: 75 },
                        }),
                      ],
                    })
                  : null,
              ],
            }),
            (0, C.jsx)(A, {
              color: i ? D : E,
              left: 5.8,
              top: 43,
              className: `font-semibold`,
              children: `:B⁻`,
            }),
            (0, C.jsx)(A, {
              color: D,
              left: 14.5,
              top: 12,
              className: `font-semibold`,
              children: `Hβ`,
            }),
            (0, C.jsx)(A, { color: T, left: 18.4, top: 57, children: `β-C` }),
            (0, C.jsx)(A, { color: T, left: 28.9, top: 57, children: `α-C` }),
            (0, C.jsx)(A, {
              color: E,
              left: 35.8,
              top: 77,
              className: `font-semibold`,
              children: `X`,
            }),
            (0, C.jsx)(A, {
              left: 28.9,
              top: 78,
              className: `text-token-text-secondary font-semibold`,
              children: n ? `3°` : `1°`,
            }),
            (0, C.jsx)(A, {
              color: T,
              left: 69.1,
              top: 15,
              className: `font-semibold`,
              children: r,
            }),
            (0, C.jsx)(A, {
              color: E,
              left: 87.2,
              top: 44,
              className: `font-semibold`,
              children: `BH + X⁻`,
            }),
          ],
        });
      }),
      (I = (e, t) => {
        if (e.pathway === `E1`)
          return [
            {
              title: t({
                id: `learningBlocks.e1VsE2.stage.e1.reactants.title`,
                defaultMessage: `Find the β hydrogen`,
              }),
              body: t({
                id: `learningBlocks.e1VsE2.stage.e1.reactants.body`,
                defaultMessage: `A weak base, ionizing conditions, and a stable 3° center allow C-X ionization.`,
              }),
            },
            {
              title: t({
                id: `learningBlocks.e1VsE2.stage.e1.ionization.title`,
                defaultMessage: `E1 step 1 · slow ionization`,
              }),
              body: t({
                id: `learningBlocks.e1VsE2.stage.e1.ionization.body`,
                defaultMessage: `C-X electrons leave with X⁻, creating the carbocation in the slow step.`,
              }),
            },
            {
              title: t({
                id: `learningBlocks.e1VsE2.stage.e1.deprotonation.title`,
                defaultMessage: `E1 step 2 · deprotonation`,
              }),
              body: t({
                id: `learningBlocks.e1VsE2.stage.e1.deprotonation.body`,
                defaultMessage: `The weak base takes Hβ; the C-H pair forms C=C.`,
              }),
            },
            {
              title: t({
                id: `learningBlocks.e1VsE2.stage.e1.products.title`,
                defaultMessage: `E1 products`,
              }),
              body: t({
                id: `learningBlocks.e1VsE2.stage.e1.products.body`,
                defaultMessage: `The alkene forms after two steps; E1 counts one species in the slow event.`,
              }),
            },
          ][e.stage];
        let n = e.tertiary
          ? t({
              id: `learningBlocks.e1VsE2.stage.e2.reactants.tertiary.body`,
              defaultMessage: `A strong base removes an anti-periplanar Hβ from the 3° halide.`,
            })
          : t({
              id: `learningBlocks.e1VsE2.stage.e2.reactants.primary.body`,
              defaultMessage: `A strong, bulky base removes anti-periplanar Hβ; a 1° carbocation is not accessible.`,
            });
        return [
          {
            title: t({
              id: `learningBlocks.e1VsE2.stage.e2.reactants.title`,
              defaultMessage: `Align Hβ and X`,
            }),
            body: n,
          },
          {
            title: t({
              id: `learningBlocks.e1VsE2.stage.e2.concerted.title`,
              defaultMessage: `E2 · one concerted step`,
            }),
            body: t({
              id: `learningBlocks.e1VsE2.stage.e2.concerted.body`,
              defaultMessage: `The base takes Hβ as C-H forms C=C and C-X leaves; no carbocation forms.`,
            }),
          },
          {
            title: t({
              id: `learningBlocks.e1VsE2.stage.e2.products.title`,
              defaultMessage: `E2 products`,
            }),
            body: t({
              id: `learningBlocks.e1VsE2.stage.e2.products.body`,
              defaultMessage: `One concerted event forms the alkene; substrate and base both affect the rate.`,
            }),
          },
        ][e.stage];
      }),
      (L = ({ values: e, presentationMode: t = `standard` }) => {
        let r = n(),
          i = x(e),
          a = i.pathway === `E1`,
          o = I(i, r.formatMessage),
          s = t === `thumbnail`,
          c = r.formatMessage({
            id: `learningBlocks.e1VsE2.visual.alkene`,
            defaultMessage: `alkene`,
          }),
          l = r.formatMessage(
            {
              id: `learningBlocks.e1VsE2.visual.aria`,
              defaultMessage: `E1 and E2 elimination comparison. Selected: {pathway}, {condition}. {stage}. E1 is stepwise with a carbocation and a substrate-only rate. E2 is concerted with anti-periplanar beta hydrogen and leaving group, no carbocation, and a substrate-and-base rate.`,
            },
            {
              pathway: i.pathway,
              condition: k(i.conditions, r.formatMessage),
              stage: o.title,
            },
          );
        if (s) {
          let e = a && i.stage === 3,
            t = !a && i.stage === 2;
          return (0, C.jsxs)(`div`, {
            "aria-label": l,
            className: `text-token-text-primary relative mx-auto h-[76px] w-[84px]`,
            role: `img`,
            children: [
              (0, C.jsx)(`svg`, {
                "aria-hidden": `true`,
                className: `absolute inset-0 h-full w-full`,
                viewBox: `0 0 84 76`,
                children: a
                  ? (0, C.jsxs)(C.Fragment, {
                      children: [
                        (0, C.jsx)(j, {
                          active: !e,
                          from: { x: 12, y: 33 },
                          to: { x: 28, y: 33 },
                        }),
                        (0, C.jsx)(j, {
                          active: !e,
                          from: { x: 12, y: 33 },
                          to: { x: 5, y: 22 },
                        }),
                        (0, C.jsx)(j, {
                          active: !e,
                          dashed: i.stage === 1,
                          from: { x: 28, y: 33 },
                          to: { x: 36, y: 22 },
                        }),
                        (0, C.jsx)(g, {
                          color: E,
                          from: { x: 40, y: 33 },
                          to: { x: 65, y: 33 },
                          variant: `roundedArrowAccent`,
                        }),
                        i.stage === 1
                          ? (0, C.jsx)(M, {
                              from: { x: 31, y: 23 },
                              path: `M 31 23 C 42 29, 46 18, 40 13`,
                              to: { x: 40, y: 13 },
                            })
                          : null,
                        i.stage === 2
                          ? (0, C.jsxs)(C.Fragment, {
                              children: [
                                (0, C.jsx)(M, {
                                  from: { x: 3, y: 49 },
                                  path: `M 3 49 C 1 37, 3 25, 8 19`,
                                  to: { x: 8, y: 19 },
                                }),
                                (0, C.jsx)(M, {
                                  from: { x: 11, y: 24 },
                                  path: `M 11 24 C 18 15, 30 20, 31 29`,
                                  to: { x: 31, y: 29 },
                                }),
                              ],
                            })
                          : null,
                        (0, C.jsx)(j, {
                          active: e,
                          from: { x: 60, y: 57 },
                          to: { x: 80, y: 57 },
                        }),
                        (0, C.jsx)(j, {
                          active: e,
                          from: { x: 60, y: 64 },
                          to: { x: 80, y: 64 },
                        }),
                      ],
                    })
                  : (0, C.jsxs)(C.Fragment, {
                      children: [
                        (0, C.jsx)(j, {
                          active: !t,
                          from: { x: 17, y: 36 },
                          to: { x: 35, y: 36 },
                        }),
                        (0, C.jsx)(j, {
                          active: !t,
                          dashed: i.stage === 1,
                          from: { x: 17, y: 36 },
                          to: { x: 8, y: 24 },
                        }),
                        (0, C.jsx)(j, {
                          active: !t,
                          dashed: i.stage === 1,
                          from: { x: 35, y: 36 },
                          to: { x: 44, y: 48 },
                        }),
                        (0, C.jsx)(g, {
                          color: E,
                          from: { x: 48, y: 36 },
                          to: { x: 78, y: 36 },
                          variant: `roundedArrowAccent`,
                        }),
                        i.stage === 1
                          ? (0, C.jsxs)(C.Fragment, {
                              children: [
                                (0, C.jsx)(M, {
                                  from: { x: 2, y: 42 },
                                  path: `M 2 42 C 1 29, 4 22, 9 20`,
                                  to: { x: 9, y: 20 },
                                }),
                                (0, C.jsx)(M, {
                                  from: { x: 12, y: 27 },
                                  path: `M 12 27 C 19 17, 32 21, 32 32`,
                                  to: { x: 32, y: 32 },
                                }),
                                (0, C.jsx)(M, {
                                  from: { x: 39, y: 43 },
                                  path: `M 39 43 C 50 36, 54 44, 47 53`,
                                  to: { x: 47, y: 53 },
                                }),
                              ],
                            })
                          : null,
                        (0, C.jsx)(j, {
                          active: t,
                          from: { x: 60, y: 58 },
                          to: { x: 80, y: 58 },
                        }),
                        (0, C.jsx)(j, {
                          active: t,
                          from: { x: 60, y: 65 },
                          to: { x: 80, y: 65 },
                        }),
                      ],
                    }),
              }),
              (0, C.jsx)(A, {
                left: 19,
                top: 10,
                className: `font-semibold`,
                color: D,
                children: i.pathway,
              }),
              (0, C.jsx)(A, {
                left: 68,
                top: 10,
                className: `text-token-text-secondary font-semibold`,
                children: i.tertiary ? `3°` : `1°`,
              }),
              (0, C.jsx)(A, {
                left: 11,
                top: 65,
                className: `font-semibold`,
                color: D,
                children: `Hβ`,
              }),
              (0, C.jsx)(A, {
                left: 48,
                top: 65,
                className: `font-semibold`,
                color: E,
                children: `X`,
              }),
            ],
          });
        }
        let u = i.tertiary
            ? r.formatMessage({
                id: `learningBlocks.e1VsE2.visual.e1Detail`,
                defaultMessage: `2 steps · carbocation`,
              })
            : r.formatMessage({
                id: `learningBlocks.e1VsE2.visual.e1PrimaryDetail`,
                defaultMessage: `1° carbocation not accessible`,
              }),
          d = r.formatMessage({
            id: `learningBlocks.e1VsE2.visual.e2Detail`,
            defaultMessage: `1 step · concerted · anti`,
          });
        return (0, C.jsxs)(`div`, {
          "aria-label": l,
          className: `text-token-text-primary mx-auto flex w-full max-w-[760px] flex-col px-6 pb-6`,
          role: `img`,
          children: [
            (0, C.jsx)(N, { active: a, color: T, detail: u, mechanism: `E1` }),
            (0, C.jsx)(P, {
              active: a,
              alkeneLabel: c,
              stage: a ? i.stage : 0,
              tertiary: i.tertiary,
            }),
            (0, C.jsx)(`div`, {
              className: `bg-token-border-light my-1 h-px w-full`,
            }),
            (0, C.jsx)(N, { active: !a, color: D, detail: d, mechanism: `E2` }),
            (0, C.jsx)(F, {
              active: !a,
              alkeneLabel: c,
              stage: a ? 0 : i.stage,
              tertiary: i.tertiary,
            }),
          ],
        });
      }),
      (R = ({ values: e, setValues: t }) => {
        let r = n(),
          a = x(e),
          o = w.map((e, t) => ({ ...e, label: O(S[t], r.formatMessage) })),
          s = I(a, r.formatMessage);
        return (0, C.jsx)(c, {
          screenReaderContent: r.formatMessage({
            id: `learningBlocks.e1VsE2.control.help`,
            defaultMessage: `Choose substrate and base conditions, then move through the selected elimination mechanism.`,
          }),
          children: (0, C.jsx)(m, {
            inputs: [
              {
                ariaLabel: r.formatMessage({
                  id: `learningBlocks.e1VsE2.control.conditions`,
                  defaultMessage: `Elimination conditions`,
                }),
                max: 2,
                min: 0,
                onChange: (e) => {
                  let n = S[Math.round(e)];
                  n &&
                    t(
                      (e) => y(e, n),
                      i.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    );
                },
                options: o,
                step: 1,
                value: S.indexOf(a.conditions),
                variable: ``,
              },
              f(`stage`, { min: 0, max: a.maxStage, step: 1 }, e, t, {
                ariaLabel: r.formatMessage({
                  id: `learningBlocks.e1VsE2.control.stage`,
                  defaultMessage: `Elimination mechanism stage`,
                }),
                ariaValueText: s.title,
                showValueInput: !1,
                sliderStyle: `stepped`,
                value: a.stage,
                variable: ``,
              }),
            ],
          }),
        });
      }),
      (z = ({ values: e }) => {
        let t = n(),
          r = x(e),
          i = I(r, t.formatMessage),
          a =
            r.pathway === `E1`
              ? `\\mathrm{E1}:\\quad \\mathrm{rate}=k[\\mathrm{R{-}X}]`
              : `\\mathrm{E2}:\\quad \\mathrm{rate}=k[\\mathrm{R{-}X}][\\mathrm{base}]`;
        return (0, C.jsxs)(l, {
          reserveLines: 3,
          children: [
            (0, C.jsx)(s, { content: a, format: `katex` }),
            (0, C.jsx)(s, { content: i.title, variant: `title` }),
            (0, C.jsx)(s, { content: i.body }),
          ],
        });
      }));
  }))();
}
B();
export { z as Caption, R as Controls, L as Visualization };
//# sourceMappingURL=visualization-6beb045b5eaa.js.map
