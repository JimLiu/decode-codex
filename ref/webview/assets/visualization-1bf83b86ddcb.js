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
import { r as d, t as f } from "./input-selector-group-55b516b8b3e2.js";
import { i as p, r as m } from "./learning-block-stroke-9948196f3e51.js";
var h, g, _, v, y;
function b() {
  return (b = e(() => {
    ((h = { min: 2, max: 12, step: 2 }),
      (g = { min: 1, max: 6, step: 1 }),
      (_ = (e, t) =>
        Math.min(
          t.max,
          Math.max(t.min, t.min + Math.round((e - t.min) / t.step) * t.step),
        )),
      (v = (e) => ({
        hydrogen:
          typeof e.hydrogen == `number` && Number.isFinite(e.hydrogen)
            ? _(e.hydrogen, h)
            : 8,
        oxygen:
          typeof e.oxygen == `number` && Number.isFinite(e.oxygen)
            ? _(e.oxygen, g)
            : 3,
      })),
      (y = (e) => {
        let t = Math.min(Math.floor(e.hydrogen / 2), e.oxygen),
          n = e.hydrogen - t * 2,
          r = e.oxygen - t,
          i =
            e.hydrogen === e.oxygen * 2
              ? `neither`
              : e.hydrogen / 2 < e.oxygen
                ? `hydrogen`
                : `oxygen`;
        return {
          completeSets: t,
          water: t * 2,
          hydrogenLeft: n,
          oxygenLeft: r,
          limiting: i,
        };
      }));
  }))();
}
var x, S, C, w, T, E, D;
function O() {
  return (O = e(() => {
    (o(),
      n(),
      s(),
      d(),
      p(),
      b(),
      (x = i()),
      (S = ({ kind: e, small: t = !1 }) => {
        let n = e === `water` ? 30 : 28,
          r = t ? 0.8 : 1;
        return (0, x.jsx)(`svg`, {
          "aria-hidden": !0,
          viewBox: `0 0 ${n} 20`,
          className: `shrink-0`,
          style: { width: n * r, height: 20 * r },
          children:
            e === `hydrogen`
              ? (0, x.jsxs)(x.Fragment, {
                  children: [
                    (0, x.jsx)(m, {
                      from: { x: 8, y: 10 },
                      to: { x: 20, y: 10 },
                      variant: `solidNeutral`,
                      color: `var(--text-secondary)`,
                      strokeWidth: 2.4,
                    }),
                    (0, x.jsx)(`circle`, {
                      cx: `8`,
                      cy: `10`,
                      r: `6`,
                      fill: `var(--gray-200)`,
                      stroke: `var(--text-tertiary)`,
                      strokeWidth: `0.7`,
                    }),
                    (0, x.jsx)(`circle`, {
                      cx: `20`,
                      cy: `10`,
                      r: `6`,
                      fill: `var(--gray-200)`,
                      stroke: `var(--text-tertiary)`,
                      strokeWidth: `0.7`,
                    }),
                  ],
                })
              : e === `oxygen`
                ? (0, x.jsxs)(x.Fragment, {
                    children: [
                      (0, x.jsx)(m, {
                        from: { x: 7, y: 8.5 },
                        to: { x: 21, y: 8.5 },
                        variant: `solidNeutral`,
                        color: `var(--text-secondary)`,
                        strokeWidth: 1.5,
                      }),
                      (0, x.jsx)(m, {
                        from: { x: 7, y: 11.5 },
                        to: { x: 21, y: 11.5 },
                        variant: `solidNeutral`,
                        color: `var(--text-secondary)`,
                        strokeWidth: 1.5,
                      }),
                      (0, x.jsx)(`circle`, {
                        cx: `8`,
                        cy: `10`,
                        r: `6.5`,
                        fill: `var(--red-400)`,
                      }),
                      (0, x.jsx)(`circle`, {
                        cx: `20`,
                        cy: `10`,
                        r: `6.5`,
                        fill: `var(--red-400)`,
                      }),
                    ],
                  })
                : (0, x.jsxs)(x.Fragment, {
                    children: [
                      (0, x.jsx)(m, {
                        from: { x: 8, y: 15 },
                        to: { x: 15, y: 7 },
                        variant: `solidNeutral`,
                        color: `var(--text-secondary)`,
                        strokeWidth: 2.2,
                      }),
                      (0, x.jsx)(m, {
                        from: { x: 22, y: 15 },
                        to: { x: 15, y: 7 },
                        variant: `solidNeutral`,
                        color: `var(--text-secondary)`,
                        strokeWidth: 2.2,
                      }),
                      (0, x.jsx)(`circle`, {
                        cx: `15`,
                        cy: `7`,
                        r: `6.5`,
                        fill: `var(--red-400)`,
                      }),
                      (0, x.jsx)(`circle`, {
                        cx: `7`,
                        cy: `15`,
                        r: `5`,
                        fill: `var(--gray-200)`,
                        stroke: `var(--text-tertiary)`,
                        strokeWidth: `0.7`,
                      }),
                      (0, x.jsx)(`circle`, {
                        cx: `23`,
                        cy: `15`,
                        r: `5`,
                        fill: `var(--gray-200)`,
                        stroke: `var(--text-tertiary)`,
                        strokeWidth: `0.7`,
                      }),
                    ],
                  }),
        });
      }),
      (C = ({ hydrogen: e, oxygen: t }) =>
        e + t > 0
          ? (0, x.jsxs)(`div`, {
              className: `border-token-border-default flex flex-wrap items-center justify-center gap-x-1 gap-y-0.5 border-t border-dashed pt-1`,
              children: [
                Array.from({ length: e }, (e, t) =>
                  (0, x.jsx)(S, { kind: `hydrogen` }, `h-${t}`),
                ),
                Array.from({ length: t }, (e, t) =>
                  (0, x.jsx)(S, { kind: `oxygen` }, `o-${t}`),
                ),
              ],
            })
          : null),
      (w = ({ hydrogenLeft: e, oxygenLeft: t }) =>
        (0, x.jsx)(`div`, {
          className: `flex h-full w-full items-center justify-center p-1`,
          children: (0, x.jsxs)(`div`, {
            className: `flex flex-col items-center justify-center gap-0.5`,
            children: [
              (0, x.jsxs)(`div`, {
                className: `grid items-center gap-x-0.5`,
                style: { gridTemplateColumns: `24px 16px 24px` },
                children: [
                  (0, x.jsxs)(`div`, {
                    className: `border-token-border-default flex flex-col items-center rounded-md border border-dashed py-0.5`,
                    children: [
                      (0, x.jsx)(S, { kind: `hydrogen`, small: !0 }),
                      (0, x.jsx)(S, { kind: `hydrogen`, small: !0 }),
                      (0, x.jsx)(S, { kind: `oxygen`, small: !0 }),
                    ],
                  }),
                  (0, x.jsx)(`svg`, {
                    "aria-hidden": !0,
                    viewBox: `0 0 16 16`,
                    className: `h-4 w-4 shrink-0`,
                    children: (0, x.jsx)(m, {
                      from: { x: 1, y: 8 },
                      to: { x: 15, y: 8 },
                      variant: `roundedArrowAccent`,
                      color: `var(--learning-block-color-primary)`,
                      strokeWidth: 1.8,
                    }),
                  }),
                  (0, x.jsxs)(`div`, {
                    className: `bg-token-bg-secondary flex flex-col items-center rounded-md py-0.5`,
                    children: [
                      (0, x.jsx)(S, { kind: `water`, small: !0 }),
                      (0, x.jsx)(S, { kind: `water`, small: !0 }),
                    ],
                  }),
                ],
              }),
              e + t > 0
                ? (0, x.jsxs)(`div`, {
                    className: `flex items-center justify-center gap-0.5`,
                    children: [
                      Array.from({ length: Math.min(e, 2) }, (e, t) =>
                        (0, x.jsx)(
                          S,
                          { kind: `hydrogen`, small: !0 },
                          `thumbnail-h-${t}`,
                        ),
                      ),
                      Array.from({ length: Math.min(t, 2) }, (e, t) =>
                        (0, x.jsx)(
                          S,
                          { kind: `oxygen`, small: !0 },
                          `thumbnail-o-${t}`,
                        ),
                      ),
                    ],
                  })
                : null,
            ],
          }),
        })),
      (T = ({ values: e, presentationMode: n }) => {
        let i = r(),
          a = v(e),
          o = y(a),
          s = n === `thumbnail`,
          c =
            o.limiting === `neither`
              ? i.formatMessage({
                  id: `learningBlock.limitingReactant.neither`,
                  defaultMessage: `neither reactant`,
                })
              : o.limiting === `hydrogen`
                ? i.formatMessage({
                    id: `learningBlock.limitingReactant.hydrogen`,
                    defaultMessage: `hydrogen`,
                  })
                : i.formatMessage({
                    id: `learningBlock.limitingReactant.oxygen`,
                    defaultMessage: `oxygen`,
                  }),
          l = i.formatMessage(
            {
              id: `learningBlock.limitingReactant.visualDescription`,
              defaultMessage: `Before the reaction there are {hydrogen, number} hydrogen molecules and {oxygen, number} oxygen molecules. They make {sets, number} complete reaction sets and {water, number} water molecules. The limiting reactant is {limiter}; {hydrogenLeft, number} hydrogen and {oxygenLeft, number} oxygen molecules remain.`,
            },
            {
              hydrogen: a.hydrogen,
              oxygen: a.oxygen,
              sets: o.completeSets,
              water: o.water,
              limiter: c,
              hydrogenLeft: o.hydrogenLeft,
              oxygenLeft: o.oxygenLeft,
            },
          );
        return s
          ? (0, x.jsx)(`div`, {
              role: `img`,
              "aria-label": l,
              className: `text-token-text-primary h-full w-full`,
              children: (0, x.jsx)(w, {
                hydrogenLeft: o.hydrogenLeft,
                oxygenLeft: o.oxygenLeft,
              }),
            })
          : (0, x.jsx)(`div`, {
              role: `img`,
              "aria-label": l,
              className: `text-token-text-primary flex h-full w-full min-w-0 items-center justify-center px-6 py-6`,
              children: (0, x.jsxs)(`div`, {
                className: `grid w-full max-w-[480px] items-center gap-x-1`,
                style: {
                  gridTemplateColumns: `minmax(0, 1fr) 28px minmax(0, 1fr)`,
                },
                children: [
                  (0, x.jsxs)(`section`, {
                    className: `min-w-0`,
                    children: [
                      (0, x.jsxs)(`div`, {
                        className: `text-token-text-primary mb-1 text-center text-xs font-semibold`,
                        children: [
                          (0, x.jsx)(t, {
                            id: `learningBlock.limitingReactant.before`,
                            defaultMessage: `Before reaction`,
                          }),
                          (0, x.jsx)(`span`, {
                            className: `text-token-text-secondary block text-xs font-normal`,
                            children: (0, x.jsx)(t, {
                              id: `learningBlock.limitingReactant.beforeCounts`,
                              defaultMessage: `{hydrogen, number} H₂ + {oxygen, number} O₂`,
                              values: {
                                hydrogen: a.hydrogen,
                                oxygen: a.oxygen,
                              },
                            }),
                          }),
                        ],
                      }),
                      (0, x.jsxs)(`div`, {
                        className: `flex h-[132px] flex-col justify-center gap-0.5`,
                        children: [
                          Array.from({ length: o.completeSets }, (e, t) =>
                            (0, x.jsxs)(
                              `div`,
                              {
                                className: `border-token-border-default flex h-5 shrink-0 items-center justify-center gap-0.5 rounded-md border border-dashed px-0.5`,
                                children: [
                                  (0, x.jsx)(S, { kind: `hydrogen` }),
                                  (0, x.jsx)(S, { kind: `hydrogen` }),
                                  (0, x.jsx)(`span`, {
                                    className: `text-token-text-tertiary text-xs`,
                                    children: `+`,
                                  }),
                                  (0, x.jsx)(S, { kind: `oxygen` }),
                                ],
                              },
                              `set-${t}`,
                            ),
                          ),
                          (0, x.jsx)(C, {
                            hydrogen: o.hydrogenLeft,
                            oxygen: o.oxygenLeft,
                          }),
                        ],
                      }),
                    ],
                  }),
                  (0, x.jsx)(`svg`, {
                    "aria-hidden": !0,
                    viewBox: `0 0 28 20`,
                    className: `h-5 w-7 shrink-0 translate-y-6 overflow-visible`,
                    children: (0, x.jsx)(m, {
                      from: { x: 2, y: 10 },
                      to: { x: 25, y: 10 },
                      variant: `roundedArrowAccent`,
                      color: `var(--learning-block-color-primary)`,
                      strokeWidth: 2.4,
                    }),
                  }),
                  (0, x.jsxs)(`section`, {
                    className: `min-w-0`,
                    children: [
                      (0, x.jsxs)(`div`, {
                        className: `text-token-text-primary mb-1 text-center text-xs font-semibold`,
                        children: [
                          (0, x.jsx)(t, {
                            id: `learningBlock.limitingReactant.after`,
                            defaultMessage: `After reaction`,
                          }),
                          (0, x.jsx)(`span`, {
                            className: `text-token-text-secondary block text-xs font-normal`,
                            children: (0, x.jsx)(t, {
                              id: `learningBlock.limitingReactant.productCount`,
                              defaultMessage: `{water, number} H₂O`,
                              values: { water: o.water },
                            }),
                          }),
                        ],
                      }),
                      (0, x.jsxs)(`div`, {
                        className: `flex h-[132px] flex-col justify-center gap-0.5`,
                        children: [
                          Array.from({ length: o.completeSets }, (e, t) =>
                            (0, x.jsxs)(
                              `div`,
                              {
                                className: `bg-token-bg-secondary flex h-5 shrink-0 items-center justify-center gap-1 rounded-md px-1`,
                                children: [
                                  (0, x.jsx)(S, { kind: `water` }),
                                  (0, x.jsx)(S, { kind: `water` }),
                                ],
                              },
                              `product-${t}`,
                            ),
                          ),
                          (0, x.jsx)(C, {
                            hydrogen: o.hydrogenLeft,
                            oxygen: o.oxygenLeft,
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
            });
      }),
      (E = ({ values: e, setValues: n }) => {
        let i = r(),
          o = v(e);
        return (0, x.jsx)(l, {
          screenReaderContent: (0, x.jsx)(t, {
            id: `learningBlock.limitingReactant.controlDescription`,
            defaultMessage: `Adjust the two starting molecule counts. Each complete set needs two hydrogen molecules and one oxygen molecule, and produces two water molecules.`,
          }),
          children: (0, x.jsx)(f, {
            inputs: [
              {
                variable: `H₂`,
                variableFormat: `text`,
                unit: i.formatMessage({
                  id: `learningBlock.limitingReactant.moleculesUnit`,
                  defaultMessage: `molecules`,
                }),
                ...h,
                value: o.hydrogen,
                sliderStyle: `stepped`,
                formatValueForInput: (e) =>
                  i.formatNumber(e, { maximumFractionDigits: 0 }),
                ariaLabel: i.formatMessage({
                  id: `learningBlock.limitingReactant.hydrogenControl`,
                  defaultMessage: `Starting hydrogen molecules`,
                }),
                onChange: (e) =>
                  n(
                    { ...o, hydrogen: e },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                variable: `O₂`,
                variableFormat: `text`,
                unit: i.formatMessage({
                  id: `learningBlock.limitingReactant.moleculesUnit`,
                  defaultMessage: `molecules`,
                }),
                ...g,
                value: o.oxygen,
                sliderStyle: `stepped`,
                formatValueForInput: (e) =>
                  i.formatNumber(e, { maximumFractionDigits: 0 }),
                ariaLabel: i.formatMessage({
                  id: `learningBlock.limitingReactant.oxygenControl`,
                  defaultMessage: `Starting oxygen molecules`,
                }),
                onChange: (e) =>
                  n(
                    { ...o, oxygen: e },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (D = ({ values: e }) => {
        let n = v(e),
          r = y(n);
        return (0, x.jsx)(u, {
          reserveLines: 2,
          children: (0, x.jsx)(c, {
            children:
              r.limiting === `neither`
                ? (0, x.jsx)(t, {
                    id: `learningBlock.limitingReactant.stoichiometricCaption`,
                    defaultMessage: `Exact ratio: {sets, plural, one {# set} other {# sets}} form {water, number} H₂O; none remains`,
                    values: { sets: r.completeSets, water: r.water },
                  })
                : r.limiting === `hydrogen`
                  ? (0, x.jsx)(t, {
                      id: `learningBlock.limitingReactant.hydrogenCaption`,
                      defaultMessage: `H₂ limits: {sets, plural, one {# set} other {# sets}} form {water, number} H₂O; {oxygen, number} O₂ remain`,
                      values: {
                        sets: r.completeSets,
                        water: r.water,
                        oxygen: r.oxygenLeft,
                      },
                    })
                  : (0, x.jsx)(t, {
                      id: `learningBlock.limitingReactant.oxygenCaption`,
                      defaultMessage: `O₂ limits: {sets, plural, one {# set} other {# sets}} form {water, number} H₂O; {hydrogen, number} H₂ remain`,
                      values: {
                        sets: r.completeSets,
                        water: r.water,
                        hydrogen: r.hydrogenLeft,
                      },
                    }),
          }),
        });
      }));
  }))();
}
O();
export {
  D as LimitingReactantCaption,
  E as LimitingReactantControls,
  T as LimitingReactantVisualization,
};
//# sourceMappingURL=visualization-1bf83b86ddcb.js.map
