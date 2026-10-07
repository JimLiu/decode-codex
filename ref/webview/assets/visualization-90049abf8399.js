import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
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
import { o as _, u as v } from "./learning-block-pointer-label-ef1d0378e54b.js";
import { n as y, t as b } from "./learning-block-path-6cee608f096f.js";
import { n as x, t as S } from "./type-4644d5bf838d.js";
var C, w, T, E, D;
function O() {
  return (O = e(() => {
    (S(),
      (C = [
        {
          key: `benzene`,
          sides: 6,
          doubleBonds: 3,
          orbitalContribution: 0,
          orbital: `none`,
          piElectrons: 6,
          sequence: `4n+2`,
          n: 1,
          planar: !0,
          outcome: `aromatic`,
          formula: `C₆H₆`,
          selectorLabel: `C₆`,
        },
        {
          key: `cyclobutadiene`,
          sides: 4,
          doubleBonds: 2,
          orbitalContribution: 0,
          orbital: `none`,
          piElectrons: 4,
          sequence: `4n`,
          n: 1,
          planar: !0,
          outcome: `antiaromatic`,
          formula: `C₄H₄`,
          selectorLabel: `C₄`,
        },
        {
          key: `cyclooctatetraene`,
          sides: 8,
          doubleBonds: 4,
          orbitalContribution: 0,
          orbital: `none`,
          piElectrons: 8,
          sequence: `4n`,
          n: 2,
          planar: !1,
          outcome: `nonaromatic`,
          formula: `C₈H₈`,
          selectorLabel: `C₈`,
        },
        {
          key: `cyclopentadienyl-anion`,
          sides: 5,
          doubleBonds: 2,
          orbitalContribution: 2,
          orbital: `lone-pair`,
          piElectrons: 6,
          sequence: `4n+2`,
          n: 1,
          planar: !0,
          outcome: `aromatic`,
          formula: `C₅H₅⁻`,
          selectorLabel: `C₅⁻`,
        },
        {
          key: `cyclopropenyl-cation`,
          sides: 3,
          doubleBonds: 1,
          orbitalContribution: 0,
          orbital: `empty`,
          piElectrons: 2,
          sequence: `4n+2`,
          n: 0,
          planar: !0,
          outcome: `aromatic`,
          formula: `C₃H₃⁺`,
          selectorLabel: `C₃⁺`,
        },
      ]),
      (w = x.parameters.initial_example),
      (T = w.defaultValue),
      (E = (e) => {
        let t = w.allowedValues,
          n = e.initial_example;
        return {
          initial_example: typeof n == `string` && t.includes(n) ? n : T,
        };
      }),
      (D = (e) => {
        let { initial_example: t } = E(e);
        return C.find((e) => e.key === t) ?? C[0];
      }));
  }))();
}
var k, A, j, M, N, P, F, I, L, R, z, B, V, H, U;
function W() {
  return (W = e(() => {
    (o(),
      n(),
      s(),
      d(),
      p(),
      v(),
      y(),
      h(),
      O(),
      (k = i()),
      (A = `var(--learning-block-color-primary)`),
      (j = `var(--learning-block-accent)`),
      (M = `var(--learning-block-color-secondary)`),
      (N = `var(--text-secondary)`),
      (P = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (F = (e, t) => {
        switch (t.key) {
          case `benzene`:
            return e.formatMessage({
              id: `learningBlock.aromaticity.name.benzene`,
              defaultMessage: `Benzene`,
            });
          case `cyclobutadiene`:
            return e.formatMessage({
              id: `learningBlock.aromaticity.name.cyclobutadiene`,
              defaultMessage: `Cyclobutadiene`,
            });
          case `cyclooctatetraene`:
            return e.formatMessage({
              id: `learningBlock.aromaticity.name.cyclooctatetraene`,
              defaultMessage: `Cyclooctatetraene`,
            });
          case `cyclopentadienyl-anion`:
            return e.formatMessage({
              id: `learningBlock.aromaticity.name.cyclopentadienylAnion`,
              defaultMessage: `Cyclopentadienyl anion`,
            });
          case `cyclopropenyl-cation`:
            return e.formatMessage({
              id: `learningBlock.aromaticity.name.cyclopropenylCation`,
              defaultMessage: `Cyclopropenyl cation`,
            });
        }
      }),
      (I = (e, t) => {
        switch (t.outcome) {
          case `aromatic`:
            return e.formatMessage({
              id: `learningBlock.aromaticity.outcome.aromatic`,
              defaultMessage: `Aromatic`,
            });
          case `antiaromatic`:
            return e.formatMessage({
              id: `learningBlock.aromaticity.outcome.antiaromatic`,
              defaultMessage: `Antiaromatic`,
            });
          case `nonaromatic`:
            return e.formatMessage({
              id: `learningBlock.aromaticity.outcome.nonaromatic`,
              defaultMessage: `Nonaromatic`,
            });
        }
      }),
      (L = (e) => {
        if (e.key === `cyclooctatetraene`)
          return [
            { x: 180, y: 54 },
            { x: 226, y: 78 },
            { x: 244, y: 109 },
            { x: 231, y: 153 },
            { x: 180, y: 160 },
            { x: 129, y: 153 },
            { x: 116, y: 109 },
            { x: 134, y: 78 },
          ];
        let t = e.sides === 3 ? 65 : e.sides === 4 ? 68 : 72,
          n =
            e.key === `cyclopentadienyl-anion`
              ? -Math.PI / 10
              : e.key === `cyclopropenyl-cation`
                ? Math.PI / 6
                : e.sides === 4
                  ? -Math.PI / 4
                  : -Math.PI / 2;
        return Array.from({ length: e.sides }, (r, i) => {
          let a = n + (i * Math.PI * 2) / e.sides;
          return { x: 180 + Math.cos(a) * t, y: 128 + Math.sin(a) * t * 0.9 };
        });
      }),
      (R = (e, t, n) => {
        let r = Math.hypot(t.x - e.x, t.y - e.y) || 1;
        return {
          from: {
            x: e.x + ((t.x - e.x) * n) / r,
            y: e.y + ((t.y - e.y) * n) / r,
          },
          to: {
            x: t.x - ((t.x - e.x) * n) / r,
            y: t.y - ((t.y - e.y) * n) / r,
          },
        };
      }),
      (z = ({ from: e, to: t, double: n }) => {
        let r = Math.hypot(t.x - e.x, t.y - e.y) || 1,
          i = { x: (-(t.y - e.y) / r) * 5, y: ((t.x - e.x) / r) * 5 },
          a = R(
            { x: e.x + i.x, y: e.y + i.y },
            { x: t.x + i.x, y: t.y + i.y },
            7,
          );
        return (0, k.jsxs)(k.Fragment, {
          children: [
            (0, k.jsx)(g, {
              from: e,
              to: t,
              variant: `solidNeutral`,
              color: A,
              strokeWidth: 2.2,
            }),
            n
              ? (0, k.jsx)(g, {
                  from: a.from,
                  to: a.to,
                  variant: `solidAccent`,
                  color: A,
                  strokeWidth: 2.2,
                })
              : null,
          ],
        });
      }),
      (B = ({ point: e, index: t, state: n }) => {
        let r = n.planar ? 0 : t % 2 == 0 ? -26 : 26,
          i =
            (n.orbital === `lone-pair` && t === 4) ||
            (n.orbital === `empty` && t === 2);
        return (0, k.jsxs)(`g`, {
          transform: `rotate(${r} ${e.x} ${e.y})`,
          "aria-hidden": !0,
          children: [
            (0, k.jsx)(`ellipse`, {
              cx: e.x,
              cy: e.y - 12,
              rx: 5.5,
              ry: 10,
              fill: M,
              fillOpacity: i ? 0.64 : 0.5,
              stroke: M,
              strokeOpacity: i ? 0.92 : 0.72,
              strokeWidth: i ? 1.2 : 0.85,
            }),
            (0, k.jsx)(`ellipse`, {
              cx: e.x,
              cy: e.y + 12,
              rx: 5.5,
              ry: 10,
              fill: M,
              fillOpacity: i ? 0.64 : 0.5,
              stroke: M,
              strokeOpacity: i ? 0.92 : 0.72,
              strokeWidth: i ? 1.2 : 0.85,
            }),
          ],
        });
      }),
      (V = ({ values: e, presentationMode: t = `standard` }) => {
        let n = r(),
          i = D(e),
          a = F(n, i),
          o = I(n, i),
          s = L(i),
          c = t === `thumbnail`,
          l =
            i.orbital === `lone-pair`
              ? n.formatMessage({
                  id: `learningBlock.aromaticity.orbital.lonePair`,
                  defaultMessage: `lone pair: +2 e⁻`,
                })
              : i.orbital === `empty`
                ? n.formatMessage({
                    id: `learningBlock.aromaticity.orbital.empty`,
                    defaultMessage: `empty p: +0 e⁻`,
                  })
                : null,
          u = i.planar
            ? n.formatMessage({
                id: `learningBlock.aromaticity.overlap.continuous`,
                defaultMessage: `continuous p overlap`,
              })
            : n.formatMessage({
                id: `learningBlock.aromaticity.overlap.broken`,
                defaultMessage: `p orbitals misaligned · tub`,
              }),
          d = n.formatMessage(
            {
              id: `learningBlock.aromaticity.visual.aria`,
              defaultMessage: `{name}, {formula}: {bonds} pi bonds, {electrons} pi electrons, {overlap}, {sequence} with n equals {n}; {outcome}.`,
            },
            {
              name: a,
              formula: i.formula,
              bonds: i.doubleBonds,
              electrons: i.piElectrons,
              overlap: u,
              sequence: i.sequence,
              n: i.n,
              outcome: o,
            },
          );
        return (0, k.jsxs)(`div`, {
          className: c
            ? `text-token-text-primary flex h-full w-full items-center justify-center p-1`
            : `text-token-text-primary flex h-full w-full flex-col items-center justify-center px-6 pb-4`,
          role: `img`,
          "aria-label": d,
          children: [
            c
              ? null
              : (0, k.jsxs)(`div`, {
                  className: `text-token-text-primary text-center text-xs font-semibold`,
                  children: [a, ` · `, i.formula],
                }),
            (0, k.jsxs)(`div`, {
              className: c
                ? `h-full w-full`
                : `relative h-[210px] w-full max-w-[520px]`,
              children: [
                (0, k.jsxs)(`svg`, {
                  className: `h-full w-full`,
                  viewBox: c ? `88 30 184 192` : `0 0 360 236`,
                  "aria-hidden": !0,
                  children: [
                    i.outcome === `aromatic`
                      ? (0, k.jsx)(`ellipse`, {
                          cx: 180,
                          cy: 128,
                          rx: i.sides === 3 ? 28 : 42,
                          ry: i.sides === 3 ? 24 : 36,
                          fill: `none`,
                          stroke: j,
                          strokeWidth: 1.5,
                          strokeDasharray: `4 3`,
                          opacity: 0.72,
                        })
                      : i.outcome === `nonaromatic`
                        ? (0, k.jsxs)(k.Fragment, {
                            children: [
                              (0, k.jsx)(b, {
                                path: `M 138 116 Q 155 91 176 105`,
                                variant: `guideDashed`,
                                color: j,
                                strokeWidth: 1.5,
                                dashArray: `4 3`,
                                opacity: 0.72,
                              }),
                              (0, k.jsx)(b, {
                                path: `M 187 129 Q 211 140 224 117`,
                                variant: `guideDashed`,
                                color: j,
                                strokeWidth: 1.5,
                                dashArray: `4 3`,
                                opacity: 0.72,
                              }),
                            ],
                          })
                        : null,
                    s.map((e, t) =>
                      (0, k.jsx)(
                        B,
                        { point: e, index: t, state: i },
                        `orbital-${t}`,
                      ),
                    ),
                    s.map((e, t) =>
                      (0, k.jsx)(
                        z,
                        {
                          from: e,
                          to: s[(t + 1) % s.length],
                          double: t % 2 == 0 && t / 2 < i.doubleBonds,
                        },
                        `bond-${t}`,
                      ),
                    ),
                    i.orbital === `lone-pair`
                      ? (0, k.jsxs)(k.Fragment, {
                          children: [
                            (0, k.jsx)(`circle`, {
                              cx: s[4].x - 3.5,
                              cy: s[4].y + 10,
                              r: 1.6,
                              fill: j,
                            }),
                            (0, k.jsx)(`circle`, {
                              cx: s[4].x + 3.5,
                              cy: s[4].y + 10,
                              r: 1.6,
                              fill: j,
                            }),
                          ],
                        })
                      : null,
                    i.orbital === `empty`
                      ? (0, k.jsx)(k.Fragment, {
                          children: (0, k.jsx)(`circle`, {
                            cx: s[2].x,
                            cy: s[2].y + 10,
                            r: 3.6,
                            fill: `none`,
                            stroke: j,
                            strokeWidth: 1.5,
                          }),
                        })
                      : null,
                  ],
                }),
                !c && l
                  ? (0, k.jsx)(_, {
                      "aria-hidden": !0,
                      className: `pointer-events-none absolute top-0 left-1/2 -translate-x-1/2`,
                      contentClassName: `text-token-text-primary text-xs font-semibold`,
                      fill: P,
                      pointerSide: `bottom`,
                      stroke: `var(--border-light)`,
                      strokeWidth: 1,
                      children: l,
                    })
                  : null,
              ],
            }),
            c
              ? null
              : (0, k.jsx)(`div`, {
                  className: `w-full max-w-[520px] text-center text-xs font-semibold`,
                  style: { color: i.planar ? j : N },
                  children: u,
                }),
          ],
        });
      }),
      (H = ({ values: e }) => {
        let t = r(),
          n = D(e),
          i =
            n.orbital === `lone-pair`
              ? `+2`
              : n.orbital === `empty`
                ? `+0`
                : ``,
          a = `${n.doubleBonds}\\times2${i}=${n.piElectrons}\\;\\pi e^-\\quad(${n.sequence},\\ n=${n.n})`,
          o = n.planar
            ? t.formatMessage(
                {
                  id: `learningBlock.aromaticity.caption.planar`,
                  defaultMessage: `Planar, continuous overlap → {outcome}`,
                },
                { outcome: I(t, n) },
              )
            : t.formatMessage(
                {
                  id: `learningBlock.aromaticity.caption.tub`,
                  defaultMessage: `Tub-shaped, overlap interrupted → {outcome}`,
                },
                { outcome: I(t, n) },
              );
        return (0, k.jsxs)(u, {
          children: [
            (0, k.jsx)(c, { format: `katex`, content: a }),
            (0, k.jsx)(c, { content: o }),
          ],
        });
      }),
      (U = ({ values: e, setValues: n }) => {
        let i = r(),
          o = D(e),
          s = f(
            C.map((e, t) => {
              let n = F(i, e);
              return { value: t, label: e.selectorLabel, ariaLabel: n };
            }),
          );
        return (0, k.jsx)(l, {
          screenReaderContent: (0, k.jsx)(t, {
            id: `learningBlock.aromaticity.controls.help`,
            defaultMessage: `Select a cyclic species to compare its structure, p-orbital overlap, pi-electron count, and aromaticity.`,
          }),
          children: (0, k.jsx)(m, {
            inputs: [
              {
                min: 0,
                max: C.length - 1,
                step: 1,
                value: C.findIndex((e) => e.key === o.key),
                options: s,
                variable: ``,
                variableFormat: `text`,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.aromaticity.controls.example`,
                  defaultMessage: `Cyclic species`,
                }),
                onChange: (e) =>
                  n(
                    (t) => ({
                      ...t,
                      initial_example: C[Math.round(e)]?.key ?? `benzene`,
                    }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }));
  }))();
}
W();
export { H as Caption, U as Controls, V as Visualization };
//# sourceMappingURL=visualization-90049abf8399.js.map
