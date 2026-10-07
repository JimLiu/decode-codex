import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { a, n as o, r as s, t as c } from "./control-panel-8a714d48e044.js";
import { n as l, t as u } from "./learning-block-katex-c3eca68090f3.js";
import { o as d, r as f } from "./input-selector-0899bf1ff342.js";
import { n as p, r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { i as g, r as _ } from "./learning-block-stroke-9948196f3e51.js";
import { n as v, r as y, t as b } from "./model-7206de562b9d.js";
var x, S, C, w, T, E, D, O;
function k() {
  return (k = e(() => {
    (n(),
      a(),
      d(),
      m(),
      l(),
      g(),
      y(),
      (x = i()),
      (S = f([
        { value: 0, label: `Resonance` },
        { value: 1, label: `Inductive` },
        { value: 2, label: `Atom trend` },
        { value: 3, label: `Hybridization` },
      ])),
      (C = t({
        resonance: {
          id: `learningBlocks.acidStrength.control.option.resonance`,
          defaultMessage: `Resonance`,
        },
        inductive: {
          id: `learningBlocks.acidStrength.control.option.inductive`,
          defaultMessage: `Inductive`,
        },
        "atom-trend": {
          id: `learningBlocks.acidStrength.control.option.atomTrend`,
          defaultMessage: `Atom trend`,
        },
        hybridization: {
          id: `learningBlocks.acidStrength.control.option.hybridization`,
          defaultMessage: `Hybridization`,
        },
      })),
      (w = (e, t) => {
        switch (t) {
          case `resonance`:
            return {
              strongerName: e.formatMessage({
                id: `learningBlocks.acidStrength.name.aceticAcid`,
                defaultMessage: `Acetic acid`,
              }),
              weakerName: e.formatMessage({
                id: `learningBlocks.acidStrength.name.ethanol`,
                defaultMessage: `Ethanol`,
              }),
              strongerFeature: e.formatMessage({
                id: `learningBlocks.acidStrength.feature.resonance`,
                defaultMessage: `2 O share charge`,
              }),
              weakerFeature: e.formatMessage({
                id: `learningBlocks.acidStrength.feature.localizedO`,
                defaultMessage: `charge stays on O`,
              }),
              takeaway: e.formatMessage({
                id: `learningBlocks.acidStrength.caption.resonance`,
                defaultMessage: `Acetate shares charge over 2 O atoms; its more stable, less basic anion makes acetic acid stronger`,
              }),
            };
          case `inductive`:
            return {
              strongerName: e.formatMessage({
                id: `learningBlocks.acidStrength.name.chloroaceticAcid`,
                defaultMessage: `Chloroacetic acid`,
              }),
              weakerName: e.formatMessage({
                id: `learningBlocks.acidStrength.name.aceticAcidInductive`,
                defaultMessage: `Acetic acid`,
              }),
              strongerFeature: e.formatMessage({
                id: `learningBlocks.acidStrength.feature.inductive`,
                defaultMessage: `Cl ← σ ← O⁻`,
              }),
              weakerFeature: e.formatMessage({
                id: `learningBlocks.acidStrength.feature.noEwg`,
                defaultMessage: `no withdrawing group`,
              }),
              takeaway: e.formatMessage({
                id: `learningBlocks.acidStrength.caption.inductive`,
                defaultMessage: `Nearby Cl withdraws through sigma bonds; the stabilized chloroacetate makes chloroacetic acid stronger`,
              }),
            };
          case `atom-trend`:
            return {
              strongerName: e.formatMessage({
                id: `learningBlocks.acidStrength.name.ethanolAtom`,
                defaultMessage: `Ethanol`,
              }),
              weakerName: e.formatMessage({
                id: `learningBlocks.acidStrength.name.ethylamine`,
                defaultMessage: `Ethylamine`,
              }),
              strongerFeature: e.formatMessage({
                id: `learningBlocks.acidStrength.feature.oxygen`,
                defaultMessage: `O⁻ · more electronegative`,
              }),
              weakerFeature: e.formatMessage({
                id: `learningBlocks.acidStrength.feature.nitrogen`,
                defaultMessage: `N⁻ · less electronegative`,
              }),
              takeaway: e.formatMessage({
                id: `learningBlocks.acidStrength.caption.atomTrend`,
                defaultMessage: `Across the period O stabilizes charge better than N; the less basic ethoxide makes ethanol stronger`,
              }),
            };
          case `hybridization`:
            return {
              strongerName: e.formatMessage({
                id: `learningBlocks.acidStrength.name.ethyne`,
                defaultMessage: `Ethyne`,
              }),
              weakerName: e.formatMessage({
                id: `learningBlocks.acidStrength.name.ethane`,
                defaultMessage: `Ethane`,
              }),
              strongerFeature: e.formatMessage({
                id: `learningBlocks.acidStrength.feature.sp`,
                defaultMessage: `sp C⁻ · 50% s character`,
              }),
              weakerFeature: e.formatMessage({
                id: `learningBlocks.acidStrength.feature.sp3`,
                defaultMessage: `sp³ C⁻ · 25% s character`,
              }),
              takeaway: e.formatMessage({
                id: `learningBlocks.acidStrength.caption.hybridization`,
                defaultMessage: `Greater s character stabilizes carbon anions (sp > sp² > sp³); the less basic acetylide makes ethyne stronger`,
              }),
            };
        }
      }),
      (T = ({ name: e, feature: t, side: n, strong: r, thumbnail: i }) => {
        let a = r
            ? `var(--learning-block-color-primary)`
            : `var(--learning-block-color-companion)`,
          o = `var(--learning-block-accent)`;
        return (0, x.jsxs)(`div`, {
          className: `flex min-w-0 flex-col items-center text-center`,
          children: [
            (0, x.jsx)(`div`, {
              className: `text-xs font-semibold`,
              style: { color: a },
              children: e,
            }),
            (0, x.jsx)(`div`, {
              className: `text-token-text-secondary mt-0.5 text-xs`,
              children: (0, x.jsx)(u, { latex: `pK_a\\approx${n.pKa}` }),
            }),
            (0, x.jsxs)(`div`, {
              className: `mt-0.5 flex min-h-5 min-w-0 items-center justify-center text-xs sm:text-lg`,
              children: [
                (0, x.jsx)(u, { latex: n.acidPrefix }),
                (0, x.jsx)(`span`, {
                  style: { color: o },
                  children: (0, x.jsx)(u, { latex: `\\mathrm{H}` }),
                }),
              ],
            }),
            (0, x.jsx)(`div`, {
              className: `flex items-center gap-1 text-xs font-semibold`,
              style: { color: o },
              children: (0, x.jsx)(u, {
                latex: i ? `\\downarrow` : `\\downarrow\\;-\\,H^+`,
              }),
            }),
            (0, x.jsx)(`div`, {
              className: `mt-0.5 flex min-h-10 flex-col items-center justify-start gap-0.5 text-xs sm:text-lg`,
              children: n.baseContributors.map((e, t) =>
                (0, x.jsxs)(
                  `div`,
                  {
                    className: `flex items-center gap-1`,
                    children: [
                      t > 0
                        ? (0, x.jsx)(`span`, {
                            className: `text-token-text-secondary`,
                            "aria-hidden": `true`,
                            children: (0, x.jsx)(u, {
                              latex: `\\leftrightarrow`,
                            }),
                          })
                        : null,
                      (0, x.jsx)(u, { latex: e }),
                    ],
                  },
                  e,
                ),
              ),
            }),
            i
              ? null
              : (0, x.jsx)(`div`, {
                  className: `mt-0.5 min-h-6 text-xs font-semibold`,
                  style: { color: a },
                  children: t,
                }),
          ],
        });
      }),
      (E = ({ values: e, presentationMode: t = `standard` }) => {
        let n = r(),
          i = v(e),
          a = w(n, i.key),
          o = t === `thumbnail`,
          s = n.formatMessage(
            {
              id: `learningBlocks.acidStrength.visual.aria`,
              defaultMessage: `{stronger} is the stronger acid with approximate pKa {strongerPka}. Its more stable conjugate base shows {strongerFeature}. {weaker} has approximate pKa {weakerPka} and its conjugate base shows {weakerFeature}.`,
            },
            {
              stronger: a.strongerName,
              strongerPka: i.stronger.pKa,
              strongerFeature: a.strongerFeature,
              weaker: a.weakerName,
              weakerPka: i.weaker.pKa,
              weakerFeature: a.weakerFeature,
            },
          );
        if (o) {
          let e = `var(--learning-block-color-primary)`,
            t = `var(--learning-block-color-companion)`,
            n = `var(--learning-block-accent)`,
            r = i.key === `resonance`,
            a = i.key === `inductive`,
            o = i.key === `hybridization`;
          return (0, x.jsx)(`div`, {
            "aria-label": s,
            className: `h-[76px] w-full overflow-hidden`,
            role: `img`,
            children: (0, x.jsxs)(`svg`, {
              "aria-hidden": `true`,
              className: `h-full w-full`,
              viewBox: `0 0 80 76`,
              children: [
                (0, x.jsx)(_, {
                  from: { x: 8, y: 18 },
                  to: { x: 28, y: 18 },
                  color: e,
                }),
                (0, x.jsx)(_, {
                  from: { x: 48, y: 18 },
                  to: { x: 68, y: 18 },
                  color: t,
                }),
                o
                  ? (0, x.jsxs)(x.Fragment, {
                      children: [
                        (0, x.jsx)(_, {
                          from: { x: 10, y: 14 },
                          to: { x: 26, y: 14 },
                          color: e,
                          strokeWidth: 1,
                        }),
                        (0, x.jsx)(_, {
                          from: { x: 10, y: 22 },
                          to: { x: 26, y: 22 },
                          color: e,
                          strokeWidth: 1,
                        }),
                      ],
                    })
                  : null,
                a
                  ? (0, x.jsx)(`circle`, {
                      cx: `7`,
                      cy: `18`,
                      r: `3.5`,
                      fill: t,
                    })
                  : null,
                (0, x.jsx)(`circle`, { cx: `31`, cy: `18`, r: `3.5`, fill: n }),
                (0, x.jsx)(`circle`, { cx: `71`, cy: `18`, r: `3.5`, fill: n }),
                (0, x.jsx)(_, {
                  from: { x: 20, y: 29 },
                  to: { x: 20, y: 42 },
                  variant: `roundedArrowAccent`,
                  color: e,
                }),
                (0, x.jsx)(_, {
                  from: { x: 60, y: 29 },
                  to: { x: 60, y: 42 },
                  variant: `roundedArrowAccent`,
                  color: t,
                }),
                (0, x.jsx)(_, {
                  from: { x: 8, y: 55 },
                  to: { x: 26, y: 55 },
                  color: e,
                }),
                (0, x.jsx)(_, {
                  from: { x: 48, y: 55 },
                  to: { x: 66, y: 55 },
                  color: t,
                }),
                o
                  ? (0, x.jsxs)(x.Fragment, {
                      children: [
                        (0, x.jsx)(_, {
                          from: { x: 10, y: 51 },
                          to: { x: 24, y: 51 },
                          color: e,
                          strokeWidth: 1,
                        }),
                        (0, x.jsx)(_, {
                          from: { x: 10, y: 59 },
                          to: { x: 24, y: 59 },
                          color: e,
                          strokeWidth: 1,
                        }),
                      ],
                    })
                  : null,
                (0, x.jsx)(`circle`, { cx: `29`, cy: `55`, r: `4.5`, fill: e }),
                (0, x.jsx)(`circle`, { cx: `69`, cy: `55`, r: `4.5`, fill: t }),
                r
                  ? (0, x.jsxs)(x.Fragment, {
                      children: [
                        (0, x.jsx)(`circle`, {
                          cx: `19`,
                          cy: `67`,
                          r: `3.5`,
                          fill: e,
                          opacity: `0.65`,
                        }),
                        (0, x.jsx)(_, {
                          from: { x: 21, y: 63 },
                          to: { x: 27, y: 59 },
                          color: e,
                          strokeWidth: 1,
                        }),
                      ],
                    })
                  : null,
              ],
            }),
          });
        }
        return (0, x.jsxs)(`div`, {
          "aria-label": s,
          "data-learning-block-wide-width": `44rem`,
          className: `w-full text-token-text-primary mx-auto flex w-full flex-col justify-center overflow-hidden px-6`,
          role: `img`,
          style: { height: 224 },
          children: [
            o
              ? null
              : (0, x.jsxs)(`div`, {
                  className: `mb-1 grid grid-cols-2 items-center gap-1 text-center text-xs font-semibold sm:gap-6`,
                  children: [
                    (0, x.jsx)(`span`, {
                      style: { color: `var(--learning-block-color-primary)` },
                      children: n.formatMessage({
                        id: `learningBlocks.acidStrength.visual.stronger`,
                        defaultMessage: `stronger · pKa ↓`,
                      }),
                    }),
                    (0, x.jsx)(`span`, {
                      style: { color: `var(--learning-block-color-companion)` },
                      children: n.formatMessage({
                        id: `learningBlocks.acidStrength.visual.weaker`,
                        defaultMessage: `weaker · pKa ↑`,
                      }),
                    }),
                  ],
                }),
            (0, x.jsxs)(`div`, {
              className: `grid grid-cols-2 items-start gap-2 sm:gap-6`,
              children: [
                (0, x.jsx)(T, {
                  feature: a.strongerFeature,
                  name: a.strongerName,
                  side: i.stronger,
                  strong: !0,
                  thumbnail: o,
                }),
                (0, x.jsx)(T, {
                  feature: a.weakerFeature,
                  name: a.weakerName,
                  side: i.weaker,
                  strong: !1,
                  thumbnail: o,
                }),
              ],
            }),
            o
              ? null
              : (0, x.jsx)(`div`, {
                  className: `text-token-text-secondary mt-0.5 text-center text-xs font-semibold`,
                  children: n.formatMessage({
                    id: `learningBlocks.acidStrength.visual.stabilityCue`,
                    defaultMessage: `more stable base ← → less stable base`,
                  }),
                }),
          ],
        });
      }),
      (D = ({ values: e, setValues: t }) => {
        let n = r(),
          { key: i } = v(e),
          a = S.map((e, t) => ({ ...e, label: n.formatMessage(C[b[t]]) }));
        return (0, x.jsx)(s, {
          screenReaderContent: n.formatMessage({
            id: `learningBlocks.acidStrength.control.help`,
            defaultMessage: `Choose a structural effect to compare two acids and their conjugate bases.`,
          }),
          children: (0, x.jsx)(h, {
            inputs: [
              p(`comparison`, { min: 0, max: 3, step: 1 }, e, t, {
                ariaLabel: n.formatMessage({
                  id: `learningBlocks.acidStrength.control.comparison`,
                  defaultMessage: `Acidity comparison`,
                }),
                mapValue: (e) => b[Math.round(e)],
                options: a,
                value: b.indexOf(i),
                variable: ``,
              }),
            ],
          }),
        });
      }),
      (O = ({ values: e }) => {
        let t = r(),
          n = v(e),
          i = w(t, n.key);
        return (0, x.jsx)(c, {
          children: (0, x.jsx)(o, { content: i.takeaway }),
        });
      }));
  }))();
}
k();
export { O as Caption, D as Controls, E as Visualization };
//# sourceMappingURL=visualization-1adf0b3ea652.js.map
