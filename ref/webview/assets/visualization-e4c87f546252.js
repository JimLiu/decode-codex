import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import { n as i, s as a } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as o,
  n as s,
  r as c,
  t as l,
} from "./control-panel-8a714d48e044.js";
import { r as u, t as d } from "./input-selector-group-55b516b8b3e2.js";
import { i as f, r as p } from "./learning-block-stroke-9948196f3e51.js";
import { n as m, t as h } from "./learning-block-image-icon-22e99e57012f.js";
var g;
function _() {
  return (_ = e(() => {
    g =
      `` +
      new URL(
        `image-icon-enzyme-v1@3x-93d305c2a597.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var v;
function ee() {
  return (ee = e(() => {
    v =
      `` +
      new URL(
        `image-icon-matching-substrate-v1@3x-4037722bf5a7.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var y;
function b() {
  return (b = e(() => {
    y =
      `` +
      new URL(
        `image-icon-nonmatching-molecule-v1@3x-79f82100235c.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var te;
function x() {
  return (x = e(() => {
    te =
      `` +
      new URL(
        `image-icon-product-left-v1@3x-4c2204603cb9.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var S;
function C() {
  return (C = e(() => {
    S =
      `` +
      new URL(
        `image-icon-product-right-v1@3x-8bb3dd3e6400.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var w;
function T() {
  return (T = e(() => {
    (_(),
      ee(),
      b(),
      x(),
      C(),
      (w = {
        enzyme: { colorMode: `semantic`, source: g },
        matchingSubstrate: { colorMode: `semantic`, source: v },
        nonmatchingMolecule: { colorMode: `semantic`, source: y },
        productLeft: { colorMode: `semantic`, source: te },
        productRight: { colorMode: `semantic`, source: S },
      }));
  }))();
}
var E,
  D,
  O,
  k,
  A,
  j,
  ne,
  re,
  M,
  N,
  P,
  F,
  I,
  L,
  R,
  z,
  B,
  V,
  H,
  U,
  W,
  G,
  K,
  q,
  J,
  Y,
  X,
  Z,
  ie,
  ae,
  oe,
  se,
  ce,
  Q,
  $,
  le;
function ue() {
  return (ue = e(() => {
    (a(),
      t(),
      o(),
      u(),
      m(),
      f(),
      T(),
      (E = r()),
      (D = { min: 0, max: 3, step: 1, defaultValue: 0 }),
      (O = 384),
      (k = 320),
      (A = 192),
      (j = 104),
      (ne = 280),
      (re = 45),
      (M = 272),
      (N = 240),
      (P = 128),
      (F = 64),
      (I = 80),
      (L = 176),
      (R = `M64 272C48 248 56 208 80 184C96 168 120 160 152 160V184C152 208 168 224 192 224C216 224 232 208 232 184V160C264 160 288 168 304 184C328 208 336 248 320 272C288 296 96 296 64 272Z`),
      (z = `M164 82V72C164 61 172 53 182 53C187 53 190 55 192 59C195 55 198 53 203 53C214 53 222 61 222 72V124H216V145C216 159 205 170 192 170C179 170 168 159 168 145V124H164Z`),
      (B = `M164 82V72C164 61 172 53 182 53C188 53 191 57 192 63V145C192 159 182 169 169 169H168V124H164Z`),
      (V = `M192 63C194 57 197 53 203 53C214 53 222 61 222 72V124H216V145C216 159 206 169 193 169H192Z`),
      (H = `var(--learning-block-color-primary)`),
      (U = `var(--learning-block-color-companion)`),
      (W = `var(--text-primary)`),
      (G = `var(--text-secondary)`),
      (K = `var(--text-inverted-static)`),
      (q = (e, t) =>
        Array.from(e).reduce(
          (e, n) =>
            /\s/.test(n)
              ? e + t * 0.35
              : /[^\u0000-\u024f]/.test(n)
                ? e + t
                : e + t * 0.58,
          0,
        )),
      (J = (e, t, n) =>
        q(e, t) > n ? { lengthAdjust: `spacingAndGlyphs`, textLength: n } : {}),
      (Y = (e) => {
        let t = Number.isFinite(e) ? e : D.defaultValue;
        return Math.min(Math.max(Math.round(t), D.min), D.max);
      }),
      (X = (e) => ({ stage: Y(e.stage ?? D.defaultValue) })),
      (Z = (e, t) => {
        switch (e) {
          case 0:
            return t.formatMessage({
              id: `learningBlock.enzymeLockKeyCycle.stage.substrateSpecificity`,
              defaultMessage: `Substrate specificity`,
            });
          case 1:
            return t.formatMessage({
              id: `learningBlock.enzymeLockKeyCycle.stage.complexForms`,
              defaultMessage: `Enzyme-substrate complex`,
            });
          case 2:
            return t.formatMessage({
              id: `learningBlock.enzymeLockKeyCycle.stage.catalysis`,
              defaultMessage: `Catalysis`,
            });
          case 3:
            return t.formatMessage({
              id: `learningBlock.enzymeLockKeyCycle.stage.productsReleased`,
              defaultMessage: `Products released`,
            });
        }
      }),
      (ie = (e, t) => {
        switch (e) {
          case 0:
            return t.formatMessage({
              id: `learningBlock.enzymeLockKeyCycle.summary.substrateSpecificity`,
              defaultMessage: `In this lock-and-key model, the substrate has a complementary shape that fits the enzyme's active site.`,
            });
          case 1:
            return t.formatMessage({
              id: `learningBlock.enzymeLockKeyCycle.summary.complexForms`,
              defaultMessage: `The substrate is bound at the active site.`,
            });
          case 2:
            return t.formatMessage({
              id: `learningBlock.enzymeLockKeyCycle.summary.catalysis`,
              defaultMessage: `While bound at the active site, the substrate is converted into two products.`,
            });
          case 3:
            return t.formatMessage({
              id: `learningBlock.enzymeLockKeyCycle.summary.productsReleased`,
              defaultMessage: `The enzyme is unaltered and ready to catalyze another cycle.`,
            });
        }
      }),
      (ae = (e, t) => {
        switch (e) {
          case 0:
            return t.formatMessage({
              id: `learningBlock.enzymeLockKeyCycle.caption.substrateSpecificity`,
              defaultMessage: `Only the substrate fits the active site.`,
            });
          case 1:
            return t.formatMessage({
              id: `learningBlock.enzymeLockKeyCycle.caption.complexForms`,
              defaultMessage: `The substrate is bound at the active site.`,
            });
          case 2:
            return t.formatMessage({
              id: `learningBlock.enzymeLockKeyCycle.caption.catalysis`,
              defaultMessage: `The bound substrate splits into two products.`,
            });
          case 3:
            return t.formatMessage({
              id: `learningBlock.enzymeLockKeyCycle.caption.productsReleased`,
              defaultMessage: `Products leave the unchanged enzyme.`,
            });
        }
      }),
      (oe = (e, t) => {
        switch (e) {
          case 0:
            return t.formatMessage({
              id: `learningBlock.enzymeLockKeyCycle.captionDescriptor.specificFit`,
              defaultMessage: `Specific fit`,
            });
          case 1:
            return t.formatMessage({
              id: `learningBlock.enzymeLockKeyCycle.captionDescriptor.complexFormed`,
              defaultMessage: `Complex formed`,
            });
          case 2:
            return t.formatMessage({
              id: `learningBlock.enzymeLockKeyCycle.captionDescriptor.substrateConverted`,
              defaultMessage: `Substrate converted`,
            });
          case 3:
            return t.formatMessage({
              id: `learningBlock.enzymeLockKeyCycle.captionDescriptor.enzymeReady`,
              defaultMessage: `Enzyme ready again`,
            });
        }
      }),
      (se = ({ values: e, setValues: t }) => {
        "use forget";
        let r = n(),
          a = X(e),
          o = Y(a.stage),
          s = r.formatMessage({
            id: `learningBlock.enzymeLockKeyCycle.control.stageAriaLabel`,
            defaultMessage: `Enzyme lock-and-key cycle stage`,
          });
        return (0, E.jsx)(c, {
          children: (0, E.jsx)(d, {
            inputs: [
              {
                ariaLabel: s,
                ariaValueText: Z(o, r),
                min: D.min,
                max: D.max,
                step: D.step,
                sliderStyle: `stepped`,
                value: a.stage,
                onChange: (e) => {
                  t(
                    X({ stage: e }),
                    i.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
            ],
          }),
        });
      }),
      (ce = ({ values: e }) => {
        "use forget";
        let t = n(),
          r = Y(X(e).stage);
        return (0, E.jsxs)(l, {
          children: [
            (0, E.jsx)(s, { content: oe(r, t), variant: `title` }),
            (0, E.jsx)(s, { content: ae(r, t) }),
          ],
        });
      }),
      (Q = ({ transform: e, illustrated: t = !1 }) =>
        (0, E.jsx)(`g`, {
          "data-enzyme-element": `substrate`,
          transform: e,
          children: t
            ? (0, E.jsx)(h, {
                asset: w.matchingSubstrate,
                x: 166,
                y: 130,
                width: 52,
                height: 37,
              })
            : (0, E.jsx)(`path`, { d: z, fill: U }),
        })),
      ($ = ({ released: e, illustrated: t = !1 }) => {
        let n = e ? `translate(-56 16) rotate(-8 192 136)` : `translate(-8 32)`,
          r = e ? `translate(56 16) rotate(8 192 136)` : `translate(8 32)`;
        return (0, E.jsx)(`g`, {
          "data-enzyme-element": e ? `released-products` : `bound-products`,
          children: t
            ? (0, E.jsxs)(E.Fragment, {
                children: [
                  (0, E.jsx)(`g`, {
                    transform: n,
                    children: (0, E.jsx)(h, {
                      asset: w.productLeft,
                      x: 172,
                      y: 112,
                      width: 34,
                      height: 48,
                    }),
                  }),
                  (0, E.jsx)(`g`, {
                    transform: r,
                    children: (0, E.jsx)(h, {
                      asset: w.productRight,
                      x: 178,
                      y: 112,
                      width: 34,
                      height: 48,
                    }),
                  }),
                ],
              })
            : (0, E.jsxs)(E.Fragment, {
                children: [
                  (0, E.jsx)(`path`, { d: B, transform: n, fill: U }),
                  (0, E.jsx)(`path`, { d: V, transform: r, fill: U }),
                ],
              }),
        });
      }),
      (le = ({ values: e, presentationMode: t }) => {
        "use forget";
        let r = n(),
          i = X(e),
          a = t === `thumbnail`,
          o = a ? 1 : Y(i.stage),
          s = Z(o, r),
          c = ie(o, r),
          l = r.formatMessage({
            id: `learningBlock.enzymeLockKeyCycle.label.enzyme`,
            defaultMessage: `Enzyme`,
          }),
          u = r.formatMessage({
            id: `learningBlock.enzymeLockKeyCycle.label.substrate`,
            defaultMessage: `Substrate`,
          }),
          d = r.formatMessage({
            id: `learningBlock.enzymeLockKeyCycle.label.activeSite`,
            defaultMessage: `Active site`,
          }),
          f = r.formatMessage({
            id: `learningBlock.enzymeLockKeyCycle.label.nonmatchingMolecule`,
            defaultMessage: `Nonmatching molecule`,
          }),
          m = r.formatMessage({
            id: `learningBlock.enzymeLockKeyCycle.label.products`,
            defaultMessage: `Products`,
          }),
          g = r.formatMessage({
            id: `learningBlock.enzymeLockKeyCycle.label.unchanged`,
            defaultMessage: `Enzyme unchanged`,
          }),
          _ = o + 1,
          v = r.formatMessage(
            {
              id: `learningBlock.enzymeLockKeyCycle.visualizationAriaLabel`,
              defaultMessage: `Enzyme catalytic cycle, stage {stageNumber} of 4: {title}. {summary}`,
            },
            { stageNumber: _, title: s, summary: c },
          );
        return (0, E.jsx)(`div`, {
          className: `flex h-full w-full items-center justify-center ${a ? `p-6` : `learning-block-wide-safe-spacing p-6`}`,
          children: (0, E.jsxs)(`svg`, {
            width: `100%`,
            height: `100%`,
            viewBox: a ? `48 56 288 248` : `0 0 ${O} ${k}`,
            role: `img`,
            "aria-label": v,
            className: `h-full w-full max-w-[384px]`,
            "data-enzyme-cycle-stage": o,
            "data-primary-flow-axis-x": A,
            children: [
              a
                ? null
                : (0, E.jsx)(`text`, {
                    x: A,
                    y: re,
                    textAnchor: `middle`,
                    fill: W,
                    className: `text-lg`,
                    "data-enzyme-label": `stage-title`,
                    ...J(s, 18, N),
                    children: s,
                  }),
              a
                ? (0, E.jsx)(`path`, {
                    d: R,
                    fill: H,
                    "data-enzyme-element": `enzyme`,
                  })
                : (0, E.jsxs)(`g`, {
                    "data-enzyme-element": `enzyme`,
                    children: [
                      (0, E.jsx)(`path`, {
                        "aria-hidden": `true`,
                        d: R,
                        fill: `none`,
                      }),
                      (0, E.jsx)(h, {
                        asset: w.enzyme,
                        x: 56,
                        y: 151,
                        width: 272,
                        height: 146,
                      }),
                    ],
                  }),
              o === 0
                ? (0, E.jsxs)(E.Fragment, {
                    children: [
                      (0, E.jsx)(Q, {
                        transform: `translate(-72 -16) translate(192 112) scale(.6) translate(-192 -112)`,
                        illustrated: !0,
                      }),
                      (0, E.jsx)(`text`, {
                        x: j,
                        y: 144,
                        textAnchor: `middle`,
                        fill: W,
                        className: `text-xs font-semibold`,
                        "data-enzyme-label": `substrate`,
                        ...J(u, 12, P),
                        children: u,
                      }),
                      (0, E.jsx)(p, {
                        from: { x: 136, y: 112 },
                        to: { x: 160, y: 160 },
                        variant: `roundedArrowAccent`,
                      }),
                      (0, E.jsx)(`g`, {
                        "data-enzyme-element": `nonmatching-molecule`,
                        transform: `translate(-20 8) translate(284 92) scale(.8) translate(-284 -92)`,
                        children: (0, E.jsx)(h, {
                          asset: w.nonmatchingMolecule,
                          x: 255,
                          y: 66,
                          width: 58,
                          height: 58,
                        }),
                      }),
                      (0, E.jsx)(`text`, {
                        x: ne,
                        y: 144,
                        textAnchor: `middle`,
                        fill: G,
                        className: `text-xs`,
                        "data-enzyme-label": `nonmatching-molecule`,
                        ...J(f, 12, P),
                        children: f,
                      }),
                      (0, E.jsx)(`text`, {
                        x: A,
                        y: 309,
                        textAnchor: `middle`,
                        fill: G,
                        className: `text-xs`,
                        "data-enzyme-label": `active-site`,
                        ...J(d, 12, F),
                        children: d,
                      }),
                    ],
                  })
                : null,
              o === 1
                ? (0, E.jsx)(Q, {
                    transform: `translate(0 32)`,
                    illustrated: !a,
                  })
                : null,
              o === 2
                ? (0, E.jsx)(E.Fragment, {
                    children: (0, E.jsx)($, { released: !1, illustrated: !0 }),
                  })
                : null,
              o === 3
                ? (0, E.jsxs)(E.Fragment, {
                    children: [
                      (0, E.jsx)($, { released: !0, illustrated: !0 }),
                      (0, E.jsx)(p, {
                        from: { x: 160, y: 168 },
                        to: { x: 136, y: 128 },
                        variant: `roundedArrowAccent`,
                      }),
                      (0, E.jsx)(p, {
                        from: { x: 224, y: 168 },
                        to: { x: 248, y: 128 },
                        variant: `roundedArrowAccent`,
                      }),
                      (0, E.jsx)(`text`, {
                        x: A,
                        y: 96,
                        textAnchor: `middle`,
                        fill: G,
                        className: `text-xs font-semibold`,
                        "data-enzyme-label": `products`,
                        ...J(m, 12, I),
                        children: m,
                      }),
                      (0, E.jsxs)(`g`, {
                        "data-enzyme-element": `unchanged-cue`,
                        children: [
                          (0, E.jsx)(`path`, {
                            d: `M182 248L186 244L190 248L198 240L202 244L190 256Z`,
                            fill: K,
                          }),
                          (0, E.jsx)(`text`, {
                            x: A,
                            y: M,
                            textAnchor: `middle`,
                            fill: K,
                            className: `text-xs font-semibold`,
                            "data-enzyme-label": `enzyme-unchanged`,
                            ...J(g, 12, L),
                            children: g,
                          }),
                        ],
                      }),
                    ],
                  })
                : null,
              !a && o !== 3
                ? (0, E.jsx)(`text`, {
                    x: A,
                    y: M,
                    textAnchor: `middle`,
                    fill: K,
                    className: `text-xs font-semibold`,
                    "data-enzyme-label": `enzyme`,
                    ...J(l, 12, L),
                    children: l,
                  })
                : null,
            ],
          }),
        });
      }));
  }))();
}
ue();
export {
  ce as EnzymeLockKeyCycleCaption,
  se as EnzymeLockKeyCycleControls,
  le as EnzymeLockKeyCycleVisualization,
};
//# sourceMappingURL=visualization-e4c87f546252.js.map
