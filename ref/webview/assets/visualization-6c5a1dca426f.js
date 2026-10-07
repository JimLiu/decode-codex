import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ein as t,
  Nin as n,
  Oin as r,
  Rin as i,
  cfn as a,
  eln as o,
} from "./app-shared-122c56612a72.js";
import { n as s, s as c } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as l,
  n as u,
  r as d,
  t as f,
} from "./control-panel-8a714d48e044.js";
import { o as p, r as m } from "./input-selector-0899bf1ff342.js";
import { r as h, t as g } from "./input-selector-group-55b516b8b3e2.js";
import { i as _, r as v } from "./learning-block-stroke-9948196f3e51.js";
import { n as y, t as b } from "./use-learning-block-drag-fe2770a378b9.js";
import { n as x, t as S } from "./learning-block-path-6cee608f096f.js";
import { i as C, n as w, r as T } from "./model-5e45c222a8d6.js";
var E, D, O, k, A, j, M, N, P, F, I, L, R, z, B, V, H, U;
function W() {
  return (W = e(() => {
    (c(),
      (E = a()),
      r(),
      l(),
      p(),
      h(),
      b(),
      x(),
      _(),
      T(),
      (D = o()),
      (O = 300),
      (k = O / 2),
      (A = 46),
      (j = 86),
      (M = 117),
      (N = 103),
      (P = 136),
      (F = -90),
      (I = 7),
      (L = (e, t, n = 0) => {
        let r = (e * Math.PI) / 180;
        return {
          x: k + Math.cos(r) * t - Math.sin(r) * n,
          y: k + Math.sin(r) * t + Math.cos(r) * n,
        };
      }),
      (R = (e, t) => {
        switch (t.kind) {
          case `anti-staggered`:
            return e.formatMessage({
              id: `learningBlock.newmanProjections.antiStaggered`,
              defaultMessage: `Anti-staggered`,
            });
          case `gauche-staggered`:
            return e.formatMessage({
              id: `learningBlock.newmanProjections.gaucheStaggered`,
              defaultMessage: `Gauche-staggered`,
            });
          case `partially-eclipsed`:
            return e.formatMessage({
              id: `learningBlock.newmanProjections.partiallyEclipsed`,
              defaultMessage: `Partially eclipsed`,
            });
          case `fully-eclipsed`:
            return e.formatMessage({
              id: `learningBlock.newmanProjections.fullyEclipsed`,
              defaultMessage: `Fully eclipsed`,
            });
          case `staggered`:
            return e.formatMessage({
              id: `learningBlock.newmanProjections.staggered`,
              defaultMessage: `Staggered`,
            });
          case `eclipsed`:
            return e.formatMessage({
              id: `learningBlock.newmanProjections.eclipsed`,
              defaultMessage: `Eclipsed`,
            });
        }
      }),
      (z = (e, t) => {
        switch (t.kind) {
          case `anti-staggered`:
            return e.formatMessage({
              id: `learningBlock.newmanProjections.antiStability`,
              defaultMessage: `most stable; methyl groups farthest apart`,
            });
          case `gauche-staggered`:
            return e.formatMessage({
              id: `learningBlock.newmanProjections.gaucheStability`,
              defaultMessage: `less stable than anti; methyl groups close`,
            });
          case `partially-eclipsed`:
            return e.formatMessage({
              id: `learningBlock.newmanProjections.partialStability`,
              defaultMessage: `higher energy; methyl-hydrogen eclipsing`,
            });
          case `fully-eclipsed`:
            return e.formatMessage({
              id: `learningBlock.newmanProjections.fullStability`,
              defaultMessage: `least stable; methyl-methyl eclipsing`,
            });
          case `staggered`:
            return e.formatMessage({
              id: `learningBlock.newmanProjections.staggeredStability`,
              defaultMessage: `more stable; bonds are offset`,
            });
          case `eclipsed`:
            return e.formatMessage({
              id: `learningBlock.newmanProjections.eclipsedStability`,
              defaultMessage: `less stable; bonds are aligned`,
            });
        }
      }),
      (B = ({ angle: e, radius: t, tangentOffset: n, text: r, tone: i }) => {
        let a = L(e, t, n);
        return (0, D.jsx)(`span`, {
          className: `pointer-events-none absolute rounded-sm px-0.5 text-xs font-semibold whitespace-nowrap`,
          style: {
            backgroundColor: `var(--learning-block-visualization-surface, var(--bg-primary))`,
            color:
              i === `front`
                ? `var(--learning-block-color-primary)`
                : `var(--learning-block-color-companion)`,
            left: `${(a.x / O) * 100}%`,
            top: `${(a.y / O) * 100}%`,
            transform: `translate(-50%, -50%)`,
          },
          children: r,
        });
      }),
      (V = ({ values: e, setValues: t }) => {
        let r = i(),
          a = w(e),
          o = m([
            {
              value: 0,
              label: r.formatMessage({
                id: `learningBlock.newmanProjections.ethane`,
                defaultMessage: `Ethane`,
              }),
            },
            {
              value: 1,
              label: r.formatMessage({
                id: `learningBlock.newmanProjections.butane`,
                defaultMessage: `Butane`,
              }),
            },
          ]);
        return (0, D.jsx)(d, {
          screenReaderContent: (0, D.jsx)(n, {
            id: `learningBlock.newmanProjections.controlsHelp`,
            defaultMessage: `Select ethane or butane, then use the rotation slider or drag the rear carbon to compare the six conformations.`,
          }),
          children: (0, D.jsx)(g, {
            inputs: [
              {
                min: 0,
                max: 1,
                step: 1,
                value: a.molecule === `ethane` ? 0 : 1,
                options: o,
                optionLabelFormat: `text`,
                ariaLabel: r.formatMessage({
                  id: `learningBlock.newmanProjections.moleculeAria`,
                  defaultMessage: `Molecule`,
                }),
                onChange: (e) =>
                  t(
                    (t) => ({ ...t, molecule: e === 0 ? `ethane` : `butane` }),
                    s.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                min: 0,
                max: 5,
                step: 1,
                value: a.rotationStep,
                sliderStyle: `stepped`,
                showValueInput: !1,
                ariaLabel: r.formatMessage({
                  id: `learningBlock.newmanProjections.rotationAria`,
                  defaultMessage: `Rear-carbon rotation`,
                }),
                ariaValueText: r.formatMessage(
                  {
                    id: `learningBlock.newmanProjections.rotationValueAria`,
                    defaultMessage: `{degrees, plural, one {# degree} other {# degrees}}, {conformation}`,
                  },
                  { degrees: a.rotationDegrees, conformation: R(r, a) },
                ),
                onChange: (e) =>
                  t(
                    (t) => ({ ...t, rotationStep: e }),
                    s.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (H = ({ values: e }) => {
        let t = i(),
          r = w(e);
        return (0, D.jsx)(f, {
          reserveLines: 3,
          children: (0, D.jsx)(u, {
            content:
              r.molecule === `butane`
                ? (0, D.jsx)(n, {
                    id: `learningBlock.newmanProjections.butaneCaption`,
                    defaultMessage: `{conformation} · CH₃-CH₃ {dihedral}° · {stability}`,
                    values: {
                      conformation: R(t, r),
                      dihedral: r.methylDihedralDegrees,
                      stability: z(t, r),
                    },
                  })
                : (0, D.jsx)(n, {
                    id: `learningBlock.newmanProjections.ethaneCaption`,
                    defaultMessage: `{conformation} · {stability}`,
                    values: { conformation: R(t, r), stability: z(t, r) },
                  }),
          }),
        });
      }),
      (U = ({ values: e, setValues: r, presentationMode: a }) => {
        let o = i(),
          c = (0, E.useRef)(null),
          l = (0, E.useRef)(null),
          u = w(e),
          d = a === `thumbnail`,
          f = u.rotationStep % 2 == 0,
          p = [0, 1, 2].map((e) => F + e * 120),
          m = p.map((e) => e + u.rotationDegrees),
          h = y({
            elementRef: c,
            disabled: d,
            shouldThrottle: () => !1,
            onDrag: ({ bounds: e, clientX: t, clientY: n }) => {
              let i = ((t - e.left) / e.width) * O - k,
                a = ((n - e.top) / e.height) * O - k;
              if (Math.hypot(i, a) < 12) return;
              let o = (Math.atan2(a, i) * 180) / Math.PI;
              if (!l.current) {
                l.current = {
                  pointerDegrees: o,
                  rotationDegrees: u.rotationDegrees,
                };
                return;
              }
              let c = C(
                l.current.rotationDegrees + o - l.current.pointerDegrees,
              );
              r(
                (e) => (e.rotationStep === c ? e : { ...e, rotationStep: c }),
                s.CHATGPT_MATH_BLOCK_EDIT_TYPE_DRAG_POINT,
              );
            },
          }),
          g = u.methylDihedralDegrees,
          _ = g === null ? null : L(F + (u.rotationDegrees > 180 ? -g : g), 63),
          b = L(F, 63),
          x =
            _ && g && g < 180
              ? `M ${b.x} ${b.y} A 63 63 0 0 ${u.rotationDegrees > 180 ? 0 : 1} ${_.x} ${_.y}`
              : _ && g === 180
                ? `M ${b.x} ${b.y} A 63 63 0 0 1 ${_.x} ${_.y}`
                : null,
          T = o.formatMessage(
            u.molecule === `butane`
              ? {
                  id: `learningBlock.newmanProjections.butane`,
                  defaultMessage: `Butane`,
                  description: `Butane option for the Newman projections learning block.`,
                }
              : {
                  id: `learningBlock.newmanProjections.ethane`,
                  defaultMessage: `Ethane`,
                  description: `Ethane option for the Newman projections learning block.`,
                },
          ),
          V = o.formatMessage(
            u.molecule === `butane`
              ? t({
                  id: `learningBlock.newmanProjections.butaneBondAria`,
                  defaultMessage: `C2 to C3`,
                })
              : t({
                  id: `learningBlock.newmanProjections.ethaneBondAria`,
                  defaultMessage: `the carbon-carbon bond`,
                }),
          ),
          H =
            u.molecule === `butane`
              ? o.formatMessage(
                  {
                    id: `learningBlock.newmanProjections.butaneConformationAria`,
                    defaultMessage: `{conformation}, methyl-methyl dihedral {dihedral, plural, one {# degree} other {# degrees}}`,
                  },
                  {
                    conformation: R(o, u),
                    dihedral: u.methylDihedralDegrees ?? 0,
                  },
                )
              : R(o, u),
          U = o.formatMessage(
            {
              id: `learningBlock.newmanProjections.visualAria`,
              defaultMessage: `{molecule} Newman projection viewed down {bond}. The front carbon is the central dot and the rear carbon is the circle. Rear rotation is {rotation, plural, one {# degree} other {# degrees}}. {conformation}; {stability}.`,
            },
            {
              molecule: T,
              bond: V,
              rotation: u.rotationDegrees,
              conformation: H,
              stability: z(o, u),
            },
          );
        return (0, D.jsxs)(`div`, {
          className: d
            ? `text-token-text-primary flex h-full w-full items-center justify-center`
            : `text-token-text-primary relative flex h-[300px] w-full flex-col items-center justify-between px-6 pb-4`,
          children: [
            d
              ? null
              : (0, D.jsxs)(`div`, {
                  className: `text-token-text-secondary pointer-events-none flex w-full shrink-0 flex-col items-center gap-0.5 text-xs`,
                  children: [
                    (0, D.jsxs)(`div`, {
                      className: `flex flex-wrap items-center justify-center gap-x-3 gap-y-0`,
                      children: [
                        (0, D.jsx)(`span`, {
                          className: `whitespace-nowrap`,
                          children: (0, D.jsx)(n, {
                            id: `learningBlock.newmanProjections.viewDown`,
                            defaultMessage: `View {bond}`,
                            values: {
                              bond:
                                u.molecule === `butane` ? `C2 → C3` : `C → C`,
                            },
                          }),
                        }),
                        (0, D.jsx)(`span`, {
                          className: `whitespace-nowrap`,
                          children: (0, D.jsx)(n, {
                            id: `learningBlock.newmanProjections.dragRear`,
                            defaultMessage: `Drag rear carbon`,
                          }),
                        }),
                      ],
                    }),
                    (0, D.jsxs)(`div`, {
                      className: `flex flex-wrap items-center justify-center gap-x-3 gap-y-0`,
                      children: [
                        (0, D.jsxs)(`span`, {
                          className: `flex items-center gap-1 whitespace-nowrap`,
                          children: [
                            (0, D.jsx)(`span`, {
                              className: `inline-block h-2 w-2 rounded-full`,
                              style: {
                                background: `var(--learning-block-color-primary)`,
                              },
                            }),
                            (0, D.jsx)(n, {
                              id: `learningBlock.newmanProjections.frontCarbon`,
                              defaultMessage: `Front carbon`,
                            }),
                          ],
                        }),
                        (0, D.jsxs)(`span`, {
                          className: `flex items-center gap-1 whitespace-nowrap`,
                          children: [
                            (0, D.jsx)(`span`, {
                              className: `inline-block h-2 w-2 rounded-full border`,
                              style: {
                                borderColor: `var(--learning-block-color-companion)`,
                              },
                            }),
                            (0, D.jsx)(n, {
                              id: `learningBlock.newmanProjections.rearCarbon`,
                              defaultMessage: `Rear carbon`,
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
            (0, D.jsxs)(`div`, {
              className: d
                ? `relative aspect-square h-full max-h-full w-full max-w-full`
                : `relative aspect-square w-full shrink-0`,
              style: d ? void 0 : { maxWidth: 220 },
              children: [
                (0, D.jsxs)(`svg`, {
                  ref: c,
                  viewBox: `0 0 ${O} ${O}`,
                  role: `img`,
                  "aria-label": U,
                  className: d ? `h-full w-full` : `h-full w-full touch-none`,
                  onPointerMove: h.handlePointerMove,
                  onPointerUp: (e) => {
                    (h.handlePointerEnd(e), (l.current = null));
                  },
                  onPointerCancel: (e) => {
                    (h.handlePointerEnd(e), (l.current = null));
                  },
                  children: [
                    (0, D.jsx)(`circle`, {
                      cx: k,
                      cy: k,
                      r: A,
                      fill: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                      stroke: `var(--learning-block-color-companion)`,
                      strokeWidth: 3,
                    }),
                    m.map((e, t) =>
                      (0, D.jsx)(
                        v,
                        {
                          from: L(e, A),
                          to: L(e, M),
                          color: `var(--learning-block-color-companion)`,
                          strokeWidth:
                            u.molecule === `butane` && t === 0 ? 3.5 : 3,
                        },
                        `rear-${t}`,
                      ),
                    ),
                    x
                      ? (0, D.jsx)(S, {
                          path: x,
                          variant: `guideDashed`,
                          color: `var(--text-secondary)`,
                          strokeWidth: 1.5,
                          opacity: 0.58,
                          dashArray: `3 4`,
                        })
                      : null,
                    p.map((e, t) =>
                      (0, D.jsx)(
                        v,
                        {
                          from: { x: k, y: k },
                          to: L(e, j),
                          color: `var(--learning-block-color-primary)`,
                          strokeWidth:
                            u.molecule === `butane` && t === 0 ? 3.5 : 3,
                        },
                        `front-${t}`,
                      ),
                    ),
                    (0, D.jsx)(`circle`, {
                      cx: k,
                      cy: k,
                      r: 5,
                      fill: `var(--learning-block-color-primary)`,
                    }),
                    d
                      ? null
                      : (0, D.jsx)(`circle`, {
                          cx: k,
                          cy: k,
                          r: 122,
                          fill: `transparent`,
                          "aria-hidden": `true`,
                          style: {
                            cursor: h.activeTarget ? `grabbing` : `grab`,
                          },
                          onPointerDown: (e) => {
                            ((l.current = null), h.startDrag(`rear`, e));
                          },
                        }),
                  ],
                }),
                d
                  ? null
                  : p.map((e, t) =>
                      (0, D.jsx)(
                        B,
                        {
                          angle: e,
                          radius: N,
                          tangentOffset: f ? -7 : 0,
                          text:
                            u.molecule === `butane` && t === 0 ? `CH₃` : `H`,
                          tone: `front`,
                        },
                        `front-label-${t}`,
                      ),
                    ),
                d
                  ? null
                  : m.map((e, t) =>
                      (0, D.jsx)(
                        B,
                        {
                          angle: e,
                          radius: P,
                          tangentOffset: f ? I : 0,
                          text:
                            u.molecule === `butane` && t === 0 ? `CH₃` : `H`,
                          tone: `rear`,
                        },
                        `rear-label-${t}`,
                      ),
                    ),
              ],
            }),
          ],
        });
      }));
  }))();
}
W();
export {
  H as NewmanProjectionCaption,
  V as NewmanProjectionControls,
  U as NewmanProjectionVisualization,
};
//# sourceMappingURL=visualization-6c5a1dca426f.js.map
