import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { n as a, t as o } from "./learning-block-time-loop-b6cb74cababb.js";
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
import { n as y, t as b } from "./learning-block-image-icon-22e99e57012f.js";
import { n as x, t as S } from "./type-ba543fe66918.js";
var C;
function w() {
  return (w = e(() => {
    C =
      `` +
      new URL(
        `image-icon-circuit-bulb-v1@3x-401a2315b564.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var T;
function E() {
  return (E = e(() => {
    (w(), (T = { bulb: { colorMode: `semantic`, source: C } }));
  }))();
}
var D, O, k, A, j;
function M() {
  return (M = e(() => {
    (S(),
      (D = {
        "potassium-chloride": { strength: `strong`, ionFraction: 1 },
        "acetic-acid": { strength: `weak`, ionFraction: 0.18 },
        ethanol: { strength: `none`, ionFraction: 0 },
      }),
      (O = (e) =>
        e === `potassium-chloride` || e === `acetic-acid` || e === `ethanol`),
      (k = (e, t, n) => Math.min(Math.max(e, t), n)),
      (A = (e) => {
        let t = x.parameters.initial_concentration,
          n = e.initial_concentration;
        return {
          initial_solution: O(e.initial_solution)
            ? e.initial_solution
            : x.parameters.initial_solution.defaultValue,
          initial_concentration:
            typeof n == `number` && Number.isFinite(n)
              ? k(n, t.min, t.max)
              : t.defaultValue,
        };
      }),
      (j = (e) => {
        let t = A(e),
          n = D[t.initial_solution],
          r = Math.round(4 + t.initial_concentration * 12),
          i =
            n.strength === `strong`
              ? r
              : n.strength === `weak`
                ? Math.max(1, Math.round(r * n.ionFraction))
                : 0,
          a = r - i,
          o = t.initial_concentration * n.ionFraction;
        return {
          ...t,
          strength: n.strength,
          particleSites: r,
          ionPairs: i,
          neutralMolecules: a,
          conductivity: o,
          bulbState: o === 0 ? `off` : o < 0.3 ? `dim` : `bright`,
        };
      }));
  }))();
}
var N, P, F, I, L, R, z, B, V, H, U, W, G, K, q, J, Y;
function X() {
  return (X = e(() => {
    (c(),
      n(),
      l(),
      p(),
      h(),
      y(),
      _(),
      a(),
      E(),
      M(),
      (N = i()),
      (P = [`potassium-chloride`, `acetic-acid`, `ethanol`]),
      (F = `var(--learning-block-color-primary)`),
      (I = `var(--learning-block-color-companion)`),
      (L = `var(--learning-block-accent)`),
      (R = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (z = (e, t) => {
        switch (t) {
          case `potassium-chloride`:
            return e.formatMessage({
              id: `learningBlock.electrolyteConductivity.potassiumChloride`,
              defaultMessage: `Potassium chloride`,
            });
          case `acetic-acid`:
            return e.formatMessage({
              id: `learningBlock.electrolyteConductivity.aceticAcid`,
              defaultMessage: `Acetic acid`,
            });
          case `ethanol`:
            return e.formatMessage({
              id: `learningBlock.electrolyteConductivity.ethanol`,
              defaultMessage: `Ethanol`,
            });
        }
      }),
      (B = (e, t) => {
        switch (t) {
          case `strong`:
            return e.formatMessage({
              id: `learningBlock.electrolyteConductivity.strong`,
              defaultMessage: `Strong electrolyte`,
            });
          case `weak`:
            return e.formatMessage({
              id: `learningBlock.electrolyteConductivity.weak`,
              defaultMessage: `Weak electrolyte`,
            });
          case `none`:
            return e.formatMessage({
              id: `learningBlock.electrolyteConductivity.none`,
              defaultMessage: `Nonelectrolyte`,
            });
        }
      }),
      (V = (e, t) => {
        switch (t) {
          case `off`:
            return e.formatMessage({
              id: `learningBlock.electrolyteConductivity.bulbOff`,
              defaultMessage: `off`,
            });
          case `dim`:
            return e.formatMessage({
              id: `learningBlock.electrolyteConductivity.bulbDim`,
              defaultMessage: `dim`,
            });
          case `bright`:
            return e.formatMessage({
              id: `learningBlock.electrolyteConductivity.bulbBright`,
              defaultMessage: `bright`,
            });
        }
      }),
      (H = ({ values: e }) => {
        let t = r(),
          n = j(e),
          i = z(t, n.initial_solution),
          a = B(t, n.strength),
          o = V(t, n.bulbState),
          s = t.formatMessage(
            {
              id: `learningBlock.electrolyteConductivity.caption`,
              defaultMessage: `{solution} ({strength}): {ionPairs, plural, one {# ion pair} other {# ion pairs}} and {neutralMolecules, plural, one {# neutral molecule} other {# neutral molecules}}; bulb {bulb}`,
            },
            {
              solution: i,
              strength: a,
              ionPairs: n.ionPairs,
              neutralMolecules: n.neutralMolecules,
              bulb: o,
            },
          );
        return (0, N.jsx)(f, { children: (0, N.jsx)(u, { content: s }) });
      }),
      (U = ({ values: e, setValues: n }) => {
        let i = r(),
          a = j(e),
          o = m(
            P.map((e, t) => ({
              value: t,
              label: z(i, e),
              ariaLabel: i.formatMessage(
                {
                  id: `learningBlock.electrolyteConductivity.solutionOptionAria`,
                  defaultMessage: `{solution}, {strength}`,
                },
                {
                  solution: z(i, e),
                  strength: B(i, j({ initial_solution: e }).strength),
                },
              ),
            })),
          );
        return (0, N.jsx)(d, {
          screenReaderContent: (0, N.jsx)(t, {
            id: `learningBlock.electrolyteConductivity.controlsDescription`,
            defaultMessage: `Choose a solution and adjust its relative concentration. Positive ions move toward the negative electrode, negative ions move toward the positive electrode, and more mobile ions produce a stronger current and brighter bulb.`,
          }),
          children: (0, N.jsx)(g, {
            inputs: [
              {
                min: 0,
                max: P.length - 1,
                step: 1,
                value: P.indexOf(a.initial_solution),
                options: o,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.electrolyteConductivity.solutionAriaLabel`,
                  defaultMessage: `Aqueous solution`,
                }),
                onChange: (e) =>
                  n(
                    (t) => ({ ...t, initial_solution: P[Math.round(e)] }),
                    s.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                min: 10,
                max: 100,
                step: 5,
                value: a.initial_concentration * 100,
                displayValue: Math.round(a.initial_concentration * 100),
                unit: `%`,
                variable: i.formatMessage({
                  id: `learningBlock.electrolyteConductivity.concentrationLabel`,
                  defaultMessage: `Solute amount (% of range)`,
                }),
                ariaLabel: i.formatMessage({
                  id: `learningBlock.electrolyteConductivity.concentrationAriaLabel`,
                  defaultMessage: `Relative solute concentration`,
                }),
                ariaValueText: i.formatMessage(
                  {
                    id: `learningBlock.electrolyteConductivity.concentrationAriaValue`,
                    defaultMessage: `{value, plural, one {# percent} other {# percent}} of the comparison range`,
                  },
                  { value: Math.round(a.initial_concentration * 100) },
                ),
                onChange: (e) =>
                  n(
                    (t) => ({ ...t, initial_concentration: e / 100 }),
                    s.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (W = (e, t) => {
        let n = e
            .slice(1)
            .map((t, n) => Math.hypot(t.x - e[n].x, t.y - e[n].y)),
          r = t * n.reduce((e, t) => e + t, 0);
        for (let t = 0; t < n.length; t += 1) {
          if (r <= n[t]) {
            let i = r / n[t];
            return {
              x: e[t].x + (e[t + 1].x - e[t].x) * i,
              y: e[t].y + (e[t + 1].y - e[t].y) * i,
            };
          }
          r -= n[t];
        }
        return e[e.length - 1];
      }),
      (G = [
        { x: 164, y: 47 },
        { x: 188, y: 47 },
        { x: 240, y: 47 },
        { x: 304, y: 47 },
        { x: 304, y: 102 },
      ]),
      (K = [
        { x: 116, y: 102 },
        { x: 116, y: 47 },
        { x: 150, y: 47 },
      ]),
      (q = ({
        ariaLabel: e,
        progress: t,
        ionPairs: n,
        neutralMolecules: r,
        conductivity: i,
        isThumbnail: a,
      }) => {
        let o = Array.from({ length: n }, (e, r) => {
            let i = r % 4,
              a = Math.floor(r / 4);
            return {
              x: 158 + i * 35 + (a % 2) * 7,
              y: 160 + a * 23,
              phase: (r / Math.max(n, 1) + t) % 1,
            };
          }),
          s = Array.from({ length: r }, (e, t) => {
            let r = t + n,
              i = r % 4,
              a = Math.floor(r / 4);
            return { x: 158 + i * 35 + (a % 2) * 7, y: 160 + a * 23 };
          }),
          c = Math.sqrt(i),
          l = i === 0 ? 0 : Math.max(1, Math.round(c * 5)),
          u = Array.from({ length: l }, (e, n) => {
            let r = (t + n / l) % 1;
            return [W(G, r), W(K, r)];
          }).flat();
        return (0, N.jsxs)(`svg`, {
          role: `img`,
          "aria-label": e,
          className: `h-full w-full`,
          viewBox: `0 0 420 290`,
          preserveAspectRatio: `xMidYMid meet`,
          children: [
            (0, N.jsx)(`path`, {
              d: `M 116 102 L 116 47 L 150 47 M 164 47 L 188 47 M 240 47 L 304 47 L 304 102`,
              fill: `none`,
              stroke: `var(--text-secondary)`,
              strokeLinecap: `round`,
              strokeLinejoin: `round`,
              strokeWidth: `3`,
            }),
            (0, N.jsx)(`line`, {
              x1: `150`,
              y1: `34`,
              x2: `150`,
              y2: `60`,
              stroke: `var(--text-secondary)`,
              strokeWidth: `3`,
            }),
            (0, N.jsx)(`line`, {
              x1: `164`,
              y1: `39`,
              x2: `164`,
              y2: `55`,
              stroke: `var(--text-secondary)`,
              strokeWidth: `2`,
            }),
            i > 0
              ? (0, N.jsx)(v, {
                  from: { x: 253, y: 25 },
                  to: { x: 287, y: 25 },
                  variant: `roundedArrowAccent`,
                  color: L,
                  opacity: 0.38 + c * 0.62,
                  label: a ? void 0 : `e⁻`,
                  labelPlacement: `above`,
                  labelColor: `var(--text-secondary)`,
                })
              : null,
            u.map((e, t) =>
              (0, N.jsx)(
                `circle`,
                { cx: e.x, cy: e.y, r: `2.7`, fill: L, opacity: 0.4 + c * 0.6 },
                `wire-${t}`,
              ),
            ),
            a
              ? null
              : (0, N.jsx)(b, {
                  asset: T.bulb,
                  height: 62,
                  width: 54,
                  x: 187,
                  y: 15,
                }),
            (0, N.jsx)(`circle`, {
              cx: `214`,
              cy: `47`,
              r: `26`,
              fill:
                c === 0
                  ? a
                    ? R
                    : `transparent`
                  : `color-mix(in srgb, var(--learning-block-accent-surface) ${Math.round(22 + c * 78)}%, ${R})`,
              stroke: i === 0 ? `var(--border-heavy)` : L,
              strokeWidth: i === 0 ? 2 : 1.8 + c * 1.5,
              fillOpacity: a ? 1 : 0.08 + c * 0.18,
            }),
            (0, N.jsx)(`path`, {
              d: `M 202 53 Q 206 39 210 50 Q 214 37 218 50 Q 222 39 226 53`,
              fill: `none`,
              stroke: i === 0 ? `var(--text-tertiary)` : L,
              strokeLinecap: `round`,
              strokeWidth: i === 0 ? 1.5 : 1.5 + c * 1.7,
            }),
            i > 0
              ? Array.from({ length: 8 }, (e, t) => {
                  let n = (Math.PI * 2 * t) / 8;
                  return (0, N.jsx)(
                    `line`,
                    {
                      x1: 214 + Math.cos(n) * 32,
                      y1: 47 + Math.sin(n) * 32,
                      x2: 214 + Math.cos(n) * (34 + c * 10),
                      y2: 47 + Math.sin(n) * (34 + c * 10),
                      stroke: L,
                      strokeLinecap: `round`,
                      strokeWidth: `1.5`,
                      opacity: 0.18 + c * 0.75,
                    },
                    `ray-${t}`,
                  );
                })
              : null,
            (0, N.jsx)(`path`, {
              d: `M 88 102 L 95 268 Q 96 278 107 278 L 313 278 Q 324 278 325 268 L 332 102`,
              fill: `none`,
              stroke: `var(--border-heavy)`,
              strokeLinejoin: `round`,
              strokeWidth: `2.5`,
            }),
            (0, N.jsx)(`path`, {
              d: `M 96 142 Q 210 136 324 142 L 320 268 Q 319 272 313 272 L 107 272 Q 101 272 100 268 Z`,
              fill: `color-mix(in srgb, var(--learning-block-color-secondary) 12%, transparent)`,
            }),
            (0, N.jsx)(`line`, {
              x1: `96`,
              y1: `142`,
              x2: `324`,
              y2: `142`,
              stroke: `var(--learning-block-color-secondary)`,
              strokeWidth: `1.5`,
              opacity: `0.5`,
            }),
            (0, N.jsx)(`rect`, {
              x: `107`,
              y: `102`,
              width: `18`,
              height: `138`,
              rx: `3`,
              fill: `var(--text-tertiary)`,
              opacity: `0.7`,
            }),
            (0, N.jsx)(`rect`, {
              x: `295`,
              y: `102`,
              width: `18`,
              height: `138`,
              rx: `3`,
              fill: `var(--text-tertiary)`,
              opacity: `0.7`,
            }),
            (0, N.jsx)(`line`, {
              x1: `112`,
              y1: `119`,
              x2: `120`,
              y2: `119`,
              stroke: R,
              strokeWidth: `2`,
              strokeLinecap: `round`,
            }),
            (0, N.jsx)(`line`, {
              x1: `116`,
              y1: `115`,
              x2: `116`,
              y2: `123`,
              stroke: R,
              strokeWidth: `2`,
              strokeLinecap: `round`,
            }),
            (0, N.jsx)(`line`, {
              x1: `300`,
              y1: `119`,
              x2: `308`,
              y2: `119`,
              stroke: R,
              strokeWidth: `2`,
              strokeLinecap: `round`,
            }),
            s.map((e, t) =>
              (0, N.jsxs)(
                `g`,
                {
                  opacity: `0.82`,
                  children: [
                    (0, N.jsx)(`circle`, {
                      cx: e.x - 4.5,
                      cy: e.y,
                      r: `5.3`,
                      fill: `var(--text-tertiary)`,
                    }),
                    (0, N.jsx)(`circle`, {
                      cx: e.x + 4.5,
                      cy: e.y,
                      r: `5.3`,
                      fill: `var(--text-tertiary)`,
                    }),
                  ],
                },
                `neutral-${t}`,
              ),
            ),
            o.map((e, t) => {
              let n = e.phase * (a ? 4 : 8),
                r = e.x + 4 + n,
                i = e.x - 4 - n;
              return (0, N.jsxs)(
                `g`,
                {
                  children: [
                    (0, N.jsx)(`circle`, {
                      cx: r,
                      cy: e.y - 5,
                      r: `7`,
                      fill: F,
                    }),
                    (0, N.jsx)(`line`, {
                      x1: r - 3,
                      y1: e.y - 5,
                      x2: r + 3,
                      y2: e.y - 5,
                      stroke: R,
                      strokeWidth: `1.4`,
                    }),
                    (0, N.jsx)(`line`, {
                      x1: r,
                      y1: e.y - 8,
                      x2: r,
                      y2: e.y - 2,
                      stroke: R,
                      strokeWidth: `1.4`,
                    }),
                    (0, N.jsx)(`circle`, {
                      cx: i,
                      cy: e.y + 5,
                      r: `7`,
                      fill: I,
                    }),
                    (0, N.jsx)(`line`, {
                      x1: i - 3,
                      y1: e.y + 5,
                      x2: i + 3,
                      y2: e.y + 5,
                      stroke: R,
                      strokeWidth: `1.4`,
                    }),
                  ],
                },
                `ion-${t}`,
              );
            }),
            n > 0 && !a
              ? (0, N.jsxs)(N.Fragment, {
                  children: [
                    (0, N.jsx)(v, {
                      from: { x: 184, y: 254 },
                      to: { x: 145, y: 254 },
                      variant: `roundedArrowAccent`,
                      color: I,
                      label: `−`,
                      labelPlacement: `above`,
                      labelColor: I,
                    }),
                    (0, N.jsx)(v, {
                      from: { x: 236, y: 254 },
                      to: { x: 275, y: 254 },
                      variant: `roundedArrowAccent`,
                      color: F,
                      label: `+`,
                      labelPlacement: `above`,
                      labelColor: F,
                    }),
                  ],
                })
              : null,
          ],
        });
      }),
      (J = ({
        ariaLabel: e,
        ionPairs: t,
        neutralMolecules: n,
        conductivity: r,
      }) => {
        let i = Math.sqrt(r),
          a = Math.min(t, n > 0 ? 2 : 4),
          o = Math.min(n, 6 - a),
          s = Array.from({ length: a + o }, (e, t) => ({
            x: 37 + (t % 2) * 27,
            y: 66 + Math.floor(t / 2) * 17,
            isIon: t < a,
          }));
        return (0, N.jsxs)(`svg`, {
          role: `img`,
          "aria-label": e,
          className: `h-full w-full`,
          viewBox: `0 0 100 112`,
          preserveAspectRatio: `xMidYMid meet`,
          children: [
            (0, N.jsx)(`path`, {
              d: `M 22 45 L 22 20 L 35 20 M 43 20 L 44 20 M 68 20 L 78 20 L 78 45`,
              fill: `none`,
              stroke: `var(--text-secondary)`,
              strokeLinecap: `round`,
              strokeLinejoin: `round`,
              strokeWidth: `2.6`,
            }),
            (0, N.jsx)(`line`, {
              x1: `35`,
              y1: `12`,
              x2: `35`,
              y2: `28`,
              stroke: `var(--text-secondary)`,
              strokeWidth: `2.4`,
            }),
            (0, N.jsx)(`line`, {
              x1: `43`,
              y1: `15`,
              x2: `43`,
              y2: `25`,
              stroke: `var(--text-secondary)`,
              strokeWidth: `1.8`,
            }),
            (0, N.jsx)(`circle`, {
              cx: `56`,
              cy: `20`,
              r: `12`,
              fill:
                r === 0
                  ? R
                  : `color-mix(in srgb, var(--learning-block-accent-surface) ${Math.round(35 + i * 65)}%, ${R})`,
              stroke: r === 0 ? `var(--border-heavy)` : L,
              strokeWidth: `2`,
            }),
            (0, N.jsx)(`path`, {
              d: `M 49 23 Q 51 15 53 21 Q 56 14 59 21 Q 61 15 63 23`,
              fill: `none`,
              stroke: r === 0 ? `var(--text-tertiary)` : L,
              strokeLinecap: `round`,
              strokeWidth: `1.5`,
            }),
            r > 0
              ? [-1, 1].map((e) =>
                  (0, N.jsx)(
                    `line`,
                    {
                      x1: 56 + e * 17,
                      y1: `11`,
                      x2: 56 + e * (19 + i * 4),
                      y2: `8`,
                      stroke: L,
                      strokeLinecap: `round`,
                      strokeWidth: `1.6`,
                      opacity: 0.28 + i * 0.72,
                    },
                    e,
                  ),
                )
              : null,
            (0, N.jsx)(`path`, {
              d: `M 14 43 L 17 104 Q 18 108 23 108 L 77 108 Q 82 108 83 104 L 86 43`,
              fill: `none`,
              stroke: `var(--border-heavy)`,
              strokeLinejoin: `round`,
              strokeWidth: `2`,
            }),
            (0, N.jsx)(`path`, {
              d: `M 18 53 Q 50 50 82 53 L 80 103 Q 79 105 76 105 L 24 105 Q 21 105 20 103 Z`,
              fill: `color-mix(in srgb, var(--learning-block-color-secondary) 14%, transparent)`,
            }),
            (0, N.jsx)(`rect`, {
              x: `19`,
              y: `43`,
              width: `7`,
              height: `55`,
              rx: `2`,
              fill: `var(--text-tertiary)`,
            }),
            (0, N.jsx)(`rect`, {
              x: `74`,
              y: `43`,
              width: `7`,
              height: `55`,
              rx: `2`,
              fill: `var(--text-tertiary)`,
            }),
            (0, N.jsx)(`line`, {
              x1: `21`,
              y1: `49`,
              x2: `25`,
              y2: `49`,
              stroke: R,
              strokeWidth: `1`,
            }),
            (0, N.jsx)(`line`, {
              x1: `23`,
              y1: `47`,
              x2: `23`,
              y2: `51`,
              stroke: R,
              strokeWidth: `1`,
            }),
            (0, N.jsx)(`line`, {
              x1: `76`,
              y1: `49`,
              x2: `80`,
              y2: `49`,
              stroke: R,
              strokeWidth: `1`,
            }),
            s.map((e, t) =>
              e.isIon
                ? (0, N.jsxs)(
                    `g`,
                    {
                      children: [
                        (0, N.jsx)(`circle`, {
                          cx: e.x - 5,
                          cy: e.y,
                          r: `4.6`,
                          fill: I,
                        }),
                        (0, N.jsx)(`line`, {
                          x1: e.x - 7,
                          y1: e.y,
                          x2: e.x - 3,
                          y2: e.y,
                          stroke: R,
                          strokeWidth: `1.1`,
                        }),
                        (0, N.jsx)(`circle`, {
                          cx: e.x + 5,
                          cy: e.y,
                          r: `4.6`,
                          fill: F,
                        }),
                        (0, N.jsx)(`line`, {
                          x1: e.x + 3,
                          y1: e.y,
                          x2: e.x + 7,
                          y2: e.y,
                          stroke: R,
                          strokeWidth: `1.1`,
                        }),
                        (0, N.jsx)(`line`, {
                          x1: e.x + 5,
                          y1: e.y - 2,
                          x2: e.x + 5,
                          y2: e.y + 2,
                          stroke: R,
                          strokeWidth: `1.1`,
                        }),
                      ],
                    },
                    `thumbnail-ion-${t}`,
                  )
                : (0, N.jsxs)(
                    `g`,
                    {
                      children: [
                        (0, N.jsx)(`circle`, {
                          cx: e.x - 3.5,
                          cy: e.y,
                          r: `4.2`,
                          fill: `var(--text-tertiary)`,
                        }),
                        (0, N.jsx)(`circle`, {
                          cx: e.x + 3.5,
                          cy: e.y,
                          r: `4.2`,
                          fill: `var(--text-tertiary)`,
                        }),
                      ],
                    },
                    `thumbnail-neutral-${t}`,
                  ),
            ),
          ],
        });
      }),
      (Y = ({ values: e, presentationMode: t }) => {
        let n = r(),
          i = j(e),
          a = t === `thumbnail`,
          s = z(n, i.initial_solution),
          c = B(n, i.strength),
          l = V(n, i.bulbState),
          u = n.formatMessage(
            {
              id: `learningBlock.electrolyteConductivity.visualizationDescription`,
              defaultMessage: `{solution}, a {strength}, at {concentration, plural, one {# percent} other {# percent}} of the comparison range. The solution contains {ionPairs, plural, one {# positive and negative ion pair} other {# positive and negative ion pairs}} and {neutralMolecules, plural, one {# neutral molecule} other {# neutral molecules}}. Positive ions move right toward the negative electrode and negative ions move left toward the positive electrode. The conductivity-test bulb is {bulb}.`,
            },
            {
              solution: s,
              strength: c,
              concentration: Math.round(i.initial_concentration * 100),
              ionPairs: i.ionPairs,
              neutralMolecules: i.neutralMolecules,
              bulb: l,
            },
          ),
          d = (e) =>
            a
              ? (0, N.jsx)(J, {
                  ariaLabel: u,
                  ionPairs: i.ionPairs,
                  neutralMolecules: i.neutralMolecules,
                  conductivity: i.conductivity,
                })
              : (0, N.jsx)(q, {
                  ariaLabel: u,
                  progress: e,
                  ionPairs: i.ionPairs,
                  neutralMolecules: i.neutralMolecules,
                  conductivity: i.conductivity,
                  isThumbnail: !1,
                });
        return (0, N.jsx)(`div`, {
          className: a
            ? `text-token-text-primary relative h-full w-full`
            : `text-token-text-primary relative mx-auto h-[300px] w-full px-6 pb-6 max-sm:h-[270px]`,
          children:
            i.conductivity > 0 && !a
              ? (0, N.jsx)(o, {
                  durationSeconds: 4.4 - Math.sqrt(i.conductivity) * 2.4,
                  timeStepSeconds: 0.05,
                  ariaLabel: n.formatMessage({
                    id: `learningBlock.electrolyteConductivity.animationAriaLabel`,
                    defaultMessage: `Charge motion in the conductivity tester`,
                  }),
                  children: ({ progress: e }) => d(e),
                })
              : d(0.55),
        });
      }));
  }))();
}
X();
export {
  H as ElectrolyteConductivityCaption,
  U as ElectrolyteConductivityControls,
  Y as ElectrolyteConductivityVisualization,
};
//# sourceMappingURL=visualization-9bb50d2aef4b.js.map
