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
import { r as f, t as p } from "./input-selector-group-55b516b8b3e2.js";
import { o as m, u as h } from "./learning-block-pointer-label-ef1d0378e54b.js";
import { n as g, t as _ } from "./learning-block-path-6cee608f096f.js";
import { n as ee, t as v } from "./learning-block-image-icon-22e99e57012f.js";
import {
  a as y,
  c as b,
  i as x,
  l as S,
  n as C,
  o as w,
  r as T,
  s as E,
  t as D,
  u as O,
} from "./model-a11bd7ff405e.js";
var k;
function A() {
  return (A = e(() => {
    k =
      `` +
      new URL(
        `image-icon-laboratory-burner-v1@3x-350ea176384f.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var j;
function M() {
  return (M = e(() => {
    (A(), (j = { burner: { colorMode: `semantic`, source: k } }));
  }))();
}
var N, P;
function F() {
  return (F = e(() => {
    ((N = `_visualization_kwcvz_2`), (P = { visualization: N }));
  }))();
}
var I, L, R, z, B, V, H, U, W, G, K, q, J, Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    (s(),
      (I = i()),
      n(),
      c(),
      f(),
      h(),
      ee(),
      g(),
      M(),
      S(),
      F(),
      (L = a()),
      (R = `var(--learning-block-color-primary)`),
      (z = `var(--learning-block-color-secondary)`),
      (B = `var(--learning-block-color-companion)`),
      (V = `var(--blue-300)`),
      (H = `var(--learning-block-accent)`),
      (U = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (W = `var(--text-secondary)`),
      (G = 560),
      (K = 300),
      (q = ({ children: e, emphasized: t = !1, pointerSide: n, x: r, y: i }) =>
        (0, L.jsx)(`div`, {
          className: `pointer-events-none absolute -translate-x-1/2 -translate-y-1/2`,
          style: { left: `${(r / G) * 100}%`, top: `${(i / K) * 100}%` },
          children: (0, L.jsx)(m, {
            "aria-hidden": !0,
            bodyHeight: 20,
            contentClassName: t
              ? `text-token-text-primary text-xs font-semibold`
              : `text-token-text-secondary text-xs`,
            fill: U,
            paddingX: 4,
            pointerHeight: 4,
            pointerSide: n,
            pointerWidth: 7,
            children: e,
          }),
        })),
      (J = ({ values: e }) => {
        "use forget";
        let t = r(),
          { mixture_example: n, stage: i } = O(e);
        return (0, L.jsxs)(d, {
          reserveLines: 2,
          children: [
            (0, L.jsx)(l, { variant: `title`, children: b(t, i) }),
            (0, L.jsx)(l, { children: C(t, n, i) }),
          ],
        });
      }),
      (Y = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = O(e);
        return (0, L.jsx)(u, {
          screenReaderContent: (0, L.jsx)(t, {
            id: `learningBlock.distillation.controlsDescription`,
            defaultMessage: `Choose a mixture and advance through the stages of simple distillation.`,
          }),
          children: (0, L.jsx)(p, {
            inputs: [
              {
                ariaLabel: i.formatMessage({
                  id: `learningBlock.distillation.control.stageAria`,
                  defaultMessage: `Distillation stage`,
                }),
                ariaValueText: b(i, a.stage),
                min: D.stage.min,
                max: D.stage.max,
                step: D.stage.step,
                value: a.stage,
                sliderStyle: `stepped`,
                showValueInput: !1,
                onChange: (e) => {
                  (0, I.startTransition)(() => {
                    n(
                      (t) => ({ ...O(t), stage: Math.round(e) }),
                      o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    );
                  });
                },
              },
              {
                ariaLabel: i.formatMessage({
                  id: `learningBlock.distillation.control.mixtureAria`,
                  defaultMessage: `Mixture example`,
                }),
                min: D.mixture.min,
                max: D.mixture.max,
                step: D.mixture.step,
                value: y(a.mixture_example),
                options: [
                  {
                    value: 0,
                    label: E(i, `salt water`),
                    ariaLabel: w(i, `salt water`),
                  },
                  {
                    value: 1,
                    label: E(i, `colored solution`),
                    ariaLabel: w(i, `colored solution`),
                  },
                  {
                    value: 2,
                    label: E(i, `widely separated liquids`),
                    ariaLabel: T(i, `widely separated liquids`),
                  },
                ],
                onChange: (e) => {
                  (0, I.startTransition)(() => {
                    n(
                      (t) => ({ ...O(t), mixture_example: x(e) }),
                      o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    );
                  });
                },
              },
            ],
          }),
        });
      }),
      (X = [
        [
          [70, 213],
          [93, 198],
          [122, 207],
          [145, 222],
          [80, 239],
          [115, 245],
          [140, 241],
        ],
        [
          [69, 224],
          [96, 217],
          [126, 221],
          [149, 240],
          [78, 247],
          [106, 250],
          [134, 249],
        ],
        [
          [73, 240],
          [97, 234],
          [124, 238],
          [146, 249],
          [84, 254],
          [112, 255],
          [136, 255],
        ],
        [
          [75, 248],
          [89, 246],
          [103, 248],
          [117, 245],
          [131, 248],
          [145, 246],
          [111, 239],
        ],
      ]),
      (Z = ({ flaskClip: e, mixture: t, stage: n }) => {
        let r = [191, 205, 216, 226][n] ?? 191,
          i = t === `salt water`,
          a = t === `colored solution`,
          o = t === `widely separated liquids`;
        return (0, L.jsxs)(`g`, {
          clipPath: `url(#${e})`,
          children: [
            (0, L.jsx)(`rect`, {
              x: 34,
              y: r,
              width: 146,
              height: 88,
              fill: R,
              opacity: a ? 0.14 : o && n === 3 ? 0.1 : 0.22,
            }),
            (0, L.jsx)(_, {
              path: `M46 ${r} Q65 ${r - 5} 84 ${r} T122 ${r} T160 ${r}`,
              color: R,
              strokeWidth: 3,
            }),
            i
              ? (X[n] ?? X[0]).map(([e, t], r) =>
                  (0, L.jsx)(
                    `rect`,
                    {
                      x: e - 3,
                      y: t - 3,
                      width: 6,
                      height: 6,
                      rx: 1,
                      fill: z,
                      opacity: n === 3 ? 1 : 0.88,
                      transform: n === 3 ? `rotate(22 ${e} ${t})` : void 0,
                    },
                    `salt-${r}`,
                  ),
                )
              : null,
            a
              ? (0, L.jsxs)(L.Fragment, {
                  children: [
                    (0, L.jsx)(`rect`, {
                      x: 34,
                      y: r,
                      width: 146,
                      height: 88,
                      fill: B,
                      opacity: [0.2, 0.26, 0.34, 0.56][n] ?? 0.2,
                    }),
                    n === 3
                      ? (0, L.jsx)(_, {
                          path: `M57 241 Q77 236 97 241 T138 241 T160 241`,
                          color: B,
                          strokeWidth: 5,
                        })
                      : null,
                  ],
                })
              : null,
            o
              ? (0, L.jsxs)(L.Fragment, {
                  children: [
                    n === 3
                      ? (0, L.jsx)(`rect`, {
                          x: 34,
                          y: r,
                          width: 146,
                          height: 88,
                          fill: B,
                          opacity: 0.24,
                        })
                      : null,
                    (0, L.jsx)(_, {
                      path: `M50 ${r + 16} Q67 ${r + 10} 85 ${r + 16} T120 ${r + 16} T154 ${r + 16}`,
                      color: B,
                      strokeWidth: n === 3 ? 8 : 6,
                      opacity: n === 3 ? 0.94 : 0.78,
                    }),
                    (0, L.jsx)(_, {
                      path: `M55 ${r + 31} Q72 ${r + 37} 90 ${r + 31} T124 ${r + 31} T156 ${r + 31}`,
                      color: B,
                      strokeWidth: n === 3 ? 8 : 6,
                      opacity: n === 3 ? 0.86 : 0.68,
                    }),
                    n >= 2
                      ? (0, L.jsx)(_, {
                          path: `M59 ${r + 45} Q76 ${r + 39} 94 ${r + 45} T128 ${r + 45} T154 ${r + 45}`,
                          color: R,
                          strokeWidth: n === 3 ? 3 : 4,
                          opacity: n === 3 ? 0.58 : 0.7,
                        })
                      : null,
                  ],
                })
              : null,
          ],
        });
      }),
      (Q = ({ values: e, presentationMode: n = `standard` }) => {
        "use forget";
        let i = r(),
          { mixture_example: a, stage: o } = O(e),
          s = n === `thumbnail`,
          c = a === `widely separated liquids`,
          l = o >= 1,
          u = o >= 2,
          d = [286, 284, 263, 245][o] ?? 286,
          f = (0, I.useId)().replaceAll(`:`, ``),
          p = `distillation-flask-${f}`,
          m = `distillation-receiver-${f}`,
          h =
            o === 0
              ? i.formatMessage({
                  id: `learningBlock.distillation.aria.starting`,
                  defaultMessage: `Both components begin together in the starting flask; the receiver is empty.`,
                })
              : o === 1
                ? i.formatMessage({
                    id: `learningBlock.distillation.aria.vaporizing`,
                    defaultMessage: `Heating sends the more volatile component as vapor past the thermometer while retained material stays in the flask.`,
                  })
                : o === 2
                  ? i.formatMessage({
                      id: `learningBlock.distillation.aria.condensing`,
                      defaultMessage: `The vapor cools and condenses inside the inner tube on its way to the receiver.`,
                    })
                  : i.formatMessage({
                      id: `learningBlock.distillation.aria.collected`,
                      defaultMessage: `Distillate has collected in the receiver while residue remains in the boiling flask.`,
                    }),
          g = i.formatMessage(
            {
              id: `learningBlock.distillation.visualizationAria`,
              defaultMessage: `Simple distillation of {mixture}. Stage: {stage}. {stageDescription} Cooling water enters the low end of the separate outer jacket and leaves the high end.`,
            },
            { mixture: w(i, a), stage: b(i, o), stageDescription: h },
          );
        return s
          ? (0, L.jsx)(`div`, {
              className: `text-token-text-primary flex h-full w-full items-center justify-center`,
              children: (0, L.jsxs)(`svg`, {
                viewBox: `0 0 236 142`,
                role: `img`,
                "aria-label": g,
                className: `h-full w-full`,
                preserveAspectRatio: `xMidYMid meet`,
                children: [
                  (0, L.jsx)(`path`, {
                    d: `M34 57 L34 71 C18 84 21 119 54 124 C87 119 90 84 74 71 L74 57`,
                    fill: `none`,
                    stroke: W,
                    strokeWidth: 4,
                  }),
                  (0, L.jsx)(`path`, {
                    d: `M29 ${o === 3 ? 106 : o === 2 ? 97 : 87} Q52 ${o === 3 ? 102 : o === 2 ? 93 : 83} 78 ${o === 3 ? 106 : o === 2 ? 97 : 87}`,
                    fill: `none`,
                    stroke: R,
                    strokeWidth: 11,
                    opacity: 0.65,
                  }),
                  a === `salt water`
                    ? (0, L.jsx)(`path`, {
                        d: `M37 109 L41 105 M49 113 L53 109 M61 111 L65 107 M69 116 L73 112`,
                        stroke: z,
                        strokeWidth: 4,
                        strokeLinecap: `round`,
                      })
                    : (0, L.jsx)(`path`, {
                        d: `M36 108 Q52 102 70 108`,
                        fill: `none`,
                        stroke: B,
                        strokeWidth: 5,
                        strokeLinecap: `round`,
                      }),
                  (0, L.jsx)(`path`, {
                    d: `M54 64 L54 35 L89 41 L175 75 L195 89`,
                    fill: `none`,
                    stroke: W,
                    strokeWidth: 14,
                    strokeLinecap: `round`,
                    strokeLinejoin: `round`,
                  }),
                  (0, L.jsx)(`path`, {
                    d: `M54 64 L54 35 L89 41 L175 75 L195 89`,
                    fill: `none`,
                    stroke: U,
                    strokeWidth: 8,
                    strokeLinecap: `round`,
                    strokeLinejoin: `round`,
                  }),
                  (0, L.jsx)(`path`, {
                    d: `M89 41 L175 75`,
                    fill: `none`,
                    stroke: V,
                    strokeWidth: 21,
                    opacity: 0.34,
                    strokeLinecap: `round`,
                  }),
                  (0, L.jsx)(`path`, {
                    d: `M89 41 L175 75`,
                    fill: `none`,
                    stroke: W,
                    strokeWidth: 4,
                    strokeLinecap: `round`,
                  }),
                  (0, L.jsx)(`path`, {
                    d: `M58 10 L58 38`,
                    stroke: W,
                    strokeWidth: 5,
                  }),
                  (0, L.jsx)(`path`, {
                    d: `M58 17 L58 36`,
                    stroke: H,
                    strokeWidth: 2.5,
                  }),
                  l
                    ? (0, L.jsx)(_, {
                        path: u
                          ? `M55 92 L55 36 L91 42 L139 61`
                          : `M55 92 L55 36 L95 44`,
                        color: R,
                        strokeWidth: 4,
                        dashArray: `5 4`,
                        endTangent: u
                          ? { from: { x: 126, y: 56 }, to: { x: 139, y: 61 } }
                          : { from: { x: 82, y: 39 }, to: { x: 95, y: 44 } },
                      })
                    : null,
                  u
                    ? (0, L.jsx)(_, {
                        path: `M145 63 L176 75 L195 89`,
                        color: R,
                        strokeWidth: 4,
                        endTangent: {
                          from: { x: 184, y: 82 },
                          to: { x: 195, y: 89 },
                        },
                      })
                    : null,
                  (0, L.jsx)(`path`, {
                    d: `M186 84 L186 99 C174 107 178 129 200 132 C222 129 226 107 214 99 L214 84`,
                    fill: `none`,
                    stroke: W,
                    strokeWidth: 4,
                  }),
                  u
                    ? (0, L.jsx)(`path`, {
                        d: `M183 ${o === 3 ? 115 : 123} Q199 ${o === 3 ? 111 : 119} 218 ${o === 3 ? 115 : 123}`,
                        fill: `none`,
                        stroke: R,
                        strokeWidth: 10,
                        opacity: 0.72,
                      })
                    : null,
                  (0, L.jsx)(`rect`, {
                    x: 27,
                    y: 128,
                    width: 55,
                    height: 6,
                    rx: 3,
                    fill: W,
                  }),
                  o >= 1
                    ? (0, L.jsx)(`path`, {
                        d: `M39 125 L43 116 L47 125 M53 125 L57 115 L61 125 M67 125 L71 116 L75 125`,
                        fill: `none`,
                        stroke: H,
                        strokeWidth: 3,
                        strokeLinecap: `round`,
                        strokeLinejoin: `round`,
                      })
                    : null,
                ],
              }),
            })
          : (0, L.jsx)(`div`, {
              "data-learning-block-wide-width": `full`,
              className: `${P.visualization} text-token-text-primary flex w-full items-center justify-center px-3 pb-2 sm:px-6`,
              children: (0, L.jsxs)(`div`, {
                className: `relative w-full`,
                style: { aspectRatio: `${G} / ${K}`, maxWidth: 450 },
                children: [
                  (0, L.jsxs)(`svg`, {
                    viewBox: `0 0 ${G} ${K}`,
                    role: `img`,
                    "aria-label": g,
                    className: `absolute inset-0 h-full w-full`,
                    preserveAspectRatio: `xMidYMid meet`,
                    children: [
                      (0, L.jsxs)(`defs`, {
                        children: [
                          (0, L.jsx)(`clipPath`, {
                            id: p,
                            children: (0, L.jsx)(`path`, {
                              d: `M70 117 L70 146 C32 170 35 255 106 267 C177 255 180 170 142 146 L142 117 Z`,
                            }),
                          }),
                          (0, L.jsx)(`clipPath`, {
                            id: m,
                            children: (0, L.jsx)(`path`, {
                              d: `M467 192 L467 217 C445 230 449 280 495 288 C541 280 545 230 523 217 L523 192 Z`,
                            }),
                          }),
                        ],
                      }),
                      (0, L.jsx)(`path`, {
                        d: `M70 117 L70 146 C32 170 35 255 106 267 C177 255 180 170 142 146 L142 117`,
                        fill: U,
                        stroke: W,
                        strokeWidth: 4,
                      }),
                      (0, L.jsx)(Z, { flaskClip: p, mixture: a, stage: o }),
                      (0, L.jsx)(`path`, {
                        d: `M106 151 L106 83 L171 101`,
                        fill: `none`,
                        stroke: W,
                        strokeWidth: 18,
                        strokeLinecap: `round`,
                        strokeLinejoin: `round`,
                      }),
                      (0, L.jsx)(`path`, {
                        d: `M106 151 L106 83 L171 101`,
                        fill: `none`,
                        stroke: U,
                        strokeWidth: 11,
                        strokeLinecap: `round`,
                        strokeLinejoin: `round`,
                      }),
                      (0, L.jsx)(`path`, {
                        d: `M108 26 L108 103`,
                        fill: `none`,
                        stroke: W,
                        strokeWidth: 8,
                        strokeLinecap: `round`,
                      }),
                      (0, L.jsx)(`path`, {
                        d: `M108 31 L108 99`,
                        fill: `none`,
                        stroke: U,
                        strokeWidth: 4,
                        strokeLinecap: `round`,
                      }),
                      (0, L.jsx)(`path`, {
                        d: `M108 70 L108 100`,
                        fill: `none`,
                        stroke: H,
                        strokeWidth: 2.5,
                        strokeLinecap: `round`,
                      }),
                      (0, L.jsx)(`path`, {
                        d: `M171 101 L431 176`,
                        fill: `none`,
                        stroke: W,
                        strokeWidth: 46,
                        strokeLinecap: `round`,
                      }),
                      (0, L.jsx)(`path`, {
                        d: `M171 101 L431 176`,
                        fill: `none`,
                        stroke: U,
                        strokeWidth: 39,
                        strokeLinecap: `round`,
                      }),
                      (0, L.jsx)(`path`, {
                        d: `M171 101 L431 176`,
                        fill: `none`,
                        stroke: V,
                        strokeWidth: 31,
                        strokeLinecap: `round`,
                        opacity: 0.22,
                      }),
                      (0, L.jsx)(`path`, {
                        d: `M167 100 L435 177`,
                        fill: `none`,
                        stroke: W,
                        strokeWidth: 17,
                        strokeLinecap: `round`,
                      }),
                      (0, L.jsx)(`path`, {
                        d: `M167 100 L435 177`,
                        fill: `none`,
                        stroke: U,
                        strokeWidth: 11,
                        strokeLinecap: `round`,
                      }),
                      (0, L.jsx)(`path`, {
                        d: `M433 177 L459 185 L485 204 L485 222`,
                        fill: `none`,
                        stroke: W,
                        strokeWidth: 17,
                        strokeLinecap: `round`,
                        strokeLinejoin: `round`,
                      }),
                      (0, L.jsx)(`path`, {
                        d: `M433 177 L459 185 L485 204 L485 222`,
                        fill: `none`,
                        stroke: U,
                        strokeWidth: 11,
                        strokeLinecap: `round`,
                        strokeLinejoin: `round`,
                      }),
                      (0, L.jsx)(_, {
                        points: [
                          { x: 420, y: 230 },
                          { x: 404, y: 190 },
                        ],
                        color: V,
                        strokeWidth: 3.5,
                        endTangent: {
                          from: { x: 412, y: 210 },
                          to: { x: 404, y: 190 },
                        },
                      }),
                      (0, L.jsx)(_, {
                        points: [
                          { x: 205, y: 93 },
                          { x: 191, y: 57 },
                        ],
                        color: V,
                        strokeWidth: 3.5,
                        endTangent: {
                          from: { x: 197, y: 74 },
                          to: { x: 191, y: 57 },
                        },
                      }),
                      (0, L.jsx)(_, {
                        path: `M396 185 L355 173 M348 171 L307 159 M300 157 L259 145 M252 143 L215 132`,
                        color: V,
                        strokeWidth: 3,
                        opacity: 0.92,
                        endTangent: {
                          from: { x: 228, y: 136 },
                          to: { x: 215, y: 132 },
                        },
                      }),
                      l
                        ? (0, L.jsx)(_, {
                            path: u
                              ? `M106 190 L106 84 L168 101 L304 140`
                              : `M106 190 L106 84 L171 101 L238 120`,
                            color: R,
                            strokeWidth: 4.5,
                            dashArray: `8 6`,
                            endTangent: u
                              ? {
                                  from: { x: 285, y: 135 },
                                  to: { x: 304, y: 140 },
                                }
                              : {
                                  from: { x: 219, y: 114 },
                                  to: { x: 238, y: 120 },
                                },
                          })
                        : null,
                      u
                        ? (0, L.jsxs)(L.Fragment, {
                            children: [
                              (0, L.jsx)(_, {
                                path: `M313 142 L435 177 L459 185 L485 204 L485 223`,
                                color: R,
                                strokeWidth: 4.5,
                                endTangent: {
                                  from: { x: 485, y: 207 },
                                  to: { x: 485, y: 223 },
                                },
                              }),
                              (0, L.jsx)(`circle`, {
                                cx: 359,
                                cy: 156,
                                r: 4.5,
                                fill: R,
                              }),
                              (0, L.jsx)(`circle`, {
                                cx: 402,
                                cy: 168,
                                r: 4.5,
                                fill: R,
                              }),
                            ],
                          })
                        : null,
                      o === 1
                        ? (0, L.jsxs)(L.Fragment, {
                            children: [
                              (0, L.jsx)(`circle`, {
                                cx: 74,
                                cy: 222,
                                r: 4,
                                fill: R,
                                opacity: 0.76,
                              }),
                              (0, L.jsx)(`circle`, {
                                cx: 104,
                                cy: 203,
                                r: 5,
                                fill: R,
                                opacity: 0.72,
                              }),
                              (0, L.jsx)(`circle`, {
                                cx: 141,
                                cy: 227,
                                r: 4,
                                fill: R,
                                opacity: 0.76,
                              }),
                            ],
                          })
                        : null,
                      (0, L.jsx)(`path`, {
                        d: `M467 192 L467 217 C445 230 449 280 495 288 C541 280 545 230 523 217 L523 192`,
                        fill: U,
                        stroke: W,
                        strokeWidth: 4,
                      }),
                      u
                        ? (0, L.jsxs)(`g`, {
                            clipPath: `url(#${m})`,
                            children: [
                              (0, L.jsx)(`rect`, {
                                x: 440,
                                y: d,
                                width: 110,
                                height: 60,
                                fill: R,
                                opacity: c && o === 3 ? 0.42 : 0.28,
                              }),
                              (0, L.jsx)(_, {
                                path: `M453 ${d} Q470 ${d - 4} 487 ${d} T521 ${d} T545 ${d}`,
                                color: R,
                                strokeWidth: 3,
                              }),
                              c
                                ? (0, L.jsx)(_, {
                                    path: `M458 ${d + 13} Q477 ${d + 18} 496 ${d + 13} T535 ${d + 13}`,
                                    color: B,
                                    strokeWidth: o === 3 ? 2 : 3,
                                    opacity: o === 3 ? 0.48 : 0.68,
                                  })
                                : null,
                            ],
                          })
                        : null,
                      (0, L.jsx)(v, {
                        asset: j.burner,
                        height: 52,
                        width: 42,
                        x: 85,
                        y: 244,
                      }),
                      o >= 1
                        ? (0, L.jsxs)(L.Fragment, {
                            children: [
                              (0, L.jsx)(`path`, {
                                d: `M76 271 C66 261 69 251 77 242 C80 251 86 255 87 262 C89 269 83 274 77 274 Z`,
                                fill: H,
                                opacity: 0.92,
                              }),
                              (0, L.jsx)(`path`, {
                                d: `M107 271 C98 261 100 251 108 243 C111 252 117 255 119 263 C120 270 114 274 108 274 Z`,
                                fill: H,
                                opacity: 0.92,
                              }),
                              (0, L.jsx)(`path`, {
                                d: `M138 271 C129 261 131 251 139 242 C142 251 148 255 150 263 C151 270 145 274 139 274 Z`,
                                fill: H,
                                opacity: 0.92,
                              }),
                            ],
                          })
                        : null,
                    ],
                  }),
                  o <= 1
                    ? (0, L.jsx)(q, {
                        x: 123,
                        y: 10,
                        pointerSide: `bottom`,
                        children: (0, L.jsx)(t, {
                          id: `learningBlock.distillation.label.thermometerShort`,
                          defaultMessage: `Thermometer`,
                        }),
                      })
                    : null,
                  (0, L.jsx)(q, {
                    x: 365,
                    y: 25,
                    pointerSide: `bottom`,
                    emphasized: !0,
                    children: (0, L.jsx)(t, {
                      id: `learningBlock.distillation.label.coolingJacket`,
                      defaultMessage: `Condenser`,
                    }),
                  }),
                  (0, L.jsx)(q, {
                    x: 226,
                    y: 58,
                    pointerSide: `bottom`,
                    children: (0, L.jsx)(t, {
                      id: `learningBlock.distillation.label.waterOutShort`,
                      defaultMessage: `Water out · high`,
                    }),
                  }),
                  (0, L.jsx)(q, {
                    x: 376,
                    y: 272,
                    pointerSide: `top`,
                    children: (0, L.jsx)(t, {
                      id: `learningBlock.distillation.label.waterInShort`,
                      defaultMessage: `Water in · low`,
                    }),
                  }),
                  o === 0
                    ? (0, L.jsx)(q, {
                        x: 102,
                        y: 177,
                        pointerSide: `bottom`,
                        emphasized: !0,
                        children: T(i, a),
                      })
                    : null,
                  o === 1
                    ? (0, L.jsx)(q, {
                        x: 272,
                        y: 165,
                        pointerSide: `top`,
                        emphasized: !0,
                        children: (0, L.jsx)(t, {
                          id: `learningBlock.distillation.label.vaporShort`,
                          defaultMessage: `Vapor · inner tube`,
                        }),
                      })
                    : null,
                  o === 2
                    ? (0, L.jsx)(q, {
                        x: 320,
                        y: 205,
                        pointerSide: `top`,
                        emphasized: !0,
                        children: (0, L.jsx)(t, {
                          id: `learningBlock.distillation.label.condensesShort`,
                          defaultMessage: `Vapor → liquid`,
                        }),
                      })
                    : null,
                  o === 3
                    ? (0, L.jsxs)(L.Fragment, {
                        children: [
                          (0, L.jsx)(q, {
                            x: 111,
                            y: 205,
                            pointerSide: `bottom`,
                            emphasized: !0,
                            children: (0, L.jsx)(t, {
                              id: `learningBlock.distillation.label.residueShort`,
                              defaultMessage: `Residue stays`,
                            }),
                          }),
                          (0, L.jsx)(q, {
                            x: 520,
                            y: 207,
                            pointerSide: `bottom`,
                            emphasized: !0,
                            children: (0, L.jsx)(t, {
                              id: `learningBlock.distillation.label.distillateShort`,
                              defaultMessage: `Distillate`,
                            }),
                          }),
                        ],
                      })
                    : null,
                  (0, L.jsx)(q, {
                    x: 190,
                    y: 276,
                    pointerSide: `left`,
                    children:
                      o === 0
                        ? (0, L.jsx)(t, {
                            id: `learningBlock.distillation.label.startingFlask`,
                            defaultMessage: `Boiling flask`,
                          })
                        : (0, L.jsx)(t, {
                            id: `learningBlock.distillation.label.heatAndFlask`,
                            defaultMessage: `Heated flask`,
                          }),
                  }),
                  o <= 2
                    ? (0, L.jsx)(q, {
                        x: 498,
                        y: 180,
                        pointerSide: `bottom`,
                        children: (0, L.jsx)(t, {
                          id: `learningBlock.distillation.label.receiverShort`,
                          defaultMessage: `Receiver`,
                        }),
                      })
                    : null,
                ],
              }),
            });
      }));
  }))();
}
$();
export {
  J as DistillationCaption,
  Y as DistillationControls,
  Q as DistillationVisualization,
};
//# sourceMappingURL=visualization-f9fb6ce1197f.js.map
