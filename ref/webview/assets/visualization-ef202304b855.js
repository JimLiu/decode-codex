import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { a, n as o, r as s, t as c } from "./control-panel-8a714d48e044.js";
import { o as l, r as u } from "./input-selector-0899bf1ff342.js";
import { n as d, r as f, t as p } from "./input-selector-group-55b516b8b3e2.js";
import { n as m, t as h } from "./learning-block-path-6cee608f096f.js";
var g, _, v, y;
function b() {
  return (b = e(() => {
    ((g = [`prevention`, `reuse`, `recycling`, `recovery`, `disposal`]),
      (_ = [`general`, `packaging`, `food`, `clothing`]),
      (v = (e) => ({
        wasteStream: _.includes(e.waste_stream) ? e.waste_stream : `general`,
        condition: Number.isFinite(e.condition)
          ? Math.max(0, Math.min(4, Math.round(e.condition)))
          : 0,
      })),
      (y = (e) => {
        let t = v(e);
        return { ...t, tier: g[t.condition] };
      }));
  }))();
}
var x, S, C, w, T, E, D;
function O() {
  return (O = e(() => {
    (n(),
      a(),
      l(),
      f(),
      m(),
      b(),
      (x = i()),
      (S = t({
        conditionAria: {
          id: `learningBlock.wasteHierarchy.condition.aria_label`,
          defaultMessage: `Condition of the example material`,
        },
        avoidable: {
          id: `learningBlock.wasteHierarchy.condition.option.avoidable`,
          defaultMessage: `Avoidable`,
        },
        avoidableAria: {
          id: `learningBlock.wasteHierarchy.condition.option.avoidable.aria_label`,
          defaultMessage: `Waste can be avoided`,
        },
        reusable: {
          id: `learningBlock.wasteHierarchy.condition.option.reusable`,
          defaultMessage: `Repairable waste`,
        },
        reusableAria: {
          id: `learningBlock.wasteHierarchy.condition.option.reusable.aria_label`,
          defaultMessage: `Discarded item can be checked, cleaned, or repaired`,
        },
        recyclable: {
          id: `learningBlock.wasteHierarchy.condition.option.recyclable`,
          defaultMessage: `Recycle / compost`,
        },
        recyclableAria: {
          id: `learningBlock.wasteHierarchy.condition.option.recyclable.aria_label`,
          defaultMessage: `Material can be recycled or composted`,
        },
        recoverable: {
          id: `learningBlock.wasteHierarchy.condition.option.recoverable`,
          defaultMessage: `Energy recoverable`,
        },
        recoverableAria: {
          id: `learningBlock.wasteHierarchy.condition.option.recoverable.aria_label`,
          defaultMessage: `Only remaining value such as energy can be recovered`,
        },
        unrecoverable: {
          id: `learningBlock.wasteHierarchy.condition.option.unrecoverable`,
          defaultMessage: `No recovery`,
        },
        unrecoverableAria: {
          id: `learningBlock.wasteHierarchy.condition.option.unrecoverable.aria_label`,
          defaultMessage: `No recovery option is feasible`,
        },
        prevention: {
          id: `learningBlock.wasteHierarchy.tier.prevention.label`,
          defaultMessage: `Prevention`,
        },
        reuse: {
          id: `learningBlock.wasteHierarchy.tier.reuse.label`,
          defaultMessage: `Preparing for reuse`,
        },
        recycling: {
          id: `learningBlock.wasteHierarchy.tier.recycling.label`,
          defaultMessage: `Recycling or composting`,
        },
        recovery: {
          id: `learningBlock.wasteHierarchy.tier.recovery.label`,
          defaultMessage: `Other recovery`,
        },
        disposal: {
          id: `learningBlock.wasteHierarchy.tier.disposal.label`,
          defaultMessage: `Disposal`,
        },
        avoided: {
          id: `learningBlock.wasteHierarchy.tier.prevention.retained_value`,
          defaultMessage: `Waste avoided`,
        },
        product: {
          id: `learningBlock.wasteHierarchy.tier.reuse.retained_value`,
          defaultMessage: `Product function retained`,
        },
        material: {
          id: `learningBlock.wasteHierarchy.tier.recycling.retained_value`,
          defaultMessage: `Material recovered`,
        },
        residual: {
          id: `learningBlock.wasteHierarchy.tier.recovery.retained_value`,
          defaultMessage: `Remaining value recovered`,
        },
        lost: {
          id: `learningBlock.wasteHierarchy.tier.disposal.retained_value`,
          defaultMessage: `Resources lost`,
        },
        mostPreferred: {
          id: `learningBlock.wasteHierarchy.preference.most.label`,
          defaultMessage: `Most preferred`,
        },
        leastPreferred: {
          id: `learningBlock.wasteHierarchy.preference.least.label`,
          defaultMessage: `Least preferred`,
        },
        general: {
          id: `learningBlock.wasteHierarchy.stream.general.label`,
          defaultMessage: `Everyday materials`,
        },
        packaging: {
          id: `learningBlock.wasteHierarchy.stream.packaging.label`,
          defaultMessage: `Packaging`,
        },
        food: {
          id: `learningBlock.wasteHierarchy.stream.food.label`,
          defaultMessage: `Food`,
        },
        clothing: {
          id: `learningBlock.wasteHierarchy.stream.clothing.label`,
          defaultMessage: `Clothing`,
        },
        aria: {
          id: `learningBlock.wasteHierarchy.visual.aria_label`,
          defaultMessage: `Waste hierarchy for {stream}. {tier} is the highest feasible action: {value}. {blocked, plural, =0 {No higher action is ruled out.} one {One higher action is unavailable.} other {{blocked} higher actions are unavailable.}}`,
        },
        captionPrevention: {
          id: `learningBlock.wasteHierarchy.caption.prevention`,
          defaultMessage: `{stream}: avoid creating waste or keep products in use`,
        },
        captionReuse: {
          id: `learningBlock.wasteHierarchy.caption.reuse`,
          defaultMessage: `{stream}: check, clean, or repair discarded items for reuse`,
        },
        captionRecycling: {
          id: `learningBlock.wasteHierarchy.caption.recycling`,
          defaultMessage: `{stream}: recycle material or compost organic waste`,
        },
        captionRecovery: {
          id: `learningBlock.wasteHierarchy.caption.recovery`,
          defaultMessage: `{stream}: recover remaining energy when material recovery is unavailable`,
        },
        captionDisposal: {
          id: `learningBlock.wasteHierarchy.caption.disposal`,
          defaultMessage: `{stream}: no recovery is feasible; disposal loses resources`,
        },
      })),
      (C = {
        prevention: {
          label: S.prevention,
          value: S.avoided,
          condition: S.avoidable,
          conditionAria: S.avoidableAria,
          caption: S.captionPrevention,
          top: 100,
          bottom: 88,
        },
        reuse: {
          label: S.reuse,
          value: S.product,
          condition: S.reusable,
          conditionAria: S.reusableAria,
          caption: S.captionReuse,
          top: 88,
          bottom: 76,
        },
        recycling: {
          label: S.recycling,
          value: S.material,
          condition: S.recyclable,
          conditionAria: S.recyclableAria,
          caption: S.captionRecycling,
          top: 76,
          bottom: 64,
        },
        recovery: {
          label: S.recovery,
          value: S.residual,
          condition: S.recoverable,
          conditionAria: S.recoverableAria,
          caption: S.captionRecovery,
          top: 64,
          bottom: 52,
        },
        disposal: {
          label: S.disposal,
          value: S.lost,
          condition: S.unrecoverable,
          conditionAria: S.unrecoverableAria,
          caption: S.captionDisposal,
          top: 52,
          bottom: 0,
        },
      }),
      (w = (e) =>
        ({
          general: S.general,
          packaging: S.packaging,
          food: S.food,
          clothing: S.clothing,
        })[e]),
      (T = ({ values: e, setValues: t }) => {
        let n = r(),
          { condition: i } = y(e),
          a = u(
            g.map((e, t) => ({
              value: t,
              label: n.formatMessage(C[e].condition),
              ariaLabel: n.formatMessage(C[e].conditionAria),
            })),
          );
        return (0, x.jsx)(s, {
          children: (0, x.jsx)(p, {
            inputs: [
              d(`condition`, { min: 0, max: 4, step: 1 }, e, t, {
                value: i,
                variable: ``,
                variableFormat: `text`,
                ariaLabel: n.formatMessage(S.conditionAria),
                options: a,
                optionLabelFormat: `text`,
              }),
            ],
          }),
        });
      }),
      (E = ({ values: e, presentationMode: t = `standard` }) => {
        let n = r(),
          { condition: i, tier: a, wasteStream: o } = y(e),
          s = n.formatMessage(w(o)),
          c = C[a],
          l = t === `thumbnail`;
        return (0, x.jsxs)(`div`, {
          "data-learning-block-wide-width": `42rem`,
          className: `text-token-text-primary flex h-full w-full flex-col items-center justify-center ${l ? `p-1` : `px-6 pb-6`}`,
          role: `img`,
          "aria-label": n.formatMessage(S.aria, {
            stream: s,
            tier: n.formatMessage(c.label),
            value: n.formatMessage(c.value),
            blocked: i,
          }),
          children: [
            l
              ? null
              : (0, x.jsxs)(`div`, {
                  className: `text-token-text-secondary mb-2 flex w-full max-w-[540px] items-end justify-between gap-3 text-xs`,
                  children: [
                    (0, x.jsx)(`span`, {
                      className: `font-semibold`,
                      children: s,
                    }),
                    (0, x.jsx)(`span`, {
                      className: `text-right`,
                      children: n.formatMessage(S.mostPreferred),
                    }),
                  ],
                }),
            (0, x.jsxs)(`div`, {
              className: `relative flex w-full max-w-[540px] flex-col items-center gap-0.5`,
              style: { height: l ? 68 : 214 },
              children: [
                g.map((e, t) => {
                  let r = C[e],
                    a = t === i,
                    o = t < i,
                    s = (100 - r.top) / 2,
                    c = (100 - r.bottom) / 2;
                  return (0, x.jsxs)(
                    `div`,
                    {
                      className: `relative flex min-h-0 w-full flex-1 justify-center ${e === `disposal` ? `items-start` : `items-center`}`,
                      children: [
                        (0, x.jsx)(`div`, {
                          "aria-hidden": !0,
                          className: `absolute inset-0 transition-colors duration-200`,
                          style: {
                            clipPath: `polygon(${s}% 0, ${100 - s}% 0, ${100 - c}% 100%, ${c}% 100%)`,
                            backgroundColor: a
                              ? `var(--learning-block-accent)`
                              : `color-mix(in srgb, var(--learning-block-color-secondary) ${o ? 22 : 12}%, var(--bg-primary))`,
                          },
                        }),
                        l
                          ? null
                          : (0, x.jsx)(`div`, {
                              className: `relative min-w-0 text-center ${e === `disposal` ? `pt-1` : ``}`,
                              style: {
                                maxWidth: `${r.bottom || r.top}%`,
                                color: a
                                  ? `var(--text-inverted-static)`
                                  : o
                                    ? `var(--text-secondary)`
                                    : `var(--text-primary)`,
                              },
                              children: (0, x.jsxs)(`span`, {
                                className: `min-w-0 text-xs leading-4 font-semibold whitespace-normal`,
                                children: [
                                  (0, x.jsxs)(`span`, {
                                    "aria-hidden": !0,
                                    children: [
                                      a ? `✓` : o ? `×` : n.formatNumber(t + 1),
                                      ` `,
                                    ],
                                  }),
                                  n.formatMessage(r.label),
                                ],
                              }),
                            }),
                      ],
                    },
                    e,
                  );
                }),
                l
                  ? (0, x.jsxs)(`svg`, {
                      "aria-hidden": !0,
                      className: `pointer-events-none absolute h-7 w-7`,
                      style: {
                        left: `50%`,
                        top: `48%`,
                        transform: `translate(-50%, -50%)`,
                      },
                      viewBox: `0 0 28 28`,
                      children: [
                        (0, x.jsx)(h, {
                          color: `var(--text-primary)`,
                          endTangent: {
                            from: { x: 20, y: 5 },
                            to: { x: 23, y: 8 },
                          },
                          path: `M 5 17 A 9 9 0 0 1 23 8`,
                          variant: `roundedArrowAccent`,
                        }),
                        (0, x.jsx)(h, {
                          color: `var(--text-primary)`,
                          endTangent: {
                            from: { x: 8, y: 23 },
                            to: { x: 5, y: 20 },
                          },
                          path: `M 23 11 A 9 9 0 0 1 5 20`,
                          variant: `roundedArrowAccent`,
                        }),
                      ],
                    })
                  : null,
              ],
            }),
            l
              ? null
              : (0, x.jsx)(`div`, {
                  className: `text-token-text-secondary mt-2 flex w-full max-w-[540px] justify-end text-xs`,
                  children: n.formatMessage(S.leastPreferred),
                }),
          ],
        });
      }),
      (D = ({ values: e }) => {
        let t = r(),
          { tier: n, wasteStream: i } = y(e);
        return (0, x.jsx)(c, {
          children: (0, x.jsx)(o, {
            content: t.formatMessage(C[n].caption, {
              stream: t.formatMessage(w(i)),
            }),
          }),
        });
      }));
  }))();
}
O();
export { D as Caption, T as Controls, E as Visualization };
//# sourceMappingURL=visualization-ef202304b855.js.map
