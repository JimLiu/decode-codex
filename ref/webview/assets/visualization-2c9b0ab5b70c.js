import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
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
import { o as d, r as f } from "./input-selector-0899bf1ff342.js";
import { r as p, t as m } from "./input-selector-group-55b516b8b3e2.js";
import { o as h, u as g } from "./learning-block-pointer-label-ef1d0378e54b.js";
import { n as _, t as v } from "./learning-block-path-6cee608f096f.js";
import { n as y, t as b } from "./learning-block-image-icon-22e99e57012f.js";
import { n as x, t as S } from "./svg-arrow-110061980a04.js";
var C;
function w() {
  return (w = e(() => {
    C = `data:image/webp;base64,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`;
  }))();
}
var T;
function E() {
  return (E = e(() => {
    T =
      `` +
      new URL(`image-icon-kelp-v1@3x-dd3328cf87b6.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var D;
function O() {
  return (O = e(() => {
    D =
      `` +
      new URL(
        `image-icon-otter-v1@3x-d4f551b50048.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var k;
function A() {
  return (A = e(() => {
    k =
      `` +
      new URL(
        `image-icon-urchin-v1@3x-16a6f2602da1.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var j;
function M() {
  return (M = e(() => {
    (w(),
      E(),
      O(),
      A(),
      (j = {
        fish: { colorMode: `semantic`, source: C },
        kelp: { colorMode: `semantic`, source: T },
        otter: { colorMode: `semantic`, source: D },
        urchin: { colorMode: `semantic`, source: k },
      }));
  }))();
}
var N, P, F, I, L, R, z, B, V, H, U, W, G, K, q, J, Y;
function X() {
  return (X = e(() => {
    (o(),
      n(),
      s(),
      d(),
      p(),
      g(),
      y(),
      _(),
      x(),
      M(),
      (N = i()),
      (P = `var(--learning-block-color-primary)`),
      (F = `var(--learning-block-color-secondary)`),
      (I = `var(--learning-block-color-companion)`),
      (L = `var(--learning-block-accent)`),
      (R = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (z = [
        { x: 145, y: 132, r: 11 },
        { x: 185, y: 136, r: 13 },
        { x: 224, y: 132, r: 11 },
        { x: 160, y: 151, r: 10 },
        { x: 205, y: 154, r: 11 },
        { x: 242, y: 151, r: 9 },
      ]),
      (B = [144, 157, 170, 183, 196, 209, 222, 235, 248, 261]),
      (V = ({ x: e, y: t, radius: n, thumbnail: r = !1 }) =>
        (0, N.jsx)(`g`, {
          children: r
            ? (0, N.jsxs)(N.Fragment, {
                children: [
                  Array.from({ length: 12 }, (r, i) => {
                    let a = (Math.PI * 2 * i) / 12,
                      o = n * 0.78,
                      s = n * 1.28;
                    return (0, N.jsx)(
                      `line`,
                      {
                        x1: e + Math.cos(a) * o,
                        y1: t + Math.sin(a) * o,
                        x2: e + Math.cos(a) * s,
                        y2: t + Math.sin(a) * s,
                        stroke: F,
                        strokeWidth: 1.5,
                        strokeLinecap: `round`,
                      },
                      i,
                    );
                  }),
                  (0, N.jsx)(`circle`, {
                    cx: e,
                    cy: t,
                    r: n * 0.82,
                    fill: F,
                    opacity: 0.85,
                  }),
                  (0, N.jsx)(`circle`, {
                    cx: e - n * 0.2,
                    cy: t - n * 0.15,
                    r: n * 0.18,
                    fill: R,
                  }),
                ],
              })
            : (0, N.jsx)(b, {
                asset: j.urchin,
                x: e - n * 1.4,
                y: t - n * 1.4,
                width: n * 2.8,
                height: n * 2.8,
              }),
        })),
      (H = ({ x: e, y: t, scale: n }) =>
        (0, N.jsx)(`g`, {
          transform: `translate(${e} ${t}) scale(${n})`,
          children: (0, N.jsx)(b, {
            asset: j.fish,
            x: -14,
            y: -9,
            width: 30,
            height: 18,
          }),
        })),
      (U = ({ removed: e, thumbnail: t = !1 }) =>
        (0, N.jsxs)(`g`, {
          children: [
            (0, N.jsx)(`g`, {
              opacity: e ? 0.26 : 1,
              children: t
                ? (0, N.jsxs)(N.Fragment, {
                    children: [
                      (0, N.jsx)(`path`, {
                        d: `M132 54 Q113 59 106 49 Q120 50 130 40 L204 37 Q225 34 233 45 Q228 58 205 57 Z`,
                        fill: P,
                        opacity: 0.9,
                      }),
                      (0, N.jsx)(`ellipse`, {
                        cx: 212,
                        cy: 41,
                        rx: 18,
                        ry: 14,
                        fill: P,
                      }),
                      (0, N.jsx)(`ellipse`, {
                        cx: 214,
                        cy: 45,
                        rx: 10,
                        ry: 7,
                        fill: R,
                        opacity: 0.78,
                      }),
                      (0, N.jsx)(`circle`, {
                        cx: 218,
                        cy: 39,
                        r: 1.7,
                        fill: R,
                      }),
                      (0, N.jsx)(`path`, {
                        d: `M170 54 Q183 66 198 54`,
                        fill: `none`,
                        stroke: R,
                        strokeWidth: 2.2,
                      }),
                      (0, N.jsx)(`path`, {
                        d: `M146 48 Q160 37 173 47`,
                        fill: `none`,
                        stroke: R,
                        strokeWidth: 2.2,
                        opacity: 0.8,
                      }),
                    ],
                  })
                : (0, N.jsx)(b, {
                    asset: j.otter,
                    x: 104,
                    y: 25,
                    width: 132,
                    height: 41,
                  }),
            }),
            e
              ? (0, N.jsxs)(`g`, {
                  children: [
                    (0, N.jsx)(v, {
                      path: `M139 24 L220 68`,
                      color: L,
                      strokeWidth: 5,
                    }),
                    (0, N.jsx)(v, {
                      path: `M220 24 L139 68`,
                      color: L,
                      strokeWidth: 5,
                    }),
                  ],
                })
              : null,
          ],
        })),
      (W = ({ children: e, className: t, color: n, style: r }) =>
        (0, N.jsx)(h, {
          "aria-hidden": !0,
          bodyHeight: 18,
          className: `pointer-events-none absolute ${t ?? ``}`,
          contentClassName: `text-xs font-semibold`,
          contentStyle: { color: n ?? `var(--text-secondary)` },
          fill: R,
          paddingX: 3,
          pointerHeight: 0,
          pointerSide: `top`,
          pointerWidth: 0,
          style: r,
          children: e,
        })),
      (G = ({ removed: e, ariaLabel: t }) => {
        let n = e
            ? [
                { x: 30, y: 58, r: 7 },
                { x: 49, y: 61, r: 8 },
                { x: 70, y: 57, r: 7 },
                { x: 61, y: 72, r: 6 },
              ]
            : [
                { x: 42, y: 61, r: 7 },
                { x: 66, y: 60, r: 7 },
              ],
          r = e ? [34, 62, 82] : [28, 40, 52, 64, 76, 88];
        return (0, N.jsx)(`div`, {
          role: `img`,
          "aria-label": t,
          className: `h-full w-full`,
          children: (0, N.jsxs)(`svg`, {
            "aria-hidden": `true`,
            viewBox: `0 0 116 116`,
            preserveAspectRatio: `xMidYMid meet`,
            className: `h-full w-full`,
            children: [
              (0, N.jsx)(`g`, {
                transform: `translate(-54 -8) scale(0.62)`,
                children: (0, N.jsx)(U, { removed: e, thumbnail: !0 }),
              }),
              (0, N.jsx)(v, {
                path: `M93 35 L93 52`,
                endTangent: { from: { x: 93, y: 47 }, to: { x: 93, y: 52 } },
                variant: `roundedArrowAccent`,
                color: e ? `var(--text-tertiary)` : L,
                strokeWidth: 3,
              }),
              (0, N.jsx)(v, {
                path: `M93 75 L93 91`,
                endTangent: { from: { x: 93, y: 86 }, to: { x: 93, y: 91 } },
                variant: `roundedArrowAccent`,
                color: e ? L : F,
                strokeWidth: 3,
              }),
              (0, N.jsx)(v, {
                path: `M101 31 C110 35 110 86 101 96`,
                endTangent: { from: { x: 106, y: 91 }, to: { x: 101, y: 96 } },
                variant: `roundedArrowAccent`,
                color: e ? `var(--text-tertiary)` : I,
                strokeWidth: 2.5,
                dashArray: `4 3`,
                opacity: e ? 0.7 : 1,
              }),
              n.map((e, t) =>
                (0, N.jsx)(
                  V,
                  { x: e.x, y: e.y, radius: e.r, thumbnail: !0 },
                  t,
                ),
              ),
              r.map((t, n) => {
                let r = e ? 13 + (n % 2) * 4 : 23 + (n % 3) * 3,
                  i = n % 2 == 0 ? -4 : 4;
                return (0, N.jsx)(
                  v,
                  {
                    path: `M${t} 108 C${t + i} ${108 - r * 0.4} ${t - i} ${108 - r * 0.7} ${t + i} ${108 - r}`,
                    color: I,
                    strokeWidth: 3,
                    opacity: e ? 0.68 : 0.95,
                  },
                  t,
                );
              }),
            ],
          }),
        });
      }),
      (K = ({ compact: e, removed: n }) => {
        let r = n ? z : z.slice(0, 2),
          i = n ? B.filter((e, t) => t % 4 == 0) : B,
          a = e ? `0 0 360 286` : `0 0 640 238`,
          o = e ? 278 : 230,
          s = e ? 2 : 116,
          c = e ? 8 : 116,
          l = e ? 0 : -21,
          u = e ? 286 : 415,
          d = u;
        return (0, N.jsxs)(`div`, {
          className: `relative h-full w-full`,
          children: [
            (0, N.jsxs)(`svg`, {
              "aria-hidden": `true`,
              viewBox: a,
              preserveAspectRatio: `xMidYMid meet`,
              className: `h-full w-full`,
              children: [
                (0, N.jsx)(`path`, {
                  d: e
                    ? `M116 282 Q194 271 278 282`
                    : `M224 234 Q336 224 438 234`,
                  stroke: `var(--border-heavy)`,
                  strokeWidth: 2,
                  fill: `none`,
                  opacity: 0.55,
                }),
                (0, N.jsx)(`g`, {
                  transform: e ? `translate(44 4)` : `translate(136 -1)`,
                  children: (0, N.jsx)(U, { removed: n }),
                }),
                (0, N.jsx)(S, {
                  anchor: { x: u, y: e ? 72 : 54 },
                  toward: { x: u, y: e ? 111 : 93 },
                  size: 1,
                  minLength: 39,
                  maxLength: 39,
                  color: n ? `var(--text-tertiary)` : L,
                  strokeWidth: 2.5,
                }),
                (0, N.jsx)(S, {
                  anchor: { x: d, y: e ? 175 : 143 },
                  toward: { x: d, y: e ? 233 : 201 },
                  size: 1,
                  minLength: 58,
                  maxLength: 58,
                  color: n ? L : F,
                  strokeWidth: 2.5,
                }),
                (0, N.jsx)(v, {
                  path: e
                    ? `M304 46 C340 46 350 70 350 112`
                    : `M437 43 C548 42 582 70 582 103`,
                  color: n ? `var(--text-tertiary)` : I,
                  strokeWidth: 2.5,
                  dashArray: `6 5`,
                  opacity: n ? 0.7 : 1,
                }),
                (0, N.jsx)(v, {
                  path: e
                    ? `M350 166 C350 218 336 242 302 257`
                    : `M582 139 C578 186 542 213 437 218`,
                  endTangent: e
                    ? { from: { x: 328, y: 247 }, to: { x: 302, y: 257 } }
                    : { from: { x: 492, y: 217 }, to: { x: 437, y: 218 } },
                  variant: `roundedArrowAccent`,
                  color: n ? `var(--text-tertiary)` : I,
                  strokeWidth: 2.5,
                  dashArray: `6 5`,
                  opacity: n ? 0.7 : 1,
                }),
                r.map((e, t) =>
                  (0, N.jsx)(V, { x: e.x + c, y: e.y + l, radius: e.r }, t),
                ),
                i.map((e, t) => {
                  let r = n ? 27 + (t % 2) * 10 : 54 + (t % 3) * 9,
                    i = e + s;
                  return (0, N.jsx)(
                    `g`,
                    {
                      opacity: n ? 0.68 : 0.95,
                      children: (0, N.jsx)(b, {
                        asset: j.kelp,
                        x: i - 10,
                        y: o - r,
                        width: 20,
                        height: r,
                      }),
                    },
                    e,
                  );
                }),
                n
                  ? (0, N.jsx)(H, {
                      x: e ? 214 : 326,
                      y: e ? 249 : 201,
                      scale: 0.7,
                    })
                  : (0, N.jsxs)(`g`, {
                      children: [
                        (0, N.jsx)(H, {
                          x: e ? 147 : 259,
                          y: e ? 241 : 193,
                          scale: 0.7,
                        }),
                        (0, N.jsx)(H, {
                          x: e ? 191 : 303,
                          y: e ? 223 : 175,
                          scale: 0.86,
                        }),
                        (0, N.jsx)(H, {
                          x: e ? 241 : 353,
                          y: e ? 243 : 195,
                          scale: 0.72,
                        }),
                      ],
                    }),
              ],
            }),
            (0, N.jsxs)(`div`, {
              "aria-hidden": `true`,
              className: `pointer-events-none absolute inset-0 text-xs`,
              children: [
                (0, N.jsxs)(`div`, {
                  className: `absolute top-0 left-0 max-w-[136px]`,
                  children: [
                    (0, N.jsx)(`div`, {
                      className: `text-token-text-primary font-semibold`,
                      children: (0, N.jsx)(t, {
                        id: `learningBlock.keystoneCascade.otterLabel`,
                        defaultMessage: `Sea otter`,
                      }),
                    }),
                    (0, N.jsx)(`div`, {
                      className: `text-token-text-secondary`,
                      children: (0, N.jsx)(t, {
                        id: `learningBlock.keystoneCascade.predatorRole`,
                        defaultMessage: `Keystone predator`,
                      }),
                    }),
                  ],
                }),
                (0, N.jsxs)(`div`, {
                  className: `absolute left-0 max-w-[128px]`,
                  style: { top: e ? `39%` : `36%` },
                  children: [
                    (0, N.jsx)(`div`, {
                      className: `text-token-text-primary font-semibold`,
                      children: (0, N.jsx)(t, {
                        id: `learningBlock.keystoneCascade.urchinLabel`,
                        defaultMessage: `Sea urchin`,
                      }),
                    }),
                    (0, N.jsx)(`div`, {
                      className: `text-token-text-secondary`,
                      children: (0, N.jsx)(t, {
                        id: `learningBlock.keystoneCascade.herbivoreRole`,
                        defaultMessage: `Herbivore`,
                      }),
                    }),
                    (0, N.jsx)(`div`, {
                      className: `font-semibold`,
                      style: { color: F },
                      children: n
                        ? (0, N.jsx)(t, {
                            id: `learningBlock.keystoneCascade.urchinMany`,
                            defaultMessage: `↑ many`,
                          })
                        : (0, N.jsx)(t, {
                            id: `learningBlock.keystoneCascade.urchinFew`,
                            defaultMessage: `↓ few`,
                          }),
                    }),
                  ],
                }),
                (0, N.jsxs)(`div`, {
                  className: `absolute bottom-0 left-0 max-w-[128px]`,
                  children: [
                    (0, N.jsx)(`div`, {
                      className: `text-token-text-primary font-semibold`,
                      children: (0, N.jsx)(t, {
                        id: `learningBlock.keystoneCascade.kelpLabel`,
                        defaultMessage: `Kelp`,
                      }),
                    }),
                    (0, N.jsx)(`div`, {
                      className: `text-token-text-secondary`,
                      children: (0, N.jsx)(t, {
                        id: `learningBlock.keystoneCascade.producerRole`,
                        defaultMessage: `Producer`,
                      }),
                    }),
                    (0, N.jsx)(`div`, {
                      className: `font-semibold`,
                      style: { color: I },
                      children: n
                        ? (0, N.jsx)(t, {
                            id: `learningBlock.keystoneCascade.kelpLow`,
                            defaultMessage: `↓ depleted`,
                          })
                        : (0, N.jsx)(t, {
                            id: `learningBlock.keystoneCascade.kelpHigh`,
                            defaultMessage: `↑ abundant`,
                          }),
                    }),
                  ],
                }),
                (0, N.jsx)(W, {
                  style: { left: e ? `81%` : `67%`, top: e ? `30%` : `26%` },
                  children: (0, N.jsx)(t, {
                    id: `learningBlock.keystoneCascade.directFirst`,
                    defaultMessage: `− direct`,
                  }),
                }),
                (0, N.jsx)(W, {
                  style: { left: e ? `81%` : `67%`, top: `67%` },
                  children: (0, N.jsx)(t, {
                    id: `learningBlock.keystoneCascade.directSecond`,
                    defaultMessage: `− direct`,
                  }),
                }),
                (0, N.jsx)(W, {
                  color: n ? `var(--text-tertiary)` : I,
                  style: { right: 0, top: e ? `49%` : `47%` },
                  children: (0, N.jsx)(t, {
                    id: `learningBlock.keystoneCascade.indirect`,
                    defaultMessage: `+ indirect`,
                  }),
                }),
              ],
            }),
          ],
        });
      }),
      (q = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = +(e.keystoneState === 1),
          s = f([
            {
              value: 0,
              label: i.formatMessage({
                id: `learningBlock.keystoneCascade.presentOption`,
                defaultMessage: `Present`,
              }),
              ariaLabel: i.formatMessage({
                id: `learningBlock.keystoneCascade.presentOptionAria`,
                defaultMessage: `Keystone present`,
              }),
            },
            {
              value: 1,
              label: i.formatMessage({
                id: `learningBlock.keystoneCascade.removedOption`,
                defaultMessage: `Removed`,
              }),
              ariaLabel: i.formatMessage({
                id: `learningBlock.keystoneCascade.removedOptionAria`,
                defaultMessage: `Keystone removed`,
              }),
            },
          ]);
        return (0, N.jsx)(l, {
          screenReaderContent: (0, N.jsx)(t, {
            id: `learningBlock.keystoneCascade.controlsHelp`,
            defaultMessage: `Choose whether the keystone predator is present or removed to compare the trophic cascade.`,
          }),
          children: (0, N.jsx)(m, {
            inputs: [
              {
                min: 0,
                max: 1,
                step: 1,
                value: o,
                options: s,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.keystoneCascade.selectorAriaLabel`,
                  defaultMessage: `Keystone predator state`,
                }),
                onChange: (e) => {
                  n(
                    { keystoneState: +(e === 1) },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
            ],
          }),
        });
      }),
      (J = ({ values: e }) => {
        "use forget";
        let n = e.keystoneState === 1;
        return (0, N.jsx)(u, {
          children: (0, N.jsx)(c, {
            children: n
              ? (0, N.jsx)(t, {
                  id: `learningBlock.keystoneCascade.removedCaption`,
                  defaultMessage: `Otters removed → urchins increase → kelp and the habitat it supports decline`,
                })
              : (0, N.jsx)(t, {
                  id: `learningBlock.keystoneCascade.presentCaption`,
                  defaultMessage: `Otters suppress urchins → kelp rebounds and supports more habitat`,
                }),
          }),
        });
      }),
      (Y = ({ values: e, presentationMode: t = `standard` }) => {
        "use forget";
        let n = r(),
          i = e.keystoneState === 1,
          a = t === `thumbnail`,
          o = i
            ? n.formatMessage({
                id: `learningBlock.keystoneCascade.removedAria`,
                defaultMessage: `Trophic cascade with sea otters removed: many sea urchins graze the kelp, leaving little kelp and less habitat. Otters normally have a direct negative effect on urchins, urchins have a direct negative effect on kelp, and otters have an indirect positive effect on kelp.`,
              })
            : n.formatMessage({
                id: `learningBlock.keystoneCascade.presentAria`,
                defaultMessage: `Trophic cascade with sea otters present: otters suppress sea urchins, so kelp is abundant and supports habitat. Otters have a direct negative effect on urchins, urchins have a direct negative effect on kelp, and otters have an indirect positive effect on kelp.`,
              });
        return a
          ? (0, N.jsx)(G, { removed: i, ariaLabel: o })
          : (0, N.jsxs)(`div`, {
              role: `img`,
              "aria-label": o,
              "data-learning-block-wide-width": `44rem`,
              "data-keystone-cascade-visualization": !0,
              className: `text-token-text-primary flex w-full items-center justify-center px-6 pb-2 sm:px-8 sm:pb-1`,
              children: [
                (0, N.jsx)(`div`, {
                  className: `mx-auto w-full max-w-[360px] sm:hidden`,
                  style: { aspectRatio: `360 / 286` },
                  children: (0, N.jsx)(K, { compact: !0, removed: i }),
                }),
                (0, N.jsx)(`div`, {
                  className: `mx-auto hidden w-full max-w-[680px] sm:block`,
                  style: { aspectRatio: `640 / 238` },
                  children: (0, N.jsx)(K, { compact: !1, removed: i }),
                }),
              ],
            });
      }));
  }))();
}
X();
export {
  J as KeystoneCascadeCaption,
  q as KeystoneCascadeControls,
  Y as KeystoneCascadeVisualization,
};
//# sourceMappingURL=visualization-2c9b0ab5b70c.js.map
