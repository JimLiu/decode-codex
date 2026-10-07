import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ein as t,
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
import { o as f, r as p } from "./input-selector-0899bf1ff342.js";
import { r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { i as g, r as _ } from "./learning-block-stroke-9948196f3e51.js";
import { o as v, u as y } from "./learning-block-pointer-label-ef1d0378e54b.js";
import { n as b, t as x } from "./learning-block-path-6cee608f096f.js";
import { i as S, n as C, r as w } from "./model-33ec5072ad67.js";
var T, E, D, O, k, A, j, M, N, P, F, I, L, R, z, B;
function V() {
  return (V = e(() => {
    (s(),
      r(),
      c(),
      f(),
      m(),
      y(),
      b(),
      g(),
      w(),
      (T = a()),
      (E = `var(--orange-700)`),
      (D = `var(--orange-500)`),
      (O = `var(--orange-800)`),
      (k = `var(--green-600)`),
      (A = `var(--green-400)`),
      (j = `var(--blue-500)`),
      (M = `var(--blue-300)`),
      (N = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (P = (e) => (e >= 1.5 ? `contour` : e >= 0.5 ? `cover` : `exposed`)),
      (F = (e) => (e === `exposed` ? 0 : e === `cover` ? 1 : 2)),
      (I = () => {
        let e = i(),
          t = [
            e.formatMessage({
              id: `learningBlock.agriculturalSoilErosion.stage.splash`,
              defaultMessage: `Splash`,
            }),
            e.formatMessage({
              id: `learningBlock.agriculturalSoilErosion.stage.sheet`,
              defaultMessage: `Sheet`,
            }),
            e.formatMessage({
              id: `learningBlock.agriculturalSoilErosion.stage.rill`,
              defaultMessage: `Rill`,
            }),
            e.formatMessage({
              id: `learningBlock.agriculturalSoilErosion.stage.gully`,
              defaultMessage: `Gully`,
            }),
          ];
        return {
          intl: e,
          management: [
            e.formatMessage({
              id: `learningBlock.agriculturalSoilErosion.management.exposed`,
              defaultMessage: `Exposed rows`,
            }),
            e.formatMessage({
              id: `learningBlock.agriculturalSoilErosion.management.cover`,
              defaultMessage: `Soil cover`,
            }),
            e.formatMessage({
              id: `learningBlock.agriculturalSoilErosion.management.contour`,
              defaultMessage: `Contour rows`,
            }),
          ],
          stages: t,
        };
      }),
      (L = ({ values: e, setValues: t }) => {
        let r = S(e),
          { intl: i, management: a, stages: s } = I(),
          c = p([
            { value: 0, label: a[0] },
            { value: 1, label: a[1] },
            { value: 2, label: a[2] },
          ]);
        return (0, T.jsx)(u, {
          screenReaderContent: (0, T.jsx)(n, {
            id: `learningBlock.agriculturalSoilErosion.controlsDescription`,
            defaultMessage: `Select an erosion stage and field management to compare how rainfall and runoff move topsoil.`,
          }),
          children: (0, T.jsx)(h, {
            inputs: [
              {
                min: 0,
                max: 3,
                step: 1,
                value: r.stage,
                sliderStyle: `stepped`,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.agriculturalSoilErosion.control.stage`,
                  defaultMessage: `Erosion stage`,
                }),
                ariaValueText: s[r.stage],
                onChange: (e) =>
                  t(
                    (t) => S({ ...t, stage: e }),
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                min: 0,
                max: 2,
                step: 1,
                value: F(r.management),
                options: c,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.agriculturalSoilErosion.control.management`,
                  defaultMessage: `Field management`,
                }),
                ariaValueText: a[F(r.management)],
                onChange: (e) =>
                  t(
                    (t) => S({ ...t, management: P(e) }),
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (R = ({ values: e }) => {
        let { intl: n, stages: r } = I(),
          i = C(e),
          a = [
            [
              t({
                id: `learningBlock.agriculturalSoilErosion.caption.splashExposed`,
                defaultMessage: `Bare topsoil takes the impact; particles splash loose.`,
              }),
              t({
                id: `learningBlock.agriculturalSoilErosion.caption.splashCover`,
                defaultMessage: `Cover cushions raindrops, so fewer soil particles detach.`,
              }),
              t({
                id: `learningBlock.agriculturalSoilErosion.caption.splashContour`,
                defaultMessage: `Bare soil still splashes; contour ridges slow later runoff.`,
              }),
            ],
            [
              t({
                id: `learningBlock.agriculturalSoilErosion.caption.sheetExposed`,
                defaultMessage: `A thin sheet strips fertile topsoil without a channel.`,
              }),
              t({
                id: `learningBlock.agriculturalSoilErosion.caption.sheetCover`,
                defaultMessage: `Cover slows sheet flow and lets more rain soak in.`,
              }),
              t({
                id: `learningBlock.agriculturalSoilErosion.caption.sheetContour`,
                defaultMessage: `Cross-slope ridges spread the shallow sheet of runoff.`,
              }),
            ],
            [
              t({
                id: `learningBlock.agriculturalSoilErosion.caption.rillExposed`,
                defaultMessage: `Runoff gathers in small rills and carries soil downslope.`,
              }),
              t({
                id: `learningBlock.agriculturalSoilErosion.caption.rillCover`,
                defaultMessage: `Less runoff reaches the rills, so they stay shallow.`,
              }),
              t({
                id: `learningBlock.agriculturalSoilErosion.caption.rillContour`,
                defaultMessage: `Contour ridges break up flow and keep rills shallower.`,
              }),
            ],
            [
              t({
                id: `learningBlock.agriculturalSoilErosion.caption.gullyExposed`,
                defaultMessage: `A deep gully delivers a large load of sediment downslope.`,
              }),
              t({
                id: `learningBlock.agriculturalSoilErosion.caption.gullyCover`,
                defaultMessage: `Cover reduces runoff, limiting how far the gully cuts.`,
              }),
              t({
                id: `learningBlock.agriculturalSoilErosion.caption.gullyContour`,
                defaultMessage: `Contour ridges slow runoff, reducing incision and soil loss.`,
              }),
            ],
          ],
          o = F(i.management);
        return (0, T.jsxs)(d, {
          reserveLines: 3,
          children: [
            (0, T.jsx)(l, {
              variant: `title`,
              content: n.formatMessage(
                {
                  id: `learningBlock.agriculturalSoilErosion.caption.title`,
                  defaultMessage: `{stage} erosion`,
                },
                { stage: r[i.stage] },
              ),
            }),
            (0, T.jsx)(l, { content: n.formatMessage(a[i.stage][o]) }),
          ],
        });
      }),
      (z = ({ className: e, style: t, children: n }) =>
        (0, T.jsx)(v, {
          "aria-hidden": !0,
          className: e,
          contentClassName: `text-token-text-secondary text-xs font-semibold`,
          bodyHeight: 18,
          fill: N,
          paddingX: 4,
          pointerHeight: 0,
          pointerSide: `bottom`,
          pointerWidth: 0,
          style: t,
          children: n,
        })),
      (B = ({ values: e, presentationMode: t }) => {
        let n = C(e),
          { intl: r, management: i, stages: a } = I(),
          o = t === `thumbnail`,
          s = 18 + n.sediment * 5,
          c = n.management === `cover` ? 3 : 5,
          l = n.management === `contour` ? 16 : 22 + n.runoff * 15,
          u =
            n.stage === 0
              ? r.formatMessage({
                  id: `learningBlock.agriculturalSoilErosion.visualAria.splash`,
                  defaultMessage: `Raindrop impacts detach soil particles; no surface runoff is shown.`,
                })
              : n.channel === `none`
                ? r.formatMessage({
                    id: `learningBlock.agriculturalSoilErosion.visualAria.sheet`,
                    defaultMessage: `A shallow sheet of runoff moves soil downhill without cutting a channel.`,
                  })
                : n.channel === `rill`
                  ? r.formatMessage({
                      id: `learningBlock.agriculturalSoilErosion.visualAria.rill`,
                      defaultMessage: `Runoff gathers into small rills and carries sediment downhill.`,
                    })
                  : r.formatMessage({
                      id: `learningBlock.agriculturalSoilErosion.visualAria.gully`,
                      defaultMessage: `Concentrated runoff cuts a larger gully and delivers sediment downhill.`,
                    }),
          d = r.formatMessage(
            {
              id: `learningBlock.agriculturalSoilErosion.visualAria`,
              defaultMessage: `{stage} erosion on a sloping field with {management}. Rain falls on the topsoil. {flow}`,
            },
            { flow: u, management: i[F(n.management)], stage: a[n.stage] },
          );
        return (0, T.jsx)(`div`, {
          role: `img`,
          "aria-label": d,
          "data-learning-block-time-loop": o ? void 0 : ``,
          className: `text-token-text-primary flex w-full items-center justify-center ${o ? `h-20` : `h-[270px] px-6 pb-6`}`,
          children: (0, T.jsxs)(`div`, {
            className: `relative h-full w-full max-w-[520px]`,
            children: [
              (0, T.jsxs)(`svg`, {
                "aria-hidden": !0,
                className: `absolute inset-0 h-full w-full`,
                viewBox: `0 0 520 240`,
                preserveAspectRatio: `none`,
                children: [
                  (0, T.jsx)(`path`, {
                    d: `M104 66 L416 66 L492 202 L28 202 Z`,
                    fill: D,
                  }),
                  (0, T.jsx)(`path`, {
                    d: `M28 202 L492 202 L492 218 L410 232 L110 232 L28 218 Z`,
                    fill: E,
                    opacity: `0.94`,
                  }),
                  (0, T.jsx)(`path`, {
                    d: `M104 66 L416 66 L492 202 L28 202 Z`,
                    fill: `none`,
                    stroke: O,
                    strokeWidth: `2.2`,
                    strokeLinejoin: `round`,
                  }),
                  (0, T.jsx)(`path`, {
                    d: `M28 218 L110 232 L410 232 L492 218`,
                    fill: `none`,
                    stroke: O,
                    strokeWidth: `1.5`,
                    opacity: `0.52`,
                  }),
                  Array.from({ length: 17 }, (e, t) => {
                    let n = 56 + t * 25,
                      r = 24 + (t % 3) * 8;
                    return (0, T.jsx)(
                      `path`,
                      {
                        d: `M${n} ${r} l-4 12`,
                        fill: `none`,
                        stroke: M,
                        strokeWidth: `2`,
                        strokeLinecap: `round`,
                      },
                      `rain-${n}`,
                    );
                  }),
                  n.management === `exposed` &&
                    Array.from({ length: 6 }, (e, t) => {
                      let n = 124 + t * 55,
                        r = 62 + t * 79;
                      return (0, T.jsx)(
                        x,
                        {
                          path: `M${n} 73 Q${(n + r) / 2} 132 ${r} 195`,
                          variant: `solidNeutral`,
                          color: O,
                          strokeWidth: 2.2,
                          opacity: 0.54,
                        },
                        `row-${n}`,
                      );
                    }),
                  n.management === `contour` &&
                    Array.from({ length: 4 }, (e, t) => {
                      let n = 91 + t * 28,
                        r = 92 - t * 16;
                      return (0, T.jsx)(
                        x,
                        {
                          path: `M${r} ${n} Q260 ${n - 10} ${520 - r} ${n}`,
                          variant: `solidAccent`,
                          color: k,
                          strokeWidth: 3.4,
                          opacity: 0.82,
                        },
                        `contour-${n}`,
                      );
                    }),
                  n.management === `cover` &&
                    Array.from({ length: 27 }, (e, t) => {
                      let n = Math.floor(t / 9),
                        r = t % 9,
                        i = 92 + n * 36,
                        a = 102 - n * 18 + r * (39 + n * 4);
                      return (0, T.jsxs)(
                        `g`,
                        {
                          children: [
                            (0, T.jsx)(`path`, {
                              d: `M${a} ${i + 5} q-5 -8 -4 -12 M${a} ${i + 5} q5 -9 8 -11`,
                              fill: `none`,
                              stroke: t % 2 == 0 ? k : A,
                              strokeWidth: `2.1`,
                              strokeLinecap: `round`,
                            }),
                            (0, T.jsx)(`path`, {
                              d: `M${a - 7} ${i + 7} l13 1`,
                              fill: `none`,
                              stroke: A,
                              strokeWidth: `2`,
                              strokeLinecap: `round`,
                            }),
                          ],
                        },
                        `cover-${a}-${i}`,
                      );
                    }),
                  Array.from({ length: n.splashCount }, (e, t) => {
                    let n = t % 5,
                      r = Math.floor(t / 5),
                      i = 142 + n * 60 + r * 20,
                      a = 81 + r * 26 + (n % 2) * 8;
                    return (0, T.jsxs)(
                      `g`,
                      {
                        children: [
                          (0, T.jsx)(`circle`, {
                            cx: i - 4,
                            cy: a - 4,
                            r: `2`,
                            fill: O,
                          }),
                          (0, T.jsx)(`circle`, {
                            cx: i + 5,
                            cy: a - 7,
                            r: `1.6`,
                            fill: D,
                          }),
                          (0, T.jsx)(`path`, {
                            d: `M${i - 7} ${a + 2} q6 -8 12 0`,
                            fill: `none`,
                            stroke: j,
                            strokeWidth: `1.6`,
                            strokeLinecap: `round`,
                          }),
                        ],
                      },
                      `splash-${i}-${a}`,
                    );
                  }),
                  n.stage >= 1 &&
                    Array.from({ length: c }, (e, t) => {
                      let r = 122 + (276 / (c - 1)) * t,
                        i = n.stage === 1 ? 132 : 116,
                        a =
                          n.stage === 1
                            ? r
                            : r +
                              (260 - r) * (n.channel === `gully` ? 0.22 : 0.1);
                      return (0, T.jsx)(
                        _,
                        {
                          from: { x: r, y: i },
                          to: { x: a, y: i + l },
                          variant: `roundedArrowAccent`,
                          color: j,
                          strokeWidth: n.management === `exposed` ? 2.5 : 2,
                          opacity: n.management === `exposed` ? 0.94 : 0.76,
                          arrowHeadLength: 6,
                          arrowHeadHalfWidth: 4,
                        },
                        `flow-${r}`,
                      );
                    }),
                  n.channel === `rill` &&
                    [-1, 0, 1].map((e) => {
                      let t = `M${260 + e * 48} 148 Q${267 + e * 61} 175 ${254 + e * 78} 202`;
                      return (0, T.jsxs)(
                        `g`,
                        {
                          children: [
                            (0, T.jsx)(x, {
                              path: t,
                              variant: `solidNeutral`,
                              color: O,
                              strokeWidth: n.channelWidth,
                              opacity: 0.94,
                            }),
                            (0, T.jsx)(x, {
                              path: t,
                              variant: `solidAccent`,
                              color: j,
                              strokeWidth: Math.max(1.2, n.channelWidth * 0.38),
                              opacity: 0.86,
                            }),
                          ],
                        },
                        `rill-${e}`,
                      );
                    }),
                  n.channel === `gully` &&
                    (0, T.jsxs)(T.Fragment, {
                      children: [
                        (0, T.jsx)(x, {
                          path: `M264 139 C271 160 250 176 259 202`,
                          variant: `solidNeutral`,
                          color: O,
                          strokeWidth: n.channelWidth,
                          opacity: 0.96,
                        }),
                        (0, T.jsx)(x, {
                          path: `M217 145 Q226 166 257 178 M311 149 Q297 166 263 188`,
                          variant: `solidNeutral`,
                          color: O,
                          strokeWidth: n.channelWidth * 0.48,
                          opacity: 0.9,
                        }),
                        (0, T.jsx)(x, {
                          path: `M263 142 C269 163 253 181 259 202`,
                          variant: `solidAccent`,
                          color: j,
                          strokeWidth: Math.max(1.8, n.channelWidth * 0.24),
                          opacity: 0.86,
                        }),
                      ],
                    }),
                  (0, T.jsx)(`path`, {
                    d: `M259 199 Q${259 - s / 2} 211 ${259 - s / 2 - 4} 231 L${259 + s / 2 + 4} 231 Q${259 + s / 2} 211 259 199 Z`,
                    fill: D,
                    opacity: 0.52 + n.sediment * 0.025,
                  }),
                  (0, T.jsx)(`path`, {
                    d: `M56 228 Q116 216 174 228 T290 228 T408 228 T500 225 L500 240 L24 240 L24 229 Q39 233 56 228 Z`,
                    fill: M,
                    opacity: `0.62`,
                  }),
                  (0, T.jsx)(`path`, {
                    d: `M24 229 Q39 233 56 228 Q116 216 174 228 T290 228 T408 228 T500 225`,
                    fill: `none`,
                    stroke: j,
                    strokeWidth: `2.1`,
                    strokeLinecap: `round`,
                  }),
                ],
              }),
              !o &&
                (0, T.jsxs)(T.Fragment, {
                  children: [
                    (0, T.jsx)(`div`, {
                      "aria-hidden": !0,
                      className: `pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between gap-1`,
                      children: a.map((e, t) =>
                        (0, T.jsx)(
                          `span`,
                          {
                            className: `min-w-0 flex-1 text-center text-xs ${t === n.stage ? `text-token-text-primary font-semibold` : `text-token-text-tertiary`}`,
                            children: e,
                          },
                          e,
                        ),
                      ),
                    }),
                    (0, T.jsx)(z, {
                      className: `pointer-events-none absolute`,
                      style: { left: `5%`, top: `16%` },
                      children: r.formatMessage({
                        id: `learningBlock.agriculturalSoilErosion.label.rain`,
                        defaultMessage: `Rainfall`,
                      }),
                    }),
                    (0, T.jsx)(z, {
                      className: `pointer-events-none absolute`,
                      style: { right: `6%`, top: `30%` },
                      children: r.formatMessage({
                        id: `learningBlock.agriculturalSoilErosion.label.topsoil`,
                        defaultMessage: `Topsoil`,
                      }),
                    }),
                    n.stage >= 1 &&
                      (0, T.jsx)(z, {
                        className: `pointer-events-none absolute`,
                        style: { left: `5%`, bottom: `20%` },
                        children: r.formatMessage({
                          id: `learningBlock.agriculturalSoilErosion.label.runoff`,
                          defaultMessage: `Runoff ↓`,
                        }),
                      }),
                    (0, T.jsx)(z, {
                      className: `pointer-events-none absolute`,
                      style: { right: `5%`, bottom: `1%` },
                      children: r.formatMessage({
                        id: `learningBlock.agriculturalSoilErosion.label.sediment`,
                        defaultMessage: `Sediment`,
                      }),
                    }),
                  ],
                }),
            ],
          }),
        });
      }));
  }))();
}
V();
export { R as Caption, L as Controls, B as Visualization };
//# sourceMappingURL=visualization-f345a1fda38d.js.map
