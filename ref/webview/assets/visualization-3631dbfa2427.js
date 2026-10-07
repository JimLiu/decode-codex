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
import { n as g, t as _ } from "./learning-block-path-6cee608f096f.js";
import { i as v, n as y, t as b } from "./model-935a8b1b1821.js";
var x, S, C, w, T, E, D, O, k, A, j, M, N, P;
function F() {
  return (F = e(() => {
    (n(),
      a(),
      d(),
      m(),
      l(),
      g(),
      y(),
      (x = i()),
      (S = f([
        { value: 0, label: `\\mathrm{A{-}H+B}` },
        { value: 1, label: `\\mathrm{HCl+H_2O}` },
        { value: 2, label: `\\mathrm{H_2O+NH_3}` },
        { value: 3, label: `\\mathrm{CH_3COOH+H_2O}` },
      ])),
      (C = t({
        "generic-ha-b": {
          id: `learningBlocks.acidBaseProtonTransfer.example.genericHaB`,
          defaultMessage: `Generic HA + B`,
        },
        "hcl-water": {
          id: `learningBlocks.acidBaseProtonTransfer.example.hclWater`,
          defaultMessage: `HCl + water`,
        },
        "water-ammonia": {
          id: `learningBlocks.acidBaseProtonTransfer.example.waterAmmonia`,
          defaultMessage: `Water + ammonia`,
        },
        "acetic-acid-water": {
          id: `learningBlocks.acidBaseProtonTransfer.example.aceticAcidWater`,
          defaultMessage: `Acetic acid + water`,
        },
      })),
      (w = t({
        ha: {
          id: `learningBlocks.acidBaseProtonTransfer.species.ha`,
          defaultMessage: `HA`,
        },
        b: {
          id: `learningBlocks.acidBaseProtonTransfer.species.b`,
          defaultMessage: `B`,
        },
        aMinus: {
          id: `learningBlocks.acidBaseProtonTransfer.species.aMinus`,
          defaultMessage: `A minus`,
        },
        hbPlus: {
          id: `learningBlocks.acidBaseProtonTransfer.species.hbPlus`,
          defaultMessage: `HB plus`,
        },
        hydrogenChloride: {
          id: `learningBlocks.acidBaseProtonTransfer.species.hydrogenChloride`,
          defaultMessage: `hydrogen chloride`,
        },
        water: {
          id: `learningBlocks.acidBaseProtonTransfer.species.water`,
          defaultMessage: `water`,
        },
        chloride: {
          id: `learningBlocks.acidBaseProtonTransfer.species.chloride`,
          defaultMessage: `chloride`,
        },
        hydronium: {
          id: `learningBlocks.acidBaseProtonTransfer.species.hydronium`,
          defaultMessage: `hydronium`,
        },
        ammonia: {
          id: `learningBlocks.acidBaseProtonTransfer.species.ammonia`,
          defaultMessage: `ammonia`,
        },
        hydroxide: {
          id: `learningBlocks.acidBaseProtonTransfer.species.hydroxide`,
          defaultMessage: `hydroxide`,
        },
        ammonium: {
          id: `learningBlocks.acidBaseProtonTransfer.species.ammonium`,
          defaultMessage: `ammonium`,
        },
        aceticAcid: {
          id: `learningBlocks.acidBaseProtonTransfer.species.aceticAcid`,
          defaultMessage: `acetic acid`,
        },
        acetate: {
          id: `learningBlocks.acidBaseProtonTransfer.species.acetate`,
          defaultMessage: `acetate`,
        },
      })),
      (T = {
        "generic-ha-b": [`ha`, `b`, `aMinus`, `hbPlus`],
        "hcl-water": [`hydrogenChloride`, `water`, `chloride`, `hydronium`],
        "water-ammonia": [`water`, `ammonia`, `hydroxide`, `ammonium`],
        "acetic-acid-water": [`aceticAcid`, `water`, `acetate`, `hydronium`],
      }),
      (E = (e, t) => {
        let [n, r, i, a] = T[t].map((t) => e.formatMessage(w[t]));
        return { acid: n, base: r, conjugateBase: i, conjugateAcid: a };
      }),
      (D = ({ active: e, align: t, color: n, latex: r, role: i }) =>
        (0, x.jsx)(`div`, {
          className: `flex min-w-0 transition-opacity duration-200 ${t === `end` ? `justify-end` : `justify-start`}`,
          style: { opacity: e ? 1 : 0.78 },
          children: (0, x.jsxs)(`div`, {
            className: `flex min-w-0 flex-col items-center gap-1`,
            children: [
              (0, x.jsx)(u, { className: `text-lg`, latex: r }),
              (0, x.jsx)(`div`, {
                className: `text-center text-xs font-semibold`,
                style: { color: n },
                children: i,
              }),
            ],
          }),
        })),
      (O = ({
        active: e,
        left: t,
        leftColor: n,
        leftRole: r,
        right: i,
        rightColor: a,
        rightRole: o,
        showTransfer: s = !1,
      }) =>
        (0, x.jsxs)(`div`, {
          className: `relative min-w-0`,
          children: [
            (0, x.jsx)(`div`, {
              className: `relative h-11`,
              children: s
                ? (0, x.jsxs)(`svg`, {
                    "aria-hidden": `true`,
                    className: `absolute bottom-0 left-1/2 h-11 w-[156px] -translate-x-1/2`,
                    viewBox: `0 0 156 44`,
                    children: [
                      (0, x.jsx)(_, {
                        endTangent: {
                          from: { x: 67, y: 30 },
                          to: { x: 58, y: 41 },
                        },
                        path: `M 96 41 C 93 9, 76 9, 58 41`,
                        variant: `roundedArrowAccent`,
                      }),
                      (0, x.jsx)(_, {
                        endTangent: {
                          from: { x: 29, y: 31 },
                          to: { x: 22, y: 41 },
                        },
                        path: `M 42 41 C 39 17, 30 17, 22 41`,
                        variant: `roundedArrowAccent`,
                      }),
                    ],
                  })
                : null,
            }),
            (0, x.jsxs)(`div`, {
              className: `grid min-w-0 items-start`,
              style: {
                gridTemplateColumns: `minmax(0,1fr) 28px minmax(0,1fr)`,
              },
              children: [
                (0, x.jsx)(D, {
                  active: e,
                  align: `end`,
                  color: n,
                  latex: t,
                  role: r,
                }),
                (0, x.jsx)(`span`, {
                  className: `text-token-text-secondary text-center text-lg`,
                  children: `+`,
                }),
                (0, x.jsx)(D, {
                  active: e,
                  align: `start`,
                  color: a,
                  latex: i,
                  role: o,
                }),
              ],
            }),
          ],
        })),
      (k = ({ ariaLabel: e }) => {
        let t = `var(--learning-block-color-primary)`,
          n = `var(--learning-block-color-companion)`,
          r = `var(--learning-block-accent)`;
        return (0, x.jsx)(`div`, {
          "aria-label": e,
          className: `flex h-full w-full items-center justify-center`,
          role: `img`,
          children: (0, x.jsxs)(`svg`, {
            "aria-hidden": `true`,
            className: `h-full w-full`,
            viewBox: `0 0 80 80`,
            children: [
              (0, x.jsx)(_, {
                color: t,
                path: `M 18 22 L 34 22`,
                strokeWidth: 2.5,
                variant: `solidAccent`,
              }),
              (0, x.jsx)(_, {
                color: n,
                path: `M 46 58 L 62 58`,
                strokeWidth: 2.5,
                variant: `solidAccent`,
              }),
              (0, x.jsx)(`circle`, { cx: `15`, cy: `22`, fill: t, r: `8` }),
              (0, x.jsx)(`circle`, { cx: `38`, cy: `22`, fill: r, r: `4.5` }),
              (0, x.jsx)(`circle`, { cx: `65`, cy: `22`, fill: n, r: `8` }),
              (0, x.jsx)(`circle`, { cx: `15`, cy: `58`, fill: t, r: `8` }),
              (0, x.jsx)(`circle`, { cx: `42`, cy: `58`, fill: r, r: `4.5` }),
              (0, x.jsx)(`circle`, { cx: `65`, cy: `58`, fill: n, r: `8` }),
              (0, x.jsx)(_, {
                color: r,
                endTangent: { from: { x: 48, y: 39 }, to: { x: 44, y: 51 } },
                path: `M 40 28 C 48 35, 51 40, 44 51`,
                strokeWidth: 2,
                variant: `roundedArrowAccent`,
              }),
            ],
          }),
        });
      }),
      (A = ({
        acidLabel: e,
        baseLabel: t,
        conjugateAcidLabel: n,
        conjugateBaseLabel: r,
        productsActive: i,
        reactantsActive: a,
        reaction: o,
        showTransfer: s,
      }) => {
        let c = `var(--learning-block-color-primary)`,
          l = `var(--learning-block-color-companion)`;
        return (0, x.jsxs)(`div`, {
          className: `relative hidden w-full sm:block`,
          style: { height: 188, maxWidth: 760 },
          children: [
            (0, x.jsxs)(`svg`, {
              "aria-hidden": `true`,
              className: `absolute inset-0 h-full w-full`,
              preserveAspectRatio: `none`,
              viewBox: `0 0 760 188`,
              children: [
                (0, x.jsx)(_, {
                  color: c,
                  dashArray: i ? void 0 : `5 4`,
                  endTangent: {
                    from: { x: 536, y: 39 },
                    to: { x: 550, y: 55 },
                  },
                  opacity: i ? 0.95 : 0.82,
                  path: `M 84 55 C 162 3, 477 3, 550 55`,
                  variant: `roundedArrowAccent`,
                }),
                (0, x.jsx)(_, {
                  color: l,
                  dashArray: i ? void 0 : `5 4`,
                  endTangent: {
                    from: { x: 682, y: 138 },
                    to: { x: 704, y: 121 },
                  },
                  opacity: i ? 0.95 : 0.82,
                  path: `M 253 122 C 355 188, 616 184, 704 121`,
                  variant: `roundedArrowAccent`,
                }),
              ],
            }),
            (0, x.jsx)(`div`, {
              className: `absolute top-0 left-[42%] -translate-x-1/2 text-xs font-semibold`,
              style: { color: c },
              children: (0, x.jsx)(u, { latex: `-\\,H^+` }),
            }),
            (0, x.jsx)(`div`, {
              className: `absolute bottom-0 left-[68%] -translate-x-1/2 text-xs font-semibold`,
              style: { color: l },
              children: (0, x.jsx)(u, { latex: `+\\,H^+` }),
            }),
            (0, x.jsxs)(`div`, {
              className: `absolute inset-x-0 top-8 grid items-start`,
              style: {
                gridTemplateColumns: `minmax(0,1fr) 42px minmax(0,1fr)`,
              },
              children: [
                (0, x.jsx)(O, {
                  active: a,
                  left: o.acid,
                  leftColor: c,
                  leftRole: e,
                  right: o.base,
                  rightColor: l,
                  rightRole: t,
                  showTransfer: s,
                }),
                (0, x.jsx)(u, {
                  className: `text-token-text-secondary mt-11 text-center text-lg`,
                  latex: `\\rightleftharpoons`,
                }),
                (0, x.jsx)(O, {
                  active: i,
                  left: o.conjugateBase,
                  leftColor: c,
                  leftRole: r,
                  right: o.conjugateAcid,
                  rightColor: l,
                  rightRole: n,
                }),
              ],
            }),
          ],
        });
      }),
      (j = ({
        acidLabel: e,
        baseLabel: t,
        conjugateAcidLabel: n,
        conjugateBaseLabel: r,
        productsActive: i,
        reactantsActive: a,
        reaction: o,
        showTransfer: s,
      }) => {
        let c = `var(--learning-block-color-primary)`,
          l = `var(--learning-block-color-companion)`;
        return (0, x.jsxs)(`div`, {
          className: `flex w-full flex-col sm:hidden`,
          style: { height: 208, maxWidth: 440 },
          children: [
            (0, x.jsx)(O, {
              active: a,
              left: o.acid,
              leftColor: c,
              leftRole: e,
              right: o.base,
              rightColor: l,
              rightRole: t,
              showTransfer: s,
            }),
            (0, x.jsxs)(`div`, {
              className: `grid h-10 items-center`,
              style: {
                gridTemplateColumns: `minmax(0,1fr) 28px minmax(0,1fr)`,
              },
              children: [
                (0, x.jsxs)(`div`, {
                  className: `flex items-center justify-center gap-1`,
                  style: { color: c },
                  children: [
                    (0, x.jsx)(`svg`, {
                      "aria-hidden": `true`,
                      className: `h-5 w-4`,
                      viewBox: `0 0 16 20`,
                      children: (0, x.jsx)(_, {
                        color: c,
                        endTangent: {
                          from: { x: 8, y: 12 },
                          to: { x: 8, y: 18 },
                        },
                        opacity: i ? 0.95 : 0.82,
                        path: `M 8 2 L 8 18`,
                        variant: `roundedArrowAccent`,
                      }),
                    }),
                    (0, x.jsx)(u, { className: `text-xs`, latex: `-\\,H^+` }),
                  ],
                }),
                (0, x.jsx)(u, {
                  className: `text-token-text-secondary text-center text-lg`,
                  latex: `\\rightleftharpoons`,
                }),
                (0, x.jsxs)(`div`, {
                  className: `flex items-center justify-center gap-1`,
                  style: { color: l },
                  children: [
                    (0, x.jsx)(`svg`, {
                      "aria-hidden": `true`,
                      className: `h-5 w-4`,
                      viewBox: `0 0 16 20`,
                      children: (0, x.jsx)(_, {
                        color: l,
                        endTangent: {
                          from: { x: 8, y: 12 },
                          to: { x: 8, y: 18 },
                        },
                        opacity: i ? 0.95 : 0.82,
                        path: `M 8 2 L 8 18`,
                        variant: `roundedArrowAccent`,
                      }),
                    }),
                    (0, x.jsx)(u, { className: `text-xs`, latex: `+\\,H^+` }),
                  ],
                }),
              ],
            }),
            (0, x.jsx)(O, {
              active: i,
              left: o.conjugateBase,
              leftColor: c,
              leftRole: r,
              right: o.conjugateAcid,
              rightColor: l,
              rightRole: n,
            }),
          ],
        });
      }),
      (M = ({ values: e, presentationMode: t = `standard` }) => {
        let n = r(),
          { example: i, reaction: a, stage: o } = v(e),
          s = E(n, i),
          c = t === `thumbnail`,
          l = o !== 2,
          u = o !== 0,
          d = o === 1,
          f =
            o === 0
              ? n.formatMessage({
                  id: `learningBlocks.acidBaseProtonTransfer.visual.reactants`,
                  defaultMessage: `The donor and acceptor are highlighted.`,
                })
              : o === 1
                ? n.formatMessage({
                    id: `learningBlocks.acidBaseProtonTransfer.visual.transfer`,
                    defaultMessage: `The base pair forms the new bond to hydrogen; the original bond pair stays with the conjugate base.`,
                  })
                : n.formatMessage({
                    id: `learningBlocks.acidBaseProtonTransfer.visual.products`,
                    defaultMessage: `The conjugate products are highlighted and can transfer the proton back.`,
                  }),
          p = c
            ? n.formatMessage(
                {
                  id: `learningBlocks.acidBaseProtonTransfer.visual.thumbnailAria`,
                  defaultMessage: `Proton transfer: {acid} loses one proton and {base} gains it, forming {conjugateBase} and {conjugateAcid}.`,
                },
                s,
              )
            : n.formatMessage(
                {
                  id: `learningBlocks.acidBaseProtonTransfer.visual.aria`,
                  defaultMessage: `{acid} donates one proton to {base}, forming {conjugateBase} and {conjugateAcid}. {stageText}`,
                },
                { ...s, stageText: f },
              );
        if (c) return (0, x.jsx)(k, { ariaLabel: p });
        let m = n.formatMessage({
            id: `learningBlocks.acidBaseProtonTransfer.role.acid`,
            defaultMessage: `Acid`,
          }),
          h = n.formatMessage({
            id: `learningBlocks.acidBaseProtonTransfer.role.base`,
            defaultMessage: `Base`,
          }),
          g = n.formatMessage({
            id: `learningBlocks.acidBaseProtonTransfer.role.conjugateBase`,
            defaultMessage: `Conj. base`,
          }),
          _ = {
            acidLabel: m,
            baseLabel: h,
            conjugateAcidLabel: n.formatMessage({
              id: `learningBlocks.acidBaseProtonTransfer.role.conjugateAcid`,
              defaultMessage: `Conj. acid`,
            }),
            conjugateBaseLabel: g,
            productsActive: u,
            reactantsActive: l,
            reaction: a,
            showTransfer: d,
          };
        return (0, x.jsxs)(`div`, {
          "aria-label": p,
          "data-learning-block-wide-width": `42rem`,
          className: `text-token-text-primary flex w-full items-start justify-center px-6 pb-7`,
          role: `img`,
          style: { height: 236 },
          children: [(0, x.jsx)(A, { ..._ }), (0, x.jsx)(j, { ..._ })],
        });
      }),
      (N = ({ values: e, setValues: t }) => {
        let n = r(),
          { example: i, stage: a } = v(e),
          o = S.map((e, t) => ({ ...e, ariaLabel: n.formatMessage(C[b[t]]) })),
          c = [
            n.formatMessage({
              id: `learningBlocks.acidBaseProtonTransfer.stage.reactants`,
              defaultMessage: `Reactants`,
            }),
            n.formatMessage({
              id: `learningBlocks.acidBaseProtonTransfer.stage.transfer`,
              defaultMessage: `Proton transfer`,
            }),
            n.formatMessage({
              id: `learningBlocks.acidBaseProtonTransfer.stage.products`,
              defaultMessage: `Products`,
            }),
          ];
        return (0, x.jsx)(s, {
          screenReaderContent: n.formatMessage({
            id: `learningBlocks.acidBaseProtonTransfer.controls.help`,
            defaultMessage: `Choose a reaction, then move through reactants, proton transfer, and products.`,
          }),
          children: (0, x.jsx)(h, {
            inputs: [
              p(`example`, { min: 0, max: 3, step: 1 }, e, t, {
                ariaLabel: n.formatMessage({
                  id: `learningBlocks.acidBaseProtonTransfer.controls.example`,
                  defaultMessage: `Reaction example`,
                }),
                mapValue: (e) => b[Math.round(e)],
                optionLabelFormat: `katex`,
                options: o,
                value: b.indexOf(i),
                variable: ``,
              }),
              p(`stage`, { min: 0, max: 2, step: 1 }, e, t, {
                ariaLabel: n.formatMessage({
                  id: `learningBlocks.acidBaseProtonTransfer.controls.stage`,
                  defaultMessage: `Proton-transfer step`,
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
      (P = ({ values: e }) => {
        let t = r(),
          { example: n, stage: i } = v(e),
          a = E(t, n),
          s = [
            t.formatMessage({
              id: `learningBlocks.acidBaseProtonTransfer.caption.reactants.title`,
              defaultMessage: `Find the proton donor`,
            }),
            t.formatMessage({
              id: `learningBlocks.acidBaseProtonTransfer.caption.transfer.title`,
              defaultMessage: `Follow both electron pairs`,
            }),
            t.formatMessage({
              id: `learningBlocks.acidBaseProtonTransfer.caption.products.title`,
              defaultMessage: `Match the conjugate pairs`,
            }),
          ][i],
          l =
            i === 0
              ? t.formatMessage(
                  {
                    id: `learningBlocks.acidBaseProtonTransfer.caption.reactants.body`,
                    defaultMessage: `{acid} donates H⁺; {base} accepts it.`,
                  },
                  a,
                )
              : i === 1
                ? t.formatMessage(
                    {
                      id: `learningBlocks.acidBaseProtonTransfer.caption.transfer.body`,
                      defaultMessage: `The pair on {base} bonds to H; the original bond pair stays with {conjugateBase}.`,
                    },
                    a,
                  )
                : t.formatMessage(
                    {
                      id: `learningBlocks.acidBaseProtonTransfer.caption.products.body`,
                      defaultMessage: `{conjugateBase} can accept H⁺ back from {conjugateAcid}.`,
                    },
                    a,
                  );
        return (0, x.jsxs)(c, {
          reserveLines: 3,
          children: [
            (0, x.jsx)(o, { content: s, variant: `title` }),
            (0, x.jsx)(o, { content: l }),
          ],
        });
      }));
  }))();
}
F();
export { P as Caption, N as Controls, M as Visualization };
//# sourceMappingURL=visualization-3631dbfa2427.js.map
