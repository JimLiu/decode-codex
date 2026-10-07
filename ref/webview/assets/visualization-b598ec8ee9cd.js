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
  t as ee,
} from "./control-panel-8a714d48e044.js";
import { i as u, o as d } from "./format-number-input-b026fe0339b2.js";
import { o as te, r as ne } from "./input-selector-0899bf1ff342.js";
import { r as f, t as p } from "./input-selector-group-55b516b8b3e2.js";
import { n as m, t as re } from "./type-b5e0ca3b765a.js";
var h, g, _, v, y, b;
function x() {
  return (x = e(() => {
    (re(),
      (h = m.parameters.element.allowedValues),
      (g = m.parameters.element.defaultValue),
      (_ = {
        boron: {
          atomicNumber: 5,
          symbol: `B`,
          periodicTableMass: `10.81`,
          isotopes: [
            {
              massNumber: 10,
              isotopeMass: 10.01293695,
              abundancePercent: 19.9,
            },
            {
              massNumber: 11,
              isotopeMass: 11.00930536,
              abundancePercent: 80.1,
            },
          ],
        },
        carbon: {
          atomicNumber: 6,
          symbol: `C`,
          periodicTableMass: `12.011`,
          isotopes: [
            { massNumber: 12, isotopeMass: 12, abundancePercent: 98.93 },
            {
              massNumber: 13,
              isotopeMass: 13.003354835,
              abundancePercent: 1.07,
            },
          ],
        },
        neon: {
          atomicNumber: 10,
          symbol: `Ne`,
          periodicTableMass: `20.180`,
          isotopes: [
            {
              massNumber: 20,
              isotopeMass: 19.99244018,
              abundancePercent: 90.48,
            },
            {
              massNumber: 21,
              isotopeMass: 20.99384669,
              abundancePercent: 0.27,
            },
            {
              massNumber: 22,
              isotopeMass: 21.99138511,
              abundancePercent: 9.25,
            },
          ],
        },
        magnesium: {
          atomicNumber: 12,
          symbol: `Mg`,
          periodicTableMass: `24.305`,
          isotopes: [
            {
              massNumber: 24,
              isotopeMass: 23.9850417,
              abundancePercent: 78.99,
            },
            { massNumber: 25, isotopeMass: 24.98583698, abundancePercent: 10 },
            {
              massNumber: 26,
              isotopeMass: 25.98259297,
              abundancePercent: 11.01,
            },
          ],
        },
        sulfur: {
          atomicNumber: 16,
          symbol: `S`,
          periodicTableMass: `32.06`,
          isotopes: [
            {
              massNumber: 32,
              isotopeMass: 31.9720711744,
              abundancePercent: 94.99,
            },
            {
              massNumber: 33,
              isotopeMass: 32.9714589098,
              abundancePercent: 0.75,
            },
            {
              massNumber: 34,
              isotopeMass: 33.967867004,
              abundancePercent: 4.25,
            },
            {
              massNumber: 36,
              isotopeMass: 35.96708071,
              abundancePercent: 0.01,
            },
          ],
        },
        chlorine: {
          atomicNumber: 17,
          symbol: `Cl`,
          periodicTableMass: `35.45`,
          isotopes: [
            {
              massNumber: 35,
              isotopeMass: 34.96885268,
              abundancePercent: 75.76,
            },
            {
              massNumber: 37,
              isotopeMass: 36.9659026,
              abundancePercent: 24.24,
            },
          ],
        },
        copper: {
          atomicNumber: 29,
          symbol: `Cu`,
          periodicTableMass: `63.546`,
          isotopes: [
            {
              massNumber: 63,
              isotopeMass: 62.92959772,
              abundancePercent: 69.15,
            },
            {
              massNumber: 65,
              isotopeMass: 64.9277897,
              abundancePercent: 30.85,
            },
          ],
        },
      }),
      (v = (e) => typeof e == `string` && h.includes(e) && e in _),
      (y = (e) => ({ element: v(e.element) ? e.element : g })),
      (b = (e) => {
        let t = y(e),
          n = _[t.element],
          r = n.isotopes.map((e) => {
            let t = e.abundancePercent / 100;
            return {
              ...e,
              neutronCount: e.massNumber - n.atomicNumber,
              abundanceFraction: t,
              contribution: e.isotopeMass * t,
            };
          });
        return {
          values: t,
          element: n,
          contributions: r,
          weightedAverage: r.reduce((e, t) => e + t.contribution, 0),
          totalAbundancePercent: r.reduce((e, t) => e + t.abundancePercent, 0),
        };
      }));
  }))();
}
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
    (u(),
      o(),
      n(),
      s(),
      te(),
      f(),
      x(),
      (S = i()),
      (C = [
        `var(--learning-block-color-primary)`,
        `var(--learning-block-color-companion)`,
        `var(--learning-block-color-secondary)`,
        `var(--learning-block-color-third)`,
      ]),
      (w = `var(--learning-block-color-primary)`),
      (T = `var(--learning-block-color-third)`),
      (E = `var(--text-primary)`),
      (D = Math.PI * (3 - Math.sqrt(5))),
      (O = 0.5),
      (k = ne(h.map((e, t) => ({ value: t, label: _[e].symbol })))),
      (A = { fontVariantNumeric: `tabular-nums` }),
      (j = (e, t, n, r = 0) =>
        e.formatNumber(t, {
          maximumFractionDigits: n,
          minimumFractionDigits: r,
          useGrouping: !1,
        })),
      (M = (e, t) => {
        let n = t.split(`.`)[1]?.length ?? 0;
        return j(e, Number(t), n, n);
      }),
      (N = (e, t) => {
        switch (t) {
          case `boron`:
            return e.formatMessage({
              id: `learningBlock.isotopeAtomicMass.element.boron`,
              defaultMessage: `Boron`,
            });
          case `carbon`:
            return e.formatMessage({
              id: `learningBlock.isotopeAtomicMass.element.carbon`,
              defaultMessage: `Carbon`,
            });
          case `neon`:
            return e.formatMessage({
              id: `learningBlock.isotopeAtomicMass.element.neon`,
              defaultMessage: `Neon`,
            });
          case `magnesium`:
            return e.formatMessage({
              id: `learningBlock.isotopeAtomicMass.element.magnesium`,
              defaultMessage: `Magnesium`,
            });
          case `sulfur`:
            return e.formatMessage({
              id: `learningBlock.isotopeAtomicMass.element.sulfur`,
              defaultMessage: `Sulfur`,
            });
          case `chlorine`:
            return e.formatMessage({
              id: `learningBlock.isotopeAtomicMass.element.chlorine`,
              defaultMessage: `Chlorine`,
            });
          case `copper`:
            return e.formatMessage({
              id: `learningBlock.isotopeAtomicMass.element.copper`,
              defaultMessage: `Copper`,
            });
        }
      }),
      (P = (e) => C[e] ?? C[0]),
      (F = ({ massNumber: e, symbol: t }) =>
        (0, S.jsxs)(`span`, {
          className: `text-token-text-primary inline-flex items-start text-xs font-semibold whitespace-nowrap`,
          children: [
            (0, S.jsx)(`sup`, { className: `me-0.5 mt-0.5`, children: e }),
            (0, S.jsx)(`span`, { children: t }),
          ],
        })),
      (I = (e, t) => {
        let n = e + t,
          r = 0;
        return Array.from({ length: n }, (t, i) => {
          let a = Math.round(((i + 1) * e) / n);
          return r < a ? ((r += 1), `proton`) : `neutron`;
        });
      }),
      (L = (e, t) => 18 + Math.min(3.5, Math.max(0, t - e) * 0.5)),
      (R = (e, t, n) => {
        let r = I(e, t),
          i = r.length <= 24 ? 2.45 : r.length <= 42 ? 2 : 1.65,
          a = n - 4.5;
        return r.map((e, t) => {
          let n = Math.sqrt((t + 0.5) / r.length),
            o = t * D;
          return {
            kind: e,
            cx: 60 + Math.cos(o) * a * n,
            cy: 52 + Math.sin(o) * a * n,
            radius: i,
          };
        });
      }),
      (z = (e) => {
        let t = [2, 8, 18, 32],
          n = [],
          r = e;
        for (let e of t) {
          if (r <= 0) break;
          let t = Math.min(e, r);
          (n.push(t), (r -= t));
        }
        return n;
      }),
      (B = (e, t) => {
        if (e <= 1) return [41];
        let n = Math.max(e === 2 ? 29 : 23, t + 5);
        return Array.from(
          { length: e },
          (t, r) => n + ((45 - n) * r) / (e - 1),
        );
      }),
      (V = ({
        protonCount: e,
        neutronCount: t,
        compact: n = !1,
        responsiveCompact: r = !1,
      }) => {
        let i = L(e, t),
          a = z(e),
          o = B(a.length, i),
          s = R(e, t, i);
        return (0, S.jsxs)(`svg`, {
          "aria-hidden": `true`,
          className: n
            ? `h-[56px] w-full`
            : r
              ? `h-[52px] w-full max-w-[130px] sm:h-[74px]`
              : `h-[74px] w-full max-w-[130px]`,
          "data-atom-visual": `shell-and-nucleus`,
          "data-responsive-compact": r || void 0,
          "data-electron-count": e,
          "data-neutron-count": t,
          "data-nucleus-radius": i,
          "data-proton-count": e,
          viewBox: `0 0 120 104`,
          preserveAspectRatio: `xMidYMid meet`,
          children: [
            a.map((e, t) => {
              let n = o[t] ?? 41;
              return (0, S.jsxs)(
                `g`,
                {
                  "data-electron-shell": t + 1,
                  children: [
                    (0, S.jsx)(`circle`, {
                      cx: `60`,
                      cy: `52`,
                      r: n,
                      fill: `none`,
                      stroke: `var(--border-default)`,
                      strokeWidth: `1.2`,
                    }),
                    Array.from({ length: e }, (r, i) => {
                      let a = -Math.PI / 2 + (i * Math.PI * 2) / e + t * 0.35;
                      return (0, S.jsx)(
                        `circle`,
                        {
                          "data-particle": `electron`,
                          cx: 60 + Math.cos(a) * n,
                          cy: 52 + Math.sin(a) * n,
                          r: `1.9`,
                          fill: E,
                          stroke: `var(--bg-primary)`,
                          strokeWidth: `0.8`,
                        },
                        i,
                      );
                    }),
                  ],
                },
                t,
              );
            }),
            (0, S.jsx)(`circle`, {
              cx: `60`,
              cy: `52`,
              r: i,
              "data-nucleus-boundary": `true`,
              fill: `var(--bg-primary)`,
              stroke: `var(--border-default)`,
              strokeWidth: `1.4`,
            }),
            (0, S.jsx)(`g`, {
              "data-nucleus": `true`,
              children: s.map((e, t) =>
                (0, S.jsx)(
                  `circle`,
                  {
                    "data-nucleon": e.kind,
                    cx: e.cx,
                    cy: e.cy,
                    r: e.radius,
                    fill: e.kind === `proton` ? w : T,
                    stroke: `var(--bg-primary)`,
                    strokeWidth: `0.45`,
                  },
                  t,
                ),
              ),
            }),
          ],
        });
      }),
      (H = ({ color: e, label: t }) =>
        (0, S.jsxs)(`span`, {
          className: `inline-flex items-center gap-1 whitespace-nowrap`,
          children: [
            (0, S.jsx)(`span`, {
              "aria-hidden": `true`,
              className: `h-2.5 w-2.5 shrink-0 rounded-full`,
              style: { backgroundColor: e },
            }),
            (0, S.jsx)(`span`, { children: t }),
          ],
        })),
      (U = () =>
        (0, S.jsxs)(`div`, {
          className: `text-token-text-secondary flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[10px]`,
          children: [
            (0, S.jsx)(H, {
              color: w,
              label: (0, S.jsxs)(S.Fragment, {
                children: [
                  `p⁺ ·`,
                  ` `,
                  (0, S.jsx)(t, {
                    id: `learningBlock.isotopeAtomicMass.protonLegend`,
                    defaultMessage: `Proton`,
                  }),
                ],
              }),
            }),
            (0, S.jsx)(H, {
              color: T,
              label: (0, S.jsxs)(S.Fragment, {
                children: [
                  `n ·`,
                  ` `,
                  (0, S.jsx)(t, {
                    id: `learningBlock.isotopeAtomicMass.neutronLegend`,
                    defaultMessage: `Neutron`,
                  }),
                ],
              }),
            }),
            (0, S.jsx)(H, {
              color: E,
              label: (0, S.jsxs)(S.Fragment, {
                children: [
                  `e⁻ ·`,
                  ` `,
                  (0, S.jsx)(t, {
                    id: `learningBlock.isotopeAtomicMass.electronLegend`,
                    defaultMessage: `Electron`,
                  }),
                ],
              }),
            }),
          ],
        })),
      (W = (e) =>
        e === 4
          ? `grid-cols-2 sm:grid-cols-4`
          : e === 3
            ? `grid-cols-3`
            : `grid-cols-2`),
      (G = ({
        intl: e,
        isotope: t,
        protonCount: n,
        symbol: r,
        color: i,
        responsiveCompact: a,
      }) =>
        (0, S.jsxs)(`div`, {
          "aria-hidden": `true`,
          "data-isotope-card": t.massNumber,
          className: `bg-token-bg-secondary flex min-w-0 flex-col items-center gap-0.5 rounded-lg px-1 ${a ? `pt-2 pb-1 sm:pt-2.5 sm:pb-1.5` : `pt-2.5 pb-1.5`}`,
          style: { borderTop: `3px solid ${i}` },
          children: [
            (0, S.jsx)(F, { massNumber: t.massNumber, symbol: r }),
            (0, S.jsx)(V, {
              protonCount: n,
              neutronCount: t.neutronCount,
              responsiveCompact: a,
            }),
            (0, S.jsxs)(`div`, {
              className: `text-token-text-primary flex items-center justify-center gap-2 text-[10px] leading-3 font-semibold`,
              children: [
                (0, S.jsx)(`span`, { children: `${n} p⁺` }),
                (0, S.jsx)(`span`, { children: `${t.neutronCount} n` }),
              ],
            }),
            (0, S.jsxs)(`div`, {
              className: `flex flex-wrap items-baseline justify-center gap-x-2 gap-y-0 text-center`,
              children: [
                (0, S.jsxs)(`span`, {
                  className: `text-token-text-secondary text-[10px] whitespace-nowrap`,
                  style: A,
                  children: [j(e, t.isotopeMass, 5), ` u`],
                }),
                (0, S.jsxs)(`span`, {
                  className: `text-token-text-primary text-[10px] font-semibold whitespace-nowrap`,
                  style: A,
                  children: [j(e, t.abundancePercent, 2), `%`],
                }),
              ],
            }),
          ],
        })),
      (K = ({ contributions: e }) => {
        let t = e.flatMap((t, n) =>
          t.abundancePercent >= O
            ? []
            : [
                {
                  isotope: t,
                  index: n,
                  midpointPercent:
                    e.slice(0, n).reduce((e, t) => e + t.abundancePercent, 0) +
                    t.abundancePercent / 2,
                  isTerminal: n === e.length - 1,
                },
              ],
        );
        return (0, S.jsxs)(`div`, {
          "aria-hidden": `true`,
          "data-isotope-layout": `abundance-bar`,
          className: `bg-token-bg-tertiary relative flex h-4 w-full overflow-hidden rounded-full`,
          children: [
            e.map((e, t) =>
              (0, S.jsx)(
                `div`,
                {
                  "data-abundance-percent": e.abundancePercent,
                  "data-abundance-rendering": `proportional`,
                  style: {
                    width: `${e.abundancePercent}%`,
                    backgroundColor: P(t),
                  },
                },
                e.massNumber,
              ),
            ),
            t.map(
              ({ isotope: e, index: t, midpointPercent: n, isTerminal: r }) =>
                (0, S.jsx)(
                  `span`,
                  {
                    "data-trace-abundance-marker": e.massNumber,
                    "data-trace-abundance-percent": e.abundancePercent,
                    "data-trace-marker-edge": r ? `end` : `interior`,
                    "data-trace-marker-placement": `inside-bar`,
                    className: `pointer-events-none absolute inset-y-0 w-0.5 ${r ? `` : `-translate-x-1/2`}`,
                    style: {
                      left: r ? void 0 : `clamp(2px, ${n}%, calc(100% - 2px))`,
                      right: r ? 0 : void 0,
                      backgroundColor: P(t),
                    },
                  },
                  e.massNumber,
                ),
            ),
          ],
        });
      }),
      (q = ({ intl: e, contributions: t }) =>
        (0, S.jsx)(`div`, {
          "aria-hidden": `true`,
          "data-isotope-layout": `contributions`,
          className: `grid w-full gap-1.5`,
          style: { gridTemplateColumns: `repeat(${t.length}, minmax(0, 1fr))` },
          children: t.map((t, n) =>
            (0, S.jsxs)(
              `div`,
              {
                className: `text-token-text-primary min-w-0 pt-1 text-center text-xs font-semibold whitespace-nowrap`,
                style: { ...A, borderTop: `3px solid ${P(n)}` },
                children: [j(e, t.contribution, 3), ` u`],
              },
              t.massNumber,
            ),
          ),
        })),
      (J = (e, t, n, r) =>
        e.formatList(
          t.map((t) =>
            e.formatMessage(
              {
                id: `learningBlock.isotopeAtomicMass.isotopeSummaryItem`,
                defaultMessage: `{symbol}-{massNumber}: {protons, plural, one {# proton} other {# protons}}, {neutrons, plural, one {# neutron} other {# neutrons}}, {abundanceCount, plural, one {{abundance} percent} other {{abundance} percent}} abundance`,
              },
              {
                abundanceCount: d(t.abundancePercent, {
                  maximumFractionDigits: 2,
                }),
                symbol: r,
                massNumber: t.massNumber,
                protons: n,
                neutrons: t.neutronCount,
                abundance: j(e, t.abundancePercent, 2),
              },
            ),
          ),
        )),
      (Y = ({ values: e }) => {
        "use forget";
        let n = r(),
          i = b(e),
          a = N(n, i.values.element),
          o = j(n, i.weightedAverage, 5),
          s = M(n, i.element.periodicTableMass);
        return (0, S.jsxs)(ee, {
          children: [
            (0, S.jsx)(c, {
              content: `\\overline{m}=\\sum_i m_i f_i=${i.weightedAverage.toFixed(5).replace(/\\.?0+$/, ``)}\\,\\mathrm{u}`,
              format: `katex`,
            }),
            (0, S.jsx)(c, {
              children: (0, S.jsx)(t, {
                id: `learningBlock.isotopeAtomicMass.periodicTableComparison`,
                defaultMessage: `For {elementName}, {weightedAverage} u is approximately the periodic-table value {periodicTableMass} u`,
                values: {
                  elementName: a,
                  weightedAverage: o,
                  periodicTableMass: s,
                },
              }),
            }),
          ],
        });
      }),
      (X = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = b(e),
          s = h.indexOf(o.values.element),
          c = N(i, o.values.element);
        return (0, S.jsx)(l, {
          screenReaderContent: (0, S.jsx)(t, {
            id: `learningBlock.isotopeAtomicMass.controlsDescription`,
            defaultMessage: `Choose an element. Every active isotope atom, abundance, contribution, and the average atomic mass update together.`,
          }),
          children: (0, S.jsx)(p, {
            inputs: [
              {
                variable: i.formatMessage({
                  id: `learningBlock.isotopeAtomicMass.elementControlLabel`,
                  defaultMessage: `Element`,
                }),
                variableFormat: `text`,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.isotopeAtomicMass.elementControlAriaLabel`,
                  defaultMessage: `Choose an element`,
                }),
                ariaValueText: c,
                min: 0,
                max: h.length - 1,
                step: 1,
                value: s,
                options: k,
                onChange: (e) => {
                  let t = h[Math.round(e)] ?? o.values.element;
                  n(
                    y({ element: t }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
            ],
          }),
        });
      }),
      (Z = ({ analysis: e, ariaLabel: n }) => {
        let i = r();
        return (0, S.jsxs)(`div`, {
          role: `img`,
          "aria-label": n,
          className: `text-token-text-primary flex h-full w-full flex-col justify-center gap-1.5 overflow-hidden p-2`,
          children: [
            (0, S.jsx)(`div`, {
              className: `grid items-start justify-center gap-1 ${W(e.contributions.length)}`,
              children: e.contributions.map((t, n) =>
                (0, S.jsxs)(
                  `div`,
                  {
                    "aria-hidden": `true`,
                    className: `flex min-w-0 flex-col items-center gap-0.5`,
                    children: [
                      (0, S.jsx)(`span`, {
                        className: `h-1 w-full rounded-full`,
                        style: { backgroundColor: P(n) },
                      }),
                      (0, S.jsx)(F, {
                        massNumber: t.massNumber,
                        symbol: e.element.symbol,
                      }),
                      (0, S.jsx)(V, {
                        compact: !0,
                        protonCount: e.element.atomicNumber,
                        neutronCount: t.neutronCount,
                      }),
                      (0, S.jsxs)(`div`, {
                        className: `text-token-text-primary flex gap-1 text-[8px] leading-none font-semibold`,
                        children: [
                          (0, S.jsx)(`span`, {
                            children: `${e.element.atomicNumber}p⁺`,
                          }),
                          (0, S.jsx)(`span`, {
                            children: `${t.neutronCount}n`,
                          }),
                        ],
                      }),
                    ],
                  },
                  t.massNumber,
                ),
              ),
            }),
            (0, S.jsx)(K, { contributions: e.contributions }),
            (0, S.jsx)(`div`, {
              className: `text-center text-xs font-semibold`,
              "aria-hidden": `true`,
              children: (0, S.jsx)(t, {
                id: `learningBlock.isotopeAtomicMass.thumbnailAverage`,
                defaultMessage: `Average {weightedAverage} u`,
                values: { weightedAverage: j(i, e.weightedAverage, 3) },
              }),
            }),
          ],
        });
      }),
      (Q = ({ values: e, presentationMode: n = `standard` }) => {
        "use forget";
        let i = r(),
          a = b(e),
          o = N(i, a.values.element),
          s = J(i, a.contributions, a.element.atomicNumber, a.element.symbol),
          c = i.formatMessage(
            {
              id: `learningBlock.isotopeAtomicMass.visualizationSummary`,
              defaultMessage: `{elementName} has atomic number {atomicNumber}. Its active representative isotopes are {isotopeSummary}. Their mass-times-fraction contributions sum to {weightedAverage} unified atomic mass units, approximately the periodic-table value {periodicTableMass}.`,
            },
            {
              elementName: o,
              atomicNumber: a.element.atomicNumber,
              isotopeSummary: s,
              weightedAverage: j(i, a.weightedAverage, 5),
              periodicTableMass: M(i, a.element.periodicTableMass),
            },
          );
        return n === `thumbnail`
          ? (0, S.jsx)(Z, { analysis: a, ariaLabel: c })
          : (0, S.jsx)(`div`, {
              role: `img`,
              "aria-label": c,
              className: `text-token-text-primary learning-block-wide-safe-spacing flex h-full max-h-[380px] min-h-0 w-full items-center justify-start overflow-hidden p-3 max-sm:overflow-y-auto sm:justify-center sm:p-6`,
              children: (0, S.jsxs)(`div`, {
                className: `flex w-full max-w-[620px] flex-col gap-1.5 sm:gap-2.5`,
                children: [
                  (0, S.jsx)(U, {}),
                  (0, S.jsx)(`div`, {
                    "data-isotope-layout": `atom-cards`,
                    className: `grid w-full gap-1.5 sm:gap-2 ${W(a.contributions.length)}`,
                    children: a.contributions.map((e, t) =>
                      (0, S.jsx)(
                        G,
                        {
                          intl: i,
                          isotope: e,
                          protonCount: a.element.atomicNumber,
                          symbol: a.element.symbol,
                          color: P(t),
                          responsiveCompact: a.contributions.length === 4,
                        },
                        e.massNumber,
                      ),
                    ),
                  }),
                  (0, S.jsxs)(`div`, {
                    className: `flex w-full flex-col gap-1.5`,
                    children: [
                      (0, S.jsx)(`div`, {
                        className: `text-token-text-secondary text-center text-xs`,
                        children: (0, S.jsx)(t, {
                          id: `learningBlock.isotopeAtomicMass.naturalAbundanceLabel`,
                          defaultMessage: `Representative natural abundance`,
                        }),
                      }),
                      (0, S.jsx)(K, { contributions: a.contributions }),
                    ],
                  }),
                  (0, S.jsxs)(`div`, {
                    className: `flex w-full flex-col gap-1.5`,
                    children: [
                      (0, S.jsx)(`div`, {
                        className: `text-token-text-secondary text-center text-xs`,
                        children: (0, S.jsx)(t, {
                          id: `learningBlock.isotopeAtomicMass.contributionLabel`,
                          defaultMessage: `Weighted contribution (isotopic mass × fraction)`,
                        }),
                      }),
                      (0, S.jsx)(q, {
                        intl: i,
                        contributions: a.contributions,
                      }),
                    ],
                  }),
                ],
              }),
            });
      }));
  }))();
}
$();
export {
  Y as IsotopeAtomicMassCaption,
  X as IsotopeAtomicMassControls,
  Q as IsotopeAtomicMassVisualization,
};
//# sourceMappingURL=visualization-b598ec8ee9cd.js.map
