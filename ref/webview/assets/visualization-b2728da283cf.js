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
import { n as f, t as p } from "./learning-block-katex-c3eca68090f3.js";
import { r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { i as g, r as _ } from "./learning-block-stroke-9948196f3e51.js";
import {
  a as ee,
  i as v,
  n as y,
  o as b,
  t as x,
} from "./model-940064895671.js";
var S,
  C,
  w,
  T,
  E,
  D,
  O,
  k,
  A,
  j,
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
  Q;
function $() {
  return ($ = e(() => {
    (s(),
      (S = i()),
      n(),
      c(),
      m(),
      f(),
      g(),
      ee(),
      (C = a()),
      (w = 400),
      (T = 272),
      (E = 104),
      (D = 296),
      (O = 112),
      (k = 40),
      (A = 200),
      (j = 144),
      (M = 256),
      (N = 32),
      (P = 112),
      (F = 24),
      (I = 56),
      (L = 184),
      (R = 224),
      (z = `var(--learning-block-color-primary)`),
      (B = `var(--learning-block-color-companion)`),
      (V = { x: 0, y: 0, width: w, height: T }),
      (H = { x: 56, y: 44, width: 288, height: 160 }),
      (U = (e, t, n) => ({
        left: ((e - n.x) / n.width) * 100 + `%`,
        top: ((t - n.y) / n.height) * 100 + `%`,
        transform: `translate(-50%, -50%)`,
      })),
      (W = ({ children: e, className: t, viewBox: n, x: r, y: i }) =>
        (0, C.jsx)(`div`, {
          "aria-hidden": `true`,
          className: [
            `pointer-events-none absolute whitespace-nowrap`,
            t ?? ``,
          ].join(` `),
          style: U(r, i, n),
          children: e,
        })),
      (G = (e, t) =>
        e.formatNumber(t, {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
          useGrouping: !1,
        })),
      (K = (e, t) => {
        switch (t) {
          case `H`:
            return e.formatMessage({
              id: `learningBlock.bondPolarity.atom.hydrogen`,
              defaultMessage: `Hydrogen`,
            });
          case `C`:
            return e.formatMessage({
              id: `learningBlock.bondPolarity.atom.carbon`,
              defaultMessage: `Carbon`,
            });
          case `O`:
            return e.formatMessage({
              id: `learningBlock.bondPolarity.atom.oxygen`,
              defaultMessage: `Oxygen`,
            });
          case `F`:
            return e.formatMessage({
              id: `learningBlock.bondPolarity.atom.fluorine`,
              defaultMessage: `Fluorine`,
            });
          case `Cl`:
            return e.formatMessage({
              id: `learningBlock.bondPolarity.atom.chlorine`,
              defaultMessage: `Chlorine`,
            });
        }
      }),
      (q = (e) => Math.max(0, y.indexOf(e))),
      (J = (e) =>
        y.map((t, n) => ({
          value: n,
          label: t,
          ariaLabel: e.formatMessage(
            {
              id: `learningBlock.bondPolarity.atomOption`,
              defaultMessage: `{atomName} ({symbol}), Pauling electronegativity {electronegativity}`,
            },
            {
              atomName: K(e, t),
              symbol: t,
              electronegativity: G(e, x[t].electronegativity),
            },
          ),
        }))),
      (Y = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = v(e),
          s = J(i),
          c = (e, t) => {
            let r = y[Math.round(t)] ?? y[0];
            n(
              (t) => b({ ...t, [e]: r }),
              o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
            );
          };
        return (0, C.jsx)(u, {
          screenReaderContent: (0, C.jsx)(t, {
            id: `learningBlock.bondPolarity.controlsDescription`,
            defaultMessage: `Choose the two bonded atoms. The diagram compares their Pauling electronegativities and updates electron sharing, partial charges, and the crossed bond-polarity arrow.`,
          }),
          children: (0, C.jsx)(h, {
            inputs: [
              {
                variable: `←`,
                variableFormat: `text`,
                min: 0,
                max: y.length - 1,
                step: 1,
                value: q(a.values.atom1),
                options: s,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.bondPolarity.leftAtomControl`,
                  defaultMessage: `Left atom`,
                }),
                onChange: (e) => c(`atom1`, e),
              },
              {
                variable: `→`,
                variableFormat: `text`,
                min: 0,
                max: y.length - 1,
                step: 1,
                value: q(a.values.atom2),
                options: s,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.bondPolarity.rightAtomControl`,
                  defaultMessage: `Right atom`,
                }),
                onChange: (e) => c(`atom2`, e),
              },
            ],
          }),
        });
      }),
      (X = ({ values: e }) => {
        let n = v(e);
        if (n.direction === `equal`)
          return (0, C.jsx)(d, {
            children: (0, C.jsx)(l, {
              children: (0, C.jsx)(t, {
                id: `learningBlock.bondPolarity.equalCaption`,
                defaultMessage: `Equal Pauling electronegativities keep the electrons and density cloud centered and evenly shared, so there are no partial charges or crossed dipole arrow`,
              }),
            }),
          });
        let r = n.direction === `right` ? n.right.symbol : n.left.symbol;
        return (0, C.jsx)(d, {
          children: (0, C.jsx)(l, {
            children: (0, C.jsx)(t, {
              id: `learningBlock.bondPolarity.polarCaption`,
              defaultMessage: `Pauling electronegativity is higher at {negativeSymbol}, so the electrons and density cloud shift there.`,
              values: { negativeSymbol: r },
            }),
          }),
        });
      }),
      (Z = ({ state: e, presentationMode: t, intl: n }) => {
        let r = (0, S.useId)().replace(/:/g, ``),
          i = t === `thumbnail`,
          a = i ? H : V,
          o = e.direction === `right` ? 1 : e.direction === `left` ? -1 : 0,
          s = A + o * e.strength * N,
          c = e.strength * P,
          l = A - (c / 2) * o,
          u = A + (c / 2) * o,
          d = 0.55 + e.strength * 0.45,
          f =
            e.direction === `equal`
              ? n.formatMessage(
                  {
                    id: `learningBlock.bondPolarity.visualizationEqualAriaLabel`,
                    defaultMessage: `{leftName} ({leftSymbol}) and {rightName} ({rightSymbol}) both have Pauling electronegativity {electronegativity}. The electronegativity difference is zero, the bonding electrons are shared evenly, and there is no bond dipole.`,
                  },
                  {
                    leftName: K(n, e.left.symbol),
                    leftSymbol: e.left.symbol,
                    rightName: K(n, e.right.symbol),
                    rightSymbol: e.right.symbol,
                    electronegativity: G(n, e.left.electronegativity),
                  },
                )
              : n.formatMessage(
                  {
                    id: `learningBlock.bondPolarity.visualizationPolarAriaLabel`,
                    defaultMessage: `{leftName} ({leftSymbol}) has Pauling electronegativity {leftEn}, and {rightName} ({rightSymbol}) has Pauling electronegativity {rightEn}. The electronegativity difference is {difference}. The bonding electrons and crossed bond-polarity arrow point toward {negativeSymbol}, which is δ−; {positiveSymbol} is δ+.`,
                  },
                  {
                    leftName: K(n, e.left.symbol),
                    leftSymbol: e.left.symbol,
                    leftEn: G(n, e.left.electronegativity),
                    rightName: K(n, e.right.symbol),
                    rightSymbol: e.right.symbol,
                    rightEn: G(n, e.right.electronegativity),
                    difference: G(n, e.difference),
                    negativeSymbol:
                      e.direction === `right` ? e.right.symbol : e.left.symbol,
                    positiveSymbol:
                      e.direction === `right` ? e.left.symbol : e.right.symbol,
                  },
                );
        return (0, C.jsxs)(`div`, {
          className: `relative w-full max-w-[520px]`,
          style: { aspectRatio: a.width + ` / ` + a.height },
          children: [
            (0, C.jsxs)(`svg`, {
              role: `img`,
              "aria-label": f,
              viewBox: [a.x, a.y, a.width, a.height].join(` `),
              className: `absolute inset-0 h-full w-full`,
              children: [
                (0, C.jsx)(`defs`, {
                  children: (0, C.jsx)(`filter`, {
                    id: `${r}-cloud-blur`,
                    x: `-30%`,
                    y: `-70%`,
                    width: `160%`,
                    height: `240%`,
                    children: (0, C.jsx)(`feGaussianBlur`, {
                      stdDeviation: `12`,
                    }),
                  }),
                }),
                (0, C.jsx)(`g`, {
                  "aria-hidden": `true`,
                  children: (0, C.jsx)(`ellipse`, {
                    "data-bond-layout-item": `electron-density`,
                    cx: s,
                    cy: O,
                    rx: 96,
                    ry: 28,
                    fill: B,
                    opacity: 0.3 + e.strength * 0.2,
                    filter: `url(#${r}-cloud-blur)`,
                  }),
                }),
                (0, C.jsx)(_, {
                  "data-bond-layout-item": `bond`,
                  from: { x: j, y: O },
                  to: { x: M, y: O },
                  variant: `solidAccent`,
                  color: z,
                  opacity: 0.55,
                  strokeWidth: 4,
                }),
                (0, C.jsxs)(`g`, {
                  "data-bond-layout-row": `atoms`,
                  children: [
                    (0, C.jsx)(`circle`, {
                      "data-bond-layout-item": `left-atom`,
                      cx: E,
                      cy: O,
                      r: k,
                      fill: z,
                      fillOpacity: 0.35,
                    }),
                    (0, C.jsx)(`circle`, {
                      "data-bond-layout-item": `right-atom`,
                      cx: D,
                      cy: O,
                      r: k,
                      fill: z,
                      fillOpacity: 0.35,
                    }),
                  ],
                }),
                (0, C.jsxs)(`g`, {
                  "data-bond-layout-item": `electrons`,
                  style: {
                    transform: `translateX(${s - A}px)`,
                    transformOrigin: `${A}px ${O}px`,
                  },
                  children: [
                    (0, C.jsx)(`circle`, {
                      cx: 192,
                      cy: 108,
                      r: 4,
                      fill: `var(--text-primary)`,
                    }),
                    (0, C.jsx)(`circle`, {
                      cx: 208,
                      cy: 116,
                      r: 4,
                      fill: `var(--text-primary)`,
                    }),
                  ],
                }),
                e.direction === `equal`
                  ? null
                  : (0, C.jsxs)(`g`, {
                      "data-bond-layout-row": `dipole`,
                      opacity: d,
                      children: [
                        (0, C.jsx)(_, {
                          "data-bond-layout-item": `dipole-shaft`,
                          from: { x: l, y: L },
                          to: { x: u, y: L },
                          variant: `roundedArrowAccent`,
                          color: B,
                          strokeWidth: 3,
                          arrowHeadLength: 12,
                          arrowHeadHalfWidth: 8,
                        }),
                        (0, C.jsx)(_, {
                          "data-bond-layout-item": `dipole-tail-vertical`,
                          from: { x: l, y: 176 },
                          to: { x: l, y: 192 },
                          variant: `solidAccent`,
                          color: B,
                          strokeWidth: 3,
                        }),
                      ],
                    }),
              ],
            }),
            i
              ? null
              : (0, C.jsxs)(C.Fragment, {
                  children: [
                    (0, C.jsx)(W, {
                      className: `text-token-text-secondary text-xs`,
                      viewBox: a,
                      x: E,
                      y: F,
                      children: (0, C.jsx)(p, {
                        latex: `\\chi=` + G(n, e.left.electronegativity),
                      }),
                    }),
                    (0, C.jsx)(W, {
                      className: `text-token-text-secondary text-xs`,
                      viewBox: a,
                      x: D,
                      y: F,
                      children: (0, C.jsx)(p, {
                        latex: `\\chi=` + G(n, e.right.electronegativity),
                      }),
                    }),
                    (0, C.jsxs)(W, {
                      className: `text-token-text-primary text-xs font-semibold`,
                      viewBox: a,
                      x: A,
                      y: R,
                      children: [`Δχ = `, G(n, e.difference)],
                    }),
                  ],
                }),
            (0, C.jsx)(W, {
              className: `text-token-text-primary text-lg`,
              viewBox: a,
              x: E,
              y: O,
              children: e.left.symbol,
            }),
            (0, C.jsx)(W, {
              className: `text-token-text-primary text-lg`,
              viewBox: a,
              x: D,
              y: O,
              children: e.right.symbol,
            }),
            e.direction === `equal`
              ? null
              : (0, C.jsxs)(C.Fragment, {
                  children: [
                    (0, C.jsx)(W, {
                      className: `text-token-text-primary text-xs font-semibold`,
                      viewBox: a,
                      x: E,
                      y: I,
                      children: (0, C.jsx)(p, {
                        latex:
                          e.direction === `left` ? `\\delta^-` : `\\delta^+`,
                      }),
                    }),
                    (0, C.jsx)(W, {
                      className: `text-token-text-primary text-xs font-semibold`,
                      viewBox: a,
                      x: D,
                      y: I,
                      children: (0, C.jsx)(p, {
                        latex:
                          e.direction === `right` ? `\\delta^-` : `\\delta^+`,
                      }),
                    }),
                  ],
                }),
          ],
        });
      }),
      (Q = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = v(e);
        return (0, C.jsx)(`div`, {
          className:
            t === `thumbnail`
              ? `flex h-full w-full items-center justify-center p-1`
              : `flex h-full w-full items-center justify-center p-6`,
          children: (0, C.jsx)(Z, { state: i, presentationMode: t, intl: n }),
        });
      }));
  }))();
}
$();
export {
  X as BondPolarityCaption,
  Y as BondPolarityControls,
  Q as BondPolarityVisualization,
};
//# sourceMappingURL=visualization-b2728da283cf.js.map
