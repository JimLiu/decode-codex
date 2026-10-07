import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ein as t,
  Hcn as n,
  Nin as r,
  Oin as i,
  Rin as a,
  Ucn as o,
  eln as s,
} from "./app-shared-122c56612a72.js";
import { n as c, s as l } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as ee,
  n as te,
  r as u,
  t as ne,
} from "./control-panel-8a714d48e044.js";
import { o as re, r as d } from "./input-selector-0899bf1ff342.js";
import { r as ie, t as f } from "./input-selector-group-55b516b8b3e2.js";
import { n as ae, t as p } from "./learning-block-path-6cee608f096f.js";
import { n as oe, t as m } from "./learning-block-image-icon-22e99e57012f.js";
var h;
function g() {
  return (g = e(() => {
    h =
      `` +
      new URL(
        `image-icon-cloud-v1@3x-5df9f1b0e0cd.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var _;
function v() {
  return (v = e(() => {
    _ =
      `` +
      new URL(
        `image-icon-india-subcontinent-v1@3x-7e307cff261e.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var y;
function b() {
  return (b = e(() => {
    y =
      `` +
      new URL(`image-icon-sun-v1@3x-163dc3084441.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var x;
function S() {
  return (S = e(() => {
    (g(),
      v(),
      b(),
      (x = {
        cloud: { colorMode: `semantic`, source: h },
        india: { colorMode: `semantic`, source: _ },
        sun: { colorMode: `semantic`, source: y },
      }));
  }))();
}
var C, w, T, E, D, O, k, A, j, M, N, P, F, I, L, R, z, B, V;
function H() {
  return (H = e(() => {
    ((C = `_root_hl67d_1`),
      (w = `_maps_hl67d_11`),
      (T = `_panel_hl67d_21`),
      (E = `_active_hl67d_27`),
      (D = `_heading_hl67d_31`),
      (O = `_season_hl67d_43`),
      (k = `_condition_hl67d_47`),
      (A = `_map_hl67d_11`),
      (j = `_label_hl67d_63`),
      (M = `_india_hl67d_73`),
      (N = `_pressure_hl67d_84`),
      (P = `_landPressure_hl67d_98`),
      (F = `_oceanPressure_hl67d_103`),
      (I = `_thumbnail_hl67d_108`),
      (L = `_low_hl67d_125`),
      (R = `_high_hl67d_130`),
      (z = `_geography_hl67d_139`),
      (B = `_wind_hl67d_151`),
      (V = {
        root: C,
        maps: w,
        panel: T,
        active: E,
        heading: D,
        season: O,
        condition: k,
        map: A,
        label: j,
        india: M,
        pressure: N,
        landPressure: P,
        oceanPressure: F,
        thumbnail: I,
        low: L,
        high: R,
        geography: z,
        wind: B,
      }));
  }))();
}
var U, W, G, K, q, J, Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    (o(),
      l(),
      i(),
      ee(),
      re(),
      ie(),
      oe(),
      ae(),
      S(),
      H(),
      (U = s()),
      (W = (e) => (e === `winter` ? `winter` : `summer`)),
      (G = d([
        { value: 0, label: `Summer` },
        { value: 1, label: `Winter` },
      ])),
      (K = `M 10 14 L 290 14 L 290 78 L 273 85 L 263 76 L 249 86 L 236 84 L 226 98 L 212 105 L 203 119 L 194 117 L 185 132 L 176 130 L 174 151 L 166 166 L 161 184 L 153 199 L 145 187 L 139 168 L 129 154 L 122 138 L 110 125 L 101 112 L 88 105 L 73 98 L 58 92 L 43 91 L 31 84 L 17 88 L 10 84 Z`),
      (q = {
        summer: [
          {
            path: `M 35 185 C 50 170, 69 149, 96 122`,
            from: { x: 69, y: 149 },
            to: { x: 96, y: 122 },
          },
          {
            path: `M 68 206 C 79 186, 94 163, 117 140`,
            from: { x: 94, y: 163 },
            to: { x: 117, y: 140 },
          },
          {
            path: `M 183 207 C 182 177, 189 148, 215 112`,
            from: { x: 189, y: 148 },
            to: { x: 215, y: 112 },
          },
        ],
        winter: [
          {
            path: `M 135 79 C 122 103, 96 142, 60 187`,
            from: { x: 96, y: 142 },
            to: { x: 60, y: 187 },
          },
          {
            path: `M 162 91 C 152 125, 134 164, 105 207`,
            from: { x: 134, y: 164 },
            to: { x: 105, y: 207 },
          },
          {
            path: `M 239 80 C 229 113, 211 151, 183 203`,
            from: { x: 211, y: 151 },
            to: { x: 183, y: 203 },
          },
        ],
      }),
      (J = {
        path: `M 183 207 C 187 178, 201 153, 228 128`,
        from: { x: 201, y: 153 },
        to: { x: 228, y: 128 },
      }),
      (Y = ({ season: e, active: t, thumbnail: i }) => {
        let o = a(),
          s = e === `summer`,
          c = s
            ? o.formatMessage({
                id: `learningBlock.monsoonWindReversal.summer`,
                defaultMessage: `Summer`,
              })
            : o.formatMessage({
                id: `learningBlock.monsoonWindReversal.winter`,
                defaultMessage: `Winter`,
              }),
          l = s
            ? o.formatMessage({
                id: `learningBlock.monsoonWindReversal.hotLand`,
                defaultMessage: `hot land · low pressure`,
              })
            : o.formatMessage({
                id: `learningBlock.monsoonWindReversal.coolLand`,
                defaultMessage: `cool land · high pressure`,
              });
        return (0, U.jsxs)(`div`, {
          className: n(V.panel, t && V.active),
          children: [
            !i &&
              (0, U.jsxs)(`div`, {
                className: n(V.heading, `text-xs`),
                children: [
                  (0, U.jsx)(`span`, { className: V.season, children: c }),
                  (0, U.jsx)(`span`, { className: V.condition, children: l }),
                ],
              }),
            (0, U.jsxs)(`div`, {
              className: V.map,
              children: [
                (0, U.jsxs)(`svg`, {
                  viewBox: `0 0 300 216`,
                  "aria-hidden": `true`,
                  children: [
                    (0, U.jsx)(`rect`, {
                      x: `4`,
                      y: `4`,
                      width: `292`,
                      height: `208`,
                      rx: `18`,
                      fill: `color-mix(in srgb, var(--learning-block-color-secondary) 10%, var(--learning-block-visualization-surface, var(--bg-primary)))`,
                    }),
                    i
                      ? (0, U.jsx)(`path`, {
                          d: K,
                          fill: s
                            ? `color-mix(in srgb, var(--learning-block-accent) 15%, var(--learning-block-visualization-surface, var(--bg-primary)))`
                            : `color-mix(in srgb, var(--learning-block-color-companion) 15%, var(--learning-block-visualization-surface, var(--bg-primary)))`,
                          fillOpacity: 1,
                          stroke: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                          strokeWidth: `2`,
                        })
                      : (0, U.jsx)(`g`, {
                          opacity: 0.62,
                          children: (0, U.jsx)(m, {
                            asset: x.india,
                            height: 200,
                            width: 280,
                            x: 10,
                            y: 8,
                          }),
                        }),
                    q[e].map((e, n) => {
                      let r = !i && s && n === 2 ? J : e;
                      return (0, U.jsxs)(
                        `g`,
                        {
                          children: [
                            i
                              ? null
                              : (0, U.jsx)(p, {
                                  path: r.path,
                                  endTangent: { from: r.from, to: r.to },
                                  variant: `roundedArrowAccent`,
                                  color: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                                  strokeWidth: t ? 7.2 : 6.4,
                                  arrowHeadLength: 9,
                                  arrowHeadHalfWidth: 7,
                                  opacity: 0.94,
                                }),
                            (0, U.jsx)(p, {
                              path: r.path,
                              endTangent: { from: r.from, to: r.to },
                              variant: `roundedArrowAccent`,
                              color: s
                                ? `var(--learning-block-accent)`
                                : `var(--learning-block-color-primary)`,
                              strokeWidth: i ? 5 : t ? 3.6 : 3,
                              arrowHeadLength: i ? 11 : 7,
                              arrowHeadHalfWidth: i ? 7 : 5,
                              opacity: t ? 1 : 0.95,
                            }),
                          ],
                        },
                        e.path,
                      );
                    }),
                    s
                      ? (0, U.jsxs)(`g`, {
                          "aria-hidden": `true`,
                          children: [
                            i
                              ? (0, U.jsxs)(U.Fragment, {
                                  children: [
                                    (0, U.jsx)(`path`, {
                                      d: `M 110 99 C 111 92, 117 88, 123 90 C 127 83, 137 84, 141 91 C 150 90, 154 98, 149 103 L 112 103 Z`,
                                      fill: `var(--learning-block-color-secondary)`,
                                      opacity: t ? 0.78 : 0.58,
                                    }),
                                    (0, U.jsx)(`path`, {
                                      d: `M 193 103 C 194 96, 201 92, 207 95 C 211 87, 222 88, 225 96 C 234 95, 239 104, 233 108 L 196 108 Z`,
                                      fill: `var(--learning-block-color-secondary)`,
                                      opacity: t ? 0.78 : 0.58,
                                    }),
                                  ],
                                })
                              : (0, U.jsxs)(`g`, {
                                  opacity: t ? 0.9 : 0.68,
                                  children: [
                                    (0, U.jsx)(m, {
                                      asset: x.cloud,
                                      height: 30,
                                      width: 46,
                                      x: 108,
                                      y: 77,
                                    }),
                                    (0, U.jsx)(m, {
                                      asset: x.cloud,
                                      height: 30,
                                      width: 46,
                                      x: 191,
                                      y: 82,
                                    }),
                                  ],
                                }),
                            [117, 130, 143, 201, 214, 227].map((e, n) => {
                              let r = `M ${e} ${n < 3 ? 107 : 112} l -3 8`;
                              return (0, U.jsxs)(
                                `g`,
                                {
                                  children: [
                                    i
                                      ? null
                                      : (0, U.jsx)(`path`, {
                                          d: r,
                                          stroke: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                                          strokeWidth: `5`,
                                          strokeLinecap: `round`,
                                          opacity: 0.94,
                                        }),
                                    (0, U.jsx)(`path`, {
                                      d: r,
                                      stroke: `var(--learning-block-color-primary)`,
                                      strokeWidth: `2.3`,
                                      strokeLinecap: `round`,
                                      opacity: t ? 0.96 : 0.78,
                                    }),
                                  ],
                                },
                                e,
                              );
                            }),
                          ],
                        })
                      : (0, U.jsx)(`g`, {
                          "aria-hidden": `true`,
                          opacity: t ? 0.72 : 0.56,
                          children: i
                            ? (0, U.jsxs)(U.Fragment, {
                                children: [
                                  (0, U.jsx)(`circle`, {
                                    cx: `91`,
                                    cy: `109`,
                                    r: `7`,
                                    fill: `var(--learning-block-color-companion)`,
                                  }),
                                  [0, 1, 2, 3, 4, 5, 6, 7].map((e) => {
                                    let t = (e * Math.PI) / 4,
                                      n = 91 + Math.cos(t) * 10,
                                      r = 109 + Math.sin(t) * 10,
                                      i = 91 + Math.cos(t) * 14,
                                      a = 109 + Math.sin(t) * 14;
                                    return (0, U.jsx)(
                                      `path`,
                                      {
                                        d: `M ${n} ${r} L ${i} ${a}`,
                                        stroke: `var(--learning-block-color-companion)`,
                                        strokeWidth: `1.8`,
                                        strokeLinecap: `round`,
                                      },
                                      e,
                                    );
                                  }),
                                ],
                              })
                            : (0, U.jsx)(m, {
                                asset: x.sun,
                                height: 34,
                                width: 34,
                                x: 74,
                                y: 92,
                              }),
                        }),
                  ],
                }),
                (0, U.jsx)(`span`, {
                  className: n(
                    V.pressure,
                    V.landPressure,
                    s ? V.low : V.high,
                    `text-xs`,
                  ),
                  "aria-hidden": `true`,
                  children: s
                    ? (0, U.jsx)(r, {
                        id: `learningBlock.monsoonWindReversal.lowPressureAbbreviation`,
                        defaultMessage: `L`,
                      })
                    : (0, U.jsx)(r, {
                        id: `learningBlock.monsoonWindReversal.highPressureAbbreviation`,
                        defaultMessage: `H`,
                      }),
                }),
                (0, U.jsx)(`span`, {
                  className: n(
                    V.pressure,
                    V.oceanPressure,
                    s ? V.high : V.low,
                    `text-xs`,
                  ),
                  "aria-hidden": `true`,
                  children: s
                    ? (0, U.jsx)(r, {
                        id: `learningBlock.monsoonWindReversal.highPressureAbbreviation`,
                        defaultMessage: `H`,
                      })
                    : (0, U.jsx)(r, {
                        id: `learningBlock.monsoonWindReversal.lowPressureAbbreviation`,
                        defaultMessage: `L`,
                      }),
                }),
                !i &&
                  (0, U.jsx)(U.Fragment, {
                    children: (0, U.jsx)(`span`, {
                      className: n(V.label, V.india, `text-xs`),
                      children: (0, U.jsx)(r, {
                        id: `learningBlock.monsoonWindReversal.india`,
                        defaultMessage: `India`,
                      }),
                    }),
                  }),
              ],
            }),
            !i &&
              (0, U.jsxs)(U.Fragment, {
                children: [
                  (0, U.jsxs)(`div`, {
                    className: n(V.geography, `text-xs`),
                    children: [
                      (0, U.jsx)(`span`, {
                        children: (0, U.jsx)(r, {
                          id: `learningBlock.monsoonWindReversal.arabianSea`,
                          defaultMessage: `Arabian Sea`,
                        }),
                      }),
                      (0, U.jsx)(`span`, {
                        children: (0, U.jsx)(r, {
                          id: `learningBlock.monsoonWindReversal.bayOfBengal`,
                          defaultMessage: `Bay of Bengal`,
                        }),
                      }),
                    ],
                  }),
                  (0, U.jsx)(`div`, {
                    className: n(V.wind, `text-xs`),
                    children: s
                      ? (0, U.jsx)(r, {
                          id: `learningBlock.monsoonWindReversal.southwestWind`,
                          defaultMessage: `SW · moist onshore`,
                        })
                      : (0, U.jsx)(r, {
                          id: `learningBlock.monsoonWindReversal.northeastWind`,
                          defaultMessage: `NE · mainly dry offshore`,
                        }),
                  }),
                ],
              }),
          ],
        });
      }),
      (X = ({ values: e, presentationMode: t = `standard` }) => {
        let r = a(),
          i = W(e.initial_season),
          o = t === `thumbnail`,
          s = o
            ? i === `summer`
              ? r.formatMessage({
                  id: `learningBlock.monsoonWindReversal.summerThumbnailAria`,
                  defaultMessage: `South Asia summer monsoon thumbnail: low pressure over hot land draws moist southwest winds from the Indian Ocean toward India, bringing rain.`,
                })
              : r.formatMessage({
                  id: `learningBlock.monsoonWindReversal.winterThumbnailAria`,
                  defaultMessage: `South Asia winter monsoon thumbnail: high pressure over cool land sends mainly dry northeast winds toward the Indian Ocean.`,
                })
            : i === `summer`
              ? r.formatMessage({
                  id: `learningBlock.monsoonWindReversal.summerAria`,
                  defaultMessage: `Paired South Asia monsoon maps, with summer highlighted: lower pressure over hot land and higher pressure over the Indian Ocean draw moist southwest winds across the Arabian Sea and Bay of Bengal toward India, producing rain. The winter map shows the opposite, mainly dry northeast flow.`,
                })
              : r.formatMessage({
                  id: `learningBlock.monsoonWindReversal.winterAria`,
                  defaultMessage: `Paired South Asia monsoon maps, with winter highlighted: higher pressure over cool land and lower pressure over the Indian Ocean send mainly dry northeast winds offshore. The summer map shows the opposite, moist southwest flow and rain over India.`,
                });
        return (0, U.jsx)(`div`, {
          className: n(V.root, `text-token-text-primary`),
          role: `img`,
          "aria-label": s,
          children: (0, U.jsx)(`div`, {
            className: n(V.maps, o && V.thumbnail),
            children: o
              ? (0, U.jsx)(Y, { season: i, active: !0, thumbnail: !0 })
              : (0, U.jsxs)(U.Fragment, {
                  children: [
                    (0, U.jsx)(Y, {
                      season: `summer`,
                      active: i === `summer`,
                      thumbnail: !1,
                    }),
                    (0, U.jsx)(Y, {
                      season: `winter`,
                      active: i === `winter`,
                      thumbnail: !1,
                    }),
                  ],
                }),
          }),
        });
      }),
      (Z = ({ values: e, setValues: n }) => {
        let i = a(),
          o = W(e.initial_season),
          s = i.formatMessage({
            id: `learningBlock.monsoonWindReversal.seasonControl`,
            defaultMessage: `Season`,
          }),
          l = G.map((e) => ({
            ...e,
            label: i.formatMessage(
              e.value === 0
                ? t({
                    id: `learningBlock.monsoonWindReversal.summerOption`,
                    defaultMessage: `Summer`,
                  })
                : t({
                    id: `learningBlock.monsoonWindReversal.winterOption`,
                    defaultMessage: `Winter`,
                  }),
            ),
          }));
        return (0, U.jsx)(u, {
          screenReaderContent: (0, U.jsx)(r, {
            id: `learningBlock.monsoonWindReversal.controlsDescription`,
            defaultMessage: `Choose summer or winter to highlight the reversed pressure pattern, prevailing wind, and moisture path.`,
          }),
          children: (0, U.jsx)(f, {
            inputs: [
              {
                ariaLabel: s,
                min: 0,
                max: 1,
                step: 1,
                value: o === `summer` ? 0 : 1,
                variable: s,
                variableFormat: `text`,
                options: l,
                optionLabelFormat: `text`,
                onChange: (e) =>
                  n(
                    (t) => ({
                      ...t,
                      initial_season: e === 1 ? `winter` : `summer`,
                    }),
                    c.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (Q = ({ values: e }) => {
        let t = W(e.initial_season);
        return (0, U.jsx)(ne, {
          reserveLines: 1,
          children: (0, U.jsx)(te, {
            content:
              t === `summer`
                ? (0, U.jsx)(r, {
                    id: `learningBlock.monsoonWindReversal.summerCaption`,
                    defaultMessage: `Moist southwest winds blow onto hot, low-pressure land, bringing summer rain`,
                  })
                : (0, U.jsx)(r, {
                    id: `learningBlock.monsoonWindReversal.winterCaption`,
                    defaultMessage: `Mainly dry northeast winds blow off cool, high-pressure land toward the sea`,
                  }),
          }),
        });
      }));
  }))();
}
$();
export { Q as Caption, Z as Controls, X as Visualization };
//# sourceMappingURL=visualization-c9fea527bb37.js.map
