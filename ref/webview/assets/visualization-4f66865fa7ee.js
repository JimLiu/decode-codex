import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Nin as n,
  Oin as r,
  Rin as i,
  cfn as a,
  eln as o,
} from "./app-shared-122c56612a72.js";
import { n as s, t as c } from "./visualization-animations-af8398eaaec2.js";
import { n as l, s as u } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as ee,
  n as te,
  r as ne,
  t as re,
} from "./control-panel-8a714d48e044.js";
import { n as ie, t as ae } from "./learning-block-katex-c3eca68090f3.js";
import { o as oe, t as se } from "./input-selector-0899bf1ff342.js";
import { n as d, t as ce } from "./type-892c2b1ba446.js";
var f, p, le, ue, m, h, g, _, v, de, y, b, x, S, fe, C, w, T, E, D, O;
function pe() {
  return (pe = e(() => {
    (ce(),
      (f = {
        sodium: { key: `sodium`, kind: `cation`, symbol: `Na`, charge: 1 },
        potassium: { key: `potassium`, kind: `cation`, symbol: `K`, charge: 1 },
        silver: { key: `silver`, kind: `cation`, symbol: `Ag`, charge: 1 },
        magnesium: {
          key: `magnesium`,
          kind: `cation`,
          symbol: `Mg`,
          charge: 2,
        },
        calcium: { key: `calcium`, kind: `cation`, symbol: `Ca`, charge: 2 },
        zinc: { key: `zinc`, kind: `cation`, symbol: `Zn`, charge: 2 },
        barium: { key: `barium`, kind: `cation`, symbol: `Ba`, charge: 2 },
        aluminum: { key: `aluminum`, kind: `cation`, symbol: `Al`, charge: 3 },
        iron_iii: { key: `iron_iii`, kind: `cation`, symbol: `Fe`, charge: 3 },
      }),
      (p = {
        chloride: { key: `chloride`, kind: `anion`, symbol: `Cl`, charge: -1 },
        fluoride: { key: `fluoride`, kind: `anion`, symbol: `F`, charge: -1 },
        bromide: { key: `bromide`, kind: `anion`, symbol: `Br`, charge: -1 },
        oxide: { key: `oxide`, kind: `anion`, symbol: `O`, charge: -2 },
        sulfide: { key: `sulfide`, kind: `anion`, symbol: `S`, charge: -2 },
        nitride: { key: `nitride`, kind: `anion`, symbol: `N`, charge: -3 },
        phosphide: { key: `phosphide`, kind: `anion`, symbol: `P`, charge: -3 },
      }),
      (le = d.parameters.cation.allowedValues),
      (ue = d.parameters.anion.allowedValues),
      (m = d.parameters.cation.defaultValue),
      (h = d.parameters.anion.defaultValue),
      (g = new Set(le)),
      (_ = new Set(ue)),
      (v = { 1: f.sodium, 2: f.magnesium, 3: f.aluminum }),
      (de = { 1: p.chloride, 2: p.oxide, 3: p.nitride }),
      (y = (e) =>
        typeof e == `string` &&
        g.has(e) &&
        Object.prototype.hasOwnProperty.call(f, e)),
      (b = (e) =>
        typeof e == `string` &&
        _.has(e) &&
        Object.prototype.hasOwnProperty.call(p, e)),
      (x = (e, t) => {
        if (!Number.isFinite(e)) return t;
        let n = Math.round(Number(e));
        return n >= 1 && n <= 3 ? n : t;
      }),
      (S = (e, t) => {
        let n = e === `cation` ? v : de,
          r = e === `cation` ? f[y(t) ? t : m] : p[b(t) ? t : h];
        return [1, 2, 3].map((e) => (Math.abs(r.charge) === e ? r : n[e]));
      }),
      (fe = (e = {}) => {
        let t = y(e.cation) ? e.cation : m,
          n = b(e.anion) ? e.anion : h;
        return {
          cation: t,
          anion: n,
          selectedCationCharge: x(e.selectedCationCharge, f[t].charge),
          selectedAnionCharge: x(e.selectedAnionCharge, Math.abs(p[n].charge)),
        };
      }),
      (C = (e) => fe(e)),
      (w = (e, t) => (t === 0 ? Math.abs(e) : w(t, e % t))),
      (T = (e) =>
        e === 1
          ? ``
          : String(e).replace(/[0-9]/g, (e) => `₀₁₂₃₄₅₆₇₈₉`[Number(e)])),
      (E = (e) => (e === 1 ? `` : `_{${e}}`)),
      (D = (e) => {
        let t = Math.abs(e.charge),
          n = e.charge > 0 ? `+` : `-`,
          r = t === 1 ? n : `${t}${n}`;
        return `\\mathrm{${e.symbol}}^{${r}}`;
      }),
      (O = (e) => {
        let t = C(e),
          n = S(`cation`, t.cation),
          r = S(`anion`, t.anion),
          i = n[t.selectedCationCharge - 1] ?? n[0],
          a = r[t.selectedAnionCharge - 1] ?? r[0],
          o = Math.abs(i.charge),
          s = Math.abs(a.charge),
          c = w(o, s),
          l = s / c,
          u = o / c;
        return {
          values: t,
          cationOptions: n,
          anionOptions: r,
          cation: i,
          anion: a,
          cationCount: l,
          anionCount: u,
          positiveTotal: l * o,
          negativeTotal: -(u * s),
          formula: `${i.symbol}${T(l)}${a.symbol}${T(u)}`,
          formulaLatex: `\\mathrm{${i.symbol}}${E(l)}\\mathrm{${a.symbol}}${E(u)}`,
        };
      }));
  }))();
}
var k,
  A,
  me,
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
  he,
  ge,
  _e,
  U,
  W,
  G,
  K,
  q,
  ve,
  J,
  ye,
  be,
  Y,
  X,
  Z,
  xe,
  Q,
  Se,
  $,
  Ce,
  we,
  Te,
  Ee;
function De() {
  return (De = e(() => {
    (u(),
      (k = a()),
      r(),
      ee(),
      oe(),
      ie(),
      s(),
      pe(),
      (A = o()),
      (me = 416),
      (j = 40),
      (M = 152),
      (N = 112),
      (P = 304),
      (F = 96),
      (I = 160),
      (L = 24),
      (R = 54),
      (z = 160),
      (B = 100),
      (V = 14),
      (H = 20),
      (he = 40),
      (ge = 120),
      (_e = 48),
      (U = `var(--learning-block-color-primary)`),
      (W = `var(--learning-block-color-companion)`),
      (G = `var(--text-primary, #0d0d0d)`),
      (K = `var(--text-secondary, #5d5d5d)`),
      (q = `var(--learning-block-visualization-surface, var(--bg-primary, #ffffff))`),
      (ve = t({
        sodium: {
          id: `learningBlock.ionicFormulas.ionName.sodium`,
          defaultMessage: `sodium`,
        },
        potassium: {
          id: `learningBlock.ionicFormulas.ionName.potassium`,
          defaultMessage: `potassium`,
        },
        silver: {
          id: `learningBlock.ionicFormulas.ionName.silver`,
          defaultMessage: `silver`,
        },
        magnesium: {
          id: `learningBlock.ionicFormulas.ionName.magnesium`,
          defaultMessage: `magnesium`,
        },
        calcium: {
          id: `learningBlock.ionicFormulas.ionName.calcium`,
          defaultMessage: `calcium`,
        },
        zinc: {
          id: `learningBlock.ionicFormulas.ionName.zinc`,
          defaultMessage: `zinc`,
        },
        barium: {
          id: `learningBlock.ionicFormulas.ionName.barium`,
          defaultMessage: `barium`,
        },
        aluminum: {
          id: `learningBlock.ionicFormulas.ionName.aluminum`,
          defaultMessage: `aluminum`,
        },
        iron_iii: {
          id: `learningBlock.ionicFormulas.ionName.ironIII`,
          defaultMessage: `iron(III)`,
        },
        chloride: {
          id: `learningBlock.ionicFormulas.ionName.chloride`,
          defaultMessage: `chloride`,
        },
        fluoride: {
          id: `learningBlock.ionicFormulas.ionName.fluoride`,
          defaultMessage: `fluoride`,
        },
        bromide: {
          id: `learningBlock.ionicFormulas.ionName.bromide`,
          defaultMessage: `bromide`,
        },
        oxide: {
          id: `learningBlock.ionicFormulas.ionName.oxide`,
          defaultMessage: `oxide`,
        },
        sulfide: {
          id: `learningBlock.ionicFormulas.ionName.sulfide`,
          defaultMessage: `sulfide`,
        },
        nitride: {
          id: `learningBlock.ionicFormulas.ionName.nitride`,
          defaultMessage: `nitride`,
        },
        phosphide: {
          id: `learningBlock.ionicFormulas.ionName.phosphide`,
          defaultMessage: `phosphide`,
        },
      })),
      (J = (e, t) => e.formatMessage(ve[t.key])),
      (ye = (e, t) =>
        t.charge > 0
          ? e.formatMessage(
              {
                id: `learningBlock.ionicFormulas.positiveCharge`,
                defaultMessage: `positive {magnitude}`,
              },
              { magnitude: Math.abs(t.charge) },
            )
          : e.formatMessage(
              {
                id: `learningBlock.ionicFormulas.negativeCharge`,
                defaultMessage: `negative {magnitude}`,
              },
              { magnitude: Math.abs(t.charge) },
            )),
      (be = (e, t) =>
        e.formatMessage(
          {
            id: `learningBlock.ionicFormulas.ionOption`,
            defaultMessage: `{name} ion, {symbol}, charge {charge}`,
          },
          { name: J(e, t), symbol: t.symbol, charge: ye(e, t) },
        )),
      (Y = (e) => (e < 0 ? `−${Math.abs(e)}` : `+${e}`)),
      (X = (e, t) =>
        t.map((t) => ({
          value: Math.abs(t.charge),
          label: D(t),
          ariaLabel: be(e, t),
        }))),
      (Z = ({ ion: e }) => {
        let t = Math.abs(e.charge),
          n = e.charge > 0 ? `+` : `−`,
          r = e.kind === `cation` ? U : W,
          i = t === 1 ? n : `${t}${n}`;
        return (0, A.jsxs)(`span`, {
          className: `inline-flex items-start gap-1 text-xs leading-none font-semibold`,
          style: { color: G },
          children: [
            (0, A.jsx)(`span`, { children: e.symbol }),
            (0, A.jsx)(`span`, {
              className: `-mt-1 text-xs leading-none font-semibold`,
              style: { color: r },
              children: i,
            }),
          ],
        });
      }),
      (xe = ({ ion: e, x: t, y: n }) => {
        let r = e.kind === `cation` ? U : W;
        return (0, A.jsxs)(`g`, {
          children: [
            (0, A.jsx)(`circle`, { cx: t, cy: n, r: L, fill: r }),
            (0, A.jsx)(`circle`, {
              cx: t,
              cy: n,
              r: 22,
              fill: `color-mix(in srgb, ${r} 15%, ${q})`,
            }),
            (0, A.jsx)(`foreignObject`, {
              x: t - L,
              y: n - L,
              width: 48,
              height: 48,
              children: (0, A.jsx)(`div`, {
                className: `flex h-full w-full items-center justify-center`,
                children: (0, A.jsx)(Z, { ion: e }),
              }),
            }),
          ],
        });
      }),
      (Q = ({ centerX: e, count: t, ion: n }) => {
        let r = e - ((t - 1) * R) / 2;
        return (0, A.jsx)(A.Fragment, {
          children: Array.from({ length: t }, (e, t) =>
            (0, A.jsx)(xe, { ion: n, x: r + t * R, y: F }, `${n.key}-${t}`),
          ),
        });
      }),
      (Se = ({ ion: e, x: t, y: n }) => {
        let r = e.kind === `cation` ? U : W;
        return (0, A.jsxs)(`g`, {
          children: [
            (0, A.jsx)(`circle`, { cx: t, cy: n, r: V, fill: r }),
            (0, A.jsx)(`circle`, {
              cx: t,
              cy: n,
              r: 12,
              fill: `color-mix(in srgb, ${r} 15%, ${q})`,
            }),
            (0, A.jsx)(`foreignObject`, {
              x: t - V,
              y: n - V,
              width: 28,
              height: 28,
              children: (0, A.jsx)(`div`, {
                className: `flex h-full w-full items-center justify-center text-[10px] leading-none font-semibold`,
                style: { color: G },
                children: (0, A.jsx)(ae, { latex: D(e) }),
              }),
            }),
          ],
        });
      }),
      ($ = ({ centerX: e, count: t, ion: n }) => {
        let r = e - ((t - 1) * H) / 2;
        return (0, A.jsx)(A.Fragment, {
          children: Array.from({ length: t }, (e, t) =>
            (0, A.jsx)(
              Se,
              { ion: n, x: r + t * H, y: _e },
              `${n.key}-thumbnail-large-${t}`,
            ),
          ),
        });
      }),
      (Ce = () =>
        (0, A.jsxs)(`g`, {
          "aria-hidden": !0,
          children: [
            (0, A.jsx)(`rect`, {
              x: 16,
              y: 64,
              width: 128,
              height: 4,
              rx: 2,
              fill: K,
            }),
            (0, A.jsx)(`path`, { d: `M80 68L66 92H94Z`, fill: K }),
          ],
        })),
      (we = ({ values: e }) => {
        "use forget";
        let t = i(),
          r = (0, k.useDeferredValue)(e),
          a = O(r);
        return (0, A.jsx)(re, {
          children: (0, A.jsx)(te, {
            children: (0, A.jsx)(n, {
              id: `learningBlock.ionicFormulas.stateCaption`,
              defaultMessage: `{cationCount, plural, one {# {cationName} ion} other {# {cationName} ions}} and {anionCount, plural, one {# {anionName} ion} other {# {anionName} ions}} balance to form {formula}.`,
              values: {
                cationCount: a.cationCount,
                cationName: J(t, a.cation),
                anionCount: a.anionCount,
                anionName: J(t, a.anion),
                formula: a.formula,
              },
            }),
          }),
        });
      }),
      (Te = ({ values: e, setValues: t }) => {
        "use forget";
        let n = i(),
          r = O(e),
          a = n.formatMessage({
            id: `learningBlock.ionicFormulas.cation`,
            defaultMessage: `Cation`,
          }),
          o = n.formatMessage({
            id: `learningBlock.ionicFormulas.anion`,
            defaultMessage: `Anion`,
          }),
          s = (e, n) => {
            (0, k.startTransition)(() => {
              t(
                { ...r.values, [e]: n },
                l.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              );
            });
          };
        return (0, A.jsx)(ne, {
          children: (0, A.jsxs)(`div`, {
            className: `mt-auto grid min-h-fit min-w-0 gap-y-3`,
            children: [
              (0, A.jsxs)(`div`, {
                className: `grid min-w-0 gap-y-1`,
                children: [
                  (0, A.jsx)(`div`, {
                    "data-ionic-selector-label": !0,
                    children: a,
                  }),
                  (0, A.jsx)(se, {
                    ariaLabel: n.formatMessage({
                      id: `learningBlock.ionicFormulas.cationSelector`,
                      defaultMessage: `Choose a cation`,
                    }),
                    min: 1,
                    max: 3,
                    step: 1,
                    value: r.values.selectedCationCharge,
                    options: X(n, r.cationOptions),
                    optionLabelFormat: `katex`,
                    onChange: (e) => s(`selectedCationCharge`, e),
                  }),
                ],
              }),
              (0, A.jsxs)(`div`, {
                className: `grid min-w-0 gap-y-1`,
                children: [
                  (0, A.jsx)(`div`, {
                    "data-ionic-selector-label": !0,
                    children: o,
                  }),
                  (0, A.jsx)(se, {
                    ariaLabel: n.formatMessage({
                      id: `learningBlock.ionicFormulas.anionSelector`,
                      defaultMessage: `Choose an anion`,
                    }),
                    min: 1,
                    max: 3,
                    step: 1,
                    value: r.values.selectedAnionCharge,
                    options: X(n, r.anionOptions),
                    optionLabelFormat: `katex`,
                    onChange: (e) => s(`selectedAnionCharge`, e),
                  }),
                ],
              }),
            ],
          }),
        });
      }),
      (Ee = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = i(),
          r = O(e),
          a = t === `thumbnail`,
          o = n.formatMessage(
            {
              id: `learningBlock.ionicFormulas.visualizationDescription`,
              defaultMessage: `{cationCount, plural, one {# {cationName} ion} other {# {cationName} ions}} and {anionCount, plural, one {# {anionName} ion} other {# {anionName} ions}} form {formula}. Positive charge {positiveTotal} and negative charge {negativeTotal} balance to a net charge of zero.`,
            },
            {
              cationCount: r.cationCount,
              cationName: J(n, r.cation),
              anionCount: r.anionCount,
              anionName: J(n, r.anion),
              formula: r.formula,
              positiveTotal: `+${r.positiveTotal}`,
              negativeTotal: r.negativeTotal,
            },
          );
        return a
          ? (0, A.jsxs)(`svg`, {
              "aria-label": o,
              className: `h-full w-full`,
              role: `img`,
              viewBox: `0 0 ${z} ${B}`,
              children: [
                (0, A.jsx)(Ce, {}),
                (0, A.jsx)($, {
                  centerX: he,
                  count: r.cationCount,
                  ion: r.cation,
                }),
                (0, A.jsx)($, {
                  centerX: ge,
                  count: r.anionCount,
                  ion: r.anion,
                }),
              ],
            })
          : (0, A.jsx)(`svg`, {
              "aria-label": o,
              className: `learning-block-wide-safe-bottom h-auto w-full`,
              role: `img`,
              viewBox: `0 ${j} ${me} ${M}`,
              children: (0, A.jsxs)(
                `g`,
                {
                  children: [
                    (0, A.jsx)(c, {
                      attributeName: `opacity`,
                      dur: `180ms`,
                      from: `0.35`,
                      to: `1`,
                    }),
                    (0, A.jsx)(Q, {
                      centerX: N,
                      count: r.cationCount,
                      ion: r.cation,
                    }),
                    (0, A.jsx)(Q, {
                      centerX: P,
                      count: r.anionCount,
                      ion: r.anion,
                    }),
                    (0, A.jsxs)(`text`, {
                      className: `text-xs font-semibold`,
                      x: N,
                      y: I,
                      fill: K,
                      textAnchor: `middle`,
                      children: [
                        r.cationCount,
                        ` × `,
                        Y(r.cation.charge),
                        ` `,
                        `= `,
                        Y(r.positiveTotal),
                      ],
                    }),
                    (0, A.jsxs)(`text`, {
                      className: `text-xs font-semibold`,
                      x: P,
                      y: I,
                      fill: K,
                      textAnchor: `middle`,
                      children: [
                        r.anionCount,
                        ` × `,
                        Y(r.anion.charge),
                        ` =`,
                        ` `,
                        Y(r.negativeTotal),
                      ],
                    }),
                  ],
                },
                r.formula,
              ),
            });
      }));
  }))();
}
De();
export {
  we as IonicFormulasCaption,
  Te as IonicFormulasControls,
  Ee as IonicFormulasVisualization,
};
//# sourceMappingURL=visualization-4f66865fa7ee.js.map
