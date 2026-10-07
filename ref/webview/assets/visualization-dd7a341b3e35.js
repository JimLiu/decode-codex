import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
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
import { n as p, r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { a as g, t as _ } from "./math-block-coordinate-plane-fb2e16b62849.js";
var v, y, b, x, S, C, w, T, E;
function D() {
  return (D = e(() => {
    (o(),
      n(),
      s(),
      d(),
      m(),
      g(),
      (v = i()),
      (y = [`one-step`, `two-step-first-slow`, `two-step-second-slow`]),
      (b = t({
        reactants: {
          id: `learningBlock.reactionMechanism.visual.reactants`,
          defaultMessage: `Reactants`,
        },
        products: {
          id: `learningBlock.reactionMechanism.visual.products`,
          defaultMessage: `Products`,
        },
        intermediate: {
          id: `learningBlock.reactionMechanism.visual.intermediate`,
          defaultMessage: `Intermediate`,
        },
        energy: {
          id: `learningBlock.reactionMechanism.visual.energy`,
          defaultMessage: `Energy`,
        },
        reactionProgress: {
          id: `learningBlock.reactionMechanism.visual.reactionProgress`,
          defaultMessage: `Reaction progress`,
        },
      })),
      (x = (e) => {
        let t = y.includes(e.mechanism_example)
            ? e.mechanism_example
            : `two-step-first-slow`,
          n = t !== `one-step`,
          r = t === `two-step-first-slow`,
          i = Math.max(
            0,
            Math.min(n ? 4 : 2, Math.round(Number(e.stage) || 0)),
          );
        return n
          ? {
              example: t,
              stage: i,
              twoStep: n,
              firstSlow: r,
              knots: [
                { x: 0.9, y: 3.2 },
                { x: 2.9, y: r ? 8.6 : 7.2 },
                { x: 5, y: r ? 5.7 : 2 },
                { x: 7.1, y: r ? 9.2 : 6.8 },
                { x: 9.1, y: 2.2 },
              ],
            }
          : {
              example: t,
              stage: i,
              twoStep: n,
              firstSlow: !1,
              knots: [
                { x: 0.9, y: 3.2 },
                { x: 5, y: 8.4 },
                { x: 9.1, y: 2.2 },
              ],
            };
      }),
      (S = (e) => {
        let t = [];
        for (let n = 0; n < e.length - 1; n += 1) {
          let r = e[n],
            i = e[n + 1];
          for (let e = 0; e <= 18; e += 1) {
            if (n > 0 && e === 0) continue;
            let a = e / 18,
              o = (1 - Math.cos(Math.PI * a)) / 2;
            t.push({ x: r.x + (i.x - r.x) * a, y: r.y + (i.y - r.y) * o });
          }
        }
        return t;
      }),
      (C = (e, t) =>
        e.stage === 0
          ? {
              title: t({
                id: `learningBlock.reactionMechanism.stage.reactants.title`,
                defaultMessage: `Reactants`,
              }),
              body: t({
                id: `learningBlock.reactionMechanism.stage.reactants.body`,
                defaultMessage: `The first barrier starts at the reactant level.`,
              }),
            }
          : !e.twoStep && e.stage === 1
            ? {
                title: t({
                  id: `learningBlock.reactionMechanism.stage.singleTs.title`,
                  defaultMessage: `Transition state`,
                }),
                body: t({
                  id: `learningBlock.reactionMechanism.stage.singleTs.body`,
                  defaultMessage: `One peak means one step and no intermediate.`,
                }),
              }
            : e.twoStep && e.stage === 1
              ? {
                  title: t({
                    id: `learningBlock.reactionMechanism.stage.ts1.title`,
                    defaultMessage: `Transition state 1`,
                  }),
                  body: e.firstSlow
                    ? t({
                        id: `learningBlock.reactionMechanism.stage.ts1.slow`,
                        defaultMessage: `Step 1 has the larger, rate-determining barrier.`,
                      })
                    : t({
                        id: `learningBlock.reactionMechanism.stage.ts1.fast`,
                        defaultMessage: `Step 1 forms the intermediate.`,
                      }),
                }
              : e.twoStep && e.stage === 2
                ? {
                    title: t({
                      id: `learningBlock.reactionMechanism.stage.intermediate.title`,
                      defaultMessage: `Intermediate`,
                    }),
                    body: t({
                      id: `learningBlock.reactionMechanism.stage.intermediate.body`,
                      defaultMessage: `Formed in step 1, consumed in step 2.`,
                    }),
                  }
                : e.twoStep && e.stage === 3
                  ? {
                      title: t({
                        id: `learningBlock.reactionMechanism.stage.ts2.title`,
                        defaultMessage: `Transition state 2`,
                      }),
                      body: e.firstSlow
                        ? t({
                            id: `learningBlock.reactionMechanism.stage.ts2.fast`,
                            defaultMessage: `Step 2 crosses the smaller barrier.`,
                          })
                        : t({
                            id: `learningBlock.reactionMechanism.stage.ts2.slow`,
                            defaultMessage: `Step 2 has the larger, rate-determining barrier.`,
                          }),
                    }
                  : {
                      title: t({
                        id: `learningBlock.reactionMechanism.stage.products.title`,
                        defaultMessage: `Products`,
                      }),
                      body: t({
                        id: `learningBlock.reactionMechanism.stage.products.body`,
                        defaultMessage: `Products finish lower; ΔE is not an activation barrier.`,
                      }),
                    }),
      (w = ({ values: e, presentationMode: t }) => {
        let n = r(),
          i = x(e),
          a = t === `thumbnail`,
          [o, s, c, l, u] = i.knots,
          d = i.twoStep ? u : c,
          f = d.x + 0.28,
          p = C(i, n.formatMessage),
          m = n.formatMessage({
            id: `learningBlock.reactionMechanism.visual.slow`,
            defaultMessage: `slow`,
          }),
          h = (e, t) => (a ? void 0 : `Eₐ${e}${t ? ` · ${m}` : ``}`),
          g = [
            {
              id: `barrier-one`,
              from: { x: s.x - 0.52, y: o.y },
              to: { x: s.x - 0.52, y: s.y },
              kind: `measurement`,
              label: h(1, i.twoStep && i.firstSlow),
              labelPlacement: `left`,
              stroke: `var(--learning-block-color-companion)`,
              strokeWidth: i.twoStep && i.firstSlow ? 2.4 : 1.8,
              endMarker: `arrow`,
            },
            ...(i.twoStep
              ? [
                  {
                    id: `barrier-two`,
                    from: { x: l.x - 0.48, y: c.y },
                    to: { x: l.x - 0.48, y: l.y },
                    kind: `measurement`,
                    label: h(2, !i.firstSlow),
                    labelPlacement: i.firstSlow ? `left` : `above`,
                    stroke: `var(--learning-block-color-companion)`,
                    strokeWidth: i.firstSlow ? 1.8 : 2.4,
                    endMarker: `arrow`,
                  },
                ]
              : []),
            {
              id: `net-energy`,
              from: { x: f, y: o.y },
              to: { x: f, y: d.y },
              kind: `measurement`,
              label: a ? void 0 : `ΔE`,
              labelPlacement: `right`,
              stroke: `var(--learning-block-color-secondary)`,
              strokeWidth: 1.8,
              endMarker: `arrow`,
            },
            {
              id: `reactant-guide`,
              from: { x: o.x, y: o.y },
              to: { x: f, y: o.y },
              kind: `guide`,
              strokeDasharray: `3 3`,
              opacity: a ? 0.45 : 0.7,
            },
            ...(i.twoStep
              ? [
                  {
                    id: `intermediate-guide`,
                    from: { x: c.x, y: c.y },
                    to: { x: l.x - 0.46, y: c.y },
                    kind: `guide`,
                    strokeDasharray: `3 3`,
                    opacity: a ? 0.45 : 0.7,
                  },
                ]
              : []),
            {
              id: `product-guide`,
              from: { x: d.x, y: d.y },
              to: { x: f, y: d.y },
              kind: `guide`,
              strokeDasharray: `3 3`,
              opacity: a ? 0.45 : 0.7,
            },
          ],
          y = i.knots.map((e, t) => {
            let r = t % 2 == 1,
              o = t === i.knots.length - 1,
              s =
                t === 0
                  ? n.formatMessage(b.reactants)
                  : o
                    ? n.formatMessage(b.products)
                    : r
                      ? i.twoStep
                        ? `TS${(t + 1) / 2}`
                        : `TS`
                      : n.formatMessage(b.intermediate);
            return {
              ...e,
              label: a ? void 0 : s,
              labelPosition: r ? `above` : `below`,
              labelStyle: t === i.stage ? `active_pill` : `derived_pill`,
              active: t === i.stage,
              appearance: {
                radius: a ? 2.5 : t === i.stage ? 5.4 : 2.8,
                fill:
                  t === i.stage
                    ? `var(--learning-block-accent)`
                    : `var(--learning-block-color-primary)`,
                stroke:
                  t === i.stage && !a
                    ? `var(--learning-block-visualization-surface, var(--bg-primary))`
                    : void 0,
                strokeWidth: t === i.stage && !a ? 1.5 : void 0,
              },
            };
          }),
          w = [
            {
              kind: `polyline`,
              points: S(i.knots),
              stroke: `var(--learning-block-color-primary)`,
              strokeWidth: a ? 3 : 2.4,
            },
            ...(!a && i.stage > 0
              ? [
                  {
                    kind: `polyline`,
                    points: S(i.knots.slice(0, i.stage + 1)),
                    stroke: `var(--learning-block-accent)`,
                    strokeWidth: 4.2,
                  },
                ]
              : []),
          ],
          T = i.twoStep
            ? i.firstSlow
              ? n.formatMessage(
                  {
                    id: `learningBlock.reactionMechanism.visual.aria.firstSlow`,
                    defaultMessage: `Reaction-coordinate diagram with two elementary steps, two transition states, and one intermediate. Step 1 has the larger activation barrier and is rate determining. Current stage: {stage}.`,
                  },
                  { stage: p.title },
                )
              : n.formatMessage(
                  {
                    id: `learningBlock.reactionMechanism.visual.aria.secondSlow`,
                    defaultMessage: `Reaction-coordinate diagram with two elementary steps, two transition states, and one intermediate. Step 2 has the larger activation barrier and is rate determining. Current stage: {stage}.`,
                  },
                  { stage: p.title },
                )
            : n.formatMessage(
                {
                  id: `learningBlock.reactionMechanism.visual.aria.oneStep`,
                  defaultMessage: `Reaction-coordinate diagram with one elementary step, one transition state, and no intermediate. The step crosses one activation barrier. Current stage: {stage}.`,
                },
                { stage: p.title },
              ),
          E = a
            ? []
            : [
                {
                  kind: `frameLabel`,
                  anchor: `y-axis-top`,
                  offsetPx: 52,
                  labelStyle: `foreground_text`,
                  label: n.formatMessage(b.energy),
                },
                {
                  kind: `frameLabel`,
                  anchor: `bottom-center`,
                  offsetPx: 18,
                  labelStyle: `foreground_text`,
                  label: n.formatMessage(b.reactionProgress),
                },
              ],
          D = () =>
            (0, v.jsx)(_, {
              ariaLabel: T,
              viewport: {
                mode: `bounds`,
                bounds: { xMin: 0, xMax: 10, yMin: 0, yMax: 10.5 },
                paddingUnits: 0,
                equalScale: !1,
              },
              series: w,
              segments: g,
              points: y,
              annotations: E,
              showAxisLabels: !1,
              showCoordinateTooltip: !1,
              targetGridSpacingPx: 1e3,
              presentationMode: t,
            });
        return a
          ? (0, v.jsx)(`div`, {
              className: `text-token-text-primary w-full`,
              children: D(),
            })
          : (0, v.jsx)(`div`, {
              className: `text-token-text-primary w-full`,
              "data-learning-block-time-loop": ``,
              children: D(),
            });
      }),
      (T = ({ values: e, setValues: t }) => {
        let n = r(),
          i = x(e),
          o = f([
            {
              value: 0,
              label: n.formatMessage({
                id: `learningBlock.reactionMechanism.control.oneStep`,
                defaultMessage: `1 step`,
              }),
              ariaLabel: n.formatMessage({
                id: `learningBlock.reactionMechanism.control.oneStep.aria`,
                defaultMessage: `One-step pathway`,
              }),
            },
            {
              value: 1,
              label: n.formatMessage({
                id: `learningBlock.reactionMechanism.control.firstSlow`,
                defaultMessage: `① slow`,
              }),
              ariaLabel: n.formatMessage({
                id: `learningBlock.reactionMechanism.control.firstSlow.aria`,
                defaultMessage: `Two-step pathway, first step slow`,
              }),
            },
            {
              value: 2,
              label: n.formatMessage({
                id: `learningBlock.reactionMechanism.control.secondSlow`,
                defaultMessage: `② slow`,
              }),
              ariaLabel: n.formatMessage({
                id: `learningBlock.reactionMechanism.control.secondSlow.aria`,
                defaultMessage: `Two-step pathway, second step slow`,
              }),
            },
          ]),
          s = C(i, n.formatMessage);
        return (0, v.jsx)(l, {
          screenReaderContent: n.formatMessage({
            id: `learningBlock.reactionMechanism.control.help`,
            defaultMessage: `Choose a pathway, then move through its reactants, transition states, intermediate when present, and products.`,
          }),
          children: (0, v.jsx)(h, {
            inputs: [
              {
                min: 0,
                max: 2,
                step: 1,
                value: y.indexOf(i.example),
                options: o,
                ariaLabel: n.formatMessage({
                  id: `learningBlock.reactionMechanism.control.pathway.aria`,
                  defaultMessage: `Reaction pathway`,
                }),
                onChange: (e) => {
                  let n = y[Math.round(e)];
                  n &&
                    t(
                      (e) => ({ ...e, mechanism_example: n, stage: 0 }),
                      a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    );
                },
              },
              p(`stage`, { min: 0, max: i.twoStep ? 4 : 2, step: 1 }, e, t, {
                value: i.stage,
                sliderStyle: `stepped`,
                showValueInput: !1,
                variable: ``,
                ariaLabel: n.formatMessage({
                  id: `learningBlock.reactionMechanism.control.stage.aria`,
                  defaultMessage: `Mechanism stage`,
                }),
                ariaValueText: s.title,
              }),
            ],
          }),
        });
      }),
      (E = ({ values: e }) => {
        let t = r(),
          n = C(x(e), t.formatMessage);
        return (0, v.jsxs)(u, {
          reserveLines: 3,
          children: [
            (0, v.jsx)(c, { variant: `title`, children: n.title }),
            (0, v.jsx)(c, { children: n.body }),
          ],
        });
      }));
  }))();
}
D();
export { E as Caption, T as Controls, w as Visualization };
//# sourceMappingURL=visualization-dd7a341b3e35.js.map
