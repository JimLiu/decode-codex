import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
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
import { n as f, t as p } from "./learning-block-katex-c3eca68090f3.js";
import { r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { n as g, t as _ } from "./learning-block-path-6cee608f096f.js";
import {
  a as v,
  i as y,
  n as b,
  o as x,
  r as S,
  s as C,
  t as w,
} from "./model-7354fd8cc5a6.js";
var T, E, D, O, k, A, j, M, N, P, F, I;
function L() {
  return (L = e(() => {
    (s(),
      (T = i()),
      n(),
      c(),
      m(),
      f(),
      g(),
      x(),
      (E = a()),
      (D = `var(--learning-block-color-primary)`),
      (O = `var(--learning-block-color-secondary)`),
      (k = `var(--learning-block-color-companion)`),
      (A = `var(--learning-block-accent, var(--icon-accent))`),
      (j = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (M = ({
        x: e,
        y: t,
        width: n,
        height: r = 24,
        children: i,
        secondary: a = !1,
        strong: o = !1,
        color: s,
      }) =>
        (0, E.jsx)(`foreignObject`, {
          x: e,
          y: t,
          width: n,
          height: r,
          children: (0, E.jsx)(`div`, {
            className: `flex h-full w-full items-center justify-center text-center text-xs ${o ? `font-semibold` : ``} ${a ? `text-token-text-secondary` : `text-token-text-primary`}`,
            style: s ? { color: s } : void 0,
            children: i,
          }),
        })),
      (N = ({
        latex: e,
        x: t,
        y: n,
        width: r,
        height: i = 24,
        color: a = `var(--text-primary)`,
      }) =>
        (0, E.jsx)(`foreignObject`, {
          x: t,
          y: n,
          width: r,
          height: i,
          children: (0, E.jsx)(p, {
            className: `flex h-full w-full items-center justify-center text-xs font-semibold`,
            latex: e,
            style: { color: a },
          }),
        })),
      (P = ({ values: e }) => {
        "use forget";
        let t = r(),
          { initial_focus: n } = C(e);
        return (0, E.jsx)(d, {
          children: (0, E.jsx)(l, { children: v(t, n) }),
        });
      }),
      (F = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          { initial_focus: a } = C(e);
        return (0, E.jsx)(u, {
          screenReaderContent: (0, E.jsx)(t, {
            id: `learningBlock.photosynthesisOverview.controlsDescription`,
            defaultMessage: `Choose which photosynthesis stage to emphasize.`,
          }),
          children: (0, E.jsx)(h, {
            inputs: [
              {
                ariaLabel: i.formatMessage({
                  id: `learningBlock.photosynthesisOverview.selectorAriaLabel`,
                  defaultMessage: `Photosynthesis stage focus`,
                }),
                min: w.min,
                max: w.max,
                step: w.step,
                value: S(a),
                options: [
                  {
                    value: 0,
                    label: i.formatMessage({
                      id: `learningBlock.photosynthesisOverview.control.whole`,
                      defaultMessage: `Whole`,
                    }),
                    ariaLabel: i.formatMessage({
                      id: `learningBlock.photosynthesisOverview.control.wholeAria`,
                      defaultMessage: `Whole process`,
                    }),
                  },
                  {
                    value: 1,
                    label: i.formatMessage({
                      id: `learningBlock.photosynthesisOverview.control.light`,
                      defaultMessage: `Light`,
                    }),
                    ariaLabel: i.formatMessage({
                      id: `learningBlock.photosynthesisOverview.control.lightAria`,
                      defaultMessage: `Light reactions`,
                    }),
                  },
                  {
                    value: 2,
                    label: i.formatMessage({
                      id: `learningBlock.photosynthesisOverview.control.calvin`,
                      defaultMessage: `Calvin`,
                    }),
                    ariaLabel: i.formatMessage({
                      id: `learningBlock.photosynthesisOverview.control.calvinAria`,
                      defaultMessage: `Calvin cycle`,
                    }),
                  },
                ],
                onChange: (e) => {
                  (0, T.startTransition)(() => {
                    n(
                      { initial_focus: b(e) },
                      o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    );
                  });
                },
              },
            ],
          }),
        });
      }),
      (I = ({ values: e, presentationMode: n = `standard` }) => {
        "use forget";
        let i = r(),
          { initial_focus: a } = C(e),
          o = n === `thumbnail`,
          s = a !== `Calvin cycle`,
          c = a !== `light reactions`,
          l = s ? 1 : 0.36,
          u = c ? 1 : 0.36,
          d = a === `whole process` ? 1 : 0.92,
          f = y(i, a);
        return (0, E.jsx)(`div`, {
          className: `text-token-text-primary flex h-full w-full items-center justify-center`,
          children: (0, E.jsxs)(`svg`, {
            role: `img`,
            "aria-label": f,
            viewBox: o ? `34 24 492 274` : `0 0 560 320`,
            className: `h-full max-h-[330px] w-full max-w-[620px]`,
            children: [
              (0, E.jsx)(`ellipse`, {
                cx: 280,
                cy: 171,
                rx: 244,
                ry: 123,
                fill: `var(--bg-secondary)`,
                stroke: `var(--border-heavy)`,
                strokeWidth: 2,
              }),
              (0, E.jsx)(`ellipse`, {
                cx: 280,
                cy: 171,
                rx: 234,
                ry: 114,
                fill: `var(--bg-primary)`,
                stroke: `var(--border-light)`,
                strokeWidth: 1.5,
              }),
              (0, E.jsx)(M, {
                x: 216,
                y: 43,
                width: 128,
                strong: !0,
                children: (0, E.jsx)(t, {
                  id: `learningBlock.photosynthesisOverview.label.chloroplast`,
                  defaultMessage: `Chloroplast`,
                }),
              }),
              (0, E.jsx)(M, {
                x: 416,
                y: 246,
                width: 74,
                secondary: !0,
                children: (0, E.jsx)(t, {
                  id: `learningBlock.photosynthesisOverview.label.stroma`,
                  defaultMessage: `Stroma`,
                }),
              }),
              (0, E.jsxs)(`g`, {
                opacity: l,
                style: { transition: `opacity 180ms ease` },
                children: [
                  (0, E.jsx)(`path`, {
                    d: `M96 57 L119 82 L108 84 L137 113`,
                    fill: `none`,
                    stroke: A,
                    strokeLinecap: `round`,
                    strokeLinejoin: `round`,
                    strokeWidth: 5,
                  }),
                  (0, E.jsx)(`path`, {
                    d: `M134 103 L142 118 L128 110`,
                    fill: A,
                  }),
                  (0, E.jsx)(M, {
                    x: 57,
                    y: 34,
                    width: 64,
                    strong: !0,
                    children: (0, E.jsx)(t, {
                      id: `learningBlock.photosynthesisOverview.label.light`,
                      defaultMessage: `Light`,
                    }),
                  }),
                  (0, E.jsx)(_, {
                    path: `M188 60 L188 111`,
                    endTangent: {
                      from: { x: 188, y: 92 },
                      to: { x: 188, y: 111 },
                    },
                    variant: `roundedArrowAccent`,
                    color: O,
                    strokeWidth: 4,
                  }),
                  (0, E.jsx)(N, {
                    latex: `H_2O`,
                    x: 162,
                    y: 35,
                    width: 52,
                    color: O,
                  }),
                  [124, 140, 156, 172, 188, 204].map((e, t) =>
                    (0, E.jsxs)(
                      `g`,
                      {
                        children: [
                          (0, E.jsx)(`ellipse`, {
                            cx: 184,
                            cy: e,
                            rx: 61 - (t % 2) * 5,
                            ry: 11,
                            fill: t % 2 == 0 ? D : O,
                            opacity: 0.88,
                          }),
                          (0, E.jsx)(`path`, {
                            d: `M${133 + (t % 2) * 4} ${e} L${235 - (t % 2) * 4} ${e}`,
                            stroke: j,
                            strokeLinecap: `round`,
                            strokeWidth: 1.5,
                            opacity: 0.65,
                          }),
                        ],
                      },
                      e,
                    ),
                  ),
                  (0, E.jsx)(M, {
                    x: 130,
                    y: 144,
                    width: 108,
                    height: 36,
                    strong: !0,
                    color: j,
                    children: (0, E.jsx)(t, {
                      id: `learningBlock.photosynthesisOverview.label.lightReactions`,
                      defaultMessage: `Light reactions`,
                    }),
                  }),
                  (0, E.jsx)(M, {
                    x: 116,
                    y: 222,
                    width: 136,
                    secondary: !0,
                    children: (0, E.jsx)(t, {
                      id: `learningBlock.photosynthesisOverview.label.thylakoid`,
                      defaultMessage: `Thylakoid stack`,
                    }),
                  }),
                  (0, E.jsx)(_, {
                    path: `M188 220 L188 281`,
                    endTangent: {
                      from: { x: 188, y: 260 },
                      to: { x: 188, y: 281 },
                    },
                    variant: `roundedArrowAccent`,
                    color: O,
                    strokeWidth: 4,
                  }),
                  (0, E.jsx)(N, {
                    latex: `O_2`,
                    x: 164,
                    y: 283,
                    width: 48,
                    color: O,
                  }),
                ],
              }),
              (0, E.jsxs)(`g`, {
                opacity: u,
                style: { transition: `opacity 180ms ease` },
                children: [
                  (0, E.jsx)(_, {
                    path: `M404 58 L404 102`,
                    endTangent: {
                      from: { x: 404, y: 82 },
                      to: { x: 404, y: 102 },
                    },
                    variant: `roundedArrowAccent`,
                    color: k,
                    strokeWidth: 4,
                  }),
                  (0, E.jsx)(N, {
                    latex: `CO_2`,
                    x: 374,
                    y: 34,
                    width: 60,
                    color: k,
                  }),
                  (0, E.jsx)(_, {
                    path: `M391 115 C431 100 467 127 462 170 C458 199 439 215 412 218`,
                    endTangent: {
                      from: { x: 439, y: 215 },
                      to: { x: 412, y: 218 },
                    },
                    variant: `roundedArrowAccent`,
                    color: k,
                    strokeWidth: 7,
                  }),
                  (0, E.jsx)(_, {
                    path: `M396 216 C361 210 347 181 354 153 C359 133 369 122 391 115`,
                    endTangent: {
                      from: { x: 369, y: 122 },
                      to: { x: 391, y: 115 },
                    },
                    variant: `roundedArrowAccent`,
                    color: k,
                    strokeWidth: 7,
                  }),
                  (0, E.jsx)(M, {
                    x: 354,
                    y: 149,
                    width: 108,
                    height: 34,
                    strong: !0,
                    children: (0, E.jsx)(t, {
                      id: `learningBlock.photosynthesisOverview.label.calvin`,
                      defaultMessage: `Calvin cycle`,
                    }),
                  }),
                  (0, E.jsx)(_, {
                    path: `M410 220 L410 278`,
                    endTangent: {
                      from: { x: 410, y: 258 },
                      to: { x: 410, y: 278 },
                    },
                    variant: `roundedArrowAccent`,
                    color: k,
                    strokeWidth: 4,
                  }),
                  (0, E.jsx)(M, {
                    x: 345,
                    y: 282,
                    width: 130,
                    strong: !0,
                    children: (0, E.jsx)(t, {
                      id: `learningBlock.photosynthesisOverview.label.g3p`,
                      defaultMessage: `G3P · 3-carbon sugar`,
                    }),
                  }),
                ],
              }),
              (0, E.jsxs)(`g`, {
                opacity: d,
                children: [
                  (0, E.jsx)(_, {
                    path: `M250 137 C278 114 309 114 346 139`,
                    endTangent: {
                      from: { x: 324, y: 125 },
                      to: { x: 346, y: 139 },
                    },
                    variant: `roundedArrowAccent`,
                    color: A,
                    strokeWidth: a === `whole process` ? 4.5 : 5.5,
                  }),
                  (0, E.jsx)(N, {
                    latex: `ATP + NADPH`,
                    x: 243,
                    y: 91,
                    width: 112,
                    color: A,
                  }),
                  (0, E.jsx)(_, {
                    path: `M345 201 C308 229 277 229 251 205`,
                    endTangent: {
                      from: { x: 268, y: 221 },
                      to: { x: 251, y: 205 },
                    },
                    variant: `roundedArrowAccent`,
                    color: D,
                    strokeWidth: a === `whole process` ? 3.5 : 4.5,
                    dashArray: `6 5`,
                  }),
                  (0, E.jsx)(N, {
                    latex: `ADP + P_i + NADP^+`,
                    x: 222,
                    y: 228,
                    width: 152,
                    color: D,
                  }),
                ],
              }),
            ],
          }),
        });
      }));
  }))();
}
L();
export {
  P as PhotosynthesisOverviewCaption,
  F as PhotosynthesisOverviewControls,
  I as PhotosynthesisOverviewVisualization,
};
//# sourceMappingURL=visualization-44a133a1c1fb.js.map
