import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ein as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { a, n as o, r as s, t as c } from "./control-panel-8a714d48e044.js";
import { o as l, r as u } from "./input-selector-0899bf1ff342.js";
import { n as d, r as f, t as p } from "./input-selector-group-55b516b8b3e2.js";
import {
  a as m,
  r as h,
  t as g,
} from "./math-block-coordinate-plane-fb2e16b62849.js";
import { n as _, t as v } from "./learning-block-path-6cee608f096f.js";
import { n as y, t as b } from "./svg-arrow-110061980a04.js";
import { n as x, t as S } from "./type-b367cfc0fc69.js";
var C, w;
function T() {
  return (T = e(() => {
    ((C = `_visualization_u9ls4_2`), (w = { visualization: C }));
  }))();
}
var E, D, O, k, A, j, M, N, P, F, I, L;
function R() {
  return (R = e(() => {
    if (
      (n(),
      a(),
      l(),
      f(),
      m(),
      _(),
      y(),
      S(),
      T(),
      (E = i()),
      (D = {
        looping: {
          profile: [
            { x: 9.5, y: 0 },
            { x: 7.1, y: 3 },
            { x: 4, y: 6.2 },
            { x: 1.1, y: 10 },
          ],
          plume: `M 46 95 C 76 67 96 113 118 79 C 147 37 167 157 202 92 C 234 39 259 165 293 88 C 326 31 356 145 392 88 C 427 42 455 110 494 68 L 494 123 C 461 169 427 90 391 153 C 357 184 331 83 291 174 C 260 187 232 83 201 171 C 172 185 146 81 115 158 C 93 186 70 130 46 106 Z`,
          center: `M 47 101 C 77 81 97 132 117 108 C 148 56 166 178 201 130 C 233 66 258 182 292 133 C 326 71 355 171 392 117 C 428 65 457 139 494 93`,
          thumbnailProfile: `M 24 69 L 19 51 L 14 34 L 9 14`,
          thumbnailPlume: `M 44 39 C 53 27 57 51 66 34 C 75 17 82 67 92 37 C 103 19 112 67 138 27 L 138 52 C 124 75 111 41 101 67 C 89 75 84 40 75 67 C 64 76 59 44 44 44 Z`,
          contact: `M 96 181 C 110 183 122 183 133 180 M 257 180 C 270 183 281 183 294 178`,
        },
        coning: {
          profile: [
            { x: 8.7, y: 0 },
            { x: 7, y: 3 },
            { x: 5.4, y: 6.2 },
            { x: 3.7, y: 10 },
          ],
          plume: `M 46 95 C 157 86 301 68 494 43 L 494 181 C 424 181 373 166 319 156 C 219 136 128 116 46 106 Z`,
          center: `M 47 101 C 168 101 327 111 494 118`,
          thumbnailProfile: `M 22 69 L 18 51 L 15 34 L 11 14`,
          thumbnailPlume: `M 44 39 C 74 36 106 31 138 23 L 138 70 C 106 62 74 52 44 44 Z`,
          contact: `M 432 181 C 451 184 473 183 493 181`,
        },
        fanning: {
          profile: [
            { x: 3.5, y: 0 },
            { x: 4.8, y: 3 },
            { x: 6.1, y: 6.2 },
            { x: 7.8, y: 10 },
          ],
          plume: `M 46 95 C 191 90 339 90 494 86 L 494 117 C 336 113 191 115 46 106 Z`,
          center: `M 47 101 C 188 101 336 102 494 102`,
          thumbnailProfile: `M 10 69 L 14 51 L 19 34 L 24 14`,
          thumbnailPlume: `M 44 39 C 76 36 108 36 138 35 L 138 49 C 106 47 75 47 44 44 Z`,
          layer: { profileMin: 0, profileMax: 10 },
        },
        lofting: {
          profile: [
            { x: 3.1, y: 0 },
            { x: 4.8, y: 2.4 },
            { x: 5.6, y: 3.7 },
            { x: 4, y: 5.2 },
            { x: 1.8, y: 10 },
          ],
          plume: `M 46 95 C 110 62 175 44 249 28 C 333 14 418 15 494 17 L 494 115 C 408 110 340 114 261 116 C 183 119 105 120 46 106 Z`,
          center: `M 47 101 C 146 78 285 58 494 66`,
          thumbnailProfile: `M 10 69 L 17 55 L 20 49 L 15 40 L 9 14`,
          thumbnailPlume: `M 44 39 C 67 27 101 18 138 14 L 138 49 C 100 49 70 48 44 44 Z`,
          layer: { profileMin: 0, profileMax: 3.7 },
        },
        fumigation: {
          profile: [
            { x: 8.8, y: 0 },
            { x: 6.7, y: 2.7 },
            { x: 4.7, y: 4.8 },
            { x: 6.7, y: 6.5 },
            { x: 8.5, y: 10 },
          ],
          plume: `M 46 95 C 170 95 286 100 494 122 L 494 181 C 401 183 348 163 290 147 C 202 126 122 111 46 106 Z`,
          center: `M 47 101 C 156 108 304 145 494 173`,
          thumbnailProfile: `M 24 69 L 19 56 L 13 44 L 20 34 L 25 14`,
          thumbnailPlume: `M 44 39 C 76 38 108 42 138 52 L 138 70 C 107 70 76 55 44 44 Z`,
          layer: { profileMin: 4.8, profileMax: 10 },
          contact: `M 368 181 C 394 184 421 181 445 182 M 456 181 C 469 183 482 182 494 181`,
        },
        trapping: {
          profile: [
            { x: 7.3, y: 0 },
            { x: 6.3, y: 2.8 },
            { x: 5.3, y: 5.7 },
            { x: 7.4, y: 7.1 },
            { x: 8.7, y: 10 },
          ],
          plume: `M 46 95 C 159 93 282 88 494 88 L 494 181 C 434 184 394 176 346 166 C 281 149 222 119 169 111 C 111 102 75 102 46 106 Z`,
          center: `M 47 101 C 139 109 252 144 347 143 C 407 142 452 151 494 159`,
          thumbnailProfile: `M 20 69 L 18 54 L 15 41 L 22 31 L 25 14`,
          thumbnailPlume: `M 44 39 C 72 38 107 38 138 39 L 138 69 C 111 73 92 54 70 48 C 58 44 50 43 44 44 Z`,
          layer: { profileMin: 5.7, profileMax: 10 },
          contact: `M 386 181 C 410 184 434 180 456 182 M 465 181 C 476 183 486 182 494 181`,
        },
      }),
      (O = x.parameters.initial_plume_regime.allowedValues),
      (k = x.parameters.initial_plume_regime.defaultValue),
      (A = (e) => e in D),
      O.some((e) => !A(e)) || !A(k))
    )
      throw Error(
        `Atmospheric pollution plume manifest and regime geometry are inconsistent`,
      );
    ((j = O.filter(A)),
      (M = A(k) ? k : `looping`),
      (N = (e) => (O.includes(e) && A(e) ? e : M)),
      (P = (e) => {
        switch (e) {
          case `looping`:
            return {
              title: t({
                id: `atmospheric-pollution-plume.looping`,
                defaultMessage: `Looping · unstable`,
              }),
              compactTitle: t({
                id: `atmospheric-pollution-plume.compact.looping`,
                defaultMessage: `Looping · unstable`,
              }),
              layer: t({
                id: `atmospheric-pollution-plume.layer.unstable`,
                defaultMessage: `Mixing throughout`,
              }),
              caption: t({
                id: `atmospheric-pollution-plume.caption.looping`,
                defaultMessage: `Strong mixing makes loops and intermittent ground contact`,
              }),
            };
          case `coning`:
            return {
              title: t({
                id: `atmospheric-pollution-plume.coning`,
                defaultMessage: `Coning · near-neutral`,
              }),
              compactTitle: t({
                id: `atmospheric-pollution-plume.compact.coning`,
                defaultMessage: `Coning · near-neutral`,
              }),
              layer: t({
                id: `atmospheric-pollution-plume.layer.neutral`,
                defaultMessage: `Moderate mixing`,
              }),
              caption: t({
                id: `atmospheric-pollution-plume.caption.coning`,
                defaultMessage: `Moderate mixing widens the plume; ground contact occurs farther downwind`,
              }),
            };
          case `fanning`:
            return {
              title: t({
                id: `atmospheric-pollution-plume.fanning`,
                defaultMessage: `Fanning · stable inversion`,
              }),
              compactTitle: t({
                id: `atmospheric-pollution-plume.compact.fanning`,
                defaultMessage: `Fanning · stable`,
              }),
              layer: t({
                id: `atmospheric-pollution-plume.layer.stable`,
                defaultMessage: `Stable across release`,
              }),
              caption: t({
                id: `atmospheric-pollution-plume.caption.fanning`,
                defaultMessage: `Stable air limits vertical spread and keeps the plume aloft`,
              }),
            };
          case `lofting`:
            return {
              title: t({
                id: `atmospheric-pollution-plume.lofting`,
                defaultMessage: `Lofting · inversion below`,
              }),
              compactTitle: t({
                id: `atmospheric-pollution-plume.compact.lofting`,
                defaultMessage: `Lofting · below`,
              }),
              layer: t({
                id: `atmospheric-pollution-plume.layer.below`,
                defaultMessage: `Inversion below release`,
              }),
              caption: t({
                id: `atmospheric-pollution-plume.caption.lofting`,
                defaultMessage: `An inversion below blocks downward mixing, so the plume stays aloft`,
              }),
            };
          case `fumigation`:
            return {
              title: t({
                id: `atmospheric-pollution-plume.fumigation`,
                defaultMessage: `Fumigation · inversion above`,
              }),
              compactTitle: t({
                id: `atmospheric-pollution-plume.compact.fumigation`,
                defaultMessage: `Fumigation · above`,
              }),
              layer: t({
                id: `atmospheric-pollution-plume.layer.above`,
                defaultMessage: `Inversion above release`,
              }),
              caption: t({
                id: `atmospheric-pollution-plume.caption.fumigation`,
                defaultMessage: `An inversion above drives mixing downward, increasing ground exposure`,
              }),
            };
          case `trapping`:
            return {
              title: t({
                id: `atmospheric-pollution-plume.trapping`,
                defaultMessage: `Trapping · capped layer`,
              }),
              compactTitle: t({
                id: `atmospheric-pollution-plume.compact.trapping`,
                defaultMessage: `Trapping · capped`,
              }),
              layer: t({
                id: `atmospheric-pollution-plume.layer.capped`,
                defaultMessage: `Higher inversion cap`,
              }),
              caption: t({
                id: `atmospheric-pollution-plume.caption.trapping`,
                defaultMessage: `A higher cap traps a deeper mixed layer, allowing pollution to accumulate`,
              }),
            };
        }
      }),
      (F = ({ values: e, presentationMode: t }) => {
        let n = r(),
          i = N(e.initial_plume_regime),
          a = D[i],
          o = P(i),
          s = t === `thumbnail`,
          c = n.formatMessage({
            id: `atmospheric-pollution-plume.profile`,
            defaultMessage: `Temperature profile`,
          }),
          l = n.formatMessage({
            id: `atmospheric-pollution-plume.adiabat`,
            defaultMessage: `Dry adiabat`,
          }),
          u = n.formatMessage(
            {
              id: `atmospheric-pollution-plume.aria`,
              defaultMessage: `{regime}. A temperature-versus-height profile sits beside a fixed smokestack. Wind carries the plume rightward. {layer}. {outcome}`,
            },
            {
              regime: n.formatMessage(o.title),
              layer: n.formatMessage(o.layer),
              outcome: n.formatMessage(o.caption),
            },
          );
        if (s) {
          let e = a.layer
            ? {
                y: 14 + ((10 - a.layer.profileMax) / 10) * 56,
                height: ((a.layer.profileMax - a.layer.profileMin) / 10) * 56,
              }
            : null;
          return (0, E.jsx)(`div`, {
            "aria-label": u,
            role: `img`,
            className: `h-full w-full`,
            children: (0, E.jsxs)(`svg`, {
              "aria-hidden": `true`,
              viewBox: `0 0 144 84`,
              className: `block h-full w-full`,
              preserveAspectRatio: `xMidYMid meet`,
              children: [
                e
                  ? (0, E.jsx)(`rect`, {
                      x: `7`,
                      y: e.y,
                      width: `133`,
                      height: e.height,
                      fill: `var(--learning-block-accent-surface)`,
                      opacity: `0.9`,
                    })
                  : null,
                (0, E.jsx)(v, {
                  path: `M 6 70 L 28 70 M 6 70 L 6 13`,
                  variant: `solidNeutral`,
                  strokeWidth: 2,
                }),
                (0, E.jsx)(v, {
                  path: `M 21 69 L 10 14`,
                  variant: `guideDashed`,
                  color: `var(--text-tertiary)`,
                  dashArray: `3 3`,
                  strokeWidth: 1.5,
                }),
                (0, E.jsx)(v, {
                  path: a.thumbnailProfile,
                  variant: `solidAccent`,
                  color: `var(--learning-block-color-secondary)`,
                  strokeWidth: 2.6,
                }),
                (0, E.jsx)(v, {
                  path: `M 34 70 L 141 70`,
                  variant: `solidNeutral`,
                  strokeWidth: 2.4,
                }),
                (0, E.jsx)(`path`, {
                  d: `M 37 70 L 38 39 L 44 39 L 45 70 Z`,
                  fill: `var(--bg-tertiary)`,
                  stroke: `var(--text-secondary)`,
                  strokeLinejoin: `round`,
                  strokeWidth: `1.5`,
                }),
                (0, E.jsx)(`path`, {
                  d: a.thumbnailPlume,
                  fill: `var(--learning-block-color-companion)`,
                  fillOpacity: `0.35`,
                  stroke: `var(--learning-block-color-primary)`,
                  strokeLinejoin: `round`,
                  strokeWidth: `2.4`,
                }),
                (0, E.jsx)(b, {
                  anchor: { x: 52, y: 10 },
                  toward: { x: 98, y: 10 },
                  size: 1,
                  maxLength: 42,
                  strokeWidth: 2,
                  color: `var(--learning-block-accent)`,
                }),
              ],
            }),
          });
        }
        let d = a.layer
            ? [
                {
                  points: [
                    { x: 0, y: a.layer.profileMin },
                    { x: 10, y: a.layer.profileMin },
                    { x: 10, y: a.layer.profileMax },
                    { x: 0, y: a.layer.profileMax },
                  ],
                  fill: `var(--learning-block-accent-surface)`,
                  opacity: 0.9,
                },
              ]
            : [],
          f = a.layer
            ? {
                y: 15 + ((10 - a.layer.profileMax) / 10) * 166,
                height: ((a.layer.profileMax - a.layer.profileMin) / 10) * 166,
              }
            : null;
        return (0, E.jsx)(`div`, {
          "aria-label": u,
          role: `img`,
          className: `text-token-text-primary w-full ${w.visualization}`,
          children: (0, E.jsxs)(`div`, {
            className: `w-full`,
            children: [
              (0, E.jsx)(h, {
                items: [
                  {
                    label: c,
                    stroke: `var(--learning-block-color-secondary)`,
                    strokeWidth: 2.8,
                  },
                  {
                    label: l,
                    stroke: `var(--text-tertiary)`,
                    strokeDasharray: `4 4`,
                    strokeWidth: 1.5,
                  },
                ],
              }),
              (0, E.jsxs)(`div`, {
                className: `text-token-text-secondary flex min-h-6 items-center justify-between gap-2 text-xs font-semibold`,
                children: [
                  (0, E.jsx)(`span`, {
                    children: n.formatMessage({
                      id: `atmospheric-pollution-plume.wind`,
                      defaultMessage: `Wind / downwind →`,
                    }),
                  }),
                  (0, E.jsx)(`span`, {
                    className: `text-right`,
                    children: n.formatMessage(o.layer),
                  }),
                ],
              }),
              (0, E.jsxs)(`div`, {
                className: `flex min-w-0 items-stretch gap-3`,
                children: [
                  (0, E.jsx)(`div`, {
                    "aria-hidden": `true`,
                    className: `h-[168px] w-[28%] min-w-0 shrink-0 sm:h-[196px]`,
                    children: (0, E.jsx)(g, {
                      className: `h-full`,
                      canvasSize: { width: 160, height: 196, padding: 0 },
                      viewport: {
                        mode: `bounds`,
                        bounds: { xMin: 0, xMax: 10, yMin: 0, yMax: 10 },
                        equalScale: !1,
                        paddingUnits: 0,
                      },
                      polygons: d,
                      series: [
                        {
                          kind: `line-segment`,
                          label: l,
                          from: { x: 8, y: 0 },
                          to: { x: 2, y: 10 },
                          stroke: `var(--text-tertiary)`,
                          strokeDasharray: `4 4`,
                          strokeWidth: 1.5,
                        },
                        {
                          kind: `polyline`,
                          label: c,
                          points: a.profile,
                          stroke: `var(--learning-block-color-secondary)`,
                          strokeWidth: 2.8,
                        },
                      ],
                      showAxisLabels: !1,
                      showCoordinateTooltip: !1,
                      svgStyle: { height: `100%` },
                      preserveAspectRatio: `none`,
                    }),
                  }),
                  (0, E.jsxs)(`svg`, {
                    "aria-hidden": `true`,
                    viewBox: `0 0 500 196`,
                    className: `block h-[168px] min-w-0 flex-1 sm:h-[196px]`,
                    preserveAspectRatio: `none`,
                    children: [
                      a.layer && f
                        ? (0, E.jsxs)(E.Fragment, {
                            children: [
                              (0, E.jsx)(`rect`, {
                                x: `2`,
                                y: f.y,
                                width: `495`,
                                height: f.height,
                                fill: `var(--learning-block-accent-surface)`,
                                opacity: `0.8`,
                              }),
                              a.layer.profileMin > 0
                                ? (0, E.jsx)(v, {
                                    path: `M 2 ${f.y + f.height} L 497 ${f.y + f.height}`,
                                    variant: `guideDashed`,
                                    color: `var(--learning-block-accent)`,
                                    dashArray: `5 5`,
                                    strokeWidth: 1.5,
                                  })
                                : null,
                              a.layer.profileMax < 10
                                ? (0, E.jsx)(v, {
                                    path: `M 2 ${f.y} L 497 ${f.y}`,
                                    variant: `guideDashed`,
                                    color: `var(--learning-block-accent)`,
                                    dashArray: `5 5`,
                                    strokeWidth: 1.5,
                                  })
                                : null,
                            ],
                          })
                        : null,
                      (0, E.jsx)(b, {
                        anchor: { x: 146, y: 9 },
                        toward: { x: 286, y: 9 },
                        size: 1,
                        maxLength: 134,
                        strokeWidth: 2,
                        color: `var(--learning-block-accent)`,
                      }),
                      (0, E.jsx)(v, {
                        path: `M 2 182 L 498 182`,
                        variant: `solidNeutral`,
                        strokeWidth: 2,
                      }),
                      (0, E.jsx)(`path`, {
                        d: `M 23 182 L 25 95 L 45 95 L 48 182 Z`,
                        fill: `var(--bg-tertiary)`,
                        stroke: `var(--text-secondary)`,
                        strokeLinejoin: `round`,
                        strokeWidth: `1.5`,
                      }),
                      (0, E.jsx)(`path`, {
                        d: `M 25 102 L 47 102 M 25 109 L 47 109`,
                        fill: `none`,
                        stroke: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                        strokeWidth: `1.5`,
                      }),
                      (0, E.jsx)(`path`, {
                        d: a.plume,
                        fill: `var(--learning-block-color-companion)`,
                        fillOpacity: `0.27`,
                        stroke: `var(--learning-block-color-primary)`,
                        strokeLinejoin: `round`,
                        strokeWidth: `2`,
                      }),
                      (0, E.jsx)(v, {
                        path: a.center,
                        variant: `guideDashed`,
                        color: `var(--learning-block-color-primary)`,
                        dashArray: `6 6`,
                        opacity: 0.76,
                        strokeWidth: 1.5,
                      }),
                      (0, E.jsx)(`circle`, {
                        cx: `46`,
                        cy: `101`,
                        r: `4`,
                        fill: `var(--learning-block-accent)`,
                      }),
                      a.contact
                        ? (0, E.jsx)(v, {
                            path: a.contact,
                            variant: `solidAccent`,
                            color: `var(--learning-block-accent)`,
                            strokeWidth: 3,
                          })
                        : null,
                    ],
                  }),
                ],
              }),
              (0, E.jsxs)(`div`, {
                className: `text-token-text-secondary flex min-w-0 items-start justify-between gap-3 pt-1 text-xs`,
                children: [
                  (0, E.jsx)(`span`, {
                    children: n.formatMessage({
                      id: `atmospheric-pollution-plume.axes`,
                      defaultMessage: `Height ↑ · temp. →`,
                    }),
                  }),
                  (0, E.jsx)(`span`, {
                    className: `text-right`,
                    children: n.formatMessage({
                      id: `atmospheric-pollution-plume.scene`,
                      defaultMessage: `Release · ground`,
                    }),
                  }),
                ],
              }),
            ],
          }),
        });
      }),
      (I = ({ values: e, setValues: t }) => {
        let n = r(),
          i = N(e.initial_plume_regime),
          a = u(
            j.map((e, t) => ({
              value: t,
              label: n.formatMessage(P(e).compactTitle),
              ariaLabel: n.formatMessage(P(e).title),
            })),
          );
        return (0, E.jsx)(s, {
          screenReaderContent: n.formatMessage({
            id: `atmospheric-pollution-plume.controls.help`,
            defaultMessage: `Select an atmospheric regime to compare the temperature profile, plume shape, and ground contact.`,
          }),
          children: (0, E.jsx)(p, {
            inputs: [
              d(
                `initial_plume_regime`,
                { min: 0, max: j.length - 1, step: 1 },
                e,
                t,
                {
                  options: a,
                  optionLabelFormat: `text`,
                  variable: ``,
                  value: j.indexOf(i),
                  mapValue: (e) => j[Math.round(e)] ?? M,
                  ariaLabel: n.formatMessage({
                    id: `atmospheric-pollution-plume.controls.aria`,
                    defaultMessage: `Atmospheric stability regime`,
                  }),
                  ariaValueText: n.formatMessage(P(i).title),
                },
              ),
            ],
          }),
        });
      }),
      (L = ({ values: e }) => {
        let t = r(),
          n = N(e.initial_plume_regime);
        return (0, E.jsx)(c, {
          reserveLines: 3,
          children: (0, E.jsx)(o, { content: t.formatMessage(P(n).caption) }),
        });
      }));
  }))();
}
R();
export { L as Caption, I as Controls, F as Visualization };
//# sourceMappingURL=visualization-5b2b4b7e277a.js.map
