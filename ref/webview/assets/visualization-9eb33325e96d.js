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
import { i as d, o as f } from "./format-number-input-b026fe0339b2.js";
import { o as p, r as m } from "./input-selector-0899bf1ff342.js";
import { r as h, t as g } from "./input-selector-group-55b516b8b3e2.js";
import {
  a as _,
  n as v,
  t as y,
} from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  n as b,
  t as x,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import { n as S, t as C } from "./escape-latex-text-77b4ee5f398b.js";
import {
  a as w,
  c as T,
  l as E,
  n as D,
  o as O,
  r as k,
  s as A,
  t as j,
} from "./model-d7a1e636d00a.js";
var M, N, P, F, I, L, R, z, B, V, H, U, W, G, K, q, J, Y;
function X() {
  return (X = e(() => {
    (d(),
      o(),
      n(),
      s(),
      p(),
      h(),
      S(),
      _(),
      b(),
      A(),
      (M = i()),
      (N = `var(--learning-block-color-primary)`),
      (P = `var(--learning-block-color-companion)`),
      (F = `var(--learning-block-accent)`),
      (I = `var(--text-tertiary)`),
      (L = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (R = 4.8),
      (z = 100),
      (B = Array.from({ length: 101 }, (e, t) => {
        let n = (t / z) * R;
        return { x: n, y: T(n) };
      })),
      (V = Array.from({ length: 101 }, (e, t) => {
        let n = (t / z) * R;
        return { x: n, y: O(n) };
      })),
      (H = (e, t) =>
        e.formatNumber(t, { maximumFractionDigits: 2, useGrouping: !1 })),
      (U = (e, t) =>
        t >= 1e9
          ? e.formatMessage(
              {
                id: `learningBlock.radiometricDating.billionYears`,
                defaultMessage: `{value} billion years`,
              },
              {
                value: e.formatNumber(t / 1e9, {
                  maximumFractionDigits: 2,
                  useGrouping: !1,
                }),
              },
            )
          : e.formatMessage(
              {
                id: `learningBlock.radiometricDating.years`,
                defaultMessage: `{valueCount, plural, one {{value} year} other {{value} years}}`,
              },
              {
                value: e.formatNumber(t, { maximumFractionDigits: 0 }),
                valueCount: t,
              },
            )),
      (W = (e, t) =>
        t >= 1e9
          ? `${C(e.formatNumber(t / 1e9, { maximumFractionDigits: 2, useGrouping: !1 }))}\\,\\mathrm{Gyr}`
          : `${C(e.formatNumber(t, { maximumFractionDigits: 0 }))}\\,\\mathrm{yr}`),
      (G = (e, t, n) => {
        if (t === 0) return `0`;
        let r = n >= 1e9,
          i = r ? 1e9 : 1e3,
          a = r ? `Gyr` : `kyr`;
        return `${e.formatNumber(t / i, { maximumFractionDigits: 2, useGrouping: !1 })} ${a}`;
      }),
      (K = (e, t) =>
        t === `carbon-14-to-nitrogen-14`
          ? {
              option: e.formatMessage({
                id: `learningBlock.radiometricDating.clock.carbon`,
                defaultMessage: `C-14 · radiocarbon`,
              }),
              material: e.formatMessage({
                id: `learningBlock.radiometricDating.material.carbon`,
                defaultMessage: `Once-living material`,
              }),
              converted: e.formatMessage({
                id: `learningBlock.radiometricDating.converted.carbon`,
                defaultMessage: `decayed C-14`,
              }),
              context: e.formatMessage({
                id: `learningBlock.radiometricDating.context.carbon`,
                defaultMessage: `C-14 remaining; N-14 escapes`,
              }),
              icon: `●`,
            }
          : t === `potassium-40-to-argon-40`
            ? {
                option: e.formatMessage({
                  id: `learningBlock.radiometricDating.clock.potassium`,
                  defaultMessage: `K-40 → Ca-40 + Ar-40`,
                }),
                material: e.formatMessage({
                  id: `learningBlock.radiometricDating.material.potassium`,
                  defaultMessage: `Volcanic minerals`,
                }),
                converted: e.formatMessage({
                  id: `learningBlock.radiometricDating.converted.potassium`,
                  defaultMessage: `total daughters`,
                }),
                context: `K-40 → Ca-40 + Ar-40`,
                icon: `▲`,
              }
            : {
                option: e.formatMessage({
                  id: `learningBlock.radiometricDating.clock.uranium`,
                  defaultMessage: `U-238 → Pb-206`,
                }),
                material: e.formatMessage({
                  id: `learningBlock.radiometricDating.material.uranium`,
                  defaultMessage: `Ancient zircon`,
                }),
                converted: `Pb-206`,
                context: `U-238 → Pb-206`,
                icon: `◆`,
              }),
      (q = ({ values: e }) => {
        let t = r(),
          n = w(e),
          i = C(
            t.formatMessage({
              id: `learningBlock.radiometricDating.ageLabel`,
              defaultMessage: `Age`,
            }),
          ),
          a = W(t, n.halfLifeYears),
          o = W(t, n.ageYears),
          s = `\\text{${i}}=${n.elapsedHalfLives}\\times ${a}=${o}`;
        return (0, M.jsx)(u, {
          reserveLines: 1,
          children: (0, M.jsx)(c, { content: s, format: `katex` }),
        });
      }),
      (J = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = w(e),
          s = k.indexOf(o.isotope_system),
          c = m(k.map((e, t) => ({ value: t, label: K(i, e).option }))),
          u = i.formatMessage({
            id: `learningBlock.radiometricDating.compositionLabel`,
            defaultMessage: `Mix`,
          }),
          d = i.formatMessage({
            id: `learningBlock.radiometricDating.compositionControl`,
            defaultMessage: `Parent remaining and converted composition`,
          }),
          p = i.formatMessage(
            {
              id: `learningBlock.radiometricDating.compositionValue`,
              defaultMessage: `{parentPercentCount, plural, one {{parentPercent} percent} other {{parentPercent} percent}} parent remaining, {convertedPercentCount, plural, one {{convertedPercent} percent} other {{convertedPercent} percent}} converted; {halfLives, plural, one {# elapsed half-life} other {# elapsed half-lives}}`,
            },
            {
              parentPercentCount: f(o.parentPercent, {
                maximumFractionDigits: 2,
              }),
              convertedPercentCount: f(o.daughterPercent, {
                maximumFractionDigits: 2,
              }),
              parentPercent: H(i, o.parentPercent),
              convertedPercent: H(i, o.daughterPercent),
              halfLives: o.elapsedHalfLives,
            },
          ),
          h = i.formatMessage({
            id: `learningBlock.radiometricDating.isotopeControl`,
            defaultMessage: `Radiometric clock`,
          });
        return (0, M.jsx)(l, {
          screenReaderContent: (0, M.jsx)(t, {
            id: `learningBlock.radiometricDating.controlsDescription`,
            defaultMessage: `Choose a parent-remaining and converted composition, then choose the radiometric clock. The highlighted abundances, elapsed half-lives, time scale, material, and inferred age update together.`,
          }),
          children: (0, M.jsx)(g, {
            inputs: [
              {
                variable: u,
                min: D.min,
                max: D.max,
                step: D.step,
                value: o.elapsedHalfLives,
                sliderStyle: `stepped`,
                showValueInput: !1,
                ariaLabel: d,
                ariaValueText: p,
                onChange: (e) =>
                  n(
                    (t) => E({ ...t, elapsedHalfLives: e }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                min: 0,
                max: c.length - 1,
                step: 1,
                value: s,
                options: c,
                ariaLabel: h,
                onChange: (e) =>
                  n(
                    (t) =>
                      E({
                        ...t,
                        isotope_system: k[Math.round(e)] ?? o.isotope_system,
                      }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (Y = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = w(e),
          a = K(n, i.isotope_system),
          o = t === `thumbnail`,
          s =
            i.elapsedHalfLives >= 3
              ? `left`
              : i.elapsedHalfLives === 1
                ? void 0
                : `right`,
          c = n.formatMessage(
            {
              id: `learningBlock.radiometricDating.parentPoint`,
              defaultMessage: `{percent}% {parent}`,
            },
            { percent: H(n, i.parentPercent), parent: i.parentSymbol },
          ),
          l = n.formatMessage(
            {
              id: `learningBlock.radiometricDating.convertedPoint`,
              defaultMessage: `{percent}% {converted}`,
            },
            { percent: H(n, i.daughterPercent), converted: a.converted },
          ),
          u = [
            {
              x: i.elapsedHalfLives,
              y: i.parentPercent,
              label: o ? void 0 : c,
              labelPosition: i.elapsedHalfLives === 1 ? `below` : s,
              labelStyle: `active_pill`,
              labelPillColorOverride: {
                fill: N,
                stroke: L,
                text: `var(--learning-block-tooltip-text)`,
              },
              active: !0,
              appearance: {
                fill: N,
                stroke: L,
                strokeWidth: 2,
                radius: o ? 5.2 : 5,
              },
            },
            {
              x: i.elapsedHalfLives,
              y: i.daughterPercent,
              label: o ? void 0 : l,
              labelPosition: i.elapsedHalfLives === 1 ? `above` : s,
              labelStyle: `active_pill`,
              labelPillColorOverride: {
                fill: P,
                stroke: L,
                text: `var(--text-primary)`,
              },
              active: !0,
              appearance: {
                fill: P,
                stroke: L,
                strokeWidth: 2,
                radius: o ? 5.2 : 5,
              },
            },
          ],
          d = j.map((e) => {
            let t = e.elapsedHalfLives === i.elapsedHalfLives;
            return {
              from: { x: e.elapsedHalfLives, y: 0 },
              to: { x: e.elapsedHalfLives, y: 100 },
              kind: `guide`,
              stroke: t ? F : I,
              strokeWidth: t ? 1.7 : 1,
              strokeDasharray: t ? `5 4` : `3 5`,
              opacity: t ? 0.9 : o ? 0 : 0.22,
            };
          }),
          p = [
            {
              from: { x: 0, y: i.parentPercent },
              to: { x: i.elapsedHalfLives, y: i.parentPercent },
              kind: `guide`,
              stroke: N,
              strokeWidth: 1.5,
              strokeDasharray: `5 4`,
              opacity: 0.85,
            },
            {
              from: { x: 0, y: i.daughterPercent },
              to: { x: i.elapsedHalfLives, y: i.daughterPercent },
              kind: `guide`,
              stroke: P,
              strokeWidth: 1.5,
              strokeDasharray: `5 4`,
              opacity: 0.85,
            },
          ],
          m = i.isBeyondTerrestrialRange
            ? n.formatMessage({
                id: `learningBlock.radiometricDating.beyondEarth`,
                defaultMessage: `Hypothetical: beyond ages of Earth rocks`,
              })
            : void 0,
          h = n.formatMessage(
            {
              id: `learningBlock.radiometricDating.visualization`,
              defaultMessage: `Radiometric decay chart for {clock}. At {halfLives, plural, one {# elapsed half-life} other {# elapsed half-lives}}, {parentPercentCount, plural, one {{parentPercent} percent} other {{parentPercent} percent}} {parent} remains and {convertedPercentCount, plural, one {{convertedPercent} percent} other {{convertedPercent} percent}} is {converted}. The selected clock has a half-life of {halfLife}, so the inferred age is {age}. {context}. {rangeNote}`,
            },
            {
              parentPercentCount: f(i.parentPercent, {
                maximumFractionDigits: 2,
              }),
              convertedPercentCount: f(i.daughterPercent, {
                maximumFractionDigits: 2,
              }),
              clock: a.option,
              halfLives: i.elapsedHalfLives,
              parentPercent: H(n, i.parentPercent),
              parent: i.parentSymbol,
              convertedPercent: H(n, i.daughterPercent),
              converted: a.converted,
              halfLife: U(n, i.halfLifeYears),
              age: U(n, i.ageYears),
              context: a.context,
              rangeNote: m ?? ``,
            },
          );
        return (0, M.jsxs)(`div`, {
          className: `text-token-text-primary w-full`,
          "data-radiometric-dating-visualization": !0,
          "data-learning-block-wide-width": `full`,
          children: [
            (0, M.jsx)(y, {
              ...x(t),
              viewport: {
                mode: `bounds`,
                bounds: { xMin: 0, xMax: 4.8, yMin: 0, yMax: o ? 105 : 116 },
                equalScale: !1,
                paddingUnits: 0,
                refreshOnDataChange: !1,
              },
              series: [
                {
                  id: `radiometric-parent`,
                  kind: `polyline`,
                  points: B,
                  stroke: N,
                  strokeWidth: o ? 4 : 2.8,
                },
                {
                  id: `radiometric-converted`,
                  kind: `polyline`,
                  points: V,
                  stroke: P,
                  strokeWidth: o ? 4 : 2.8,
                },
                {
                  id: `radiometric-parent-milestones`,
                  kind: `point-collection`,
                  points: j.map((e) => ({
                    x: e.elapsedHalfLives,
                    y: e.parentPercent,
                  })),
                  stroke: N,
                  fill: N,
                  radius: o ? 2.8 : 3.2,
                },
                {
                  id: `radiometric-converted-milestones`,
                  kind: `point-collection`,
                  points: j.map((e) => ({
                    x: e.elapsedHalfLives,
                    y: e.daughterPercent,
                  })),
                  stroke: P,
                  fill: P,
                  radius: o ? 2.8 : 3.2,
                },
              ],
              segments: [...d, ...p],
              points: u,
              ariaLabel: h,
              showCoordinateTooltip: !1,
              xAxisLabel: o
                ? void 0
                : n.formatMessage({
                    id: `learningBlock.radiometricDating.xAxis`,
                    defaultMessage: `Elapsed half-lives (n)`,
                  }),
              yAxisLabel: o
                ? void 0
                : n.formatMessage({
                    id: `learningBlock.radiometricDating.yAxis`,
                    defaultMessage: `Abundance (%)`,
                  }),
            }),
            !o &&
              (0, M.jsxs)(v, {
                children: [
                  (0, M.jsxs)(`div`, {
                    className: `flex items-center justify-between gap-x-3 text-xs`,
                    children: [
                      (0, M.jsxs)(`span`, {
                        className: `text-token-text-primary flex min-w-0 items-center gap-1.5 font-semibold`,
                        children: [
                          (0, M.jsx)(`span`, {
                            "aria-hidden": !0,
                            children: a.icon,
                          }),
                          (0, M.jsx)(`span`, { children: a.material }),
                        ],
                      }),
                      (0, M.jsxs)(`span`, {
                        className: `text-token-text-secondary whitespace-nowrap`,
                        children: [
                          `t½ =`,
                          ` `,
                          G(n, i.halfLifeYears, i.halfLifeYears),
                        ],
                      }),
                    ],
                  }),
                  (0, M.jsx)(`div`, {
                    className: `text-token-text-secondary mt-1 text-xs`,
                    children: a.context,
                  }),
                  (0, M.jsx)(`div`, {
                    className: `mt-2 grid grid-cols-4 gap-1`,
                    children: Array.from({ length: 4 }, (e, t) =>
                      (0, M.jsx)(
                        `span`,
                        {
                          className: `h-1.5 rounded-full`,
                          style: {
                            backgroundColor:
                              t < i.elapsedHalfLives
                                ? F
                                : `var(--border-light)`,
                          },
                        },
                        t,
                      ),
                    ),
                  }),
                  (0, M.jsx)(`div`, {
                    className: `text-token-text-secondary mt-1 flex items-center justify-between gap-1 text-xs`,
                    children: j.map((e) =>
                      (0, M.jsx)(
                        `span`,
                        {
                          children: G(
                            n,
                            e.elapsedHalfLives * i.halfLifeYears,
                            i.halfLifeYears,
                          ),
                        },
                        e.elapsedHalfLives,
                      ),
                    ),
                  }),
                  m &&
                    (0, M.jsx)(`div`, {
                      className: `text-token-text-secondary mt-1 text-xs font-semibold`,
                      children: m,
                    }),
                ],
              }),
          ],
        });
      }));
  }))();
}
X();
export {
  q as RadiometricDatingCaption,
  J as RadiometricDatingControls,
  Y as RadiometricDatingVisualization,
};
//# sourceMappingURL=visualization-9eb33325e96d.js.map
