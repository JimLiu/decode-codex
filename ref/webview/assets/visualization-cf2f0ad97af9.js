import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { a, n as o, r as s, t as c } from "./control-panel-8a714d48e044.js";
import { n as l, r as u, t as d } from "./input-selector-group-55b516b8b3e2.js";
import { n as f, t as p } from "./type-96f57cd357c8.js";
var m, h, g;
function _() {
  return (_ = e(() => {
    (p(),
      (m = (e, t) => (t === 0 ? e : m(t, e % t))),
      (h = (e) => {
        let t = 6 * e ** 2,
          n = e ** 3,
          r = m(t, n);
        return {
          side: e,
          surfaceArea: t,
          volume: n,
          ratioSurface: t / r,
          ratioVolume: n / r,
          surfacePerVolume: t / n,
          enclosedCoreVolume: Math.max(e - 2, 0) ** 3,
        };
      }),
      (g = (e) => {
        let t = f.parameters.side_length,
          n = Number.isFinite(e.side_length)
            ? Math.min(t.max, Math.max(t.min, Math.round(e.side_length)))
            : t.defaultValue;
        return h(n);
      }));
  }))();
}
var v, y, b, x, S, C;
function w() {
  return (w = e(() => {
    (n(),
      a(),
      u(),
      _(),
      (v = i()),
      (y = ({ side: e, selected: t, thumbnail: n = !1 }) => {
        let r = n ? 7 : 12,
          i = e * r,
          a = i * 0.34,
          o = a * 0.58,
          s = 2 + o,
          c = 2 + i,
          l = c + a,
          u = s - o,
          d = l + 2,
          f = s + i + 2,
          p = `var(--learning-block-visualization-surface, var(--bg-primary))`,
          m = Array.from({ length: e - 1 }, (t, n) => (n + 1) / e),
          h = Math.max(e - 2, 0),
          g = h * r,
          _ = g * 0.34,
          y = _ * 0.58,
          b = 2 + r + r * 0.34,
          x = s + r - r * 0.34 * 0.58,
          S = b + g,
          C = S + _,
          w = x - y,
          T = Array.from({ length: h - 1 }, (e, t) => (t + 1) / h);
        return (0, v.jsxs)(`svg`, {
          "aria-hidden": `true`,
          className: `shrink-0`,
          width: d,
          height: f,
          viewBox: `0 0 ${d} ${f}`,
          children: [
            (0, v.jsx)(`polygon`, {
              points: `2,${s} ${c},${s} ${l},${u} ${2 + a},${u}`,
              fill: `var(--learning-block-color-companion)`,
            }),
            (0, v.jsx)(`polygon`, {
              points: `${c},${s} ${l},${u} ${l},${u + i} ${c},${s + i}`,
              fill: `var(--learning-block-color-companion)`,
            }),
            (0, v.jsx)(`rect`, {
              x: 2,
              y: s,
              width: i,
              height: i,
              fill: `var(--learning-block-color-primary)`,
            }),
            m.map((e) =>
              (0, v.jsxs)(
                `g`,
                {
                  stroke: p,
                  strokeWidth: 1.15,
                  children: [
                    (0, v.jsx)(`line`, {
                      x1: 2 + i * e,
                      y1: s,
                      x2: 2 + i * e,
                      y2: s + i,
                    }),
                    (0, v.jsx)(`line`, {
                      x1: 2,
                      y1: s + i * e,
                      x2: c,
                      y2: s + i * e,
                    }),
                    (0, v.jsx)(`line`, {
                      x1: c + a * e,
                      y1: s - o * e,
                      x2: c + a * e,
                      y2: s - o * e + i,
                    }),
                    (0, v.jsx)(`line`, {
                      x1: c,
                      y1: s + i * e,
                      x2: l,
                      y2: u + i * e,
                    }),
                    (0, v.jsx)(`line`, {
                      x1: 2 + i * e,
                      y1: s,
                      x2: 2 + i * e + a,
                      y2: u,
                    }),
                    (0, v.jsx)(`line`, {
                      x1: 2 + a * e,
                      y1: s - o * e,
                      x2: c + a * e,
                      y2: s - o * e,
                    }),
                  ],
                },
                e,
              ),
            ),
            t && h > 0
              ? (0, v.jsxs)(`g`, {
                  children: [
                    (0, v.jsx)(`polygon`, {
                      points: `${b},${x} ${S},${x} ${C},${w} ${b + _},${w}`,
                      fill: `var(--learning-block-color-secondary)`,
                    }),
                    (0, v.jsx)(`polygon`, {
                      points: `${S},${x} ${C},${w} ${C},${w + g} ${S},${x + g}`,
                      fill: `var(--learning-block-color-secondary)`,
                    }),
                    (0, v.jsx)(`rect`, {
                      x: b,
                      y: x,
                      width: g,
                      height: g,
                      fill: `var(--learning-block-color-secondary)`,
                    }),
                    T.map((e) =>
                      (0, v.jsxs)(
                        `g`,
                        {
                          stroke: p,
                          strokeWidth: 0.8,
                          children: [
                            (0, v.jsx)(`line`, {
                              x1: b + g * e,
                              y1: x,
                              x2: b + g * e,
                              y2: x + g,
                            }),
                            (0, v.jsx)(`line`, {
                              x1: b,
                              y1: x + g * e,
                              x2: S,
                              y2: x + g * e,
                            }),
                            (0, v.jsx)(`line`, {
                              x1: S + _ * e,
                              y1: x - y * e,
                              x2: S + _ * e,
                              y2: x - y * e + g,
                            }),
                            (0, v.jsx)(`line`, {
                              x1: S,
                              y1: x + g * e,
                              x2: C,
                              y2: w + g * e,
                            }),
                            (0, v.jsx)(`line`, {
                              x1: b + g * e,
                              y1: x,
                              x2: b + g * e + _,
                              y2: w,
                            }),
                            (0, v.jsx)(`line`, {
                              x1: b + _ * e,
                              y1: x - y * e,
                              x2: S + _ * e,
                              y2: x - y * e,
                            }),
                          ],
                        },
                        e,
                      ),
                    ),
                    (0, v.jsx)(`path`, {
                      d: `M${b} ${x}H${S}L${C} ${w}V${w + g}L${S} ${x + g}H${b}Z M${S} ${x}V${x + g} M${b} ${x}L${b + _} ${w}H${C}`,
                      fill: `none`,
                      stroke: `var(--learning-block-accent)`,
                      strokeWidth: n ? 0.8 : 1.1,
                      strokeLinejoin: `round`,
                    }),
                  ],
                })
              : null,
            (0, v.jsx)(`path`, {
              d: `M2 ${s}H${c}L${l} ${u}V${u + i}L${c} ${s + i}H2Z M${c} ${s}V${s + i} M2 ${s}L${2 + a} ${u}H${l}`,
              fill: `none`,
              stroke: t ? `var(--learning-block-accent)` : p,
              strokeWidth: t ? 1.8 : 1.4,
              strokeLinejoin: `round`,
            }),
          ],
        });
      }),
      (b = ({ cube: e, selected: n }) =>
        (0, v.jsxs)(`div`, {
          className: `text-token-text-secondary flex min-w-0 flex-col items-center gap-0.5 text-center text-xs`,
          children: [
            (0, v.jsx)(`span`, {
              className: n
                ? `text-token-text-primary font-semibold`
                : `font-semibold`,
              children: (0, v.jsx)(t, {
                id: `learningBlock.surfaceAreaToVolumeRatio.edgeLabel`,
                defaultMessage: `Edge {side, number}`,
                values: e,
              }),
            }),
            (0, v.jsx)(`span`, {
              children: (0, v.jsx)(t, {
                id: `learningBlock.surfaceAreaToVolumeRatio.surfaceAreaLabel`,
                defaultMessage: `SA {surfaceArea, number} u²`,
                values: e,
              }),
            }),
            (0, v.jsx)(`span`, {
              children: (0, v.jsx)(t, {
                id: `learningBlock.surfaceAreaToVolumeRatio.volumeLabel`,
                defaultMessage: `V {volume, number} u³`,
                values: e,
              }),
            }),
            (0, v.jsx)(`span`, {
              className: `text-token-text-primary font-semibold`,
              children: (0, v.jsx)(t, {
                id: `learningBlock.surfaceAreaToVolumeRatio.ratioLabel`,
                defaultMessage: `SA:V {ratioSurface, number}:{ratioVolume, number}`,
                values: e,
              }),
            }),
          ],
        })),
      (x = ({ values: e, presentationMode: n }) => {
        "use forget";
        let i = r(),
          a = g(e),
          o = (a.side <= 3 ? [1, 2, 3] : [1, 3, a.side]).map(h),
          s = n === `thumbnail`,
          c = i.formatMessage(
            {
              id: `learningBlock.surfaceAreaToVolumeRatio.visualAria`,
              defaultMessage: `Cube comparison. The selected cube has edge length {side, plural, one {# unit} other {# units}}, surface area {surfaceArea, plural, one {# square unit} other {# square units}}, volume {volume, plural, one {# cubic unit} other {# cubic units}}, and surface-area-to-volume ratio {ratioSurface, number} to {ratioVolume, number}. {enclosedCoreVolume, plural, =0 {There are no fully enclosed core units.} one {One unit cube is fully enclosed.} other {{enclosedCoreVolume, number} unit cubes are fully enclosed.}}`,
            },
            a,
          );
        return (0, v.jsx)(`div`, {
          role: `img`,
          "aria-label": c,
          className: `text-token-text-primary flex h-full min-h-0 w-full items-center justify-center ${s ? `p-1` : `px-6 pb-6`}`,
          children: s
            ? (0, v.jsx)(`div`, {
                className: `flex h-full w-full flex-col items-center justify-center gap-1`,
                children: (0, v.jsxs)(`div`, {
                  className: `flex items-end justify-center gap-1`,
                  children: [
                    (0, v.jsx)(y, {
                      side: a.side === 1 ? 2 : 1,
                      selected: !1,
                      thumbnail: !0,
                    }),
                    (0, v.jsx)(y, {
                      side: a.side,
                      selected: !0,
                      thumbnail: !0,
                    }),
                  ],
                }),
              })
            : (0, v.jsxs)(`div`, {
                className: `flex w-full min-w-0 flex-col items-center justify-center gap-3`,
                children: [
                  (0, v.jsx)(`div`, {
                    className: `grid w-full min-w-0 grid-cols-3 items-end gap-2`,
                    children: o.map((e) => {
                      let t = e.side === a.side;
                      return (0, v.jsxs)(
                        `div`,
                        {
                          className: `flex min-w-0 flex-col items-center gap-1.5`,
                          children: [
                            (0, v.jsx)(`div`, {
                              className: `flex w-full ${e.side >= 5 ? `justify-end` : `justify-center`}`,
                              children: (0, v.jsx)(y, {
                                side: e.side,
                                selected: t,
                              }),
                            }),
                            (0, v.jsx)(b, { cube: e, selected: t }),
                          ],
                        },
                        e.side,
                      );
                    }),
                  }),
                  (0, v.jsx)(`span`, {
                    className: `text-token-text-secondary text-center text-xs`,
                    children: (0, v.jsx)(t, {
                      id: `learningBlock.surfaceAreaToVolumeRatio.coreLabel`,
                      defaultMessage: `{enclosedCoreVolume, plural, =0 {No enclosed core units} one {# enclosed core unit} other {# enclosed core units}}`,
                      values: a,
                    }),
                  }),
                ],
              }),
        });
      }),
      (S = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = g(e),
          o = i.formatMessage({
            id: `learningBlock.surfaceAreaToVolumeRatio.edgeLengthControl`,
            defaultMessage: `Edge length`,
          });
        return (0, v.jsx)(s, {
          screenReaderContent: (0, v.jsx)(t, {
            id: `learningBlock.surfaceAreaToVolumeRatio.controlHelp`,
            defaultMessage: `Change the selected cube's edge length to compare its surface area, volume, and surface-area-to-volume ratio with the other cubes.`,
          }),
          children: (0, v.jsx)(d, {
            inputs: [
              l(`side_length`, { min: 1, max: 6, step: 1, variable: o }, e, n, {
                variableFormat: `text`,
                value: a.side,
                unit: `u`,
                ariaLabel: o,
                ariaValueText: i.formatMessage(
                  {
                    id: `learningBlock.surfaceAreaToVolumeRatio.sideControlValue`,
                    defaultMessage: `{side, plural, one {# unit} other {# units}}, surface-area-to-volume ratio {ratioSurface, number} to {ratioVolume, number}`,
                  },
                  a,
                ),
              }),
            ],
          }),
        });
      }),
      (C = ({ values: e }) => {
        "use forget";
        let n = r(),
          i = g(e),
          a = n
            .formatNumber(i.surfacePerVolume, { maximumFractionDigits: 2 })
            .replace(`,`, `{,}`),
          s = i.ratioVolume === 1 ? `` : `=${a}:1`;
        return (0, v.jsxs)(c, {
          children: [
            (0, v.jsx)(o, {
              format: `katex`,
              content: `\\mathrm{SA:V}=\\frac{${i.surfaceArea}}{${i.volume}}=${i.ratioSurface}:${i.ratioVolume}${s}`,
            }),
            (0, v.jsx)(o, {
              content: (0, v.jsx)(t, {
                id: `learningBlock.surfaceAreaToVolumeRatio.caption`,
                defaultMessage: `{surfacePerVolume, number} square {surfacePerVolume, plural, one {unit} other {units}} of exchange surface per cubic unit of internal volume`,
                values: i,
              }),
            }),
          ],
        });
      }));
  }))();
}
w();
export {
  C as SurfaceAreaToVolumeRatioCaption,
  S as SurfaceAreaToVolumeRatioControls,
  x as SurfaceAreaToVolumeRatioVisualization,
};
//# sourceMappingURL=visualization-cf2f0ad97af9.js.map
