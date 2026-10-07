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
import { n as d, r as f, t as p } from "./input-selector-group-55b516b8b3e2.js";
import { o as m, u as h } from "./learning-block-pointer-label-ef1d0378e54b.js";
import { n as g, t as _ } from "./svg-arrow-110061980a04.js";
import { n as v, r as y, t as b } from "./model-a538838ccb34.js";
var x, S, C, w;
function T() {
  return (T = e(() => {
    ((x = `_diagram_2sunp_1`),
      (S = `_anodeLabel_2sunp_5`),
      (C = `_tankLabel_2sunp_9`),
      (w = { diagram: x, anodeLabel: S, tankLabel: C }));
  }))();
}
var E, D, O, k, A, j, M;
function N() {
  return (N = e(() => {
    (o(),
      n(),
      s(),
      f(),
      h(),
      g(),
      y(),
      T(),
      (E = i()),
      (D = [
        [194, 158],
        [215, 179],
        [196, 201],
        [237, 157],
        [238, 202],
        [218, 219],
      ]),
      (O = ({ children: e, className: t = ``, style: n }) =>
        (0, E.jsx)(m, {
          className: `pointer-events-none absolute z-10 -translate-x-1/2 ${t}`,
          contentClassName: `text-token-text-primary text-xs font-semibold`,
          fill: `var(--learning-block-visualization-surface, var(--bg-primary))`,
          pointerHeight: 0,
          pointerSide: `bottom`,
          pointerWidth: 0,
          radius: 10,
          style: n,
          children: e,
        })),
      (k = ({ connected: e, afterUse: t }) => {
        let n = t ? 43 : 33;
        return (0, E.jsxs)(`svg`, {
          viewBox: `0 0 96 72`,
          className: `block h-full w-full`,
          "aria-hidden": `true`,
          children: [
            (0, E.jsx)(`path`, {
              d: `M0 23 Q15 20 30 23 T60 23 T96 23 V72 H0 Z`,
              fill: `color-mix(in srgb, var(--learning-block-color-secondary) 18%, var(--bg-primary))`,
            }),
            (0, E.jsx)(`path`, {
              d: `M0 23 Q15 20 30 23 T60 23 T96 23`,
              fill: `none`,
              stroke: `var(--learning-block-color-secondary)`,
              strokeWidth: 2.5,
            }),
            (0, E.jsx)(`path`, {
              d: e ? `M19 ${n} V13 H68 V38` : `M19 ${n} V13 H39 M49 13 H68 V38`,
              fill: `none`,
              stroke: `var(--text-secondary)`,
              strokeWidth: 3,
              strokeLinecap: `round`,
              strokeLinejoin: `round`,
            }),
            e
              ? (0, E.jsx)(_, {
                  anchor: { x: 31, y: 13 },
                  toward: { x: 59, y: 13 },
                  size: 1,
                  color: `var(--learning-block-color-companion)`,
                  strokeWidth: 3,
                })
              : (0, E.jsx)(`path`, {
                  d: `M49 13 L43 7`,
                  fill: `none`,
                  stroke: `var(--learning-block-color-companion)`,
                  strokeWidth: 3,
                  strokeLinecap: `round`,
                }),
            (0, E.jsx)(`rect`, {
              x: 12,
              y: n,
              width: 14,
              height: 61 - n,
              rx: 5,
              fill: `color-mix(in srgb, var(--learning-block-color-companion) 30%, var(--bg-primary))`,
              stroke: `var(--learning-block-color-companion)`,
              strokeWidth: 2.5,
            }),
            (0, E.jsx)(`path`, {
              d: `M55 37 H78 Q91 37 91 51 Q91 65 78 65 H55 Q48 65 48 51 Q48 37 55 37 Z`,
              fill: `color-mix(in srgb, var(--learning-block-color-primary) 18%, var(--bg-primary))`,
              stroke: `var(--learning-block-color-primary)`,
              strokeWidth: 2.5,
            }),
            e
              ? (0, E.jsx)(_, {
                  anchor: { x: 29, y: 62 },
                  toward: { x: 46, y: 62 },
                  size: 1,
                  color: `var(--learning-block-color-secondary)`,
                  strokeWidth: 2.5,
                })
              : null,
          ],
        });
      }),
      (A = ({ values: e, presentationMode: n }) => {
        let i = r(),
          a = v(e),
          o =
            a.anode_material === `magnesium`
              ? i.formatMessage({
                  id: `learningBlock.cathodicProtection.material.magnesium`,
                  defaultMessage: `magnesium`,
                })
              : i.formatMessage({
                  id: `learningBlock.cathodicProtection.material.zinc`,
                  defaultMessage: `zinc`,
                }),
          s = i.formatMessage(
            {
              id: `learningBlock.cathodicProtection.visualizationAria`,
              defaultMessage: `A {material} sacrificial anode and a buried steel tank share an electrolyte. {circuit} {change}`,
            },
            {
              material: o,
              circuit: a.connected
                ? i.formatMessage({
                    id: `learningBlock.cathodicProtection.ariaConnected`,
                    defaultMessage: `The lead is connected: electrons travel from the anode to the steel, positive ions move through the soil toward the steel, oxidation occurs at the anode, and oxygen is reduced at the steel cathode.`,
                  })
                : i.formatMessage({
                    id: `learningBlock.cathodicProtection.ariaDisconnected`,
                    defaultMessage: `The lead is disconnected, so the protective electron and ionic paths cannot be sustained and the steel can corrode.`,
                  }),
              change: a.afterUse
                ? i.formatMessage({
                    id: `learningBlock.cathodicProtection.ariaAfterUse`,
                    defaultMessage: `The sacrificial anode is visibly smaller while the steel remains intact.`,
                  })
                : ``,
            },
          );
        if (n === `thumbnail`)
          return (0, E.jsx)(`div`, {
            role: `img`,
            "aria-label": s,
            className: `h-full w-full`,
            children: (0, E.jsx)(k, {
              connected: a.connected,
              afterUse: a.afterUse,
            }),
          });
        let c = 236 - a.anodeHeight;
        return (0, E.jsx)(`div`, {
          role: `img`,
          "aria-label": s,
          "data-learning-block-wide-width": `40rem`,
          className: `text-token-text-primary mx-auto flex h-full min-h-0 w-full max-w-[760px] min-w-0 items-center justify-center px-6 pb-6`,
          children: (0, E.jsxs)(`div`, {
            className: `relative w-full`,
            children: [
              (0, E.jsxs)(`svg`, {
                viewBox: `0 0 680 260`,
                preserveAspectRatio: `none`,
                className: `${w.diagram} block w-full`,
                "aria-hidden": `true`,
                children: [
                  (0, E.jsx)(`path`, {
                    d: `M0 64 Q42 58 84 64 T168 64 T252 64 T336 64 T420 64 T504 64 T588 64 T680 64 V260 H0 Z`,
                    fill: `color-mix(in srgb, var(--learning-block-color-secondary) 13%, var(--bg-primary))`,
                  }),
                  (0, E.jsx)(`path`, {
                    d: `M0 64 Q42 58 84 64 T168 64 T252 64 T336 64 T420 64 T504 64 T588 64 T680 64`,
                    fill: `none`,
                    stroke: `var(--learning-block-color-secondary)`,
                    strokeWidth: 2.5,
                  }),
                  (0, E.jsx)(`path`, {
                    d: a.connected
                      ? `M136 ${c} V42 H494 V112`
                      : `M136 ${c} V42 H316 M368 42 H494 V112`,
                    fill: `none`,
                    stroke: `var(--text-secondary)`,
                    strokeWidth: 4,
                    strokeLinecap: `round`,
                    strokeLinejoin: `round`,
                  }),
                  a.connected
                    ? (0, E.jsx)(_, {
                        anchor: { x: 224, y: 42 },
                        toward: { x: 440, y: 42 },
                        size: 1,
                        color: `var(--learning-block-color-companion)`,
                        strokeWidth: 3,
                      })
                    : (0, E.jsxs)(E.Fragment, {
                        children: [
                          (0, E.jsx)(`circle`, {
                            cx: 316,
                            cy: 42,
                            r: 5,
                            fill: `var(--learning-block-color-companion)`,
                          }),
                          (0, E.jsx)(`path`, {
                            d: `M368 42 L338 23`,
                            fill: `none`,
                            stroke: `var(--learning-block-color-companion)`,
                            strokeWidth: 4,
                            strokeLinecap: `round`,
                          }),
                        ],
                      }),
                  (0, E.jsx)(`path`, {
                    d: `M99 ${c + 13} Q99 ${c} 136 ${c} Q173 ${c} 173 ${c + 13} V225 Q173 236 162 236 H110 Q99 236 99 225 Z`,
                    fill: `color-mix(in srgb, var(--learning-block-color-companion) 23%, var(--bg-primary))`,
                    stroke: `var(--learning-block-color-companion)`,
                    strokeWidth: 2.8,
                  }),
                  (0, E.jsx)(`path`, {
                    d: `M111 ${c + 12} Q136 ${c + 22} 161 ${c + 12}`,
                    fill: `none`,
                    stroke: `var(--learning-block-color-companion)`,
                    strokeWidth: 1.8,
                    opacity: 0.8,
                  }),
                  (0, E.jsx)(`path`, {
                    d: `M411 115 H602 Q662 115 662 181 Q662 246 602 246 H411 Q370 246 370 181 Q370 115 411 115 Z`,
                    fill: `color-mix(in srgb, var(--learning-block-color-primary) 14%, var(--bg-primary))`,
                    stroke: `var(--learning-block-color-primary)`,
                    strokeWidth: 3.2,
                  }),
                  (0, E.jsx)(`path`, {
                    d: `M411 121 Q438 181 411 240`,
                    fill: `none`,
                    stroke: `var(--learning-block-color-primary)`,
                    strokeWidth: 2,
                    opacity: 0.7,
                  }),
                  (0, E.jsx)(`path`, {
                    d: `M446 138 H607`,
                    fill: `none`,
                    stroke: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                    strokeWidth: 2.5,
                    strokeLinecap: `round`,
                  }),
                  a.connected
                    ? null
                    : (0, E.jsx)(`path`, {
                        d: `M584 245 L592 236 L601 245 M610 245 L619 236 L628 245`,
                        fill: `none`,
                        stroke: `var(--learning-block-color-companion)`,
                        strokeWidth: 3,
                        strokeLinecap: `round`,
                        strokeLinejoin: `round`,
                      }),
                  D.slice(0, a.ionCount).map(([e, t], n) =>
                    (0, E.jsxs)(
                      `g`,
                      {
                        children: [
                          (0, E.jsx)(`circle`, {
                            cx: e,
                            cy: t,
                            r: 8,
                            fill: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                            stroke: `var(--learning-block-color-companion)`,
                            strokeWidth: 1.8,
                          }),
                          (0, E.jsx)(`path`, {
                            d: `M${e - 3} ${t} H${e + 3} M${e} ${t - 3} V${t + 3}`,
                            fill: `none`,
                            stroke: `var(--learning-block-color-companion)`,
                            strokeWidth: 1.7,
                            strokeLinecap: `round`,
                          }),
                        ],
                      },
                      `${a.symbol}-${n}`,
                    ),
                  ),
                  a.connected
                    ? (0, E.jsx)(_, {
                        anchor: { x: 245, y: 231 },
                        toward: { x: 366, y: 231 },
                        size: 1,
                        color: `var(--learning-block-color-secondary)`,
                        strokeWidth: 2.8,
                      })
                    : null,
                ],
              }),
              (0, E.jsx)(O, {
                className: `top-0 left-1/2`,
                children: a.connected
                  ? (0, E.jsx)(t, {
                      id: `learningBlock.cathodicProtection.electrons`,
                      defaultMessage: `e− through lead →`,
                    })
                  : (0, E.jsx)(t, {
                      id: `learningBlock.cathodicProtection.disconnectedLead`,
                      defaultMessage: `lead disconnected`,
                    }),
              }),
              a.connected
                ? (0, E.jsx)(O, {
                    style: { bottom: 56, left: `44%` },
                    children: (0, E.jsx)(t, {
                      id: `learningBlock.cathodicProtection.ionicPath`,
                      defaultMessage: `{material}²+ in soil →`,
                      values: { material: a.symbol },
                    }),
                  })
                : null,
              (0, E.jsxs)(`div`, {
                className: `${w.anodeLabel} absolute flex flex-col items-center text-center text-xs leading-tight`,
                style: { left: `2%`, width: `35%` },
                children: [
                  (0, E.jsx)(`span`, {
                    className: `font-semibold`,
                    children: a.symbol,
                  }),
                  (0, E.jsx)(`span`, {
                    className: `text-token-text-secondary font-semibold`,
                    children: a.connected
                      ? (0, E.jsx)(t, {
                          id: `learningBlock.cathodicProtection.anode`,
                          defaultMessage: `anode · oxidation`,
                        })
                      : (0, E.jsx)(t, {
                          id: `learningBlock.cathodicProtection.anodeDisconnected`,
                          defaultMessage: `anode disconnected`,
                        }),
                  }),
                ],
              }),
              (0, E.jsxs)(`div`, {
                className: `${w.tankLabel} absolute flex flex-col items-center text-center text-xs leading-tight`,
                style: { right: `1%`, width: `44%` },
                children: [
                  (0, E.jsx)(`span`, {
                    className: `font-semibold`,
                    children: (0, E.jsx)(t, {
                      id: `learningBlock.cathodicProtection.steel`,
                      defaultMessage: `steel tank`,
                    }),
                  }),
                  (0, E.jsx)(`span`, {
                    className: `text-token-text-secondary font-semibold`,
                    children: a.connected
                      ? (0, E.jsx)(t, {
                          id: `learningBlock.cathodicProtection.cathode`,
                          defaultMessage: `cathode · reduction`,
                        })
                      : (0, E.jsx)(t, {
                          id: `learningBlock.cathodicProtection.unprotected`,
                          defaultMessage: `unprotected · oxidation`,
                        }),
                  }),
                ],
              }),
            ],
          }),
        });
      }),
      (j = ({ values: e, setValues: t }) => {
        let n = r(),
          i = v(e),
          o =
            i.stage === 0
              ? n.formatMessage({
                  id: `learningBlock.cathodicProtection.stage.disconnected`,
                  defaultMessage: `Disconnected`,
                })
              : i.stage === 1
                ? n.formatMessage({
                    id: `learningBlock.cathodicProtection.stage.connected`,
                    defaultMessage: `Connected`,
                  })
                : n.formatMessage({
                    id: `learningBlock.cathodicProtection.stage.afterUse`,
                    defaultMessage: `After use`,
                  });
        return (0, E.jsx)(l, {
          children: (0, E.jsx)(p, {
            inputs: [
              d(`stage`, b, i, t, {
                sliderStyle: `stepped`,
                showValueInput: !1,
                variable: ``,
                ariaLabel: n.formatMessage({
                  id: `learningBlock.cathodicProtection.stageAria`,
                  defaultMessage: `Cathodic-protection state`,
                }),
                ariaValueText: o,
                editType: a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              }),
            ],
          }),
        });
      }),
      (M = ({ values: e }) => {
        let n = v(e);
        return (0, E.jsxs)(u, {
          reserveLines: 3,
          children: [
            (0, E.jsx)(c, {
              variant: `title`,
              children:
                n.stage === 0
                  ? (0, E.jsx)(t, {
                      id: `learningBlock.cathodicProtection.caption.disconnectedTitle`,
                      defaultMessage: `Disconnected`,
                    })
                  : n.stage === 1
                    ? (0, E.jsx)(t, {
                        id: `learningBlock.cathodicProtection.caption.connectedTitle`,
                        defaultMessage: `Connected`,
                      })
                    : (0, E.jsx)(t, {
                        id: `learningBlock.cathodicProtection.caption.afterUseTitle`,
                        defaultMessage: `After use`,
                      }),
            }),
            (0, E.jsx)(c, {
              children:
                n.stage === 0
                  ? (0, E.jsx)(t, {
                      id: `learningBlock.cathodicProtection.caption.disconnected`,
                      defaultMessage: `The broken lead leaves the steel unprotected.`,
                    })
                  : n.stage === 1
                    ? (0, E.jsx)(t, {
                        id: `learningBlock.cathodicProtection.caption.connected`,
                        defaultMessage: `{material} oxidizes; electrons and ions complete the circuit.`,
                        values: { material: n.symbol },
                      })
                    : (0, E.jsx)(t, {
                        id: `learningBlock.cathodicProtection.caption.afterUse`,
                        defaultMessage: `The {material} anode is consumed while the steel stays intact.`,
                        values: { material: n.symbol },
                      }),
            }),
          ],
        });
      }));
  }))();
}
N();
export { M as Caption, j as Controls, A as Visualization };
//# sourceMappingURL=visualization-552998513fd0.js.map
