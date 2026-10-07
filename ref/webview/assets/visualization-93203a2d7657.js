import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { a, n as o, r as s, t as c } from "./control-panel-8a714d48e044.js";
import { n as l, r as u, t as d } from "./input-selector-group-55b516b8b3e2.js";
import { n as f, t as p } from "./learning-block-path-6cee608f096f.js";
import { n as m, t as h } from "./learning-block-image-icon-22e99e57012f.js";
import { n as g, t as _ } from "./svg-arrow-110061980a04.js";
var v;
function y() {
  return (y = e(() => {
    v =
      `` +
      new URL(
        `image-icon-cooling-tower-v1@3x-4c2b36f531aa.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var b;
function x() {
  return (x = e(() => {
    b =
      `` +
      new URL(
        `image-icon-reactor-vessel-v1@3x-352e10f80ee2.webp?as=url`,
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
        `image-icon-turbine-v1@3x-fba0bd1a709b.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var w;
function T() {
  return (T = e(() => {
    (y(),
      x(),
      C(),
      (w = {
        coolingTower: { colorMode: `semantic`, source: v },
        reactor: { colorMode: `semantic`, source: b },
        turbine: { colorMode: `semantic`, source: S },
      }));
  }))();
}
var E, D, O, k, A, j, M, N, P, F, I, L, R, z, B, V;
function H() {
  return (H = e(() => {
    (n(),
      a(),
      u(),
      m(),
      f(),
      g(),
      T(),
      (E = i()),
      (D = t({
        coreOption: {
          id: `learningBlocks.nuclearPowerPlant.coreOption`,
          defaultMessage: `Core and primary coolant`,
        },
        steamOption: {
          id: `learningBlocks.nuclearPowerPlant.steamOption`,
          defaultMessage: `Steam generator`,
        },
        turbineOption: {
          id: `learningBlocks.nuclearPowerPlant.turbineOption`,
          defaultMessage: `Turbine and generator`,
        },
        condenserOption: {
          id: `learningBlocks.nuclearPowerPlant.condenserOption`,
          defaultMessage: `Condenser and cooling`,
        },
        completeOption: {
          id: `learningBlocks.nuclearPowerPlant.completeOption`,
          defaultMessage: `Complete cycle`,
        },
        selector: {
          id: `learningBlocks.nuclearPowerPlant.selector`,
          defaultMessage: `Select a stage of the plant cycle`,
        },
        reactorContainment: {
          id: `learningBlocks.nuclearPowerPlant.reactorContainment`,
          defaultMessage: `Reactor core · containment`,
        },
        steamGenerator: {
          id: `learningBlocks.nuclearPowerPlant.steamGenerator`,
          defaultMessage: `Steam generator`,
        },
        turbineChain: {
          id: `learningBlocks.nuclearPowerPlant.turbineChain`,
          defaultMessage: `Turbine → generator → electricity`,
        },
        condenserChain: {
          id: `learningBlocks.nuclearPowerPlant.condenserChain`,
          defaultMessage: `Condenser · cooling tower`,
        },
        primary: {
          id: `learningBlocks.nuclearPowerPlant.primary`,
          defaultMessage: `Primary: pressurized liquid`,
        },
        secondary: {
          id: `learningBlocks.nuclearPowerPlant.secondary`,
          defaultMessage: `Secondary: steam / feedwater`,
        },
        cooling: {
          id: `learningBlocks.nuclearPowerPlant.cooling`,
          defaultMessage: `Cooling water`,
        },
        coreTitle: {
          id: `learningBlocks.nuclearPowerPlant.coreTitle`,
          defaultMessage: `Fission heats the primary loop`,
        },
        coreBody: {
          id: `learningBlocks.nuclearPowerPlant.coreBody`,
          defaultMessage: `Fission heats primary water; pressure keeps it liquid as it circulates.`,
        },
        steamTitle: {
          id: `learningBlocks.nuclearPowerPlant.steamTitle`,
          defaultMessage: `Heat crosses, water does not`,
        },
        steamBody: {
          id: `learningBlocks.nuclearPowerPlant.steamBody`,
          defaultMessage: `Heat crosses into separate secondary water, which becomes steam.`,
        },
        turbineTitle: {
          id: `learningBlocks.nuclearPowerPlant.turbineTitle`,
          defaultMessage: `Steam turns the turbine-generator`,
        },
        turbineBody: {
          id: `learningBlocks.nuclearPowerPlant.turbineBody`,
          defaultMessage: `Secondary steam spins the turbine; the generator produces electricity.`,
        },
        condenserTitle: {
          id: `learningBlocks.nuclearPowerPlant.condenserTitle`,
          defaultMessage: `Cooling removes the remaining heat`,
        },
        condenserBody: {
          id: `learningBlocks.nuclearPowerPlant.condenserBody`,
          defaultMessage: `Cooling water condenses the steam; feedwater returns to be reheated.`,
        },
        completeTitle: {
          id: `learningBlocks.nuclearPowerPlant.completeTitle`,
          defaultMessage: `Three circuits, one energy path`,
        },
        completeBody: {
          id: `learningBlocks.nuclearPowerPlant.completeBody`,
          defaultMessage: `Fission heat drives steam and electricity; cooling removes waste heat.`,
        },
        aria: {
          id: `learningBlocks.nuclearPowerPlant.aria`,
          defaultMessage: `Pressurized-water nuclear power plant schematic. {stage}. The closed primary loop, secondary steam and feedwater loop, and condenser-cooling path remain separate.`,
        },
      })),
      (O = `var(--learning-block-color-primary)`),
      (k = `var(--learning-block-color-secondary)`),
      (A = `var(--learning-block-color-third)`),
      (j = `var(--learning-block-accent)`),
      (M = `var(--learning-block-color-orange)`),
      (N = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (P = (e) =>
        Number.isFinite(e) ? Math.max(0, Math.min(4, Math.round(e))) : 4),
      (F = [
        { option: D.coreOption, title: D.coreTitle, body: D.coreBody },
        { option: D.steamOption, title: D.steamTitle, body: D.steamBody },
        { option: D.turbineOption, title: D.turbineTitle, body: D.turbineBody },
        {
          option: D.condenserOption,
          title: D.condenserTitle,
          body: D.condenserBody,
        },
        {
          option: D.completeOption,
          title: D.completeTitle,
          body: D.completeBody,
        },
      ]),
      (I = ({ active: e, children: t }) =>
        (0, E.jsx)(`span`, {
          className: `min-w-0 text-center text-xs leading-tight break-words ${e ? `text-token-text-primary font-semibold` : `text-token-text-secondary`}`,
          children: t,
        })),
      (L = ({ color: e, label: t, splitStroke: n = !1 }) =>
        (0, E.jsxs)(`span`, {
          className: `text-token-text-secondary inline-flex min-w-0 items-center gap-1.5 text-xs`,
          children: [
            (0, E.jsxs)(`span`, {
              "aria-hidden": `true`,
              className: `inline-flex w-6 shrink-0 items-center`,
              children: [
                (0, E.jsx)(`span`, {
                  className: n ? `w-3 border-t-[3px]` : `w-6 border-t-[3px]`,
                  style: { borderColor: e },
                }),
                n &&
                  (0, E.jsx)(`span`, {
                    className: `w-3 border-t-[3px] border-dashed`,
                    style: { borderColor: e },
                  }),
              ],
            }),
            (0, E.jsx)(`span`, { children: t }),
          ],
        })),
      (R = ({ primaryActive: e, secondaryActive: t, coolingActive: n }) => {
        let r = (e) => (e ? 1 : 0.58);
        return (0, E.jsxs)(`svg`, {
          "aria-hidden": `true`,
          className: `h-full w-full`,
          viewBox: `0 0 244 170`,
          preserveAspectRatio: `xMidYMid meet`,
          children: [
            (0, E.jsx)(`path`, {
              d: `M 7 151 L 7 49 Q 7 14 58 14 Q 109 14 109 49 L 109 151`,
              fill: `color-mix(in srgb, var(--learning-block-color-secondary) 8%, transparent)`,
              stroke: `var(--border-heavy)`,
              strokeWidth: `4`,
            }),
            (0, E.jsx)(`rect`, {
              x: `19`,
              y: `63`,
              width: `33`,
              height: `67`,
              rx: `14`,
              fill: N,
              stroke: O,
              strokeWidth: `5`,
              opacity: r(e),
            }),
            (0, E.jsx)(`path`, {
              d: `M 28 79 L 28 115 M 35 77 L 35 117 M 42 79 L 42 115`,
              stroke: O,
              strokeWidth: `3.5`,
              opacity: r(e),
            }),
            (0, E.jsx)(`rect`, {
              x: `69`,
              y: `44`,
              width: `30`,
              height: `91`,
              rx: `14`,
              fill: N,
              stroke: `var(--border-heavy)`,
              strokeWidth: `4`,
            }),
            (0, E.jsx)(`path`, {
              d: `M 51 76 L 63 76 L 63 66 L 71 66 M 71 118 L 62 118 L 62 128 L 51 128`,
              fill: `none`,
              stroke: O,
              strokeLinecap: `round`,
              strokeLinejoin: `round`,
              strokeWidth: `7`,
              opacity: r(e),
            }),
            (0, E.jsx)(`path`, {
              d: `M 76 63 Q 92 68 78 76 Q 93 84 78 92 Q 93 101 78 111 Q 92 119 77 121`,
              fill: `none`,
              stroke: O,
              strokeLinecap: `round`,
              strokeWidth: `4`,
              opacity: r(e),
            }),
            (0, E.jsx)(`path`, {
              d: `M 95 58 L 118 58 L 118 53 L 128 53`,
              fill: `none`,
              stroke: k,
              strokeLinecap: `round`,
              strokeLinejoin: `round`,
              strokeWidth: `7`,
              opacity: r(t),
            }),
            (0, E.jsx)(`path`, {
              d: `M 126 38 L 158 44 L 158 65 L 126 71 Z`,
              fill: `color-mix(in srgb, var(--learning-block-color-secondary) 12%, var(--learning-block-visualization-surface, var(--bg-primary)))`,
              stroke: k,
              strokeWidth: `4`,
              opacity: r(t),
            }),
            (0, E.jsx)(`rect`, {
              x: `169`,
              y: `42`,
              width: `30`,
              height: `27`,
              rx: `12`,
              fill: N,
              stroke: j,
              strokeWidth: `4`,
              opacity: r(t),
            }),
            (0, E.jsx)(`path`, {
              d: `M 158 55 L 169 55 M 201 55 L 222 55`,
              stroke: j,
              strokeLinecap: `round`,
              strokeWidth: `5`,
              opacity: r(t),
            }),
            (0, E.jsx)(`path`, {
              d: `M 139 72 L 139 94 L 163 94 L 163 108`,
              fill: `none`,
              stroke: k,
              strokeLinecap: `round`,
              strokeLinejoin: `round`,
              strokeWidth: `7`,
              opacity: r(t),
            }),
            (0, E.jsx)(`rect`, {
              x: `126`,
              y: `109`,
              width: `63`,
              height: `29`,
              rx: `13`,
              fill: N,
              stroke: k,
              strokeWidth: `4`,
              opacity: r(t),
            }),
            (0, E.jsx)(`path`, {
              d: `M 132 123 L 185 123`,
              stroke: A,
              strokeWidth: `4`,
              opacity: r(n),
            }),
            (0, E.jsx)(`path`, {
              d: `M 128 140 L 112 140 L 112 146 L 97 146 L 97 121`,
              fill: `none`,
              stroke: k,
              strokeDasharray: `8 4`,
              strokeLinecap: `round`,
              strokeLinejoin: `round`,
              strokeWidth: `6`,
              opacity: r(t),
            }),
            (0, E.jsx)(`path`, {
              d: `M 190 114 L 211 114 M 211 135 L 190 135`,
              stroke: A,
              strokeLinecap: `round`,
              strokeWidth: `6`,
              opacity: r(n),
            }),
            (0, E.jsx)(`path`, {
              d: `M 198 147 Q 203 133 203 112 Q 205 101 218 101 Q 230 101 232 112 Q 232 133 237 147 Z`,
              fill: `color-mix(in srgb, var(--learning-block-color-third) 12%, var(--learning-block-visualization-surface, var(--bg-primary)))`,
              stroke: A,
              strokeWidth: `4`,
              opacity: r(n),
            }),
          ],
        });
      }),
      (z = ({ values: e, presentationMode: t = `standard` }) => {
        let n = r(),
          i = P(e.stage),
          a = t === `thumbnail`,
          o = i === 4,
          s = o || i === 0 || i === 1,
          c = o || i === 1 || i === 2 || i === 3,
          l = o || i === 3,
          u = (e) => (e ? 1 : 0.54),
          d = (e, t) => (e ? t : `var(--border-heavy)`);
        return (0, E.jsx)(`div`, {
          role: `img`,
          "aria-label": n.formatMessage(D.aria, {
            stage: n.formatMessage(F[i].option),
          }),
          className: `text-token-text-primary mx-auto flex h-full w-full max-w-[760px] flex-col`,
          children: a
            ? (0, E.jsx)(R, {
                primaryActive: s,
                secondaryActive: c,
                coolingActive: l,
              })
            : (0, E.jsxs)(`div`, {
                className: `flex h-full min-h-0 w-full flex-col items-center justify-center px-6 pb-6`,
                children: [
                  (0, E.jsxs)(`div`, {
                    className: `grid w-full grid-cols-2 items-end gap-x-5 gap-y-1`,
                    children: [
                      (0, E.jsx)(I, {
                        active: o || i === 0,
                        children: n.formatMessage(D.reactorContainment),
                      }),
                      (0, E.jsx)(I, {
                        active: o || i === 2,
                        children: n.formatMessage(D.turbineChain),
                      }),
                    ],
                  }),
                  (0, E.jsxs)(`svg`, {
                    "aria-hidden": `true`,
                    className: `my-1 h-auto w-full`,
                    viewBox: `0 0 650 290`,
                    preserveAspectRatio: `xMidYMid meet`,
                    children: [
                      (0, E.jsx)(`path`, {
                        d: `M 20 268 L 20 85 Q 20 24 142 24 Q 266 24 266 85 L 266 268`,
                        fill: `color-mix(in srgb, var(--learning-block-color-secondary) 7%, transparent)`,
                        stroke: `var(--border-heavy)`,
                        strokeWidth: `2.5`,
                      }),
                      (0, E.jsx)(`path`, {
                        d: `M 10 268 L 640 268`,
                        stroke: `var(--border-light)`,
                        strokeWidth: `2`,
                      }),
                      (0, E.jsx)(`rect`, {
                        x: `50`,
                        y: `103`,
                        width: `76`,
                        height: `135`,
                        rx: `31`,
                        fill: `none`,
                        stroke: d(o || i === 0, O),
                        strokeWidth: `3.5`,
                      }),
                      (0, E.jsx)(h, {
                        asset: w.reactor,
                        height: 91,
                        width: 68,
                        x: 54,
                        y: 126,
                      }),
                      (0, E.jsx)(`rect`, {
                        x: `181`,
                        y: `67`,
                        width: `82`,
                        height: `184`,
                        rx: `31`,
                        fill: N,
                        stroke: d(o || i === 1, j),
                        strokeWidth: `3.5`,
                      }),
                      (0, E.jsx)(p, {
                        path: `M 127 126 L 157 126 L 157 108 L 196 108`,
                        color: O,
                        strokeWidth: 7,
                        opacity: u(s),
                        endTangent: {
                          from: { x: 165, y: 108 },
                          to: { x: 196, y: 108 },
                        },
                      }),
                      (0, E.jsx)(`path`, {
                        d: `M 196 108 Q 228 97 238 111 Q 220 122 196 115 Q 227 129 238 122 Q 220 140 196 132 Q 226 147 238 139 Q 222 158 196 151 Q 225 169 238 159 Q 222 182 196 171 Q 226 191 238 180 Q 221 206 196 192 Q 225 218 237 201 L 237 220 L 196 220`,
                        fill: `none`,
                        stroke: O,
                        strokeLinecap: `round`,
                        strokeLinejoin: `round`,
                        strokeWidth: `3.5`,
                        opacity: u(s),
                      }),
                      (0, E.jsx)(p, {
                        path: `M 196 220 L 159 220 L 159 238 L 126 238`,
                        color: O,
                        strokeWidth: 7,
                        opacity: u(s),
                        endTangent: {
                          from: { x: 155, y: 238 },
                          to: { x: 126, y: 238 },
                        },
                      }),
                      (0, E.jsx)(`circle`, {
                        cx: `160`,
                        cy: `238`,
                        r: `12`,
                        fill: N,
                        stroke: O,
                        strokeWidth: `3`,
                        opacity: u(s),
                      }),
                      (0, E.jsx)(`path`, {
                        d: `M 165 231 L 153 238 L 165 245 Z`,
                        fill: O,
                        opacity: u(s),
                      }),
                      (0, E.jsx)(p, {
                        path: `M 251 91 L 295 91 L 295 81 L 355 81`,
                        color: k,
                        strokeWidth: 7,
                        opacity: u(c),
                        endTangent: {
                          from: { x: 321, y: 81 },
                          to: { x: 355, y: 81 },
                        },
                      }),
                      (0, E.jsx)(`path`, {
                        d: `M 358 56 L 447 69 L 447 103 L 358 116 Z`,
                        fill: `color-mix(in srgb, var(--learning-block-color-secondary) 12%, var(--learning-block-visualization-surface, var(--bg-primary)))`,
                        stroke: d(o || i === 2, k),
                        strokeWidth: `3.5`,
                      }),
                      (0, E.jsx)(`g`, {
                        opacity: u(c),
                        children: (0, E.jsx)(h, {
                          asset: w.turbine,
                          height: 55,
                          width: 79,
                          x: 363,
                          y: 58,
                        }),
                      }),
                      (0, E.jsx)(`path`, {
                        d: `M 447 86 L 469 86`,
                        stroke: d(o || i === 2, j),
                        strokeWidth: `5`,
                      }),
                      (0, E.jsx)(`rect`, {
                        x: `469`,
                        y: `60`,
                        width: `67`,
                        height: `52`,
                        rx: `21`,
                        fill: N,
                        stroke: d(o || i === 2, j),
                        strokeWidth: `3.5`,
                      }),
                      (0, E.jsx)(`path`, {
                        d: `M 492 74 L 484 94 L 497 92 L 490 103 L 521 78 L 504 81 L 510 71 Z`,
                        fill: o || i === 2 ? j : `var(--text-tertiary)`,
                        opacity: o || i === 2 ? 1 : 0.75,
                      }),
                      (0, E.jsx)(_, {
                        anchor: { x: 543, y: 86 },
                        toward: { x: 632, y: 86 },
                        size: 1.2,
                        color: o || i === 2 ? j : `var(--text-tertiary)`,
                        strokeWidth: 4,
                      }),
                      (0, E.jsx)(p, {
                        path: `M 402 114 L 402 159 L 477 159 L 477 197`,
                        color: k,
                        strokeWidth: 7,
                        opacity: u(c),
                        endTangent: {
                          from: { x: 477, y: 169 },
                          to: { x: 477, y: 197 },
                        },
                      }),
                      (0, E.jsx)(`rect`, {
                        x: `417`,
                        y: `198`,
                        width: `139`,
                        height: `55`,
                        rx: `20`,
                        fill: N,
                        stroke: d(o || i === 3, k),
                        strokeWidth: `3.5`,
                      }),
                      (0, E.jsx)(`path`, {
                        d: `M 430 225 L 542 225 M 450 209 L 440 225 L 450 242 M 476 209 L 466 225 L 476 242 M 502 209 L 492 225 L 502 242 M 528 209 L 518 225 L 528 242`,
                        fill: `none`,
                        stroke: A,
                        strokeWidth: `2.5`,
                        opacity: u(l),
                      }),
                      (0, E.jsx)(p, {
                        path: `M 419 251 L 374 251 L 374 263 L 279 263 L 279 219 L 249 219`,
                        color: k,
                        strokeWidth: 6,
                        dashArray: `11 6`,
                        opacity: u(c),
                        endTangent: {
                          from: { x: 285, y: 219 },
                          to: { x: 249, y: 219 },
                        },
                      }),
                      (0, E.jsx)(`circle`, {
                        cx: `336`,
                        cy: `263`,
                        r: `11`,
                        fill: N,
                        stroke: k,
                        strokeWidth: `3`,
                        opacity: u(c),
                      }),
                      (0, E.jsx)(`path`, {
                        d: `M 341 257 L 329 263 L 341 269 Z`,
                        fill: k,
                        opacity: u(c),
                      }),
                      (0, E.jsx)(h, {
                        asset: w.coolingTower,
                        height: 91,
                        width: 77,
                        x: 565,
                        y: 165,
                      }),
                      (0, E.jsx)(`path`, {
                        d: `M 594 146 Q 587 131 596 121 M 607 145 Q 600 128 610 116 M 619 146 Q 615 134 624 123`,
                        fill: `none`,
                        stroke: A,
                        strokeLinecap: `round`,
                        strokeWidth: `3.5`,
                        opacity: u(l),
                      }),
                      (0, E.jsx)(p, {
                        path: `M 556 214 L 583 214 L 583 192 L 595 192`,
                        color: A,
                        strokeWidth: 6,
                        opacity: u(l),
                        endTangent: {
                          from: { x: 580, y: 192 },
                          to: { x: 595, y: 192 },
                        },
                      }),
                      (0, E.jsx)(p, {
                        path: `M 594 238 L 576 238 L 576 244 L 556 244`,
                        color: A,
                        strokeWidth: 6,
                        opacity: u(l),
                        endTangent: {
                          from: { x: 579, y: 244 },
                          to: { x: 556, y: 244 },
                        },
                      }),
                      (i === 1 || o) &&
                        (0, E.jsxs)(E.Fragment, {
                          children: [
                            (0, E.jsx)(_, {
                              anchor: { x: 184, y: 157 },
                              toward: { x: 248, y: 157 },
                              size: 1.35,
                              color: M,
                              strokeWidth: 5,
                            }),
                            (0, E.jsx)(_, {
                              anchor: { x: 190, y: 178 },
                              toward: { x: 245, y: 178 },
                              size: 1.15,
                              color: M,
                              strokeWidth: 4,
                            }),
                          ],
                        }),
                      (i === 3 || o) &&
                        (0, E.jsxs)(E.Fragment, {
                          children: [
                            (0, E.jsx)(_, {
                              anchor: { x: 527, y: 186 },
                              toward: { x: 527, y: 236 },
                              size: 1.25,
                              color: M,
                              strokeWidth: 4.5,
                            }),
                            (0, E.jsx)(_, {
                              anchor: { x: 546, y: 190 },
                              toward: { x: 546, y: 232 },
                              size: 1.1,
                              color: M,
                              strokeWidth: 4,
                            }),
                          ],
                        }),
                    ],
                  }),
                  (0, E.jsxs)(`div`, {
                    className: `grid w-full grid-cols-2 items-start gap-x-5 gap-y-1`,
                    children: [
                      (0, E.jsx)(I, {
                        active: o || i === 1,
                        children: n.formatMessage(D.steamGenerator),
                      }),
                      (0, E.jsx)(I, {
                        active: o || i === 3,
                        children: n.formatMessage(D.condenserChain),
                      }),
                    ],
                  }),
                  (0, E.jsxs)(`div`, {
                    className: `mt-3 flex w-full flex-wrap items-center justify-center gap-x-5 gap-y-1`,
                    children: [
                      (0, E.jsx)(L, {
                        color: O,
                        label: n.formatMessage(D.primary),
                      }),
                      (0, E.jsx)(L, {
                        color: k,
                        label: n.formatMessage(D.secondary),
                        splitStroke: !0,
                      }),
                      (0, E.jsx)(L, {
                        color: A,
                        label: n.formatMessage(D.cooling),
                      }),
                    ],
                  }),
                ],
              }),
        });
      }),
      (B = ({ values: e, setValues: t }) => {
        let n = r(),
          i = P(e.stage);
        return (0, E.jsx)(s, {
          screenReaderContent: n.formatMessage(D.selector),
          children: (0, E.jsx)(d, {
            inputs: [
              l(`stage`, { min: 0, max: 4, step: 1, variable: `` }, e, t, {
                value: i,
                sliderStyle: `stepped`,
                ariaLabel: n.formatMessage(D.selector),
                ariaValueText: n.formatMessage(F[i].option),
                mapValue: P,
              }),
            ],
          }),
        });
      }),
      (V = ({ values: e }) => {
        let t = r(),
          n = F[P(e.stage)];
        return (0, E.jsxs)(c, {
          reserveLines: 3,
          children: [
            (0, E.jsx)(o, {
              variant: `title`,
              children: t.formatMessage(n.title),
            }),
            (0, E.jsx)(o, { children: t.formatMessage(n.body) }),
          ],
        });
      }));
  }))();
}
H();
export { V as Caption, B as Controls, z as Visualization };
//# sourceMappingURL=visualization-93203a2d7657.js.map
