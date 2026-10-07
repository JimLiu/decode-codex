import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { n as a, t as o } from "./learning-block-time-loop-b6cb74cababb.js";
import { n as s, r as c } from "./visualization-animations-af8398eaaec2.js";
import {
  a as l,
  n as u,
  r as d,
  t as f,
} from "./control-panel-8a714d48e044.js";
import { n as p, r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { n as g, t as _ } from "./learning-block-path-6cee608f096f.js";
import { n as v, t as y } from "./learning-block-image-icon-22e99e57012f.js";
import { n as ee, t as te } from "./type-f31fc951c570.js";
var b;
function x() {
  return (x = e(() => {
    b =
      `` +
      new URL(
        `image-icon-electrical-house-v1@3x-b921d4ed4997.webp?as=url`,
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
        `image-icon-solar-panel-v1@3x-fbf08fcaf9d3.webp?as=url`,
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
        `image-icon-solar-inverter-v1@3x-9fa956050a7d.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var E;
function D() {
  return (D = e(() => {
    E =
      `` +
      new URL(`image-icon-sun-v1@3x-3a76a726beea.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var O;
function k() {
  return (k = e(() => {
    O =
      `` +
      new URL(
        `image-icon-utility-grid-tower-v1@3x-7015007516aa.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var A;
function j() {
  return (j = e(() => {
    (x(),
      C(),
      T(),
      D(),
      k(),
      (A = {
        house: { colorMode: `semantic`, source: b },
        inverter: { colorMode: `semantic`, source: w },
        panel: { colorMode: `semantic`, source: S },
        sun: { colorMode: `semantic`, source: E },
        utilityGrid: { colorMode: `semantic`, source: O },
      }));
  }))();
}
var M, ne, N, P, F, I, L, R, z;
function B() {
  return (B = e(() => {
    (te(),
      (M = ee.parameters.array_capacity_kw),
      (ne = 0.85),
      (N = 0.005),
      (P = (e, t) => (Number.isFinite(e) ? e : t)),
      (F = (e, t, n) => Math.min(n, Math.max(t, e))),
      (I = (e) => (Math.abs(e) < N ? 0 : e)),
      (L = (e) => ({
        array_capacity_kw: F(
          P(e.array_capacity_kw, M.defaultValue),
          M.min,
          M.max,
        ),
        sunlight_percent: F(P(e.sunlight_percent, 70), 0, 100),
        demand_kw: F(P(e.demand_kw, 3), 0, 12),
      })),
      (R = (e) => {
        let t = L(e),
          n = t.array_capacity_kw * (t.sunlight_percent / 100) * ne,
          r = I(n - t.demand_kw),
          i = r > 0 ? `export` : r < 0 ? `import` : `balanced`;
        return {
          ...t,
          pv_kw: I(n),
          local_kw: Math.min(n, t.demand_kw),
          load_kw: t.demand_kw,
          grid_kw: Math.abs(r),
          net_kw: r,
          mode: i,
        };
      }),
      (z = (e, t) => {
        let n = I(t),
          r = Math.abs(n);
        return `${e.formatNumber(n, { minimumFractionDigits: 1, maximumFractionDigits: r > 0 && r < 0.1 ? 2 : 1 })} kW`;
      }));
  }))();
}
var V, H, U, W, G, K, q, J, Y, X, Z, Q, re, ie, $, ae, oe;
function se() {
  return (se = e(() => {
    (n(),
      l(),
      m(),
      v(),
      g(),
      a(),
      s(),
      j(),
      B(),
      (V = i()),
      (H = `var(--learning-block-color-secondary)`),
      (U = `var(--learning-block-color-primary)`),
      (W = `var(--learning-block-accent)`),
      (G = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (K = 7),
      (q = 0.08),
      (J = (e, t) => (e <= 0 ? 2 : 2.5 + 4 * Math.sqrt(Math.min(1, e / t)))),
      (Y = (e, t) => {
        let n = e.slice(1).map((t, n) => ({
            from: e[n],
            to: t,
            length: Math.hypot(t.x - e[n].x, t.y - e[n].y),
          })),
          r = n.reduce((e, t) => e + t.length, 0),
          i = Math.min(Math.max(t, 0), 1) * r,
          a = 0;
        for (let e of n) {
          if (a + e.length >= i) {
            let t = e.length === 0 ? 0 : (i - a) / e.length;
            return {
              x: e.from.x + (e.to.x - e.from.x) * t,
              y: e.from.y + (e.to.y - e.from.y) * t,
            };
          }
          a += e.length;
        }
        return e[e.length - 1] ?? { x: 0, y: 0 };
      }),
      (X = ({
        amount: e,
        inverterEndX: t,
        points: n,
        progress: r,
        reference: i,
      }) => {
        if (e <= 0) return null;
        let a = Math.min(1, e / i),
          o = Math.max(1, Math.min(4, Math.ceil(a * 4))),
          s = 0.45 + a * 0.55;
        return Array.from({ length: o }, (e, i) => {
          let a = Y(n, (r * s + i / o) % 1),
            c = t != null && a.x < t ? H : U;
          return (0, V.jsxs)(
            `g`,
            {
              transform: `translate(${a.x} ${a.y})`,
              children: [
                (0, V.jsx)(`circle`, { r: `4.5`, fill: G }),
                (0, V.jsx)(`circle`, { r: `3`, fill: c }),
              ],
            },
            i,
          );
        });
      }),
      (Z = ({ detail: e, label: t, secondaryDetail: n }) =>
        (0, V.jsxs)(`div`, {
          className: `flex min-w-0 flex-col items-center justify-start text-center`,
          children: [
            (0, V.jsx)(`span`, {
              className: `text-token-text-primary text-xs font-semibold`,
              children: t,
            }),
            e
              ? (0, V.jsx)(`span`, {
                  className: `text-token-text-secondary text-xs`,
                  children: e,
                })
              : null,
            n
              ? (0, V.jsx)(`span`, {
                  className: `text-token-text-secondary text-xs`,
                  children: n,
                })
              : null,
          ],
        })),
      (Q = ({ className: e, progress: t, state: n }) => {
        let r = Math.max(4, n.array_capacity_kw * 0.85),
          i = J(n.pv_kw, r),
          a = J(n.load_kw, r),
          o = J(n.grid_kw, r),
          s = Math.ceil((n.demand_kw / 12) * 4),
          c = 0.14 + (n.sunlight_percent / 100) * 0.86,
          l = [
            { x: 122, y: 117 },
            { x: 131, y: 117 },
          ],
          u = [
            { x: 182, y: 117 },
            { x: 195, y: 117 },
          ],
          d = [
            { x: 231, y: 117 },
            { x: 220, y: 117 },
            { x: 220, y: 73 },
            { x: 237, y: 73 },
          ],
          f = [
            { x: 231, y: 151 },
            { x: 282, y: 151 },
          ],
          p = [
            { x: 318, y: 151 },
            { x: 329, y: 151 },
          ],
          m = [
            { x: 117, y: 117 },
            { x: 156.5, y: 117 },
            { x: 214, y: 117 },
          ],
          h = [...m, ...d],
          g = [
            ...m,
            { x: 231, y: 151 },
            { x: 300, y: 151 },
            { x: 332, y: 151 },
          ],
          v = [
            { x: 332, y: 151 },
            { x: 300, y: 151 },
            { x: 231, y: 151 },
            { x: 214, y: 117 },
            ...d,
          ];
        return (0, V.jsxs)(`svg`, {
          "aria-hidden": `true`,
          className: e,
          preserveAspectRatio: `xMidYMid meet`,
          viewBox: `0 0 360 178`,
          children: [
            (0, V.jsxs)(`g`, {
              opacity: c,
              stroke: W,
              strokeLinecap: `round`,
              strokeWidth: `3`,
              children: [
                (0, V.jsx)(y, {
                  asset: A.sun,
                  height: 52,
                  width: 52,
                  x: 17,
                  y: 6,
                }),
                [0, 1, 2].map((e) =>
                  (0, V.jsx)(
                    `line`,
                    {
                      x1: 70 + e * 13,
                      y1: 45 - e * 3,
                      x2: 82 + e * 13,
                      y2: 77 - e * 3,
                    },
                    e,
                  ),
                ),
              ],
            }),
            (0, V.jsx)(y, {
              asset: A.panel,
              height: 94,
              width: 118,
              x: 4,
              y: 80,
            }),
            (0, V.jsx)(_, {
              color: H,
              opacity: n.pv_kw > 0 ? 1 : 0.24,
              points: l,
              strokeWidth: i,
              variant: `roundedArrowAccent`,
            }),
            (0, V.jsxs)(`g`, {
              children: [
                (0, V.jsx)(y, {
                  asset: A.inverter,
                  height: 96,
                  width: 43,
                  x: 135,
                  y: 67,
                }),
                (0, V.jsx)(`rect`, {
                  fill: `none`,
                  height: `102`,
                  rx: `8`,
                  stroke: `var(--border-light)`,
                  width: 43,
                  x: 135,
                  y: `64`,
                }),
                (0, V.jsx)(`path`, {
                  d: `M147 94 L152 81 L158 94 L164 81 L169 94`,
                  fill: `none`,
                  stroke: H,
                  strokeWidth: `2.5`,
                }),
                (0, V.jsx)(`path`, {
                  d: `M146 123 Q152 116 158 123 T170 123`,
                  fill: `none`,
                  stroke: U,
                  strokeWidth: `2.5`,
                }),
                (0, V.jsx)(`circle`, {
                  cx: 156.5,
                  cy: `149`,
                  fill: n.pv_kw > 0 ? W : `var(--text-tertiary)`,
                  r: `3.5`,
                }),
              ],
            }),
            (0, V.jsx)(_, {
              color: U,
              opacity: n.pv_kw > 0 ? 1 : 0.24,
              points: u,
              strokeWidth: i,
              variant: `roundedArrowAccent`,
            }),
            (0, V.jsxs)(`g`, {
              children: [
                (0, V.jsx)(y, {
                  asset: A.house,
                  height: 46,
                  width: 45,
                  x: 228,
                  y: 27,
                }),
                (0, V.jsx)(`rect`, {
                  fill: `var(--bg-secondary)`,
                  height: `104`,
                  rx: `5`,
                  stroke: `var(--border-heavy)`,
                  strokeWidth: `1.5`,
                  width: 30,
                  x: 199,
                  y: `63`,
                }),
                [78, 91, 104, 117, 130].map((e) =>
                  (0, V.jsx)(
                    `line`,
                    {
                      stroke: `var(--text-tertiary)`,
                      strokeLinecap: `round`,
                      strokeWidth: `2.5`,
                      x1: 207,
                      x2: 221,
                      y1: e,
                      y2: e,
                    },
                    e,
                  ),
                ),
              ],
            }),
            (0, V.jsx)(_, {
              color: U,
              opacity: n.load_kw > 0 ? 1 : 0.24,
              points: d,
              strokeWidth: a,
              variant: `roundedArrowAccent`,
            }),
            (0, V.jsxs)(`g`, {
              children: [
                (0, V.jsx)(`path`, {
                  d: `M250 42 C240 42 234 49 234 58 C234 65 239 68 241 74 L259 74 C261 68 266 65 266 58 C266 49 260 42 250 42 Z`,
                  fill: n.demand_kw > 0 ? W : `var(--bg-tertiary)`,
                }),
                (0, V.jsx)(`rect`, {
                  fill: `var(--text-tertiary)`,
                  height: `7`,
                  rx: `2`,
                  width: `14`,
                  x: 243,
                  y: `75`,
                }),
                Array.from({ length: 4 }, (e, t) =>
                  (0, V.jsx)(
                    `rect`,
                    {
                      fill: t < s ? W : `var(--border-light)`,
                      height: 7 + t * 7,
                      rx: `1.5`,
                      width: `4`,
                      x: 272 + t * 7,
                      y: 81 - t * 7,
                    },
                    t,
                  ),
                ),
              ],
            }),
            (0, V.jsx)(_, {
              color: n.mode === `balanced` ? `var(--text-tertiary)` : U,
              opacity: n.mode === `balanced` ? 0.6 : 1,
              points: n.mode === `import` ? [...f].reverse() : f,
              strokeWidth: n.mode === `balanced` ? 2 : o,
              variant:
                n.mode === `balanced` ? `guideDashed` : `roundedArrowAccent`,
            }),
            (0, V.jsxs)(`g`, {
              children: [
                (0, V.jsx)(`rect`, {
                  fill: `var(--bg-secondary)`,
                  height: `57`,
                  rx: `6`,
                  stroke: `var(--border-heavy)`,
                  strokeWidth: `1.5`,
                  width: 28,
                  x: 286,
                  y: `122`,
                }),
                (0, V.jsx)(`circle`, {
                  cx: 300,
                  cy: 151,
                  fill: G,
                  r: 9,
                  stroke: `var(--text-tertiary)`,
                  strokeWidth: `1.5`,
                }),
                n.mode === `balanced`
                  ? (0, V.jsx)(`line`, {
                      stroke: `var(--text-tertiary)`,
                      strokeLinecap: `round`,
                      strokeWidth: `2.5`,
                      x1: 295,
                      x2: 305,
                      y1: 151,
                      y2: 151,
                    })
                  : (0, V.jsx)(`path`, {
                      d:
                        n.mode === `import`
                          ? `M295 151 L304 146 L304 156 Z`
                          : `M305 151 L296 146 L296 156 Z`,
                      fill: U,
                    }),
              ],
            }),
            (0, V.jsx)(_, {
              color: n.mode === `balanced` ? `var(--text-tertiary)` : U,
              opacity: n.mode === `balanced` ? 0.6 : 1,
              points: n.mode === `import` ? [...p].reverse() : p,
              strokeWidth: n.mode === `balanced` ? 2 : o,
              variant:
                n.mode === `balanced` ? `guideDashed` : `roundedArrowAccent`,
            }),
            (0, V.jsx)(y, {
              asset: A.utilityGrid,
              height: 116,
              width: 48,
              x: 315,
              y: 60,
            }),
            (0, V.jsx)(X, {
              amount: n.local_kw,
              inverterEndX: 178,
              points: h,
              progress: t,
              reference: r,
            }),
            n.mode === `export`
              ? (0, V.jsx)(X, {
                  amount: n.grid_kw,
                  inverterEndX: 178,
                  points: g,
                  progress: t,
                  reference: r,
                })
              : null,
            n.mode === `import`
              ? (0, V.jsx)(X, {
                  amount: n.grid_kw,
                  points: v,
                  progress: t,
                  reference: r,
                })
              : null,
          ],
        });
      }),
      (re = ({ ariaLabel: e, state: t }) => {
        let n = Math.max(4, t.array_capacity_kw * 0.85),
          r =
            t.mode === `import`
              ? [
                  { x: 111, y: 76 },
                  { x: 78, y: 76 },
                ]
              : [
                  { x: 78, y: 76 },
                  { x: 111, y: 76 },
                ];
        return (0, V.jsx)(`div`, {
          className: `flex h-full w-full items-center justify-center p-2`,
          role: `img`,
          "aria-label": e,
          children: (0, V.jsxs)(`svg`, {
            "aria-hidden": `true`,
            className: `h-full w-full`,
            preserveAspectRatio: `xMidYMid meet`,
            viewBox: `0 0 124 100`,
            children: [
              (0, V.jsx)(`circle`, {
                cx: `21`,
                cy: `19`,
                fill: W,
                opacity: 0.15 + t.sunlight_percent / 120,
                r: `10`,
              }),
              (0, V.jsx)(`path`, {
                d: `M5 63 L48 43 L53 62 L10 82 Z`,
                fill: H,
                fillOpacity: 0.18,
                stroke: U,
                strokeWidth: `2.5`,
              }),
              (0, V.jsx)(_, {
                color: H,
                opacity: t.pv_kw > 0 ? 1 : 0.24,
                points: [
                  { x: 54, y: 61 },
                  { x: 67, y: 61 },
                ],
                strokeWidth: J(t.pv_kw, n),
                variant: `roundedArrowAccent`,
              }),
              (0, V.jsx)(`rect`, {
                fill: `var(--bg-secondary)`,
                height: `40`,
                rx: `4`,
                stroke: `var(--border-heavy)`,
                width: `16`,
                x: `68`,
                y: `41`,
              }),
              (0, V.jsx)(`path`, {
                d: `M89 45 L101 33 L116 45 M91 45 L91 73 L115 73 L115 45`,
                fill: `none`,
                stroke: `var(--text-secondary)`,
                strokeWidth: `2`,
              }),
              (0, V.jsx)(`circle`, {
                cx: `103`,
                cy: `55`,
                fill: t.demand_kw > 0 ? W : `var(--bg-tertiary)`,
                r: `5`,
              }),
              (0, V.jsx)(_, {
                color: U,
                opacity: t.load_kw > 0 ? 1 : 0.24,
                points: [
                  { x: 86, y: 61 },
                  { x: 95, y: 61 },
                ],
                strokeWidth: J(t.load_kw, n),
                variant: `roundedArrowAccent`,
              }),
              (0, V.jsx)(_, {
                color: t.mode === `balanced` ? `var(--text-tertiary)` : U,
                opacity: t.mode === `balanced` ? 0.65 : 1,
                points: r,
                strokeWidth: t.mode === `balanced` ? 2 : J(t.grid_kw, n),
                variant:
                  t.mode === `balanced` ? `guideDashed` : `roundedArrowAccent`,
              }),
              (0, V.jsx)(`path`, {
                d: `M117 50 L113 94 M117 50 L121 94 M114 78 L120 78 M115 66 L119 66 M111 94 L123 94`,
                fill: `none`,
                stroke: `var(--text-secondary)`,
                strokeLinecap: `round`,
                strokeWidth: `2`,
              }),
            ],
          }),
        });
      }),
      (ie = ({ values: e, presentationMode: t = `standard` }) => {
        "use forget";
        let n = r(),
          i = R(e),
          a = t === `thumbnail`,
          { animationTargetRef: s, animationsEnabled: l } = c({ enabled: !a }),
          u = n.formatNumber(i.sunlight_percent / 100, {
            style: `percent`,
            maximumFractionDigits: 0,
          }),
          d = z(n, i.pv_kw),
          f = z(n, i.demand_kw),
          p = z(n, i.grid_kw),
          m =
            i.mode === `export`
              ? n.formatMessage({
                  id: `learningBlock.solarPhotovoltaicSystem.export`,
                  defaultMessage: `Export`,
                })
              : i.mode === `import`
                ? n.formatMessage({
                    id: `learningBlock.solarPhotovoltaicSystem.import`,
                    defaultMessage: `Import`,
                  })
                : n.formatMessage({
                    id: `learningBlock.solarPhotovoltaicSystem.balanced`,
                    defaultMessage: `Balanced`,
                  }),
          h =
            i.mode === `export`
              ? n.formatMessage(
                  {
                    id: `learningBlock.solarPhotovoltaicSystem.visualAriaExport`,
                    defaultMessage: `Grid-connected photovoltaic system. Sunlight is {sunlight}. The array produces {pv} DC, the inverter supplies AC to the {demand} building load, and the meter exports {grid} to the utility grid.`,
                  },
                  { sunlight: u, pv: d, demand: f, grid: p },
                )
              : i.mode === `import`
                ? n.formatMessage(
                    {
                      id: `learningBlock.solarPhotovoltaicSystem.visualAriaImport`,
                      defaultMessage: `Grid-connected photovoltaic system. Sunlight is {sunlight}. The array produces {pv} DC, the inverter supplies available AC, and the meter imports {grid} from the utility grid to complete the {demand} building load.`,
                    },
                    { sunlight: u, pv: d, demand: f, grid: p },
                  )
                : n.formatMessage(
                    {
                      id: `learningBlock.solarPhotovoltaicSystem.visualAriaBalanced`,
                      defaultMessage: `Grid-connected photovoltaic system. Sunlight is {sunlight}. The array produces {pv} DC, the inverter supplies the {demand} building load as AC, and no power crosses the utility meter.`,
                    },
                    { sunlight: u, pv: d, demand: f },
                  );
        if (a) return (0, V.jsx)(re, { ariaLabel: h, state: i });
        let g = n.formatMessage({
            id: `learningBlock.solarPhotovoltaicSystem.animationAria`,
            defaultMessage: `Animated photovoltaic power flow`,
          }),
          _ = (e) =>
            (0, V.jsx)(`div`, {
              className: `flex h-full min-h-0 w-full items-center justify-center px-6 pb-6`,
              children: (0, V.jsxs)(`div`, {
                className: `flex h-full min-h-0 w-full max-w-[820px] flex-col gap-1.5`,
                role: `img`,
                "aria-label": h,
                children: [
                  (0, V.jsxs)(`div`, {
                    className: `grid shrink-0 grid-cols-4 gap-x-2`,
                    children: [
                      (0, V.jsx)(Z, {
                        detail: u,
                        label: n.formatMessage({
                          id: `learningBlock.solarPhotovoltaicSystem.sunlight`,
                          defaultMessage: `Sunlight`,
                        }),
                      }),
                      (0, V.jsx)(Z, {
                        detail: f,
                        label: n.formatMessage({
                          id: `learningBlock.solarPhotovoltaicSystem.buildingLoad`,
                          defaultMessage: `Building load`,
                        }),
                      }),
                      (0, V.jsx)(Z, {
                        detail: m,
                        label: n.formatMessage({
                          id: `learningBlock.solarPhotovoltaicSystem.meter`,
                          defaultMessage: `Meter`,
                        }),
                        secondaryDetail: p,
                      }),
                      (0, V.jsx)(Z, {
                        label: n.formatMessage({
                          id: `learningBlock.solarPhotovoltaicSystem.grid`,
                          defaultMessage: `Utility grid`,
                        }),
                      }),
                    ],
                  }),
                  (0, V.jsx)(`div`, {
                    className: `relative min-h-0 w-full flex-1`,
                    children: (0, V.jsx)(Q, {
                      className: `block h-full w-full`,
                      progress: e,
                      state: i,
                    }),
                  }),
                  (0, V.jsxs)(`div`, {
                    className: `grid shrink-0 grid-cols-3 gap-x-2 pr-12`,
                    children: [
                      (0, V.jsx)(Z, {
                        detail: d,
                        label: n.formatMessage({
                          id: `learningBlock.solarPhotovoltaicSystem.pvArray`,
                          defaultMessage: `PV array`,
                        }),
                      }),
                      (0, V.jsx)(Z, {
                        detail: `DC → AC`,
                        label: n.formatMessage({
                          id: `learningBlock.solarPhotovoltaicSystem.inverter`,
                          defaultMessage: `Inverter`,
                        }),
                      }),
                      (0, V.jsx)(Z, {
                        detail: `AC`,
                        label: n.formatMessage({
                          id: `learningBlock.solarPhotovoltaicSystem.servicePanel`,
                          defaultMessage: `Service panel`,
                        }),
                      }),
                    ],
                  }),
                ],
              }),
            });
        return (0, V.jsx)(`div`, {
          ref: s,
          className: `text-token-text-primary h-[268px] w-full`,
          children: l
            ? (0, V.jsx)(o, {
                ariaLabel: g,
                durationSeconds: K,
                timeStepSeconds: q,
                children: ({ progress: e }) => _(e),
              })
            : _(1),
        });
      }),
      ($ = (e) =>
        Number(
          e
            .trim()
            .replace(/[\u00a0\u202f\s]/g, ``)
            .replace(`,`, `.`),
        )),
      (ae = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = R(e);
        return (0, V.jsx)(d, {
          screenReaderContent: (0, V.jsx)(t, {
            id: `learningBlock.solarPhotovoltaicSystem.controlsDescription`,
            defaultMessage: `Change sunlight and building demand to compare photovoltaic generation with the load and observe whether the utility meter imports or exports power. This basic grid-connected system has no battery and does not provide outage backup.`,
          }),
          children: (0, V.jsx)(h, {
            inputs: [
              p(`sunlight_percent`, { min: 0, max: 100, step: 1 }, a, n, {
                variable: i.formatMessage({
                  id: `learningBlock.solarPhotovoltaicSystem.sunlightControl`,
                  defaultMessage: `Available sunlight`,
                }),
                variableFormat: `text`,
                unit: `%`,
                formatValueForInput: (e) =>
                  i.formatNumber(e, {
                    maximumFractionDigits: 0,
                    useGrouping: !1,
                  }),
                parseInputValue: $,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.solarPhotovoltaicSystem.sunlightControlAria`,
                  defaultMessage: `Available sunlight`,
                }),
              }),
              p(`demand_kw`, { min: 0, max: 12, step: 0.1 }, a, n, {
                variable: i.formatMessage({
                  id: `learningBlock.solarPhotovoltaicSystem.demandControl`,
                  defaultMessage: `Building demand`,
                }),
                variableFormat: `text`,
                unit: `kW`,
                formatValueForInput: (e) =>
                  i.formatNumber(e, {
                    minimumFractionDigits: 1,
                    maximumFractionDigits: 1,
                    useGrouping: !1,
                  }),
                parseInputValue: $,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.solarPhotovoltaicSystem.demandControlAria`,
                  defaultMessage: `Building demand`,
                }),
              }),
            ],
          }),
        });
      }),
      (oe = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = R(e),
          i = z(t, n.demand_kw),
          a = z(t, n.local_kw),
          o = z(t, n.grid_kw),
          s =
            n.mode === `export`
              ? n.demand_kw === 0
                ? t.formatMessage(
                    {
                      id: `learningBlock.solarPhotovoltaicSystem.captionExportOnly`,
                      defaultMessage: `Solar exports {grid} to the grid`,
                    },
                    { grid: o },
                  )
                : t.formatMessage(
                    {
                      id: `learningBlock.solarPhotovoltaicSystem.captionExport`,
                      defaultMessage: `Solar supplies the {demand} building load and exports {grid} to the grid`,
                    },
                    { demand: i, grid: o },
                  )
              : n.mode === `import`
                ? n.local_kw === 0
                  ? t.formatMessage(
                      {
                        id: `learningBlock.solarPhotovoltaicSystem.captionGridOnly`,
                        defaultMessage: `The grid supplies the {demand} building load`,
                      },
                      { demand: i },
                    )
                  : t.formatMessage(
                      {
                        id: `learningBlock.solarPhotovoltaicSystem.captionImport`,
                        defaultMessage: `Solar supplies {local}; the grid supplies the remaining {grid} for the building`,
                      },
                      { local: a, grid: o },
                    )
                : n.demand_kw === 0
                  ? t.formatMessage({
                      id: `learningBlock.solarPhotovoltaicSystem.captionIdle`,
                      defaultMessage: `No generation or demand; no power crosses the meter`,
                    })
                  : t.formatMessage(
                      {
                        id: `learningBlock.solarPhotovoltaicSystem.captionBalanced`,
                        defaultMessage: `Solar exactly meets the {demand} building load; no power crosses the meter`,
                      },
                      { demand: i },
                    );
        return (0, V.jsx)(f, { children: (0, V.jsx)(u, { children: s }) });
      }));
  }))();
}
se();
export {
  oe as SolarPhotovoltaicSystemCaption,
  ae as SolarPhotovoltaicSystemControls,
  ie as SolarPhotovoltaicSystemVisualization,
};
//# sourceMappingURL=visualization-1af877115320.js.map
