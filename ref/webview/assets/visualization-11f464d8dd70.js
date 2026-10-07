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
import { n as d, t as f } from "./learning-block-katex-c3eca68090f3.js";
import { n as p, r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { i as g, r as _ } from "./learning-block-stroke-9948196f3e51.js";
import { o as v, u as y } from "./learning-block-pointer-label-ef1d0378e54b.js";
import { n as b, t as x } from "./learning-block-path-6cee608f096f.js";
var S, C, w;
function T() {
  return (T = e(() => {
    ((S = (e, t) => (Number.isFinite(e) ? Math.min(100, Math.max(0, e)) : t)),
      (C = (e) => {
        let t = S(e.pumping, 25),
          n = S(e.recharge, 75),
          r = Math.min(1, Math.max(0, (t + (100 - n) * 0.8) / 140)),
          i = Math.max(0.15, 1.45 + n * 0.008 - t * 0.013),
          a = i * 40,
          o = Math.max(0.08, 0.2 + n / 125 - t / 165),
          s = 310 + r * 235,
          c = r * (0.35 + t / 150),
          l = 262 - 56 * c,
          u = l + 17,
          d = l - 230,
          f = l <= 230 && u >= 211 ? `brackish` : d <= 20 ? `at-risk` : `fresh`;
        return {
          pumping: t,
          recharge: n,
          stress: r,
          headMeters: i,
          freshwaterThicknessMeters: a,
          flowStrength: o,
          toeX: s,
          upconing: c,
          transitionTopAtWell: l,
          transitionBottomAtWell: u,
          screenTop: 211,
          screenBottom: 230,
          wellState: f,
          isRecovering: e.hasExperiencedBrackish === !0 && f !== `brackish`,
        };
      }),
      (w = (e, t, n) => {
        let r = { ...e, [t]: n },
          i = C(r);
        return {
          ...r,
          hasExperiencedBrackish:
            e.hasExperiencedBrackish === !0 || i.wellState === `brackish`,
        };
      }));
  }))();
}
var E, D, O, k, A, j, M;
function N() {
  return (N = e(() => {
    (o(),
      n(),
      s(),
      m(),
      y(),
      d(),
      b(),
      g(),
      T(),
      (E = i()),
      (D = t({
        pumping: {
          id: `learningBlock.saltwaterIntrusion.pumping`,
          defaultMessage: `Pumping rate`,
        },
        recharge: {
          id: `learningBlock.saltwaterIntrusion.recharge`,
          defaultMessage: `Recharge rate`,
        },
        ocean: {
          id: `learningBlock.saltwaterIntrusion.ocean`,
          defaultMessage: `Ocean`,
        },
        freshwater: {
          id: `learningBlock.saltwaterIntrusion.freshwater`,
          defaultMessage: `Freshwater`,
        },
        saltwater: {
          id: `learningBlock.saltwaterIntrusion.saltwater`,
          defaultMessage: `Saltwater`,
        },
        transition: {
          id: `learningBlock.saltwaterIntrusion.transition`,
          defaultMessage: `Mixing zone`,
        },
        inland: {
          id: `learningBlock.saltwaterIntrusion.inland`,
          defaultMessage: `Recharge`,
        },
        waterTable: {
          id: `learningBlock.saltwaterIntrusion.waterTable`,
          defaultMessage: `Water table`,
        },
        seaLevel: {
          id: `learningBlock.saltwaterIntrusion.seaLevel`,
          defaultMessage: `Sea level`,
        },
        wellFresh: {
          id: `learningBlock.saltwaterIntrusion.wellFresh`,
          defaultMessage: `Freshwater well`,
        },
        wellRisk: {
          id: `learningBlock.saltwaterIntrusion.wellRisk`,
          defaultMessage: `Well at risk`,
        },
        wellBrackish: {
          id: `learningBlock.saltwaterIntrusion.wellBrackish`,
          defaultMessage: `Brackish well`,
        },
        wellRecovering: {
          id: `learningBlock.saltwaterIntrusion.wellRecovering`,
          defaultMessage: `Recovering well`,
        },
        captionFresh: {
          id: `learningBlock.saltwaterIntrusion.captionFresh`,
          defaultMessage: `Head {head} m supports about {thickness} m below sea level; flow protects the well`,
        },
        captionRisk: {
          id: `learningBlock.saltwaterIntrusion.captionRisk`,
          defaultMessage: `Head falls to {head} m, supporting about {thickness} m below sea level; the mixing zone rises`,
        },
        captionBrackish: {
          id: `learningBlock.saltwaterIntrusion.captionBrackish`,
          defaultMessage: `The mixing zone reaches the screen: the well draws brackish water`,
        },
        captionRecovering: {
          id: `learningBlock.saltwaterIntrusion.captionRecovering`,
          defaultMessage: `Risk falls as the wedge retreats; well-water recovery can lag`,
        },
        aria: {
          id: `learningBlock.saltwaterIntrusion.aria`,
          defaultMessage: `Coastal-aquifer cross-section with ocean on the left and inland recharge on the right. Pumping is {pumping} and recharge is {recharge}. Freshwater head is {headCount, plural, one {{head} meter} other {{head} meters}}, supporting about {thicknessCount, plural, one {{thickness} meter} other {{thickness} meters}} below sea level. The mixing zone is {position}; the well is {well}.`,
        },
        positionLow: {
          id: `learningBlock.saltwaterIntrusion.positionLow`,
          defaultMessage: `near the coast`,
        },
        positionMid: {
          id: `learningBlock.saltwaterIntrusion.positionMid`,
          defaultMessage: `moving inland and upward`,
        },
        positionHigh: {
          id: `learningBlock.saltwaterIntrusion.positionHigh`,
          defaultMessage: `upconing into the well screen`,
        },
        wellFreshAria: {
          id: `learningBlock.saltwaterIntrusion.wellFreshAria`,
          defaultMessage: `drawing freshwater`,
        },
        wellRiskAria: {
          id: `learningBlock.saltwaterIntrusion.wellRiskAria`,
          defaultMessage: `at risk`,
        },
        wellBrackishAria: {
          id: `learningBlock.saltwaterIntrusion.wellBrackishAria`,
          defaultMessage: `drawing brackish water`,
        },
        wellRecoveringAria: {
          id: `learningBlock.saltwaterIntrusion.wellRecoveringAria`,
          defaultMessage: `recovering, with water quality potentially still brackish`,
        },
      })),
      (O = (e) =>
        e.map((e, t) => `${t === 0 ? `M` : `L`} ${e.x} ${e.y}`).join(` `)),
      (k = ({
        children: e,
        className: t,
        pointerSide: n,
        stroke: r,
        style: i,
      }) =>
        (0, E.jsx)(v, {
          className: `pointer-events-none absolute z-10 ${t}`,
          contentClassName: `text-token-text-primary text-xs font-semibold`,
          fill: `var(--learning-block-visualization-surface, var(--bg-primary))`,
          pointerSide: n,
          style: i,
          stroke: r,
          strokeWidth: r ? 1.5 : void 0,
          children: e,
        })),
      (A = ({ values: e, presentationMode: t = `standard` }) => {
        let n = r(),
          i = C(e),
          a = t === `thumbnail`,
          o = 22 + i.recharge * 0.62,
          s = 112 - (140 / 434) * o,
          c = 112 - i.headMeters * 14,
          l = Math.max(0, c - s),
          u = (e) =>
            112 -
            ((e - 142) / 434) * o +
            l * Math.exp(-(((e - 282) / 54) ** 2)),
          d = Array.from({ length: 37 }, (e, t) => {
            let n = 142 + (434 * t) / 36;
            return { x: n, y: u(n) };
          }),
          p = (e) => 177 + 96 * ((e - 142) / (i.toeX - 142)) ** 1.12,
          m = p(282) - i.transitionTopAtWell,
          h = Array.from({ length: 49 }, (e, t) => {
            let n = 142 + ((i.toeX - 142) * t) / 48;
            return { x: n, y: p(n) - m * Math.exp(-(((n - 282) / 54) ** 2)) };
          }),
          g = h.map((e) => ({ x: e.x, y: Math.min(276, e.y + 17) })),
          v = `${O(h)} ${g
            .slice()
            .reverse()
            .map((e) => `L ${e.x} ${e.y}`)
            .join(` `)} Z`,
          y = `${O(d)} L 576 276 L 142 276 L 142 112 Z`,
          b = `${O(g)} L ${i.toeX} 276 L 24 276 L 24 112 L 142 112 L 142 ${g[0].y} Z`,
          S = i.wellState !== `fresh` || i.isRecovering,
          w =
            i.wellState === `brackish`
              ? `var(--learning-block-color-fourth)`
              : S
                ? `var(--learning-block-color-third)`
                : `var(--learning-block-color-companion)`,
          T = n.formatMessage(
            i.isRecovering
              ? D.wellRecovering
              : i.wellState === `brackish`
                ? D.wellBrackish
                : i.wellState === `at-risk`
                  ? D.wellRisk
                  : D.wellFresh,
          ),
          A = (e, t) =>
            n.formatNumber(e, { maximumFractionDigits: t, useGrouping: !0 }),
          j = (e) =>
            n.formatNumber(e / 100, {
              style: `percent`,
              maximumFractionDigits: 0,
            }),
          M = n.formatMessage(D.aria, {
            pumping: j(i.pumping),
            recharge: j(i.recharge),
            head: A(i.headMeters, 2),
            headCount: i.headMeters,
            thickness: A(i.freshwaterThicknessMeters, 0),
            thicknessCount: i.freshwaterThicknessMeters,
            position: n.formatMessage(
              i.wellState === `brackish`
                ? D.positionHigh
                : i.wellState === `at-risk`
                  ? D.positionMid
                  : D.positionLow,
            ),
            well: n.formatMessage(
              i.isRecovering
                ? D.wellRecoveringAria
                : i.wellState === `brackish`
                  ? D.wellBrackishAria
                  : i.wellState === `at-risk`
                    ? D.wellRiskAria
                    : D.wellFreshAria,
            ),
          });
        if (a)
          return (0, E.jsx)(`div`, {
            "aria-label": M,
            className: `text-token-text-primary flex size-full items-center justify-center p-1`,
            role: `img`,
            children: (0, E.jsxs)(`svg`, {
              "aria-hidden": !0,
              className: `block size-full`,
              viewBox: `0 0 100 82`,
              children: [
                (0, E.jsx)(`path`, {
                  d: `M 3 35 L 25 35 C 41 29, 62 22, 98 15 L 98 78 L 3 78 Z`,
                  fill: `var(--bg-secondary)`,
                }),
                (0, E.jsx)(`path`, {
                  d: `M 25 35 C 45 35, 69 24, 98 19 L 98 78 L 25 78 Z`,
                  fill: `color-mix(in srgb, var(--learning-block-color-companion) 24%, var(--bg-primary))`,
                }),
                (0, E.jsx)(`path`, {
                  d: `M 3 35 L 25 35 L 25 57 C 38 ${57 - i.upconing * 15}, 46 ${68 - i.upconing * 36}, ${Math.min(94, 52 + i.stress * 40)} 78 L 3 78 Z`,
                  fill: `color-mix(in srgb, var(--learning-block-color-secondary) 42%, var(--bg-primary))`,
                }),
                (0, E.jsx)(`path`, {
                  d: `M 25 57 C 38 ${57 - i.upconing * 15}, 46 ${68 - i.upconing * 36}, ${Math.min(94, 52 + i.stress * 40)} 78`,
                  fill: `none`,
                  stroke: `var(--learning-block-color-fourth)`,
                  strokeWidth: 3,
                }),
                (0, E.jsx)(`path`, {
                  d: `M 25 35 C 41 29, 62 22, 98 15`,
                  fill: `none`,
                  stroke: `var(--text-secondary)`,
                  strokeWidth: 1.5,
                }),
                (0, E.jsx)(`rect`, {
                  x: 46,
                  y: 22,
                  width: 7,
                  height: 46,
                  fill: `var(--bg-primary)`,
                  stroke: w,
                  strokeWidth: 2,
                }),
                (0, E.jsx)(`path`, {
                  d: `M 47 58 L 52 58 M 47 63 L 52 63`,
                  stroke: w,
                  strokeWidth: 1.5,
                }),
              ],
            }),
          });
        let N = 32 + i.flowStrength * 36,
          P = `var(--learning-block-visualization-surface, var(--bg-primary))`;
        return (0, E.jsx)(`div`, {
          "aria-label": M,
          className: `text-token-text-primary flex w-full items-center justify-center px-6 pb-6`,
          role: `img`,
          children: (0, E.jsxs)(`div`, {
            className: `relative w-full`,
            children: [
              (0, E.jsxs)(`svg`, {
                "aria-hidden": !0,
                className: `block h-auto w-full`,
                viewBox: `0 0 600 292`,
                children: [
                  (0, E.jsx)(`path`, {
                    d: `M 142 112 C 216 86, 318 74, 576 24 L 576 276 L 142 276 Z`,
                    fill: `var(--bg-secondary)`,
                  }),
                  (0, E.jsx)(`path`, {
                    d: `M 24 112 L 142 112 L 142 181 L 24 204 Z`,
                    fill: `var(--learning-block-accent-surface)`,
                  }),
                  (0, E.jsx)(`path`, {
                    d: y,
                    fill: `color-mix(in srgb, var(--learning-block-color-companion) 21%, var(--bg-primary))`,
                  }),
                  (0, E.jsx)(`path`, {
                    d: b,
                    fill: `color-mix(in srgb, var(--learning-block-color-secondary) 35%, var(--bg-primary))`,
                  }),
                  (0, E.jsx)(`path`, {
                    d: v,
                    fill: `color-mix(in srgb, var(--learning-block-color-fourth) 68%, transparent)`,
                  }),
                  (0, E.jsx)(_, {
                    from: { x: 24, y: 112 },
                    to: { x: 576, y: 112 },
                    opacity: 0.65,
                    variant: `guideDashed`,
                  }),
                  (0, E.jsx)(`path`, {
                    d: `M 142 112 C 216 86, 318 74, 576 24`,
                    fill: `none`,
                    stroke: `var(--text-secondary)`,
                    strokeWidth: 2,
                  }),
                  (0, E.jsx)(x, {
                    color: `var(--learning-block-accent)`,
                    dashArray: `6 4`,
                    points: d,
                    strokeWidth: 2.5,
                    variant: `guideDashed`,
                  }),
                  (0, E.jsx)(x, {
                    color: `var(--learning-block-color-fourth)`,
                    points: h,
                    strokeWidth: 2.5,
                    variant: `guideDashed`,
                  }),
                  (0, E.jsx)(x, {
                    color: `var(--learning-block-color-fourth)`,
                    dashArray: `5 5`,
                    points: g,
                    strokeWidth: 1.5,
                    variant: `guideDashed`,
                  }),
                  [238, 396, 500].map((e) => {
                    let t = e - N / 2,
                      n = e + N / 2,
                      r = u(n) > u(t),
                      a = Math.max(u(e) + 28, 133);
                    return (0, E.jsx)(
                      x,
                      {
                        color: `var(--learning-block-accent)`,
                        opacity: 0.72 + i.flowStrength * 0.28,
                        points: r
                          ? [
                              { x: t, y: a },
                              { x: n, y: a + 2 },
                            ]
                          : [
                              { x: n, y: a },
                              { x: t, y: a + 2 },
                            ],
                        strokeWidth: 3,
                        variant: `roundedArrowAccent`,
                      },
                      e,
                    );
                  }),
                  [424, 514].map((e) => {
                    let t = 112 - ((e - 142) / 434) * 88,
                      n = 10 + (i.recharge / 100) * 20;
                    return i.recharge > 0
                      ? (0, E.jsx)(
                          x,
                          {
                            color: `var(--learning-block-color-companion)`,
                            opacity: 0.62 + i.recharge / 264,
                            points: [
                              { x: e, y: t - n },
                              { x: e, y: t - 2 },
                            ],
                            strokeWidth: 2.5,
                            variant: `roundedArrowAccent`,
                          },
                          e,
                        )
                      : null;
                  }),
                  (0, E.jsx)(_, {
                    from: { x: 255, y: c },
                    to: { x: 255, y: 112 },
                    variant: `cappedNeutral`,
                  }),
                  (0, E.jsx)(_, {
                    from: { x: 247, y: 112 },
                    to: { x: 247, y: i.transitionTopAtWell },
                    opacity: 0.8,
                    variant: `cappedNeutral`,
                  }),
                  (0, E.jsx)(`rect`, {
                    x: 274,
                    y: 54,
                    width: 16,
                    height: i.screenBottom - 52,
                    fill: `var(--bg-primary)`,
                    stroke: w,
                    strokeWidth: S ? 2.5 : 2,
                  }),
                  (0, E.jsx)(`path`, {
                    d: `M 277 ${i.screenTop} L 287 ${i.screenTop} M 277 ${i.screenTop + 6} L 287 ${i.screenTop + 6} M 277 ${i.screenTop + 12} L 287 ${i.screenTop + 12} M 277 ${i.screenBottom} L 287 ${i.screenBottom}`,
                    fill: `none`,
                    stroke: w,
                    strokeWidth: 2,
                  }),
                  i.pumping > 0
                    ? (0, E.jsx)(x, {
                        color: w,
                        opacity: 0.64 + i.pumping / 278,
                        points: [
                          { x: 282, y: 90 },
                          { x: 282, y: 45 },
                          { x: 298 + i.pumping / 4, y: 45 },
                        ],
                        strokeWidth: S ? 3 : 2.5,
                        variant: `roundedArrowAccent`,
                      })
                    : null,
                ],
              }),
              (0, E.jsx)(k, {
                className: `-translate-x-1/2 -translate-y-1/3`,
                pointerSide: `bottom`,
                stroke: w,
                style: { left: `47%`, top: 0 },
                children: T,
              }),
              (0, E.jsx)(k, {
                className: ``,
                pointerSide: `bottom`,
                style: { right: 0, top: `16%` },
                children: n.formatMessage(D.inland),
              }),
              (0, E.jsx)(k, {
                className: ``,
                pointerSide: `bottom`,
                style: { left: 0, top: `24%` },
                children: n.formatMessage(D.seaLevel),
              }),
              (0, E.jsx)(k, {
                className: ``,
                pointerSide: `bottom`,
                style: { right: 0, top: `37%` },
                children: n.formatMessage(D.waterTable),
              }),
              (0, E.jsx)(k, {
                className: ``,
                pointerSide: `right`,
                style: { left: 0, top: `45%` },
                children: n.formatMessage(D.ocean),
              }),
              (0, E.jsx)(k, {
                className: ``,
                pointerSide: `left`,
                style: { right: 0, top: `58%` },
                children: n.formatMessage(D.freshwater),
              }),
              (0, E.jsx)(k, {
                className: ``,
                pointerSide: `top`,
                style: { bottom: 0, left: 0 },
                children: n.formatMessage(D.saltwater),
              }),
              (0, E.jsx)(k, {
                className: ``,
                pointerSide: `top`,
                style: { bottom: 0, right: 0 },
                children: n.formatMessage(D.transition),
              }),
              (0, E.jsx)(`span`, {
                className: `text-token-text-secondary pointer-events-none absolute z-10 rounded-sm px-1 text-xs font-semibold`,
                style: { backgroundColor: P, left: `37%`, top: `28%` },
                children: (0, E.jsx)(f, { latex: `h` }),
              }),
              (0, E.jsx)(`span`, {
                className: `text-token-text-secondary pointer-events-none absolute z-10 rounded-sm px-1 text-xs font-semibold`,
                style: { backgroundColor: P, left: `34%`, top: `62%` },
                children: (0, E.jsx)(f, { latex: `\\approx 40h` }),
              }),
            ],
          }),
        });
      }),
      (j = ({ values: e, setValues: t }) => {
        let n = r(),
          i =
            n
              .formatNumberToParts(1, {
                style: `percent`,
                maximumFractionDigits: 0,
              })
              .find((e) => e.type === `percentSign`)?.value ?? `%`,
          o = (e) =>
            n.formatNumber(e, { maximumFractionDigits: 0, useGrouping: !1 }),
          s = p(`pumping`, { min: 0, max: 100, step: 1 }, e, t, {
            ariaLabel: n.formatMessage(D.pumping),
            ariaValueText: n.formatNumber(e.pumping / 100, {
              style: `percent`,
              maximumFractionDigits: 0,
            }),
            formatValueForInput: o,
            unit: i,
            variable: n.formatMessage(D.pumping),
            variableFormat: `text`,
          }),
          c = p(`recharge`, { min: 0, max: 100, step: 1 }, e, t, {
            ariaLabel: n.formatMessage(D.recharge),
            ariaValueText: n.formatNumber(e.recharge / 100, {
              style: `percent`,
              maximumFractionDigits: 0,
            }),
            formatValueForInput: o,
            unit: i,
            variable: n.formatMessage(D.recharge),
            variableFormat: `text`,
          });
        return (0, E.jsx)(l, {
          children: (0, E.jsx)(h, {
            inputs: [
              {
                ...s,
                onChange: (e) =>
                  t(
                    (t) => w(t, `pumping`, e),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                ...c,
                onChange: (e) =>
                  t(
                    (t) => w(t, `recharge`, e),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (M = ({ values: e }) => {
        let t = r(),
          n = C(e);
        return (0, E.jsx)(u, {
          reserveLines: 3,
          children: (0, E.jsx)(c, {
            content: t.formatMessage(
              n.isRecovering
                ? D.captionRecovering
                : n.wellState === `brackish`
                  ? D.captionBrackish
                  : n.wellState === `at-risk`
                    ? D.captionRisk
                    : D.captionFresh,
              {
                head: t.formatNumber(n.headMeters, {
                  maximumFractionDigits: 2,
                }),
                thickness: t.formatNumber(n.freshwaterThicknessMeters, {
                  maximumFractionDigits: 0,
                }),
              },
            ),
          }),
        });
      }));
  }))();
}
N();
export { M as Caption, j as Controls, A as Visualization };
//# sourceMappingURL=visualization-11f464d8dd70.js.map
