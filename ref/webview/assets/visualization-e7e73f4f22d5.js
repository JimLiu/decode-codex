import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Nin as n,
  Oin as r,
  Rin as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { n as o, s } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as c,
  n as l,
  r as u,
  t as d,
} from "./control-panel-8a714d48e044.js";
import { r as f, t as p } from "./input-selector-group-55b516b8b3e2.js";
import { n as m, t as h } from "./learning-block-path-6cee608f096f.js";
import { n as g, t as _ } from "./learning-block-image-icon-22e99e57012f.js";
var v;
function y() {
  return (y = e(() => {
    v =
      `` +
      new URL(`image-icon-coal-v1@3x-c2724836f1e0.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var b;
function x() {
  return (x = e(() => {
    b =
      `` +
      new URL(
        `image-icon-coal-boiler-v1@3x-aa91028fc107.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var S;
function C() {
  return (C = e(() => {
    S =
      `` +
      new URL(
        `image-icon-electric-generator-v1@3x-fbe935f27a99.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var w;
function T() {
  return (T = e(() => {
    w =
      `` +
      new URL(
        `image-icon-steam-condenser-v1@3x-f639f7b581da.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var E;
function D() {
  return (D = e(() => {
    E =
      `` +
      new URL(
        `image-icon-turbine-v1@3x-c00dd01383fb.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var O;
function k() {
  return (k = e(() => {
    (y(),
      x(),
      C(),
      T(),
      D(),
      (O = {
        coal: { colorMode: `semantic`, source: v },
        boiler: { colorMode: `semantic`, source: b },
        condenser: { colorMode: `semantic`, source: w },
        generator: { colorMode: `semantic`, source: S },
        turbine: { colorMode: `semantic`, source: E },
      }));
  }))();
}
var A, j, M, N, P, F, I, L, R, z, B, V;
function H() {
  return (H = e(() => {
    (s(),
      r(),
      c(),
      f(),
      g(),
      m(),
      k(),
      (A = a()),
      (j = 0),
      (M = 3),
      (N = ({ stage: e }) =>
        Number.isFinite(e) ? Math.min(M, Math.max(j, Math.round(e))) : j),
      (P = t({
        coal: {
          id: `learningBlock.coalPowerPlant.label.coal`,
          defaultMessage: `Coal`,
        },
        boiler: {
          id: `learningBlock.coalPowerPlant.label.boiler`,
          defaultMessage: `Boiler / furnace`,
        },
        flue: {
          id: `learningBlock.coalPowerPlant.label.flue`,
          defaultMessage: `Flue gas`,
        },
        ash: {
          id: `learningBlock.coalPowerPlant.label.ash`,
          defaultMessage: `Ash`,
        },
        steam: {
          id: `learningBlock.coalPowerPlant.label.steam`,
          defaultMessage: `Steam`,
        },
        turbine: {
          id: `learningBlock.coalPowerPlant.label.turbine`,
          defaultMessage: `Turbine`,
        },
        generator: {
          id: `learningBlock.coalPowerPlant.label.generator`,
          defaultMessage: `Generator`,
        },
        transformer: {
          id: `learningBlock.coalPowerPlant.label.transformer`,
          defaultMessage: `Transformer`,
        },
        grid: {
          id: `learningBlock.coalPowerPlant.label.grid`,
          defaultMessage: `To grid`,
        },
        exhaustSteam: {
          id: `learningBlock.coalPowerPlant.label.exhaustSteam`,
          defaultMessage: `Exhaust steam`,
        },
        condenser: {
          id: `learningBlock.coalPowerPlant.label.condenser`,
          defaultMessage: `Condenser`,
        },
        feedwater: {
          id: `learningBlock.coalPowerPlant.label.feedwater`,
          defaultMessage: `Feedwater return`,
        },
        cooling: {
          id: `learningBlock.coalPowerPlant.label.cooling`,
          defaultMessage: `Cooling water in`,
        },
        wasteHeat: {
          id: `learningBlock.coalPowerPlant.label.wasteHeat`,
          defaultMessage: `Waste heat out`,
        },
      })),
      (F = (e, t) => {
        switch (t) {
          case 1:
            return {
              title: e.formatMessage({
                id: `learningBlock.coalPowerPlant.stage.spin.title`,
                defaultMessage: `Steam spins the turbine`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.coalPowerPlant.stage.spin.summary`,
                defaultMessage: `Expanding steam turns the turbine and the shaft that drives the generator.`,
              }),
              control: e.formatMessage({
                id: `learningBlock.coalPowerPlant.control.spin`,
                defaultMessage: `Spin the turbine`,
              }),
            };
          case 2:
            return {
              title: e.formatMessage({
                id: `learningBlock.coalPowerPlant.stage.generate.title`,
                defaultMessage: `Electricity to the grid`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.coalPowerPlant.stage.generate.summary`,
                defaultMessage: `The generator turns rotation into electricity; the transformer raises its voltage.`,
              }),
              control: e.formatMessage({
                id: `learningBlock.coalPowerPlant.control.generate`,
                defaultMessage: `Generate and transmit electricity`,
              }),
            };
          case 3:
            return {
              title: e.formatMessage({
                id: `learningBlock.coalPowerPlant.stage.return.title`,
                defaultMessage: `Water returns`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.coalPowerPlant.stage.return.summary`,
                defaultMessage: `Exhaust steam condenses to water; heat is rejected and feedwater returns to the boiler.`,
              }),
              control: e.formatMessage({
                id: `learningBlock.coalPowerPlant.control.return`,
                defaultMessage: `Condense and return water`,
              }),
            };
          default:
            return {
              title: e.formatMessage({
                id: `learningBlock.coalPowerPlant.stage.heat.title`,
                defaultMessage: `Coal heats boiler water`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.coalPowerPlant.stage.heat.summary`,
                defaultMessage: `Burning coal heats water into steam; flue gas and ash leave separately.`,
              }),
              control: e.formatMessage({
                id: `learningBlock.coalPowerPlant.control.heat`,
                defaultMessage: `Heat water into steam`,
              }),
            };
        }
      }),
      (I = ({ intl: e, message: t, strong: n = !1, style: r }) =>
        (0, A.jsx)(`span`, {
          className: n
            ? `text-token-text-primary pointer-events-none absolute text-center text-xs leading-tight font-semibold`
            : `text-token-text-secondary pointer-events-none absolute text-center text-xs leading-tight`,
          style: r,
          children: (0, A.jsx)(`span`, {
            style: {
              backgroundColor: `var(--learning-block-visualization-surface, var(--bg-primary))`,
            },
            children: e.formatMessage(t),
          }),
        })),
      (L = ({ active: e, color: t, endTangent: n, path: r }) =>
        (0, A.jsx)(h, {
          path: r,
          endTangent: n,
          variant: `roundedArrowAccent`,
          color: t,
          strokeWidth: e ? 7 : 4,
          opacity: e ? 1 : 0.4,
        })),
      (R = ({ stage: e }) => {
        let t = e === 0,
          n = e === 1,
          r = e === 2,
          i = e === 3,
          a = `var(--learning-block-color-primary)`,
          o = `var(--learning-block-color-fourth)`,
          s = `var(--learning-block-color-secondary)`,
          c = `var(--learning-block-color-third)`,
          l = `var(--border-heavy)`;
        return (0, A.jsxs)(`svg`, {
          "aria-hidden": `true`,
          className: `h-full w-full`,
          viewBox: `0 0 120 150`,
          preserveAspectRatio: `xMidYMid meet`,
          children: [
            (0, A.jsx)(`path`, {
              d: `M12 50 L22 42 L31 49 L40 40 L49 51 L12 51 Z`,
              fill: `var(--text-tertiary)`,
              opacity: `0.8`,
            }),
            (0, A.jsx)(h, {
              path: `M14 57 L38 57`,
              endTangent: { from: { x: 28, y: 57 }, to: { x: 38, y: 57 } },
              variant: `roundedArrowAccent`,
              color: c,
              strokeWidth: t ? 6 : 4,
              opacity: t ? 1 : 0.46,
            }),
            (0, A.jsx)(`rect`, {
              x: `40`,
              y: `38`,
              width: `31`,
              height: `57`,
              rx: `7`,
              fill: `var(--bg-secondary)`,
              stroke: t ? `var(--learning-block-accent)` : l,
              strokeWidth: t ? 3 : 2,
            }),
            (0, A.jsx)(`path`, {
              d: `M56 86 C50 81 53 75 56 70 C60 75 65 79 63 84 C61 89 57 90 56 86 Z`,
              fill: `var(--learning-block-accent-surface)`,
              stroke: `var(--learning-block-accent)`,
              strokeWidth: `1.4`,
            }),
            (0, A.jsx)(h, {
              path: `M69 54 L77 54`,
              endTangent: { from: { x: 70, y: 54 }, to: { x: 77, y: 54 } },
              variant: `roundedArrowAccent`,
              color: a,
              strokeWidth: t || n ? 6 : 4,
              opacity: t || n ? 1 : 0.46,
            }),
            (0, A.jsx)(`circle`, {
              cx: `88`,
              cy: `54`,
              r: `11`,
              fill: `var(--bg-secondary)`,
              stroke: n ? `var(--learning-block-accent)` : l,
              strokeWidth: n ? 3 : 2,
            }),
            (0, A.jsx)(`path`, {
              d: `M82 54 L89 46 L89 62 Z M91 54 L97 49 L97 59 Z`,
              fill: `var(--learning-block-accent-surface)`,
              stroke: `var(--learning-block-accent)`,
              strokeWidth: `1.1`,
            }),
            (0, A.jsx)(h, {
              path: `M99 54 L103 54`,
              variant: `solidAccent`,
              color: n || r ? `var(--learning-block-accent)` : l,
              strokeWidth: n || r ? 4 : 2.5,
              opacity: n || r ? 1 : 0.56,
            }),
            (0, A.jsx)(`rect`, {
              x: `103`,
              y: `42`,
              width: `14`,
              height: `24`,
              rx: `3`,
              fill: `var(--bg-secondary)`,
              stroke: r ? `var(--learning-block-accent)` : l,
              strokeWidth: r ? 2.5 : 1.5,
            }),
            (0, A.jsx)(`path`, {
              d: `M108 47 L113 47 L110 52 L114 52 L107 60 L109 54 L106 54 Z`,
              fill: o,
            }),
            (0, A.jsx)(h, {
              path: `M88 65 L88 89`,
              endTangent: { from: { x: 88, y: 78 }, to: { x: 88, y: 89 } },
              variant: `roundedArrowAccent`,
              color: a,
              strokeWidth: i ? 5 : 3,
              opacity: i ? 1 : 0.42,
            }),
            (0, A.jsx)(`rect`, {
              x: `75`,
              y: `91`,
              width: `40`,
              height: `28`,
              rx: `6`,
              fill: `var(--bg-secondary)`,
              stroke: i ? `var(--learning-block-accent)` : l,
              strokeWidth: i ? 3 : 2,
            }),
            (0, A.jsx)(`path`, {
              d: `M82 100 L109 100 M82 108 L109 108`,
              stroke: s,
              strokeWidth: `2`,
              strokeLinecap: `round`,
              opacity: `0.82`,
            }),
            (0, A.jsx)(h, {
              path: `M74 113 L56 113 L56 96`,
              endTangent: { from: { x: 56, y: 106 }, to: { x: 56, y: 96 } },
              variant: `roundedArrowAccent`,
              color: a,
              strokeWidth: i ? 5 : 3,
              opacity: i ? 1 : 0.42,
            }),
            (0, A.jsx)(h, {
              path: `M110 41 L110 28 L117 28`,
              endTangent: { from: { x: 111, y: 28 }, to: { x: 117, y: 28 } },
              variant: `roundedArrowAccent`,
              color: o,
              strokeWidth: r ? 5 : 3,
              opacity: r ? 1 : 0.42,
            }),
            (0, A.jsx)(h, {
              path: `M115 105 L115 134 L84 134`,
              endTangent: { from: { x: 98, y: 134 }, to: { x: 84, y: 134 } },
              variant: `roundedArrowAccent`,
              color: s,
              strokeWidth: i ? 4 : 2.5,
              opacity: i ? 1 : 0.42,
            }),
            (0, A.jsx)(h, {
              path: `M57 38 L57 20`,
              endTangent: { from: { x: 57, y: 29 }, to: { x: 57, y: 20 } },
              variant: `roundedArrowAccent`,
              color: c,
              strokeWidth: t ? 4 : 2.5,
              opacity: t ? 1 : 0.42,
            }),
          ],
        });
      }),
      (z = ({ values: e }) => {
        let t = i(),
          { title: n, summary: r } = F(t, N(e));
        return (0, A.jsxs)(d, {
          reserveLines: 3,
          children: [
            (0, A.jsx)(l, { content: n, variant: `title` }),
            (0, A.jsx)(l, { content: r }),
          ],
        });
      }),
      (B = ({ values: e, setValues: t }) => {
        let r = i(),
          a = N(e),
          { control: s } = F(r, a);
        return (0, A.jsx)(u, {
          screenReaderContent: (0, A.jsx)(n, {
            id: `learningBlock.coalPowerPlant.controlsDescription`,
            defaultMessage: `Move through the generation stages to trace each flow through the coal power plant.`,
          }),
          children: (0, A.jsx)(p, {
            inputs: [
              {
                ariaLabel: r.formatMessage({
                  id: `learningBlock.coalPowerPlant.stageSelector`,
                  defaultMessage: `Generation stage`,
                }),
                ariaValueText: s,
                min: j,
                max: M,
                step: 1,
                value: a,
                sliderStyle: `stepped`,
                showValueInput: !1,
                onChange: (e) =>
                  t(
                    { stage: N({ stage: e }) },
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (V = ({ values: e, presentationMode: t = `standard` }) => {
        let n = i(),
          r = N(e),
          a = t === `thumbnail`,
          o = r === 0,
          s = r === 1,
          c = r === 2,
          l = r === 3,
          { title: u, summary: d } = F(n, r),
          f = `var(--learning-block-color-primary)`,
          p = `var(--learning-block-color-fourth)`,
          m = `var(--learning-block-color-secondary)`,
          g = `var(--learning-block-color-third)`,
          v = `var(--learning-block-accent)`,
          y = `var(--border-heavy)`;
        return (0, A.jsx)(`div`, {
          className: a
            ? `text-token-text-primary h-full w-full`
            : `text-token-text-primary flex h-[260px] w-full items-center justify-center px-6 pb-6`,
          role: `img`,
          "aria-label": n.formatMessage(
            {
              id: `learningBlock.coalPowerPlant.visualizationSummary`,
              defaultMessage: `Coal-fired power plant, {stage}. {summary} The water-steam loop, combustion exhaust and ash, cooling-water path, and electrical output remain separate.`,
            },
            { stage: u, summary: d },
          ),
          children: a
            ? (0, A.jsx)(R, { stage: r })
            : (0, A.jsxs)(`div`, {
                className: `relative h-full w-full max-w-[420px]`,
                children: [
                  (0, A.jsxs)(`svg`, {
                    "aria-hidden": `true`,
                    className: `absolute inset-0 h-full w-full`,
                    viewBox: `0 0 360 260`,
                    preserveAspectRatio: `xMidYMid meet`,
                    children: [
                      (0, A.jsx)(`path`, {
                        d: `M10 153 L43 138 L77 138 L77 158 L10 158 Z`,
                        fill: `var(--bg-tertiary)`,
                        stroke: y,
                        strokeWidth: `1.5`,
                      }),
                      (0, A.jsx)(_, {
                        asset: O.coal,
                        height: 34,
                        width: 62,
                        x: 13,
                        y: 109,
                      }),
                      (0, A.jsx)(L, {
                        active: o,
                        color: g,
                        path: `M43 151 L98 151`,
                        endTangent: {
                          from: { x: 77, y: 151 },
                          to: { x: 98, y: 151 },
                        },
                      }),
                      (0, A.jsx)(`path`, {
                        d: `M75 128 L73 41 L90 41 L95 127 Z`,
                        fill: `var(--bg-secondary)`,
                        stroke: y,
                        strokeWidth: `1.5`,
                      }),
                      (0, A.jsx)(L, {
                        active: o,
                        color: g,
                        path: `M124 92 L124 70 L82 70 L82 28`,
                        endTangent: {
                          from: { x: 82, y: 48 },
                          to: { x: 82, y: 28 },
                        },
                      }),
                      (0, A.jsx)(`path`, {
                        d: `M75 26 C71 20 79 16 83 20 C81 13 91 12 93 20 C96 26 91 30 87 27 Z`,
                        fill: `var(--text-tertiary)`,
                        opacity: `0.52`,
                      }),
                      (0, A.jsx)(`rect`, {
                        x: `99`,
                        y: `91`,
                        width: `67`,
                        height: `102`,
                        rx: `11`,
                        fill: `none`,
                        stroke: o ? v : y,
                        strokeWidth: o ? 3.5 : 2,
                      }),
                      (0, A.jsx)(_, {
                        asset: O.boiler,
                        height: 96,
                        width: 64,
                        x: 101,
                        y: 94,
                      }),
                      (0, A.jsx)(L, {
                        active: o,
                        color: g,
                        path: `M125 193 L125 224`,
                        endTangent: {
                          from: { x: 125, y: 204 },
                          to: { x: 125, y: 224 },
                        },
                      }),
                      (0, A.jsx)(L, {
                        active: o || s,
                        color: f,
                        path: `M155 105 L182 105 L182 118 L200 118`,
                        endTangent: {
                          from: { x: 184, y: 118 },
                          to: { x: 200, y: 118 },
                        },
                      }),
                      (0, A.jsx)(`rect`, {
                        x: `201`,
                        y: `91`,
                        width: `58`,
                        height: `58`,
                        rx: `29`,
                        fill: `var(--bg-secondary)`,
                        stroke: s ? v : y,
                        strokeWidth: s ? 3.5 : 2,
                      }),
                      (0, A.jsx)(_, {
                        asset: O.turbine,
                        height: 52,
                        width: 54,
                        x: 203,
                        y: 94,
                      }),
                      (0, A.jsx)(h, {
                        path: `M258 119 L276 119`,
                        variant: `solidAccent`,
                        color: s || c ? v : y,
                        strokeWidth: s || c ? 6 : 4,
                        opacity: s || c ? 1 : 0.62,
                      }),
                      (0, A.jsx)(`rect`, {
                        x: `277`,
                        y: `94`,
                        width: `45`,
                        height: `50`,
                        rx: `8`,
                        fill: `none`,
                        stroke: c ? v : y,
                        strokeWidth: c ? 3.5 : 2,
                      }),
                      (0, A.jsx)(_, {
                        asset: O.generator,
                        height: 46,
                        width: 45,
                        x: 277,
                        y: 96,
                      }),
                      (0, A.jsx)(L, {
                        active: c,
                        color: p,
                        path: `M323 119 L332 119 L332 151 L338 151`,
                        endTangent: {
                          from: { x: 328, y: 151 },
                          to: { x: 338, y: 151 },
                        },
                      }),
                      (0, A.jsx)(`rect`, {
                        x: `314`,
                        y: `153`,
                        width: `43`,
                        height: `42`,
                        rx: `7`,
                        fill: `var(--bg-secondary)`,
                        stroke: c ? v : y,
                        strokeWidth: c ? 3.5 : 2,
                      }),
                      (0, A.jsx)(`path`, {
                        d: `M321 164 C325 160 329 160 332 164 C335 168 339 168 343 164 M321 174 C325 170 329 170 332 174 C335 178 339 178 343 174 M321 184 C325 180 329 180 332 184 C335 188 339 188 343 184`,
                        fill: `none`,
                        stroke: p,
                        strokeWidth: `1.5`,
                      }),
                      (0, A.jsx)(L, {
                        active: c,
                        color: p,
                        path: `M357 165 L357 75 L348 75`,
                        endTangent: {
                          from: { x: 357, y: 75 },
                          to: { x: 348, y: 75 },
                        },
                      }),
                      (0, A.jsx)(`path`, {
                        d: `M334 55 L325 79 M334 55 L343 79 M329 70 L339 70`,
                        fill: `none`,
                        stroke: y,
                        strokeWidth: `1.5`,
                      }),
                      (0, A.jsx)(L, {
                        active: l,
                        color: f,
                        path: `M229 150 L229 190`,
                        endTangent: {
                          from: { x: 229, y: 170 },
                          to: { x: 229, y: 190 },
                        },
                      }),
                      (0, A.jsx)(`rect`, {
                        x: `200`,
                        y: `192`,
                        width: `98`,
                        height: `50`,
                        rx: `11`,
                        fill: `none`,
                        stroke: l ? v : y,
                        strokeWidth: l ? 3.5 : 2,
                      }),
                      (0, A.jsx)(_, {
                        asset: O.condenser,
                        height: 48,
                        width: 96,
                        x: 201,
                        y: 193,
                      }),
                      (0, A.jsx)(L, {
                        active: l,
                        color: f,
                        path: `M199 235 L178 235 L178 248 L147 248 L147 194`,
                        endTangent: {
                          from: { x: 147, y: 214 },
                          to: { x: 147, y: 194 },
                        },
                      }),
                      (0, A.jsx)(`circle`, {
                        cx: `178`,
                        cy: `248`,
                        r: `10`,
                        fill: `var(--bg-primary)`,
                        stroke: l ? v : y,
                        strokeWidth: l ? 2.5 : 1.5,
                      }),
                      (0, A.jsx)(`path`, {
                        d: `M182 243 L174 248 L182 253 Z`,
                        fill: f,
                      }),
                      (0, A.jsx)(L, {
                        active: l,
                        color: m,
                        path: `M357 207 L299 207`,
                        endTangent: {
                          from: { x: 319, y: 207 },
                          to: { x: 299, y: 207 },
                        },
                      }),
                      (0, A.jsx)(L, {
                        active: l,
                        color: m,
                        path: `M299 227 L323 227 L323 248 L357 248`,
                        endTangent: {
                          from: { x: 339, y: 248 },
                          to: { x: 357, y: 248 },
                        },
                      }),
                    ],
                  }),
                  o
                    ? (0, A.jsxs)(A.Fragment, {
                        children: [
                          (0, A.jsx)(I, {
                            intl: n,
                            message: P.flue,
                            style: { left: `9%`, top: `0%`, width: `29%` },
                          }),
                          (0, A.jsx)(I, {
                            intl: n,
                            message: P.coal,
                            style: { left: `0%`, top: `46%`, width: `19%` },
                          }),
                          (0, A.jsx)(I, {
                            intl: n,
                            message: P.boiler,
                            strong: !0,
                            style: { left: `19%`, top: `20%`, width: `29%` },
                          }),
                          (0, A.jsx)(I, {
                            intl: n,
                            message: P.steam,
                            style: { left: `45%`, top: `25%`, width: `21%` },
                          }),
                          (0, A.jsx)(I, {
                            intl: n,
                            message: P.ash,
                            style: { left: `21%`, top: `85%`, width: `18%` },
                          }),
                        ],
                      })
                    : null,
                  s
                    ? (0, A.jsxs)(A.Fragment, {
                        children: [
                          (0, A.jsx)(I, {
                            intl: n,
                            message: P.steam,
                            style: { left: `38%`, top: `25%`, width: `22%` },
                          }),
                          (0, A.jsx)(I, {
                            intl: n,
                            message: P.turbine,
                            strong: !0,
                            style: { left: `48%`, top: `16%`, width: `28%` },
                          }),
                          (0, A.jsx)(I, {
                            intl: n,
                            message: P.generator,
                            style: { left: `67%`, top: `27%`, width: `33%` },
                          }),
                        ],
                      })
                    : null,
                  c
                    ? (0, A.jsxs)(A.Fragment, {
                        children: [
                          (0, A.jsx)(I, {
                            intl: n,
                            message: P.turbine,
                            style: { left: `51%`, top: `16%`, width: `22%` },
                          }),
                          (0, A.jsx)(I, {
                            intl: n,
                            message: P.generator,
                            strong: !0,
                            style: { left: `66%`, top: `25%`, width: `34%` },
                          }),
                          (0, A.jsx)(I, {
                            intl: n,
                            message: P.transformer,
                            strong: !0,
                            style: { left: `67%`, top: `56%`, width: `33%` },
                          }),
                          (0, A.jsx)(I, {
                            intl: n,
                            message: P.grid,
                            style: { left: `75%`, top: `4%`, width: `25%` },
                          }),
                        ],
                      })
                    : null,
                  l
                    ? (0, A.jsxs)(A.Fragment, {
                        children: [
                          (0, A.jsx)(I, {
                            intl: n,
                            message: P.boiler,
                            style: { left: `18%`, top: `20%`, width: `29%` },
                          }),
                          (0, A.jsx)(I, {
                            intl: n,
                            message: P.exhaustSteam,
                            style: { left: `44%`, top: `58%`, width: `27%` },
                          }),
                          (0, A.jsx)(I, {
                            intl: n,
                            message: P.condenser,
                            strong: !0,
                            style: { left: `44%`, top: `70%`, width: `34%` },
                          }),
                          (0, A.jsx)(I, {
                            intl: n,
                            message: P.feedwater,
                            style: { left: `8%`, top: `94%`, width: `42%` },
                          }),
                          (0, A.jsx)(I, {
                            intl: n,
                            message: P.cooling,
                            style: { left: `71%`, top: `65%`, width: `29%` },
                          }),
                          (0, A.jsx)(I, {
                            intl: n,
                            message: P.wasteHeat,
                            style: { left: `72%`, top: `93%`, width: `28%` },
                          }),
                        ],
                      })
                    : null,
                ],
              }),
        });
      }));
  }))();
}
H();
export {
  z as CoalPowerPlantCaption,
  B as CoalPowerPlantControls,
  V as CoalPowerPlantVisualization,
};
//# sourceMappingURL=visualization-e7e73f4f22d5.js.map
