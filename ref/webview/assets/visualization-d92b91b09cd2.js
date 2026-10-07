import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  cfn as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { n as o, s } from "./chatgpt_math_blocks-1c0e05f75070.js";
import { a as c, r as l } from "./control-panel-8a714d48e044.js";
import { r as u, t as d } from "./input-selector-group-55b516b8b3e2.js";
import { n as f, t as p } from "./type-6fafbd960065.js";
var m, h, g, _, v;
function y() {
  return (y = e(() => {
    (p(),
      (m = [
        {
          key: `sp3`,
          angle: 109.5,
          geometry: `tetrahedral`,
          pOrbitalCount: 0,
          molecule: `ethane`,
          formula: `C–C`,
          bondName: `single`,
          piBondCount: 0,
        },
        {
          key: `sp2`,
          angle: 120,
          geometry: `trigonal planar`,
          pOrbitalCount: 1,
          molecule: `ethene`,
          formula: `C=C`,
          bondName: `double`,
          piBondCount: 1,
        },
        {
          key: `sp`,
          angle: 180,
          geometry: `linear`,
          pOrbitalCount: 2,
          molecule: `ethyne`,
          formula: `C≡C`,
          bondName: `triple`,
          piBondCount: 2,
        },
      ]),
      (h = f.parameters.hybridization),
      (g = { hybridization: h.defaultValue }),
      (_ = (e) => {
        let t = h.allowedValues,
          n = e.hybridization;
        return {
          hybridization:
            typeof n == `string` && t.includes(n) ? n : g.hybridization,
        };
      }),
      (v = (e) => {
        let t = _(e);
        return (
          m.find((e) => e.key === t.hybridization) ??
          m.find((e) => e.key === g.hybridization) ??
          m[0]
        );
      }));
  }))();
}
var b,
  x,
  S,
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
  X;
function Z() {
  return (Z = e(() => {
    (s(),
      (b = i()),
      n(),
      c(),
      u(),
      y(),
      (x = a()),
      (S = `var(--learning-block-color-primary)`),
      (C = `var(--learning-block-color-secondary)`),
      (w = `var(--learning-block-color-third)`),
      (T = S),
      (E = C),
      (D = w),
      (O = `var(--text-primary)`),
      (k = `var(--text-secondary)`),
      (A = 0.82),
      (j = 58),
      (M = { sp3: `sp³`, sp2: `sp²`, sp: `sp` }),
      (N = (e, t) => {
        switch (t.geometry) {
          case `tetrahedral`:
            return e.formatMessage({
              id: `learningBlock.hybridizationSigmaPi.geometry.tetrahedral`,
              defaultMessage: `tetrahedral`,
            });
          case `trigonal planar`:
            return e.formatMessage({
              id: `learningBlock.hybridizationSigmaPi.geometry.trigonalPlanar`,
              defaultMessage: `trigonal planar`,
            });
          case `linear`:
            return e.formatMessage({
              id: `learningBlock.hybridizationSigmaPi.geometry.linear`,
              defaultMessage: `linear`,
            });
        }
      }),
      (P = (e) => (e.piBondCount === 0 ? `1 σ` : `1 σ + ${e.piBondCount} π`)),
      (F = (e, t, n) =>
        e.formatMessage(
          {
            id: `learningBlock.hybridizationSigmaPi.geometrySummary`,
            defaultMessage: `{geometry} · {angle}°`,
          },
          { geometry: n, angle: t.angle },
        )),
      (I = (e, t) =>
        e.formatMessage(
          {
            id: `learningBlock.hybridizationSigmaPi.pOrbitalSummary`,
            defaultMessage: `{pCount, plural, one {# unhybridized p orbital} other {# unhybridized p orbitals}}`,
          },
          { pCount: t.pOrbitalCount },
        )),
      (L = (e, t) => {
        switch (t.molecule) {
          case `ethane`:
            return e.formatMessage({
              id: `learningBlock.hybridizationSigmaPi.molecule.ethane`,
              defaultMessage: `ethane`,
            });
          case `ethene`:
            return e.formatMessage({
              id: `learningBlock.hybridizationSigmaPi.molecule.ethene`,
              defaultMessage: `ethene`,
            });
          case `ethyne`:
            return e.formatMessage({
              id: `learningBlock.hybridizationSigmaPi.molecule.ethyne`,
              defaultMessage: `ethyne`,
            });
        }
      }),
      (R = (e, t) => {
        switch (t.bondName) {
          case `single`:
            return e.formatMessage({
              id: `learningBlock.hybridizationSigmaPi.bond.single`,
              defaultMessage: `single bond`,
            });
          case `double`:
            return e.formatMessage({
              id: `learningBlock.hybridizationSigmaPi.bond.double`,
              defaultMessage: `double bond`,
            });
          case `triple`:
            return e.formatMessage({
              id: `learningBlock.hybridizationSigmaPi.bond.triple`,
              defaultMessage: `triple bond`,
            });
        }
      }),
      (z = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = _(e),
          s = Math.max(
            0,
            m.findIndex((e) => e.key === a.hybridization),
          ),
          c = (e) =>
            i.formatMessage(
              {
                id: `learningBlock.hybridizationSigmaPi.control.optionAriaLabel`,
                defaultMessage: `{hybridization} hybridization`,
              },
              { hybridization: e },
            );
        return (0, x.jsx)(l, {
          screenReaderContent: (0, x.jsx)(t, {
            id: `learningBlock.hybridizationSigmaPi.controlsDescription`,
            defaultMessage: `Select a carbon hybridization.`,
          }),
          children: (0, x.jsx)(d, {
            inputs: [
              {
                variable: `C`,
                variableFormat: `katex`,
                min: 0,
                max: 2,
                step: 1,
                value: s,
                optionLabelFormat: `katex`,
                options: [
                  { value: 0, label: `sp^3`, ariaLabel: c(`sp3`) },
                  { value: 1, label: `sp^2`, ariaLabel: c(`sp2`) },
                  { value: 2, label: `sp`, ariaLabel: c(`sp`) },
                ],
                onChange: (e) =>
                  n(
                    _({ hybridization: m[Math.round(e)]?.key }),
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (B = ({ cx: e, cy: t, angle: n, faint: r, scale: i = 1 }) =>
        (0, x.jsx)(`g`, {
          "aria-hidden": `true`,
          transform: `translate(${e} ${t}) scale(${i}) rotate(${n}) translate(${-e} ${-t})`,
          children: (0, x.jsx)(`path`, {
            d: `M ${e + 7} ${t} C ${e + 25} ${t - 18}, ${e + 77} ${t - 18}, ${e + 88} ${t} C ${e + 77} ${t + 18}, ${e + 25} ${t + 18}, ${e + 7} ${t} Z`,
            fill: S,
            fillOpacity: r ? 0.08 : 0.28,
          }),
        })),
      (V = ({
        cx: e,
        cy: t,
        angle: n = 0,
        color: r = C,
        faint: i,
        scale: a = 1,
        dataPrefix: o,
      }) =>
        (0, x.jsxs)(`g`, {
          "aria-hidden": `true`,
          transform: `translate(${e} ${t}) scale(${a}) rotate(${n}) translate(${-e} ${-t})`,
          children: [
            (0, x.jsx)(`ellipse`, {
              "data-orbital-lobe": o ? `${o}-positive` : void 0,
              cx: e,
              cy: t - 39,
              rx: 15,
              ry: 34,
              fill: r,
              fillOpacity: i ? 0.1 : 0.24,
            }),
            (0, x.jsx)(`ellipse`, {
              "data-orbital-lobe": o ? `${o}-negative` : void 0,
              cx: e,
              cy: t + 39,
              rx: 15,
              ry: 34,
              fill: r,
              fillOpacity: i ? 0.1 : 0.24,
            }),
          ],
        })),
      (H = ({ cx: e, cy: t, radius: n = 16 }) =>
        (0, x.jsxs)(`g`, {
          "aria-hidden": `true`,
          children: [
            (0, x.jsx)(`circle`, { cx: e, cy: t, r: n, fill: O }),
            (0, x.jsx)(`text`, {
              className: `text-xs font-semibold`,
              x: e,
              y: t + 4.5,
              fill: `var(--bg-primary)`,
              textAnchor: `middle`,
              children: `C`,
            }),
          ],
        })),
      (U = ({ state: e, cx: t, cy: n, scale: r = 1 }) => {
        let i =
          e.key === `sp3`
            ? [20, 160, 270, 90]
            : e.key === `sp2`
              ? [0, 120, 240]
              : [0, 180];
        return (0, x.jsxs)(`g`, {
          children: [
            e.pOrbitalCount >= 1
              ? (0, x.jsx)(V, { cx: t, cy: n, scale: r })
              : null,
            e.pOrbitalCount >= 2
              ? (0, x.jsx)(V, {
                  cx: t,
                  cy: n,
                  angle: j,
                  color: w,
                  faint: !0,
                  scale: r,
                })
              : null,
            i.map((i, a) =>
              (0, x.jsx)(
                B,
                {
                  cx: t,
                  cy: n,
                  angle: i,
                  faint: e.key === `sp3` && a === 3,
                  scale: r,
                },
                i,
              ),
            ),
            (0, x.jsx)(H, { cx: t, cy: n, radius: 15 * r }),
          ],
        });
      }),
      (W = ({ state: e, cx: t, cy: n, scale: r = 1 }) => {
        let i = t - 55 * r,
          a = t + 55 * r,
          o = 15 * r,
          s = 39 * A * r,
          c = s * Math.sin((j * Math.PI) / 180),
          l = -s * Math.cos((j * Math.PI) / 180),
          u = 7 * r,
          d = a - i - u * 2,
          f = 16 * r;
        return (0, x.jsxs)(`g`, {
          children: [
            e.piBondCount >= 2
              ? (0, x.jsxs)(x.Fragment, {
                  children: [
                    (0, x.jsx)(V, {
                      cx: i,
                      cy: n,
                      angle: j,
                      color: w,
                      faint: !0,
                      scale: A * r,
                      dataPrefix: `second-left`,
                    }),
                    (0, x.jsx)(V, {
                      cx: a,
                      cy: n,
                      angle: j,
                      color: w,
                      faint: !0,
                      scale: A * r,
                      dataPrefix: `second-right`,
                    }),
                    (0, x.jsx)(`rect`, {
                      "aria-hidden": `true`,
                      "data-bond-element": `second-pi-overlap-positive`,
                      x: i + c + u,
                      y: n + l - f / 2,
                      width: d,
                      height: f,
                      rx: f / 2,
                      fill: D,
                      fillOpacity: 0.2,
                    }),
                    (0, x.jsx)(`rect`, {
                      "aria-hidden": `true`,
                      "data-bond-element": `second-pi-overlap-negative`,
                      x: i - c + u,
                      y: n - l - f / 2,
                      width: d,
                      height: f,
                      rx: f / 2,
                      fill: D,
                      fillOpacity: 0.2,
                    }),
                  ],
                })
              : null,
            e.piBondCount >= 1
              ? (0, x.jsxs)(x.Fragment, {
                  children: [
                    (0, x.jsx)(V, {
                      cx: i,
                      cy: n,
                      scale: A * r,
                      dataPrefix: `first-left`,
                    }),
                    (0, x.jsx)(V, {
                      cx: a,
                      cy: n,
                      scale: A * r,
                      dataPrefix: `first-right`,
                    }),
                    (0, x.jsx)(`rect`, {
                      "aria-hidden": `true`,
                      "data-bond-element": `first-pi-overlap-positive`,
                      x: i + u,
                      y: n - s - 12 * r,
                      width: d,
                      height: 24 * r,
                      rx: 12 * r,
                      fill: E,
                      fillOpacity: 0.32,
                    }),
                    (0, x.jsx)(`rect`, {
                      "aria-hidden": `true`,
                      "data-bond-element": `first-pi-overlap-negative`,
                      x: i + u,
                      y: n + s - 12 * r,
                      width: d,
                      height: 24 * r,
                      rx: 12 * r,
                      fill: E,
                      fillOpacity: 0.32,
                    }),
                  ],
                })
              : null,
            (0, x.jsx)(`rect`, {
              "aria-hidden": `true`,
              "data-bond-element": `sigma-overlap`,
              x: i,
              y: n - 10 * r,
              width: a - i,
              height: 20 * r,
              rx: 10 * r,
              fill: T,
              fillOpacity: 0.34,
            }),
            (0, x.jsx)(H, { cx: i, cy: n, radius: o }),
            (0, x.jsx)(H, { cx: a, cy: n, radius: o }),
          ],
        });
      }),
      (G = ({ x: e, y: t, width: n, height: r, colors: i, label: a }) =>
        (0, x.jsx)(`foreignObject`, {
          "aria-hidden": `true`,
          "data-i18n-region": `legend`,
          x: e,
          y: t,
          width: n,
          height: r,
          children: (0, x.jsxs)(`div`, {
            className: `flex h-full w-full items-center justify-center gap-1 text-center text-xs`,
            style: {
              color: k,
              hyphens: `manual`,
              overflowWrap: `anywhere`,
              wordBreak: `normal`,
            },
            children: [
              (0, x.jsx)(`span`, {
                className: `flex shrink-0 gap-0.5`,
                "aria-hidden": `true`,
                children: i.map((e) =>
                  (0, x.jsx)(
                    `span`,
                    {
                      className: `block size-1.5 rounded-full`,
                      style: { backgroundColor: e, opacity: 0.72 },
                    },
                    e,
                  ),
                ),
              }),
              (0, x.jsx)(`span`, { children: a }),
            ],
          }),
        })),
      (K = ({ x: e, y: t, width: n, height: r, children: i }) =>
        (0, x.jsx)(`foreignObject`, {
          "aria-hidden": `true`,
          "data-i18n-region": `summary`,
          x: e,
          y: t,
          width: n,
          height: r,
          children: (0, x.jsx)(`div`, {
            className: `flex h-full w-full flex-col items-center justify-center text-center text-xs`,
            style: {
              color: k,
              hyphens: `manual`,
              overflowWrap: `anywhere`,
              wordBreak: `normal`,
            },
            children: i,
          }),
        })),
      (q = ({ state: e, labels: t, geometrySummary: n, pOrbitalSummary: r }) =>
        (0, x.jsxs)(`svg`, {
          "aria-hidden": `true`,
          className: `hidden h-full w-full sm:block`,
          viewBox: `0 0 480 288`,
          children: [
            (0, x.jsxs)(`g`, {
              children: [
                (0, x.jsx)(`text`, {
                  className: `text-xs font-semibold`,
                  x: 120,
                  y: 24,
                  fill: O,
                  textAnchor: `middle`,
                  children: M[e.key],
                }),
                (0, x.jsxs)(K, {
                  x: 16,
                  y: 30,
                  width: 208,
                  height: 76,
                  children: [
                    (0, x.jsx)(`span`, { children: n }),
                    (0, x.jsx)(`span`, { children: r }),
                  ],
                }),
                (0, x.jsx)(U, { state: e, cx: 120, cy: 164, scale: 0.62 }),
                (0, x.jsx)(G, {
                  x: 4,
                  y: 224,
                  width: 112,
                  height: 56,
                  colors: [S],
                  label: t.hybridOrbitals,
                }),
                e.pOrbitalCount > 0
                  ? (0, x.jsx)(G, {
                      x: 124,
                      y: 224,
                      width: 112,
                      height: 56,
                      colors: e.pOrbitalCount === 2 ? [C, w] : [C],
                      label: t.unhybridizedPOrbitals,
                    })
                  : null,
              ],
            }),
            (0, x.jsxs)(`g`, {
              children: [
                (0, x.jsx)(`text`, {
                  className: `text-xs font-semibold`,
                  x: 360,
                  y: 24,
                  fill: O,
                  textAnchor: `middle`,
                  children: e.formula,
                }),
                (0, x.jsx)(`text`, {
                  className: `text-xs font-semibold`,
                  x: 360,
                  y: 44,
                  fill: O,
                  textAnchor: `middle`,
                  children: P(e),
                }),
                (0, x.jsx)(W, { state: e, cx: 360, cy: 144, scale: 0.72 }),
                (0, x.jsx)(G, {
                  x: 244,
                  y: 224,
                  width: 112,
                  height: 56,
                  colors: [T],
                  label: t.sigmaOverlap,
                }),
                e.piBondCount > 0
                  ? (0, x.jsx)(G, {
                      x: 364,
                      y: 224,
                      width: 112,
                      height: 56,
                      colors: e.piBondCount === 2 ? [E, D] : [E],
                      label: t.piBondOverlap,
                    })
                  : null,
              ],
            }),
          ],
        })),
      (J = ({ state: e, labels: t, geometrySummary: n, pOrbitalSummary: r }) =>
        (0, x.jsxs)(`svg`, {
          "aria-hidden": `true`,
          className: `h-full w-full sm:hidden`,
          viewBox: `0 0 360 424`,
          children: [
            (0, x.jsx)(`text`, {
              className: `text-xs font-semibold`,
              x: 180,
              y: 32,
              fill: O,
              textAnchor: `middle`,
              children: M[e.key],
            }),
            (0, x.jsxs)(K, {
              x: 20,
              y: 38,
              width: 320,
              height: 56,
              children: [
                (0, x.jsx)(`span`, { children: n }),
                (0, x.jsx)(`span`, { children: r }),
              ],
            }),
            (0, x.jsxs)(`g`, {
              children: [
                (0, x.jsx)(U, { state: e, cx: 180, cy: 142, scale: 0.62 }),
                (0, x.jsx)(G, {
                  x: 6,
                  y: 192,
                  width: 168,
                  height: 40,
                  colors: [S],
                  label: t.hybridOrbitals,
                }),
                e.pOrbitalCount > 0
                  ? (0, x.jsx)(G, {
                      x: 186,
                      y: 192,
                      width: 168,
                      height: 40,
                      colors: e.pOrbitalCount === 2 ? [C, w] : [C],
                      label: t.unhybridizedPOrbitals,
                    })
                  : null,
              ],
            }),
            (0, x.jsxs)(`g`, {
              children: [
                (0, x.jsx)(`text`, {
                  className: `text-xs font-semibold`,
                  x: 180,
                  y: 260,
                  fill: O,
                  textAnchor: `middle`,
                  children: e.formula,
                }),
                (0, x.jsx)(`text`, {
                  className: `text-xs font-semibold`,
                  x: 180,
                  y: 280,
                  fill: O,
                  textAnchor: `middle`,
                  children: P(e),
                }),
                (0, x.jsx)(W, { state: e, cx: 180, cy: 344, scale: 0.66 }),
                (0, x.jsx)(G, {
                  x: 6,
                  y: 384,
                  width: 168,
                  height: 40,
                  colors: [T],
                  label: t.sigmaOverlap,
                }),
                e.piBondCount > 0
                  ? (0, x.jsx)(G, {
                      x: 186,
                      y: 384,
                      width: 168,
                      height: 40,
                      colors: e.piBondCount === 2 ? [E, D] : [E],
                      label: t.piBondOverlap,
                    })
                  : null,
              ],
            }),
          ],
        })),
      (Y = ({ state: e }) =>
        (0, x.jsx)(`div`, {
          className: `flex h-full w-full items-center justify-center p-6`,
          children: (0, x.jsxs)(`svg`, {
            "aria-hidden": `true`,
            className: `h-full w-full`,
            viewBox: `0 0 180 120`,
            children: [
              (0, x.jsx)(W, { state: e, cx: 90, cy: 58, scale: 0.72 }),
              (0, x.jsxs)(`text`, {
                className: `text-xs font-semibold`,
                x: 90,
                y: 110,
                fill: O,
                textAnchor: `middle`,
                children: [M[e.key], ` · `, P(e)],
              }),
            ],
          }),
        })),
      (X = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = (0, b.useId)(),
          a = v(e),
          o = N(n, a),
          s = F(n, a, o),
          c = I(n, a),
          l = L(n, a),
          u = R(n, a);
        if (t === `thumbnail`) return (0, x.jsx)(Y, { state: a });
        let d = {
            hybridOrbitals: n.formatMessage({
              id: `learningBlock.hybridizationSigmaPi.legend.hybridOrbitals`,
              defaultMessage: `Hybrid orbitals`,
            }),
            sigmaOverlap: n.formatMessage({
              id: `learningBlock.hybridizationSigmaPi.legend.sigmaOverlap`,
              defaultMessage: `σ overlap`,
            }),
            unhybridizedPOrbitals: n.formatMessage(
              {
                id: `learningBlock.hybridizationSigmaPi.legend.unhybridizedPOrbitals`,
                defaultMessage: `{count, plural, one {p orbital} other {p orbitals}}`,
              },
              { count: a.pOrbitalCount },
            ),
            piBondOverlap: n.formatMessage(
              {
                id: `learningBlock.hybridizationSigmaPi.legend.piBondOverlap`,
                defaultMessage: `{count, plural, one {π overlap} other {π overlaps}}`,
              },
              { count: a.piBondCount },
            ),
          },
          f = n.formatMessage(
            {
              id: `learningBlock.hybridizationSigmaPi.visualizationDescription`,
              defaultMessage: `{hybridization} carbon has {geometry} geometry with a bond angle of {angle, plural, one {# degree} other {# degrees}} and {pCount, plural, one {# unhybridized p orbital} other {# unhybridized p orbitals}}. The {molecule} example has a carbon-carbon {bond} made from one sigma bond and {piCount, plural, =0 {no pi bonds} one {# pi bond} other {# pi bonds}}.`,
            },
            {
              hybridization: M[a.key],
              geometry: o,
              angle: a.angle,
              pCount: a.pOrbitalCount,
              molecule: l,
              bond: u,
              piCount: a.piBondCount,
            },
          );
        return (0, x.jsxs)(`div`, {
          role: `img`,
          "aria-describedby": i,
          className: `learning-block-wide-safe-spacing flex h-full w-full items-center justify-center overflow-hidden p-6`,
          children: [
            (0, x.jsx)(`span`, { id: i, className: `sr-only`, children: f }),
            (0, x.jsx)(q, {
              state: a,
              labels: d,
              geometrySummary: s,
              pOrbitalSummary: c,
            }),
            (0, x.jsx)(J, {
              state: a,
              labels: d,
              geometrySummary: s,
              pOrbitalSummary: c,
            }),
          ],
        });
      }));
  }))();
}
Z();
export { z as HybridizationControls, X as HybridizationVisualization };
//# sourceMappingURL=visualization-d92b91b09cd2.js.map
