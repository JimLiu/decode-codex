import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import { n as i, s as a } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as o,
  n as s,
  r as c,
  t as l,
} from "./control-panel-8a714d48e044.js";
import { r as ee, t as te } from "./input-selector-group-55b516b8b3e2.js";
import { i as ne, r as re } from "./learning-block-stroke-9948196f3e51.js";
import { n as ie, t as u } from "./learning-block-image-icon-22e99e57012f.js";
import {
  a as ae,
  i as d,
  n as f,
  o as oe,
  r as se,
  t as p,
} from "./model-9750d9edba96.js";
var m;
function h() {
  return (h = e(() => {
    m =
      `` +
      new URL(
        `image-icon-macrophage-v1@3x-27cdfa15ff09.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var g;
function _() {
  return (_ = e(() => {
    g =
      `` +
      new URL(
        `image-icon-macrophage-cup-v1@3x-8bbfb0798bcd.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var v;
function y() {
  return (y = e(() => {
    v =
      `` +
      new URL(
        `image-icon-pathogen-v1@3x-a0e6fd71456e.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var b;
function x() {
  return (x = e(() => {
    (h(),
      _(),
      y(),
      (b = {
        macrophage: { colorMode: `semantic`, source: m },
        macrophageCup: { colorMode: `semantic`, source: g },
        pathogen: { colorMode: `semantic`, source: v },
      }));
  }))();
}
var S,
  C,
  w,
  T,
  E,
  D,
  O,
  k,
  A,
  j,
  M,
  N,
  P,
  F,
  I,
  L,
  R,
  ce,
  z,
  B,
  V,
  H,
  U,
  W,
  G,
  K,
  q,
  J,
  Y,
  X,
  Z,
  Q,
  $,
  le,
  ue,
  de,
  fe;
function pe() {
  return (pe = e(() => {
    (a(),
      t(),
      o(),
      ee(),
      ie(),
      ne(),
      x(),
      ae(),
      (S = r()),
      (C = -32),
      (w = -24),
      (T = 448),
      (E = 368),
      (D = `var(--text-secondary, #5d5d5d)`),
      (O = `var(--purple-100, #e7dcff)`),
      (k = `var(--purple-500, #7c4dff)`),
      (A = `var(--purple-200, #cbb5ff)`),
      (j = `var(--purple-600, #6941c6)`),
      (M = `var(--orange-400, #ff8a1f)`),
      (N = `var(--red-500, #e34234)`),
      (P = `var(--blue-100, #cce6ff)`),
      (F = `var(--blue-500, #0077d9)`),
      (I = `var(--cyan-100, #b9f2f5)`),
      (L = `var(--cyan-600, #00838a)`),
      (R = `light-dark(var(--cyan-700, #00666b), var(--cyan-300, #62dce5))`),
      (ce = `var(--cyan-700, #00666b)`),
      (z = `var(--green-100, #c8f2dc)`),
      (B = `var(--green-600, #008f4c)`),
      (V = `var(--blue-600, #0066b8)`),
      (H = ({ x: e, y: t, width: n, children: r, lineTo: i, color: a }) =>
        (0, S.jsxs)(`g`, {
          children: [
            i
              ? (0, S.jsx)(re, {
                  "data-phagocytosis-leader": r,
                  from: { x: e, y: t + 56 },
                  to: i,
                  variant: `solidNeutral`,
                  color: D,
                  strokeWidth: 1.5,
                })
              : null,
            (0, S.jsx)(`foreignObject`, {
              "data-phagocytosis-label": r,
              x: e - n / 2,
              y: t,
              width: n,
              height: `56`,
              children: (0, S.jsx)(`div`, {
                className: `flex h-full w-full items-center justify-center text-center text-xs font-semibold`,
                style: {
                  color: a,
                  hyphens: `auto`,
                  overflowWrap: `anywhere`,
                  wordBreak: `normal`,
                },
                children: r,
              }),
            }),
          ],
        })),
      (U = ({ x: e, y: t, scale: n = 1, thumbnail: r }) =>
        (0, S.jsx)(`g`, {
          transform: `translate(${e} ${t}) scale(${n})`,
          children: r
            ? (0, S.jsxs)(S.Fragment, {
                children: [
                  (0, S.jsx)(`rect`, {
                    x: `-20`,
                    y: `-12`,
                    width: `40`,
                    height: `24`,
                    rx: `12`,
                    fill: M,
                    stroke: N,
                    strokeWidth: `4`,
                  }),
                  (0, S.jsx)(`path`, {
                    d: `M -20 -7 L -25 -11 M -20 7 L -25 11 M 20 -7 L 25 -11 M 20 7 L 25 11`,
                    fill: `none`,
                    stroke: N,
                    strokeWidth: `3`,
                    strokeLinecap: `round`,
                  }),
                  (0, S.jsx)(`circle`, {
                    cx: `-8`,
                    cy: `-3`,
                    r: `2.5`,
                    fill: N,
                    opacity: `0.75`,
                  }),
                  (0, S.jsx)(`circle`, {
                    cx: `1`,
                    cy: `4`,
                    r: `2.5`,
                    fill: N,
                    opacity: `0.75`,
                  }),
                  (0, S.jsx)(`circle`, {
                    cx: `9`,
                    cy: `-4`,
                    r: `2.5`,
                    fill: N,
                    opacity: `0.75`,
                  }),
                ],
              })
            : (0, S.jsx)(u, {
                asset: b.pathogen,
                x: -28,
                y: -20,
                width: 56,
                height: 40,
              }),
        })),
      (W = ({ points: e }) =>
        (0, S.jsx)(`g`, {
          children: e.map((e, t) =>
            (0, S.jsx)(
              `circle`,
              {
                cx: e.x,
                cy: e.y,
                r: e.r ?? 3,
                fill: ce,
                opacity: t % 2 == 0 ? 0.9 : 0.65,
              },
              t,
            ),
          ),
        })),
      (G = ({ thumbnail: e }) =>
        e
          ? (0, S.jsxs)(`g`, {
              children: [
                (0, S.jsx)(`path`, {
                  d: `M 56 176 C 56 120 120 80 208 80 C 296 80 360 120 360 176 C 360 232 296 272 208 272 C 120 272 56 232 56 176 Z`,
                  fill: O,
                  stroke: k,
                  strokeWidth: `4`,
                  strokeLinejoin: `round`,
                }),
                (0, S.jsx)(`ellipse`, {
                  cx: `312`,
                  cy: `176`,
                  rx: `32`,
                  ry: `40`,
                  fill: A,
                  stroke: j,
                  strokeWidth: `4`,
                  opacity: `0.9`,
                }),
              ],
            })
          : (0, S.jsx)(u, {
              asset: b.macrophage,
              x: 56,
              y: 80,
              width: 304,
              height: 192,
            })),
      (K = () =>
        (0, S.jsxs)(`g`, {
          stroke: V,
          strokeWidth: `3`,
          strokeLinecap: `round`,
          children: [
            (0, S.jsx)(`path`, {
              d: `M 72 144 L 60 144 M 64 144 L 56 136 M 64 144 L 56 152`,
            }),
            (0, S.jsx)(`path`, {
              d: `M 64 176 L 52 176 M 56 176 L 48 168 M 56 176 L 48 184`,
            }),
            (0, S.jsx)(`path`, {
              d: `M 72 208 L 60 208 M 64 208 L 56 200 M 64 208 L 56 216`,
            }),
          ],
        })),
      (q = () =>
        (0, S.jsx)(`path`, {
          d: `M 104 144 L 96 152 M 96 152 L 88 148 M 96 152 L 92 160 M 104 208 L 96 200 M 96 200 L 88 204 M 96 200 L 92 192`,
          fill: `none`,
          stroke: V,
          strokeWidth: `3`,
          strokeLinecap: `round`,
          strokeLinejoin: `round`,
        })),
      (J = () =>
        (0, S.jsxs)(S.Fragment, {
          children: [
            (0, S.jsx)(`circle`, {
              cx: `232`,
              cy: `176`,
              r: `24`,
              fill: I,
              stroke: L,
              strokeWidth: `4`,
            }),
            (0, S.jsx)(W, {
              points: [
                { x: 224, y: 168 },
                { x: 240, y: 168 },
                { x: 224, y: 184 },
                { x: 240, y: 184 },
              ],
            }),
          ],
        })),
      (Y = ({ thumbnail: e, labels: t }) =>
        (0, S.jsxs)(S.Fragment, {
          children: [
            (0, S.jsx)(G, { thumbnail: e }),
            (0, S.jsx)(K, {}),
            (0, S.jsx)(U, { x: 32, y: 176, thumbnail: e }),
            (0, S.jsx)(J, {}),
            e
              ? null
              : (0, S.jsxs)(S.Fragment, {
                  children: [
                    (0, S.jsx)(H, {
                      x: 112,
                      y: 8,
                      width: 112,
                      lineTo: { x: 32, y: 162 },
                      children: t.pathogen,
                    }),
                    (0, S.jsx)(H, {
                      x: 264,
                      y: 8,
                      width: 144,
                      lineTo: { x: 64, y: 144 },
                      children: t.surfaceReceptors,
                    }),
                  ],
                }),
          ],
        })),
      (X = ({ thumbnail: e, labels: t }) =>
        (0, S.jsxs)(S.Fragment, {
          children: [
            e
              ? (0, S.jsxs)(S.Fragment, {
                  children: [
                    (0, S.jsx)(`path`, {
                      d: `M 96 88 C 128 80 168 80 208 80 C 296 80 360 120 360 176 C 360 232 296 272 208 272 C 144 272 96 248 72 216 C 56 208 48 200 40 192 C 64 200 88 208 104 192 C 116 180 116 156 104 144 C 88 128 64 136 40 144 C 48 136 56 128 72 120 C 80 104 88 96 96 88 Z`,
                      fill: O,
                      stroke: k,
                      strokeWidth: `4`,
                      strokeLinecap: `round`,
                      strokeLinejoin: `round`,
                    }),
                    (0, S.jsx)(`ellipse`, {
                      cx: `312`,
                      cy: `176`,
                      rx: `32`,
                      ry: `40`,
                      fill: A,
                      stroke: j,
                      strokeWidth: `4`,
                      opacity: `0.9`,
                    }),
                  ],
                })
              : (0, S.jsx)(u, {
                  asset: b.macrophageCup,
                  x: 40,
                  y: 80,
                  width: 320,
                  height: 192,
                }),
            (0, S.jsx)(U, { x: 64, y: 176, thumbnail: e }),
            (0, S.jsx)(q, {}),
            (0, S.jsx)(J, {}),
            e
              ? null
              : (0, S.jsx)(H, {
                  x: 232,
                  y: 8,
                  width: 136,
                  lineTo: { x: 232, y: 150 },
                  color: R,
                  children: t.lysosome,
                }),
          ],
        })),
      (Z = ({ thumbnail: e, labels: t }) =>
        (0, S.jsxs)(S.Fragment, {
          children: [
            (0, S.jsx)(G, { thumbnail: e }),
            (0, S.jsx)(`circle`, {
              cx: `128`,
              cy: `176`,
              r: `40`,
              fill: P,
              stroke: F,
              strokeWidth: `4`,
            }),
            (0, S.jsx)(U, { x: 128, y: 176, thumbnail: e }),
            (0, S.jsx)(J, {}),
            e
              ? null
              : (0, S.jsx)(H, {
                  x: 232,
                  y: 8,
                  width: 136,
                  lineTo: { x: 232, y: 150 },
                  color: R,
                  children: t.lysosome,
                }),
          ],
        })),
      (Q = ({ thumbnail: e, labels: t }) =>
        (0, S.jsxs)(S.Fragment, {
          children: [
            (0, S.jsx)(G, { thumbnail: e }),
            (0, S.jsx)(`path`, {
              d: `M 96 176 C 96 144 120 128 152 136 C 168 140 176 152 184 152 C 192 152 200 140 216 136 C 248 128 272 144 272 176 C 272 208 248 224 216 216 C 200 212 192 200 184 200 C 176 200 168 212 152 216 C 120 224 96 208 96 176 Z`,
              fill: z,
              stroke: B,
              strokeWidth: `4`,
              strokeLinejoin: `round`,
            }),
            (0, S.jsx)(`circle`, {
              cx: `144`,
              cy: `176`,
              r: `36`,
              fill: P,
              opacity: `0.48`,
            }),
            (0, S.jsx)(`circle`, {
              cx: `224`,
              cy: `176`,
              r: `28`,
              fill: I,
              opacity: `0.56`,
            }),
            (0, S.jsx)(U, { x: 144, y: 176, thumbnail: e }),
            (0, S.jsx)(W, {
              points: [
                { x: 176, y: 160 },
                { x: 192, y: 184 },
                { x: 208, y: 160 },
                { x: 224, y: 176 },
                { x: 240, y: 192 },
              ],
            }),
            (0, S.jsx)(`path`, {
              d: `M 184 152 L 184 160 M 184 192 L 184 200`,
              fill: `none`,
              stroke: B,
              strokeWidth: `3`,
              strokeLinecap: `round`,
              opacity: `0.8`,
            }),
            e
              ? null
              : (0, S.jsxs)(S.Fragment, {
                  children: [
                    (0, S.jsx)(H, {
                      x: 120,
                      y: 8,
                      width: 120,
                      lineTo: { x: 152, y: 136 },
                      children: t.phagosome,
                    }),
                    (0, S.jsx)(H, {
                      x: 248,
                      y: 8,
                      width: 120,
                      lineTo: { x: 216, y: 136 },
                      color: R,
                      children: t.lysosome,
                    }),
                  ],
                }),
          ],
        })),
      ($ = ({ thumbnail: e, labels: t }) =>
        (0, S.jsxs)(S.Fragment, {
          children: [
            (0, S.jsx)(G, { thumbnail: e }),
            (0, S.jsx)(`ellipse`, {
              cx: `176`,
              cy: `176`,
              rx: `72`,
              ry: `56`,
              fill: z,
              stroke: B,
              strokeWidth: `4`,
            }),
            (0, S.jsx)(W, {
              points: [
                { x: 136, y: 144 },
                { x: 168, y: 136 },
                { x: 200, y: 144 },
                { x: 216, y: 176 },
                { x: 200, y: 208 },
                { x: 168, y: 216 },
                { x: 136, y: 208 },
              ],
            }),
            (0, S.jsxs)(`g`, {
              fill: M,
              stroke: N,
              strokeWidth: `2`,
              children: [
                (0, S.jsx)(`path`, {
                  d: `M 144 160 C 152 152 160 156 160 164 C 156 172 144 168 144 160 Z`,
                }),
                (0, S.jsx)(`path`, {
                  d: `M 176 152 C 184 148 192 152 192 160 C 188 168 176 164 176 152 Z`,
                }),
                (0, S.jsx)(`path`, {
                  d: `M 160 184 C 168 176 176 184 176 192 C 168 200 160 192 160 184 Z`,
                }),
                (0, S.jsx)(`circle`, { cx: `200`, cy: `184`, r: `6` }),
              ],
            }),
            e
              ? null
              : (0, S.jsx)(H, {
                  x: 176,
                  y: 8,
                  width: 176,
                  lineTo: { x: 176, y: 120 },
                  children: t.phagolysosome,
                }),
          ],
        })),
      (le = ({ stage: e, thumbnail: t, labels: n }) => {
        switch (e) {
          case 2:
            return (0, S.jsx)(X, { thumbnail: t, labels: n });
          case 3:
            return (0, S.jsx)(Z, { thumbnail: t, labels: n });
          case 4:
            return (0, S.jsx)(Q, { thumbnail: t, labels: n });
          case 5:
            return (0, S.jsx)($, { thumbnail: t, labels: n });
          default:
            return (0, S.jsx)(Y, { thumbnail: t, labels: n });
        }
      }),
      (ue = ({ values: e }) => {
        "use forget";
        let t = n(),
          { activeStage: r } = f(e);
        return (0, S.jsx)(l, {
          children: (0, S.jsx)(s, { children: se(r, t) }),
        });
      }),
      (de = ({ values: e, setValues: t }) => {
        "use forget";
        let r = n(),
          { safeValues: a, activeStage: o } = f(e),
          s = d(o, r);
        return (0, S.jsx)(c, {
          children: (0, S.jsx)(`div`, {
            className: `overflow-visible pb-1`,
            children: (0, S.jsx)(te, {
              inputs: [
                {
                  ariaLabel: r.formatMessage({
                    id: `learningBlock.immuneCellPhagocytosis.stageControl`,
                    defaultMessage: `Phagocytosis stage`,
                  }),
                  ariaValueText: r.formatMessage(
                    {
                      id: `learningBlock.immuneCellPhagocytosis.stageValue`,
                      defaultMessage: `Stage {stage} of {total}: {label}`,
                    },
                    { stage: a.stage, total: p.max, label: s },
                  ),
                  min: p.min,
                  max: p.max,
                  step: p.step,
                  sliderStyle: `stepped`,
                  value: a.stage,
                  onChange: (e) =>
                    t(
                      oe({ stage: e }),
                      i.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    ),
                },
              ],
            }),
          }),
        });
      }),
      (fe = ({ values: e, presentationMode: t }) => {
        "use forget";
        let r = n(),
          { safeValues: i, activeStage: a } = f(e),
          o = d(a, r),
          s = t === `thumbnail`,
          c = {
            pathogen: r.formatMessage({
              id: `learningBlock.immuneCellPhagocytosis.label.pathogen`,
              defaultMessage: `Pathogen`,
            }),
            surfaceReceptors: r.formatMessage({
              id: `learningBlock.immuneCellPhagocytosis.label.receptors`,
              defaultMessage: `Phagocytic receptors`,
            }),
            phagosome: r.formatMessage({
              id: `learningBlock.immuneCellPhagocytosis.label.phagosome`,
              defaultMessage: `Phagosome`,
            }),
            lysosome: r.formatMessage({
              id: `learningBlock.immuneCellPhagocytosis.label.lysosome`,
              defaultMessage: `Lysosome`,
            }),
            phagolysosome: r.formatMessage({
              id: `learningBlock.immuneCellPhagocytosis.label.phagolysosome`,
              defaultMessage: `Phagolysosome`,
            }),
          },
          l = r.formatMessage(
            {
              id: `learningBlock.immuneCellPhagocytosis.visualizationSummary`,
              defaultMessage: `Phagocytosis stage {stage} of {total}: {label}.`,
            },
            { stage: i.stage, total: p.max, label: o },
          );
        return (0, S.jsx)(`div`, {
          className: s
            ? `text-token-text-primary grid h-full w-full place-items-center overflow-hidden`
            : `learning-block-wide-safe-bottom text-token-text-primary grid min-h-[232px] w-full place-items-center overflow-hidden`,
          children: (0, S.jsx)(`svg`, {
            role: `img`,
            "aria-label": l,
            lang: r.locale,
            viewBox: `${C} ${w} ${T} ${E}`,
            className: s
              ? `h-full w-full`
              : `h-auto max-h-[320px] w-full max-w-[320px]`,
            preserveAspectRatio: `xMidYMid meet`,
            children: (0, S.jsx)(le, {
              stage: i.stage,
              thumbnail: s,
              labels: c,
            }),
          }),
        });
      }));
  }))();
}
pe();
export {
  ue as ImmuneCellPhagocytosisCaption,
  de as ImmuneCellPhagocytosisControls,
  fe as ImmuneCellPhagocytosisVisualization,
};
//# sourceMappingURL=visualization-247e32d7839a.js.map
