import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  a as i,
  n as a,
  r as o,
  t as s,
} from "./control-panel-8a714d48e044.js";
import { i as c, r as l } from "./format-number-input-b026fe0339b2.js";
import { n as u, r as d, t as f } from "./input-selector-group-55b516b8b3e2.js";
import { n as p, t as m } from "./svg-arrow-110061980a04.js";
import { n as h, t as g } from "./type-402ae30c42ae.js";
var _, v, y, b;
function x() {
  return (x = e(() => {
    (g(),
      (_ = h.parameters.producer_energy),
      (v = h.parameters.transfer_efficiency_percent),
      (y = (e, t, n, r) =>
        Number.isFinite(e) ? Math.min(n, Math.max(t, e)) : r),
      (b = (e) => {
        let t = y(e.producer_energy, _.min, _.max, _.defaultValue),
          n = y(e.transfer_efficiency_percent, v.min, v.max, v.defaultValue),
          r = n / 100,
          i = t * r,
          a = i * r,
          o = a * r,
          s =
            0.68 +
            0.32 *
              ((Math.log10(t) - Math.log10(_.min)) /
                (Math.log10(_.max) - Math.log10(_.min)));
        return {
          producerEnergy: t,
          efficiencyPercent: n,
          energies: [t, i, a, o],
          losses: [t - i, i - a, a - o],
          nextLevelEnergy: o * r,
          tierWidths: [
            100 * s,
            100 * s * Math.sqrt(r),
            100 * s * r,
            100 * s * r * Math.sqrt(r),
          ],
        };
      }));
  }))();
}
var S, C, w, T, E, D, O, k, A, j;
function M() {
  return (M = e(() => {
    ((S = `_scene_10635_1`),
      (C = `_row_10635_14`),
      (w = `_tier_10635_21`),
      (T = `_connector_10635_29`),
      (E = `_flow_10635_36`),
      (D = `_loss_10635_42`),
      (O = `_lossArrow_10635_51`),
      (k = `_label_10635_57`),
      (A = `_legend_10635_62`),
      (j = {
        scene: S,
        row: C,
        tier: w,
        connector: T,
        flow: E,
        loss: D,
        lossArrow: O,
        label: k,
        legend: A,
      }));
  }))();
}
var N, P, F, I, L, R, z;
function B() {
  return (B = e(() => {
    (t(),
      i(),
      d(),
      c(),
      p(),
      x(),
      M(),
      (N = r()),
      (P = [
        `var(--learning-block-color-primary)`,
        `var(--learning-block-color-secondary)`,
        `var(--learning-block-color-companion)`,
        `var(--learning-block-color-fourth)`,
      ]),
      (F = (e, t) => e.formatNumber(t, { maximumFractionDigits: 3 })),
      (I = (e, t) =>
        e.formatNumber(t / 100, {
          style: `percent`,
          maximumFractionDigits: t % 1 == 0 ? 0 : 2,
        })),
      (L = ({ values: e, presentationMode: t }) => {
        let r = n(),
          i = b(e),
          a = [
            r.formatMessage({
              id: `learningBlock.energyPyramid.producers`,
              defaultMessage: `Producers`,
            }),
            r.formatMessage({
              id: `learningBlock.energyPyramid.primary`,
              defaultMessage: `Primary consumers`,
            }),
            r.formatMessage({
              id: `learningBlock.energyPyramid.secondary`,
              defaultMessage: `Secondary consumers`,
            }),
            r.formatMessage({
              id: `learningBlock.energyPyramid.tertiary`,
              defaultMessage: `Tertiary consumers`,
            }),
          ],
          o = r.formatMessage({
            id: `learningBlock.energyPyramid.unavailable`,
            defaultMessage: `unavailable`,
          }),
          s = r.formatMessage(
            {
              id: `learningBlock.energyPyramid.visualAria`,
              defaultMessage: `Energy pyramid. Producers have {producer} energy units, primary consumers {primary}, secondary consumers {secondary}, and tertiary consumers {tertiary}. {efficiency} transfers upward at each step. The amounts unavailable at the three transfers are {producerLoss}, {primaryLoss}, and {secondaryLoss} energy units.`,
            },
            {
              producer: F(r, i.energies[0]),
              primary: F(r, i.energies[1]),
              secondary: F(r, i.energies[2]),
              tertiary: F(r, i.energies[3]),
              efficiency: I(r, i.efficiencyPercent),
              producerLoss: F(r, i.losses[0]),
              primaryLoss: F(r, i.losses[1]),
              secondaryLoss: F(r, i.losses[2]),
            },
          );
        return t === `thumbnail`
          ? (0, N.jsx)(`div`, {
              "aria-label": s,
              className: `text-token-text-primary flex h-full w-full flex-col items-center justify-center gap-1 px-3`,
              role: `img`,
              children: [3, 2, 1, 0].map((e) =>
                (0, N.jsx)(
                  `div`,
                  {
                    className: `h-3 min-w-2 rounded-[1px]`,
                    style: {
                      backgroundColor: P[e],
                      width: `${i.tierWidths[e]}%`,
                      maxWidth: 120,
                    },
                  },
                  e,
                ),
              ),
            })
          : (0, N.jsxs)(`div`, {
              "aria-label": s,
              className: `${j.scene} text-token-text-primary`,
              role: `img`,
              children: [
                [3, 2, 1, 0].map((e, t) =>
                  (0, N.jsxs)(
                    `div`,
                    {
                      children: [
                        (0, N.jsxs)(`div`, {
                          className: j.row,
                          children: [
                            (0, N.jsx)(`div`, {}),
                            (0, N.jsx)(`div`, {
                              className: j.tier,
                              style: {
                                backgroundColor: P[e],
                                width: `${i.tierWidths[e]}%`,
                              },
                            }),
                            (0, N.jsxs)(`div`, {
                              className: j.label,
                              children: [
                                (0, N.jsx)(`div`, {
                                  className: `text-token-text-primary text-xs font-semibold`,
                                  children: a[e],
                                }),
                                (0, N.jsx)(`div`, {
                                  className: `text-token-text-secondary text-xs`,
                                  children: F(r, i.energies[e]),
                                }),
                              ],
                            }),
                          ],
                        }),
                        t < 3
                          ? (0, N.jsxs)(`div`, {
                              className: j.connector,
                              children: [
                                (0, N.jsxs)(`div`, {
                                  className: j.loss,
                                  children: [
                                    (0, N.jsx)(`svg`, {
                                      "aria-hidden": !0,
                                      className: j.lossArrow,
                                      viewBox: `0 0 48 14`,
                                      children: (0, N.jsx)(m, {
                                        anchor: { x: 47, y: 7 },
                                        toward: { x: 0, y: 7 },
                                        size: 1,
                                        minLength: 18 + (3 - e) * 8,
                                        maxLength: 18 + (3 - e) * 8,
                                        strokeWidth: 1.5,
                                        color: `var(--text-secondary)`,
                                      }),
                                    }),
                                    (0, N.jsx)(`span`, {
                                      className: `text-token-text-secondary text-xs`,
                                      children: F(r, i.losses[e - 1]),
                                    }),
                                  ],
                                }),
                                (0, N.jsx)(`svg`, {
                                  "aria-hidden": !0,
                                  className: j.flow,
                                  viewBox: `0 0 44 18`,
                                  children: (0, N.jsx)(m, {
                                    anchor: { x: 22, y: 18 },
                                    toward: { x: 22, y: 0 },
                                    size: 1,
                                    minLength: 14,
                                    maxLength: 17,
                                    strokeWidth: 1.5,
                                    color: `var(--icon-accent)`,
                                  }),
                                }),
                                (0, N.jsx)(`span`, {}),
                              ],
                            })
                          : null,
                      ],
                    },
                    e,
                  ),
                ),
                (0, N.jsxs)(`div`, {
                  className: j.legend,
                  children: [
                    (0, N.jsxs)(`span`, {
                      className: `text-token-text-secondary text-xs`,
                      children: [
                        `↑ `,
                        I(r, i.efficiencyPercent),
                        ` `,
                        r.formatMessage({
                          id: `learningBlock.energyPyramid.transfers`,
                          defaultMessage: `moves up`,
                        }),
                      ],
                    }),
                    (0, N.jsxs)(`span`, {
                      className: `text-token-text-secondary text-xs`,
                      children: [`← `, o],
                    }),
                    (0, N.jsx)(`span`, {
                      className: `text-token-text-secondary text-xs`,
                      children: r.formatMessage({
                        id: `learningBlock.energyPyramid.compressedScale`,
                        defaultMessage: `Compressed tier widths`,
                      }),
                    }),
                  ],
                }),
              ],
            });
      }),
      (R = ({ values: e, setValues: t }) => {
        let r = n(),
          i = b(e),
          a = l(r);
        return (0, N.jsx)(o, {
          screenReaderContent: r.formatMessage({
            id: `learningBlock.energyPyramid.controlHelp`,
            defaultMessage: `Change the producer energy or transfer efficiency to compare the energy that reaches each trophic level.`,
          }),
          children: (0, N.jsx)(f, {
            inputs: [
              u(`producer_energy`, { min: 1e3, max: 1e5, step: 1e3 }, e, t, {
                value: i.producerEnergy,
                ...a,
                variable: r.formatMessage({
                  id: `learningBlock.energyPyramid.producerControl`,
                  defaultMessage: `Producer energy`,
                }),
                variableFormat: `text`,
                ariaLabel: r.formatMessage({
                  id: `learningBlock.energyPyramid.producerAria`,
                  defaultMessage: `Producer starting energy`,
                }),
                ariaValueText: F(r, i.producerEnergy),
              }),
              u(
                `transfer_efficiency_percent`,
                { min: 5, max: 20, step: 0.5 },
                e,
                t,
                {
                  value: i.efficiencyPercent,
                  unit: `%`,
                  ...a,
                  variable: r.formatMessage({
                    id: `learningBlock.energyPyramid.efficiencyControl`,
                    defaultMessage: `Transfer`,
                  }),
                  variableFormat: `text`,
                  ariaLabel: r.formatMessage({
                    id: `learningBlock.energyPyramid.efficiencyAria`,
                    defaultMessage: `Trophic transfer efficiency`,
                  }),
                  ariaValueText: I(r, i.efficiencyPercent),
                },
              ),
            ],
          }),
        });
      }),
      (z = ({ values: e }) => {
        let t = n(),
          r = b(e);
        return (0, N.jsx)(s, {
          children: (0, N.jsx)(a, {
            content: t.formatMessage(
              {
                id: `learningBlock.energyPyramid.caption`,
                defaultMessage: `Next level: {nextCount, plural, one {{next} unit} other {{next} units}}; the rest is used, released as heat, uneaten, or waste`,
              },
              { next: F(t, r.nextLevelEnergy), nextCount: r.nextLevelEnergy },
            ),
          }),
        });
      }));
  }))();
}
B();
export { z as Caption, R as Controls, L as Visualization };
//# sourceMappingURL=visualization-6c3bd84c6039.js.map
