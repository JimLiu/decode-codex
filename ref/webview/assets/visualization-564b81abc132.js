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
var g;
function _() {
  return (_ = e(() => {
    g = (e) => {
      let t = e.initial_breeze !== `land-breeze-night`;
      return {
        breeze: t ? `sea-breeze-day` : `land-breeze-night`,
        isDay: t,
        warmerSide: t ? `land` : `sea`,
        surfaceDirection: t ? `onshore` : `offshore`,
      };
    };
  }))();
}
var v, y, b, x, S, C, w;
function T() {
  return (T = e(() => {
    (n(),
      a(),
      l(),
      f(),
      m(),
      _(),
      (v = i()),
      (y = u([
        { value: 0, label: `Sea breeze (day)` },
        { value: 1, label: `Land breeze (night)` },
      ])),
      (b = t({
        sea: {
          id: `learning-blocks.land-and-sea-breeze.sea`,
          defaultMessage: `Sea`,
        },
        land: {
          id: `learning-blocks.land-and-sea-breeze.land`,
          defaultMessage: `Land`,
        },
        warmer: {
          id: `learning-blocks.land-and-sea-breeze.warmer`,
          defaultMessage: `Warmer`,
        },
        cooler: {
          id: `learning-blocks.land-and-sea-breeze.cooler`,
          defaultMessage: `Cooler`,
        },
        high: {
          id: `learning-blocks.land-and-sea-breeze.high`,
          defaultMessage: `High pressure`,
        },
        low: {
          id: `learning-blocks.land-and-sea-breeze.low`,
          defaultMessage: `Low pressure`,
        },
        rises: {
          id: `learning-blocks.land-and-sea-breeze.rises`,
          defaultMessage: `Warm air rises`,
        },
        sinks: {
          id: `learning-blocks.land-and-sea-breeze.sinks`,
          defaultMessage: `Cool air sinks`,
        },
        returnFlow: {
          id: `learning-blocks.land-and-sea-breeze.return-flow`,
          defaultMessage: `Return flow aloft`,
        },
        seaBreeze: {
          id: `learning-blocks.land-and-sea-breeze.sea-breeze`,
          defaultMessage: `Sea breeze · onshore`,
        },
        landBreeze: {
          id: `learning-blocks.land-and-sea-breeze.land-breeze`,
          defaultMessage: `Land breeze · offshore`,
        },
        day: {
          id: `learning-blocks.land-and-sea-breeze.day`,
          defaultMessage: `DAY`,
        },
        night: {
          id: `learning-blocks.land-and-sea-breeze.night`,
          defaultMessage: `NIGHT`,
        },
        seaBreezeOption: {
          id: `learning-blocks.land-and-sea-breeze.sea-breeze-option`,
          defaultMessage: `Sea breeze (day)`,
        },
        landBreezeOption: {
          id: `learning-blocks.land-and-sea-breeze.land-breeze-option`,
          defaultMessage: `Land breeze (night)`,
        },
        controlHelp: {
          id: `learning-blocks.land-and-sea-breeze.control-help`,
          defaultMessage: `Select day or night to reverse the coastal circulation.`,
        },
        selector: {
          id: `learning-blocks.land-and-sea-breeze.selector`,
          defaultMessage: `Coastal state`,
        },
        dayCaption: {
          id: `learning-blocks.land-and-sea-breeze.day-caption`,
          defaultMessage: `Land heats faster: lower pressure over land draws cooler marine air onshore`,
        },
        nightCaption: {
          id: `learning-blocks.land-and-sea-breeze.night-caption`,
          defaultMessage: `Land cools faster: lower pressure over the warmer sea draws air offshore`,
        },
      })),
      (x = ({ children: e, style: t, strong: n = !1, className: r = `` }) =>
        (0, v.jsx)(`span`, {
          className: `pointer-events-none absolute text-center text-xs ${n ? `text-token-text-primary font-semibold` : `text-token-text-secondary`} ${r}`,
          style: t,
          children: e,
        })),
      (S = ({ values: e, presentationMode: t }) => {
        let n = r(),
          i = g(e),
          a = t === `thumbnail`,
          o = i.warmerSide === `land`,
          s = n.formatMessage(b.sea),
          c = n.formatMessage(b.land),
          l = n.formatMessage(b.warmer),
          u = n.formatMessage(b.cooler),
          d = n.formatMessage(b.high),
          f = n.formatMessage(b.low),
          p = n.formatMessage(b.rises),
          m = n.formatMessage(b.sinks),
          _ = n.formatMessage(b.returnFlow),
          y = i.isDay
            ? n.formatMessage(b.seaBreeze)
            : n.formatMessage(b.landBreeze),
          S = i.isDay ? n.formatMessage(b.day) : n.formatMessage(b.night),
          C = n.formatMessage(
            {
              id: `learning-blocks.land-and-sea-breeze.alt`,
              defaultMessage: `{time}: {warmSide} is warmer with lower surface pressure and rising air; {coolSide} is cooler with higher surface pressure and sinking air. The {breezeName} blows {direction} near the surface and returns in the opposite direction aloft.`,
            },
            {
              time: i.isDay ? `Day` : `Night`,
              warmSide: o ? c : s,
              coolSide: o ? s : c,
              breezeName: i.isDay ? `sea breeze` : `land breeze`,
              direction: i.surfaceDirection,
            },
          );
        return (0, v.jsxs)(`div`, {
          role: `img`,
          "aria-label": C,
          "data-learning-block-wide-width": `42rem`,
          className: `text-token-text-primary relative mx-auto w-full overflow-hidden ${a ? `` : `h-[270px]`}`,
          style: { height: a ? 80 : void 0, maxWidth: 680 },
          children: [
            (0, v.jsxs)(`svg`, {
              "aria-hidden": `true`,
              viewBox: `0 0 600 300`,
              preserveAspectRatio: `none`,
              className: `absolute inset-0 h-full w-full`,
              children: [
                (0, v.jsx)(`path`, {
                  d: `M 44 222 Q 146 203 268 216 L 310 234 L 310 272 L 44 272 Z`,
                  fill: `var(--learning-block-color-secondary)`,
                  opacity: `0.2`,
                }),
                (0, v.jsx)(`path`, {
                  d: `M 302 233 Q 330 216 364 222 L 556 222 L 556 272 L 302 272 Z`,
                  fill: `var(--learning-block-accent-surface)`,
                }),
                (0, v.jsx)(`path`, {
                  d: `M 288 218 Q 304 221 320 231`,
                  fill: `none`,
                  stroke: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                  strokeWidth: `7`,
                  strokeLinecap: `round`,
                }),
                i.isDay
                  ? (0, v.jsxs)(v.Fragment, {
                      children: [
                        (0, v.jsx)(h, {
                          path: `M 504 179 C 434 179 338 179 232 179 L 145 179`,
                          endTangent: {
                            from: { x: 205, y: 179 },
                            to: { x: 145, y: 179 },
                          },
                          variant: `roundedArrowAccent`,
                          strokeWidth: 6,
                        }),
                        (0, v.jsx)(h, {
                          path: `M 125 165 C 113 134 113 98 132 75`,
                          endTangent: {
                            from: { x: 119, y: 95 },
                            to: { x: 132, y: 75 },
                          },
                          variant: `roundedArrowAccent`,
                          strokeWidth: 6,
                        }),
                        (0, v.jsx)(h, {
                          path: `M 150 58 C 252 47 371 47 477 58`,
                          endTangent: {
                            from: { x: 422, y: 54 },
                            to: { x: 477, y: 58 },
                          },
                          variant: `roundedArrowAccent`,
                          strokeWidth: 6,
                        }),
                        (0, v.jsx)(h, {
                          path: `M 494 75 C 510 101 510 139 497 165`,
                          endTangent: {
                            from: { x: 505, y: 143 },
                            to: { x: 497, y: 165 },
                          },
                          variant: `roundedArrowAccent`,
                          strokeWidth: 6,
                        }),
                      ],
                    })
                  : (0, v.jsxs)(v.Fragment, {
                      children: [
                        (0, v.jsx)(h, {
                          path: `M 96 179 C 167 179 262 179 369 179 L 455 179`,
                          endTangent: {
                            from: { x: 401, y: 179 },
                            to: { x: 455, y: 179 },
                          },
                          variant: `roundedArrowAccent`,
                          strokeWidth: 6,
                        }),
                        (0, v.jsx)(h, {
                          path: `M 477 165 C 489 134 489 98 470 75`,
                          endTangent: {
                            from: { x: 483, y: 96 },
                            to: { x: 470, y: 75 },
                          },
                          variant: `roundedArrowAccent`,
                          strokeWidth: 6,
                        }),
                        (0, v.jsx)(h, {
                          path: `M 452 58 C 348 47 230 47 124 58`,
                          endTangent: {
                            from: { x: 179, y: 54 },
                            to: { x: 124, y: 58 },
                          },
                          variant: `roundedArrowAccent`,
                          strokeWidth: 6,
                        }),
                        (0, v.jsx)(h, {
                          path: `M 105 75 C 89 101 89 139 102 165`,
                          endTangent: {
                            from: { x: 95, y: 142 },
                            to: { x: 102, y: 165 },
                          },
                          variant: `roundedArrowAccent`,
                          strokeWidth: 6,
                        }),
                      ],
                    }),
              ],
            }),
            a
              ? null
              : (0, v.jsx)(x, {
                  strong: !0,
                  style: { left: `8%`, top: `7%` },
                  children: S,
                }),
            a
              ? null
              : (0, v.jsx)(x, {
                  style: { left: `33%`, top: `24%`, width: `34%` },
                  children: _,
                }),
            a
              ? null
              : (0, v.jsxs)(v.Fragment, {
                  children: [
                    (0, v.jsx)(x, {
                      style: { left: `22%`, top: `38%`, width: `26%` },
                      children: o ? p : m,
                    }),
                    (0, v.jsx)(x, {
                      style: { right: `22%`, top: `38%`, width: `26%` },
                      children: o ? m : p,
                    }),
                  ],
                }),
            a
              ? null
              : (0, v.jsx)(x, {
                  strong: !0,
                  style: {
                    left: `22%`,
                    top: `62%`,
                    width: `56%`,
                    color: `var(--learning-block-accent)`,
                  },
                  children: y,
                }),
            (0, v.jsx)(x, {
              strong: !0,
              style: { left: `8%`, bottom: a ? `2%` : `10%`, width: `38%` },
              children: `${c}${a ? `` : ` · ${o ? l : u} · ${o ? f : d}`}`,
            }),
            (0, v.jsx)(x, {
              strong: !0,
              style: { right: `8%`, bottom: a ? `2%` : `10%`, width: `38%` },
              children: `${s}${a ? `` : ` · ${o ? u : l} · ${o ? d : f}`}`,
            }),
          ],
        });
      }),
      (C = ({ values: e, setValues: t }) => {
        let n = r(),
          i = g(e),
          a = y.map((e) => ({
            ...e,
            label:
              e.value === 0
                ? n.formatMessage(b.seaBreezeOption)
                : n.formatMessage(b.landBreezeOption),
          }));
        return (0, v.jsx)(s, {
          screenReaderContent: n.formatMessage(b.controlHelp),
          children: (0, v.jsx)(p, {
            inputs: [
              d(`initial_breeze`, { min: 0, max: 1, step: 1 }, e, t, {
                value: +!i.isDay,
                mapValue: (e) =>
                  e === 0 ? `sea-breeze-day` : `land-breeze-night`,
                options: a,
                optionLabelFormat: `text`,
                variable: n.formatMessage(b.selector),
                variableFormat: `text`,
                ariaLabel: n.formatMessage(b.selector),
              }),
            ],
          }),
        });
      }),
      (w = ({ values: e }) => {
        let t = r(),
          n = g(e);
        return (0, v.jsx)(c, {
          children: (0, v.jsx)(o, {
            content: n.isDay
              ? t.formatMessage(b.dayCaption)
              : t.formatMessage(b.nightCaption),
          }),
        });
      }));
  }))();
}
T();
export { w as Caption, C as Controls, S as Visualization };
//# sourceMappingURL=visualization-564b81abc132.js.map
