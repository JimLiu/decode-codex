import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ein as t,
  Oin as n,
  Rin as r,
  cfn as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { n as o, s } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as c,
  n as l,
  r as u,
  t as d,
} from "./control-panel-8a714d48e044.js";
import { o as f, r as p } from "./input-selector-0899bf1ff342.js";
import { r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { n as g, t as _ } from "./learning-block-image-icon-22e99e57012f.js";
import { n as v, t as y } from "./model-f77673a9b8ed.js";
var b;
function x() {
  return (x = e(() => {
    b =
      `` +
      new URL(
        `image-icon-scene-daylight-v1@3x-156a302c3344.webp?as=url`,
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
        `image-icon-scene-night-v1@3x-a9114b04644f.webp?as=url`,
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
        `image-icon-scene-twilight-v1@3x-78f0666f6ae0.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var E;
function D() {
  return (D = e(() => {
    (x(),
      C(),
      T(),
      (E = {
        daylight: { colorMode: `semantic`, source: b },
        night: { colorMode: `semantic`, source: S },
        twilight: { colorMode: `semantic`, source: w },
      }));
  }))();
}
var O, k, A, j, M, N, P, F, I, L, R, z, B, V, H, U, W, G;
function K() {
  return (K = e(() => {
    (s(),
      (O = i()),
      n(),
      c(),
      f(),
      m(),
      g(),
      D(),
      v(),
      (k = a()),
      (A = `var(--learning-block-color-primary)`),
      (j = `var(--learning-block-color-companion)`),
      (M = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (N = (e, t, n) => Math.min(Math.max(e, t), n)),
      (P = (e) => {
        let t = e.conditionIndex,
          n = typeof t == `number` && Number.isFinite(t) ? t : y.defaultValue;
        return { conditionIndex: N(Math.round(n), y.min, y.max) };
      }),
      (F = (e) => {
        let { conditionIndex: t } = P(e);
        return t === 0 ? `night` : t === 2 ? `daylight` : `twilight`;
      }),
      (I = (e, t) => {
        switch (t) {
          case `belowUsefulThreshold`:
            return e.formatMessage({
              id: `learningBlock.rodsConesLightLevels.receptorState.belowThreshold`,
              defaultMessage: `Below useful threshold`,
            });
          case `contributing`:
            return e.formatMessage({
              id: `learningBlock.rodsConesLightLevels.receptorState.contributing`,
              defaultMessage: `Contributing`,
            });
          case `dominant`:
            return e.formatMessage({
              id: `learningBlock.rodsConesLightLevels.receptorState.dominant`,
              defaultMessage: `Dominant`,
            });
          case `saturated`:
            return e.formatMessage({
              id: `learningBlock.rodsConesLightLevels.receptorState.saturated`,
              defaultMessage: `Saturated`,
            });
        }
      }),
      (L = (e, t) => {
        switch (F(t)) {
          case `night`:
            return {
              key: `night`,
              label: e.formatMessage({
                id: `learningBlock.rodsConesLightLevels.condition.night`,
                defaultMessage: `Night`,
              }),
              regime: e.formatMessage({
                id: `learningBlock.rodsConesLightLevels.regime.scotopic`,
                defaultMessage: `Scotopic vision`,
              }),
              callout: e.formatMessage({
                id: `learningBlock.rodsConesLightLevels.callout.faintForm`,
                defaultMessage: `Faint form detected`,
              }),
              caption: e.formatMessage({
                id: `learningBlock.rodsConesLightLevels.caption.night`,
                defaultMessage: `Rods dominate: pooled signals reveal faint, coarse forms while cones stay below their useful range, so color and fine detail fade`,
              }),
              ariaDescription: e.formatMessage({
                id: `learningBlock.rodsConesLightLevels.aria.night`,
                defaultMessage: `The outdoor scene is dim and nearly colorless. Its house, tree, hills, and a faint animal remain recognizable as coarse forms, but window panes, fence slats, flowers, and leaf detail are difficult to see. Rods are dominant and cones are below their useful threshold.`,
              }),
              rod: { key: `dominant`, level: 3 },
              cone: { key: `belowUsefulThreshold`, level: 0 },
              skyColor: `var(--blue-800)`,
              sceneFilter: `saturate(0.12) brightness(0.54)`,
              detailOpacity: 0.12,
              detailBlur: 1.4,
              starOpacity: 0.92,
              sunOpacity: 0,
              moonOpacity: 0.9,
              calloutPosition: `left-[8%] top-[56%]`,
            };
          case `daylight`:
            return {
              key: `daylight`,
              label: e.formatMessage({
                id: `learningBlock.rodsConesLightLevels.condition.daylight`,
                defaultMessage: `Daylight`,
              }),
              regime: e.formatMessage({
                id: `learningBlock.rodsConesLightLevels.regime.photopic`,
                defaultMessage: `Photopic vision`,
              }),
              callout: e.formatMessage({
                id: `learningBlock.rodsConesLightLevels.callout.fineDetail`,
                defaultMessage: `Fine detail + strong color`,
              }),
              caption: e.formatMessage({
                id: `learningBlock.rodsConesLightLevels.caption.daylight`,
                defaultMessage: `Rods are saturated and cannot signal further light differences; responsive cones carry strong color and fine spatial detail`,
              }),
              ariaDescription: e.formatMessage({
                id: `learningBlock.rodsConesLightLevels.aria.daylight`,
                defaultMessage: `The same outdoor scene is bright and colorful. Window panes, fence slats, flowers, bricks, and individual leaf details are clear. Rods are saturated and cones are dominant.`,
              }),
              rod: { key: `saturated`, level: 4 },
              cone: { key: `dominant`, level: 3 },
              skyColor: `var(--blue-200)`,
              sceneFilter: `saturate(1) brightness(1)`,
              detailOpacity: 1,
              detailBlur: 0,
              starOpacity: 0,
              sunOpacity: 0.95,
              moonOpacity: 0,
              calloutPosition: `right-[7%] top-[31%]`,
            };
          default:
            return {
              key: `twilight`,
              label: e.formatMessage({
                id: `learningBlock.rodsConesLightLevels.condition.twilight`,
                defaultMessage: `Twilight`,
              }),
              regime: e.formatMessage({
                id: `learningBlock.rodsConesLightLevels.regime.mesopic`,
                defaultMessage: `Mesopic vision`,
              }),
              callout: e.formatMessage({
                id: `learningBlock.rodsConesLightLevels.callout.someColor`,
                defaultMessage: `Some color + detail`,
              }),
              caption: e.formatMessage({
                id: `learningBlock.rodsConesLightLevels.caption.twilight`,
                defaultMessage: `Rods and cones both contribute: faint forms remain visible as some color and detail return during the transition`,
              }),
              ariaDescription: e.formatMessage({
                id: `learningBlock.rodsConesLightLevels.aria.twilight`,
                defaultMessage: `The same outdoor scene shows muted color and intermediate detail. The faint animal remains visible while some flowers, fence slats, window panes, and leaves can be distinguished. Rods and cones are both contributing.`,
              }),
              rod: { key: `contributing`, level: 2 },
              cone: { key: `contributing`, level: 2 },
              skyColor: `var(--orange-200)`,
              sceneFilter: `saturate(0.58) brightness(0.8)`,
              detailOpacity: 0.58,
              detailBlur: 0.45,
              starOpacity: 0.38,
              sunOpacity: 0.48,
              moonOpacity: 0.18,
              calloutPosition: `left-[38%] top-[54%]`,
            };
        }
      }),
      (R = (e) => {
        let t = (0, O.useRef)(null),
          [n, r] = (0, O.useState)(e);
        return (
          (0, O.useEffect)(() => {
            if (e) {
              r(!0);
              return;
            }
            let n = t.current;
            if (!n) return;
            let i = () => {
              r(n.getBoundingClientRect().width < 500);
            };
            if ((i(), typeof ResizeObserver > `u`)) return;
            let a = new ResizeObserver(i);
            return (a.observe(n), () => a.disconnect());
          }, [e]),
          { containerRef: t, isCompact: n }
        );
      }),
      (z = ({ state: e, compact: t, showCallout: n, useImage: r }) =>
        (0, k.jsxs)(`div`, {
          className: `border-token-border-default relative h-full min-h-0 overflow-hidden rounded-2xl border`,
          "data-scene-condition": e.key,
          children: [
            (0, k.jsx)(`svg`, {
              "aria-hidden": `true`,
              className: `h-full w-full motion-safe:transition-[filter] motion-safe:duration-300`,
              preserveAspectRatio: `xMidYMid slice`,
              style: { filter: e.sceneFilter },
              viewBox: `0 0 520 260`,
              children: r
                ? (0, k.jsxs)(k.Fragment, {
                    children: [
                      (0, k.jsx)(_, {
                        asset: E.daylight,
                        x: -8,
                        y: -4,
                        width: 536,
                        height: 268,
                      }),
                      e.key === `daylight`
                        ? null
                        : (0, k.jsx)(`rect`, {
                            width: 520,
                            height: 260,
                            fill:
                              e.key === `night`
                                ? `var(--blue-900)`
                                : `var(--purple-500)`,
                            fillOpacity: e.key === `night` ? 0.28 : 0.2,
                          }),
                      e.key === `night`
                        ? (0, k.jsxs)(k.Fragment, {
                            children: [
                              (0, k.jsxs)(`g`, {
                                fill: `var(--yellow-100)`,
                                opacity: e.starOpacity,
                                children: [
                                  (0, k.jsx)(`circle`, {
                                    cx: 54,
                                    cy: 36,
                                    r: 2.5,
                                  }),
                                  (0, k.jsx)(`circle`, {
                                    cx: 118,
                                    cy: 61,
                                    r: 2,
                                  }),
                                  (0, k.jsx)(`circle`, {
                                    cx: 205,
                                    cy: 30,
                                    r: 2.5,
                                  }),
                                  (0, k.jsx)(`circle`, {
                                    cx: 312,
                                    cy: 52,
                                    r: 2,
                                  }),
                                  (0, k.jsx)(`circle`, {
                                    cx: 447,
                                    cy: 38,
                                    r: 2.5,
                                  }),
                                ],
                              }),
                              (0, k.jsx)(`circle`, {
                                cx: 74,
                                cy: 58,
                                r: 23,
                                fill: `var(--yellow-100)`,
                                opacity: e.moonOpacity,
                              }),
                            ],
                          })
                        : null,
                    ],
                  })
                : (0, k.jsxs)(k.Fragment, {
                    children: [
                      (0, k.jsx)(`rect`, {
                        width: `520`,
                        height: `260`,
                        fill: e.skyColor,
                      }),
                      (0, k.jsxs)(`g`, {
                        opacity: e.starOpacity,
                        className: `motion-safe:transition-opacity motion-safe:duration-300`,
                        children: [
                          (0, k.jsx)(`circle`, {
                            cx: `54`,
                            cy: `36`,
                            r: `2.5`,
                            fill: `var(--yellow-100)`,
                          }),
                          (0, k.jsx)(`circle`, {
                            cx: `118`,
                            cy: `61`,
                            r: `2`,
                            fill: `var(--yellow-100)`,
                          }),
                          (0, k.jsx)(`circle`, {
                            cx: `205`,
                            cy: `30`,
                            r: `2.5`,
                            fill: `var(--yellow-100)`,
                          }),
                          (0, k.jsx)(`circle`, {
                            cx: `312`,
                            cy: `52`,
                            r: `2`,
                            fill: `var(--yellow-100)`,
                          }),
                          (0, k.jsx)(`circle`, {
                            cx: `447`,
                            cy: `38`,
                            r: `2.5`,
                            fill: `var(--yellow-100)`,
                          }),
                        ],
                      }),
                      (0, k.jsx)(`circle`, {
                        cx: `74`,
                        cy: `58`,
                        r: `23`,
                        fill: `var(--yellow-100)`,
                        opacity: e.moonOpacity,
                        className: `motion-safe:transition-opacity motion-safe:duration-300`,
                      }),
                      (0, k.jsx)(`circle`, {
                        cx: `438`,
                        cy: `56`,
                        r: `27`,
                        fill: `var(--yellow-400)`,
                        opacity: e.sunOpacity,
                        className: `motion-safe:transition-opacity motion-safe:duration-300`,
                      }),
                      (0, k.jsx)(`path`, {
                        d: `M0 151 Q82 91 164 146 Q254 83 348 142 Q430 94 520 148 V260 H0Z`,
                        fill: `var(--green-400)`,
                        fillOpacity: `0.62`,
                      }),
                      (0, k.jsx)(`path`, {
                        d: `M0 184 Q98 142 198 181 Q315 133 520 179 V260 H0Z`,
                        fill: `var(--green-500)`,
                      }),
                      (0, k.jsxs)(`g`, {
                        children: [
                          (0, k.jsx)(`rect`, {
                            x: `292`,
                            y: `121`,
                            width: `112`,
                            height: `92`,
                            rx: `2`,
                            fill: `var(--orange-300)`,
                          }),
                          (0, k.jsx)(`path`, {
                            d: `M276 127 L348 78 L420 127 Z`,
                            fill: `var(--orange-700)`,
                          }),
                          (0, k.jsx)(`rect`, {
                            x: `335`,
                            y: `165`,
                            width: `29`,
                            height: `48`,
                            fill: `var(--orange-800)`,
                          }),
                          (0, k.jsx)(`rect`, {
                            x: `306`,
                            y: `142`,
                            width: `27`,
                            height: `27`,
                            rx: `2`,
                            fill: `var(--blue-300)`,
                          }),
                          (0, k.jsx)(`rect`, {
                            x: `374`,
                            y: `142`,
                            width: `18`,
                            height: `27`,
                            rx: `2`,
                            fill: `var(--blue-300)`,
                          }),
                        ],
                      }),
                      (0, k.jsxs)(`g`, {
                        children: [
                          (0, k.jsx)(`rect`, {
                            x: `132`,
                            y: `119`,
                            width: `17`,
                            height: `92`,
                            rx: `7`,
                            fill: `var(--orange-800)`,
                          }),
                          (0, k.jsx)(`circle`, {
                            cx: `141`,
                            cy: `99`,
                            r: `44`,
                            fill: `var(--green-600)`,
                          }),
                          (0, k.jsx)(`circle`, {
                            cx: `112`,
                            cy: `116`,
                            r: `29`,
                            fill: `var(--green-500)`,
                          }),
                          (0, k.jsx)(`circle`, {
                            cx: `170`,
                            cy: `116`,
                            r: `31`,
                            fill: `var(--green-500)`,
                          }),
                        ],
                      }),
                      (0, k.jsxs)(`g`, {
                        fill: `var(--learning-block-color-companion)`,
                        children: [
                          (0, k.jsx)(`ellipse`, {
                            cx: `72`,
                            cy: `200`,
                            rx: `20`,
                            ry: `10`,
                          }),
                          (0, k.jsx)(`circle`, { cx: `92`, cy: `191`, r: `8` }),
                          (0, k.jsx)(`path`, {
                            d: `M88 184 Q87 168 94 178 Q101 164 98 185Z`,
                          }),
                        ],
                      }),
                      (0, k.jsxs)(`g`, {
                        opacity: e.detailOpacity,
                        className: `motion-safe:transition-[filter] motion-safe:transition-opacity motion-safe:duration-300`,
                        style: { filter: `blur(${e.detailBlur}px)` },
                        children: [
                          (0, k.jsx)(`path`, {
                            d: `M319 142V169M306 155H333M383 142V169`,
                            stroke: M,
                            strokeWidth: `2`,
                          }),
                          (0, k.jsx)(`path`, {
                            d: `M301 183H326M371 183H398M301 197H326M371 197H398`,
                            stroke: `var(--orange-600)`,
                            strokeWidth: `2`,
                            strokeLinecap: `round`,
                          }),
                          (0, k.jsx)(`path`, {
                            d: `M93 182V222M113 178V222M433 178V222M453 181V222M82 191H464M82 210H464`,
                            stroke: `var(--orange-800)`,
                            strokeWidth: `3`,
                            strokeLinecap: `round`,
                          }),
                          (0, k.jsxs)(`g`, {
                            fill: `var(--green-200)`,
                            children: [
                              (0, k.jsx)(`circle`, {
                                cx: `117`,
                                cy: `91`,
                                r: `4`,
                              }),
                              (0, k.jsx)(`circle`, {
                                cx: `138`,
                                cy: `76`,
                                r: `4`,
                              }),
                              (0, k.jsx)(`circle`, {
                                cx: `160`,
                                cy: `95`,
                                r: `4`,
                              }),
                              (0, k.jsx)(`circle`, {
                                cx: `132`,
                                cy: `119`,
                                r: `4`,
                              }),
                              (0, k.jsx)(`circle`, {
                                cx: `174`,
                                cy: `116`,
                                r: `4`,
                              }),
                            ],
                          }),
                          (0, k.jsxs)(`g`, {
                            children: [
                              (0, k.jsx)(`path`, {
                                d: `M222 217V194M250 217V191M278 217V195`,
                                stroke: `var(--green-700)`,
                                strokeWidth: `3`,
                              }),
                              (0, k.jsx)(`circle`, {
                                cx: `222`,
                                cy: `190`,
                                r: `7`,
                                fill: `var(--purple-500)`,
                              }),
                              (0, k.jsx)(`circle`, {
                                cx: `250`,
                                cy: `187`,
                                r: `7`,
                                fill: `var(--yellow-500)`,
                              }),
                              (0, k.jsx)(`circle`, {
                                cx: `278`,
                                cy: `191`,
                                r: `7`,
                                fill: `var(--red-500)`,
                              }),
                            ],
                          }),
                          (0, k.jsx)(`path`, {
                            d: `M348 165V213`,
                            stroke: M,
                            strokeWidth: `2`,
                          }),
                          (0, k.jsx)(`circle`, {
                            cx: `357`,
                            cy: `190`,
                            r: `2.5`,
                            fill: `var(--yellow-400)`,
                          }),
                        ],
                      }),
                    ],
                  }),
            }),
            n && !t
              ? (0, k.jsx)(`div`, {
                  className: `absolute ${e.calloutPosition} border-token-border-heavy bg-token-bg-primary text-token-text-primary max-w-[150px] rounded-lg border px-2 py-1 text-xs font-semibold shadow-sm motion-safe:transition-[left,right,top] motion-safe:duration-300`,
                  "data-scene-callout": !0,
                  children: e.callout,
                })
              : n
                ? (0, k.jsx)(`div`, {
                    className: `border-token-border-heavy bg-token-bg-primary text-token-text-primary absolute bottom-2 left-2 rounded-lg border px-2 py-1 text-xs font-semibold shadow-sm`,
                    children: e.callout,
                  })
                : null,
          ],
        })),
      (B = ({ receptor: e, color: t, compact: n }) =>
        (0, k.jsx)(`svg`, {
          "aria-hidden": `true`,
          className: n ? `h-6 w-6 flex-none` : `h-8 w-8 flex-none`,
          viewBox: `0 0 32 32`,
          children:
            e === `rod`
              ? (0, k.jsx)(`path`, {
                  d: `M12 4C12 1.8 20 1.8 20 4V23C20 26 18 29 16 30C14 29 12 26 12 23Z`,
                  fill: t,
                  fillOpacity: `0.2`,
                  stroke: t,
                  strokeWidth: `2`,
                })
              : (0, k.jsx)(`path`, {
                  d: `M11 4C11 2 21 2 21 4L19 15L24 28H8L13 15Z`,
                  fill: t,
                  fillOpacity: `0.2`,
                  stroke: t,
                  strokeLinejoin: `round`,
                  strokeWidth: `2`,
                }),
        })),
      (V = ({
        name: e,
        receptor: t,
        state: n,
        stateLabel: r,
        ariaLabel: i,
        color: a,
        compact: o,
      }) =>
        (0, k.jsxs)(`div`, {
          className: `border-token-border-default bg-token-bg-secondary flex min-w-0 flex-1 items-center gap-2 rounded-xl border p-2.5`,
          role: `img`,
          "aria-label": i,
          "data-receptor": t,
          "data-receptor-state": n.key,
          children: [
            (0, k.jsx)(B, { receptor: t, color: a, compact: o }),
            (0, k.jsxs)(`div`, {
              className: `min-w-0 flex-1`,
              children: [
                (0, k.jsxs)(`div`, {
                  className: `flex flex-wrap items-baseline justify-between gap-x-2`,
                  children: [
                    (0, k.jsx)(`span`, {
                      className: `text-token-text-primary text-xs font-semibold`,
                      children: e,
                    }),
                    o
                      ? null
                      : (0, k.jsx)(`span`, {
                          className: `text-token-text-secondary text-xs`,
                          children: r,
                        }),
                  ],
                }),
                (0, k.jsx)(`div`, {
                  className: `mt-1 flex gap-1`,
                  "aria-hidden": `true`,
                  children: [1, 2, 3, 4].map((e) =>
                    (0, k.jsx)(
                      `span`,
                      {
                        className: `border-token-border-default h-1.5 flex-1 rounded-full border motion-safe:transition-colors motion-safe:duration-300`,
                        style: {
                          backgroundColor:
                            e <= n.level ? a : `var(--bg-primary)`,
                        },
                      },
                      e,
                    ),
                  ),
                }),
                o
                  ? (0, k.jsx)(`div`, {
                      className: `text-token-text-secondary mt-1 h-8 overflow-hidden text-xs`,
                      children: r,
                    })
                  : null,
              ],
            }),
          ],
        })),
      (H = ({
        state: e,
        compact: t,
        rodLabel: n,
        coneLabel: r,
        rodStateLabel: i,
        coneStateLabel: a,
        rodAriaLabel: o,
        coneAriaLabel: s,
      }) =>
        (0, k.jsxs)(`div`, {
          className: t ? `flex min-h-0 gap-2` : `flex min-h-0 flex-col gap-3`,
          children: [
            (0, k.jsxs)(`div`, {
              className: t ? `sr-only` : `min-w-0 pb-1`,
              children: [
                (0, k.jsx)(`div`, {
                  className: `text-token-text-primary text-lg font-semibold`,
                  children: e.label,
                }),
                (0, k.jsx)(`div`, {
                  className: `text-token-text-secondary text-xs`,
                  children: e.regime,
                }),
              ],
            }),
            (0, k.jsx)(V, {
              name: n,
              receptor: `rod`,
              state: e.rod,
              stateLabel: i,
              ariaLabel: o,
              color: A,
              compact: t,
            }),
            (0, k.jsx)(V, {
              name: r,
              receptor: `cone`,
              state: e.cone,
              stateLabel: a,
              ariaLabel: s,
              color: j,
              compact: t,
            }),
          ],
        })),
      (U = ({ values: e, presentationMode: n }) => {
        "use forget";
        let i = r(),
          a = n === `thumbnail`,
          { containerRef: o, isCompact: s } = R(a),
          c = L(i, e),
          l = i.formatMessage({
            id: `learningBlock.rodsConesLightLevels.receptor.rods`,
            defaultMessage: `Rods`,
          }),
          u = i.formatMessage({
            id: `learningBlock.rodsConesLightLevels.receptor.cones`,
            defaultMessage: `Cones`,
          }),
          d = I(i, c.rod.key),
          f = I(i, c.cone.key),
          p = t({
            id: `learningBlock.rodsConesLightLevels.receptorAriaLabel`,
            defaultMessage: `{receptor} functional state: {state}`,
          }),
          m = i.formatMessage(p, { receptor: l, state: d }),
          h = i.formatMessage(p, { receptor: u, state: f });
        return (0, k.jsx)(`div`, {
          ref: o,
          className: a
            ? `text-token-text-primary h-full min-h-[120px] w-full p-2`
            : `text-token-text-primary learning-block-wide-height-320 learning-block-wide-safe-spacing h-[340px] w-full p-6`,
          role: `img`,
          "aria-label": c.ariaDescription,
          "data-vision-condition": c.key,
          "data-compact": s ? `true` : `false`,
          children: s
            ? (0, k.jsxs)(`div`, {
                className: `grid h-full min-h-0 grid-rows-[minmax(0,1fr)_auto] gap-3`,
                children: [
                  (0, k.jsx)(z, {
                    state: c,
                    compact: !0,
                    showCallout: !a,
                    useImage: !a,
                  }),
                  (0, k.jsx)(H, {
                    state: c,
                    compact: !0,
                    rodLabel: l,
                    coneLabel: u,
                    rodStateLabel: d,
                    coneStateLabel: f,
                    rodAriaLabel: m,
                    coneAriaLabel: h,
                  }),
                ],
              })
            : (0, k.jsxs)(`div`, {
                className: `grid h-full min-h-0 grid-cols-[minmax(0,1.65fr)_minmax(180px,0.75fr)] gap-4`,
                children: [
                  (0, k.jsx)(z, {
                    state: c,
                    compact: !1,
                    showCallout: !0,
                    useImage: !0,
                  }),
                  (0, k.jsx)(H, {
                    state: c,
                    compact: !1,
                    rodLabel: l,
                    coneLabel: u,
                    rodStateLabel: d,
                    coneStateLabel: f,
                    rodAriaLabel: m,
                    coneAriaLabel: h,
                  }),
                ],
              }),
        });
      }),
      (W = ({ values: e, setValues: t }) => {
        "use forget";
        let n = r(),
          i = P(e),
          a = n.formatMessage({
            id: `learningBlock.rodsConesLightLevels.control.label`,
            defaultMessage: `Light level`,
          }),
          s = (0, O.useMemo)(
            () =>
              p(
                [0, 1, 2].map((e) => ({
                  value: e,
                  label: L(n, { conditionIndex: e }).label,
                })),
              ),
            [n],
          );
        return (0, k.jsx)(u, {
          children: (0, k.jsx)(h, {
            inputs: [
              {
                ariaLabel: a,
                min: y.min,
                max: y.max,
                step: y.step,
                value: i.conditionIndex,
                variable: a,
                variableFormat: `text`,
                options: s,
                onChange: (e) => {
                  t(
                    P({ conditionIndex: e }),
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
            ],
          }),
        });
      }),
      (G = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = L(t, e);
        return (0, k.jsx)(d, {
          children: (0, k.jsx)(l, { content: n.caption }),
        });
      }));
  }))();
}
K();
export {
  G as RodsConesLightLevelsCaption,
  W as RodsConesLightLevelsControls,
  U as RodsConesLightLevelsVisualization,
};
//# sourceMappingURL=visualization-d3ae260b2a02.js.map
