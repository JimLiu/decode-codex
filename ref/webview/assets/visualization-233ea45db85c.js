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
import { i as h, r as g } from "./learning-block-stroke-9948196f3e51.js";
import { n as _, t as v } from "./learning-block-image-icon-22e99e57012f.js";
import { n as y, t as b } from "./svg-arrow-110061980a04.js";
var x;
function S() {
  return (S = e(() => {
    x =
      `` +
      new URL(
        `image-icon-epithelial-cell-v1@3x-421f7a57b031.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var C;
function w() {
  return (w = e(() => {
    (S(), (C = { epithelialCell: { colorMode: `semantic`, source: x } }));
  }))();
}
var T, E, D, O, k, A, j, M, N, P, F, I, L, R, z;
function B() {
  return (B = e(() => {
    (o(),
      n(),
      s(),
      d(),
      p(),
      _(),
      h(),
      y(),
      w(),
      (T = i()),
      (E = [
        `tight junction`,
        `adherens junction`,
        `desmosome`,
        `gap junction`,
        `hemidesmosome`,
      ]),
      (D = f([
        { value: 0, label: `Tight junction` },
        { value: 1, label: `Adherens junction` },
        { value: 2, label: `Desmosome` },
        { value: 3, label: `Gap junction` },
        { value: 4, label: `Hemidesmosome` },
      ])),
      (O = (e) => ({
        initial_junction: E.includes(e.initial_junction)
          ? e.initial_junction
          : `tight junction`,
      })),
      (k = (e, t) => {
        switch (t) {
          case `tight junction`:
            return e.formatMessage({
              id: `learningBlock.cellJunctions.junction.tight`,
              defaultMessage: `Tight junction`,
            });
          case `adherens junction`:
            return e.formatMessage({
              id: `learningBlock.cellJunctions.junction.adherens`,
              defaultMessage: `Adherens junction`,
            });
          case `desmosome`:
            return e.formatMessage({
              id: `learningBlock.cellJunctions.junction.desmosome`,
              defaultMessage: `Desmosome`,
            });
          case `gap junction`:
            return e.formatMessage({
              id: `learningBlock.cellJunctions.junction.gap`,
              defaultMessage: `Gap junction`,
            });
          case `hemidesmosome`:
            return e.formatMessage({
              id: `learningBlock.cellJunctions.junction.hemidesmosome`,
              defaultMessage: `Hemidesmosome`,
            });
        }
      }),
      (A = (e, t) => {
        switch (t) {
          case `tight junction`:
            return e.formatMessage({
              id: `learningBlock.cellJunctions.controls.option.tight`,
              defaultMessage: `Tight`,
            });
          case `adherens junction`:
            return e.formatMessage({
              id: `learningBlock.cellJunctions.controls.option.adherens`,
              defaultMessage: `Adherens`,
            });
          case `desmosome`:
            return k(e, t);
          case `gap junction`:
            return e.formatMessage({
              id: `learningBlock.cellJunctions.controls.option.gap`,
              defaultMessage: `Gap`,
            });
          case `hemidesmosome`:
            return k(e, t);
        }
      }),
      (j = (e, t) => {
        switch (t) {
          case `tight junction`:
            return e.formatMessage({
              id: `learningBlock.cellJunctions.summary.tight`,
              defaultMessage: `The apical seal restricts the paracellular route between cells`,
            });
          case `adherens junction`:
            return e.formatMessage({
              id: `learningBlock.cellJunctions.summary.adherens`,
              defaultMessage: `Cadherins join the neighboring actin belts, coupling cell-cell tension`,
            });
          case `desmosome`:
            return e.formatMessage({
              id: `learningBlock.cellJunctions.summary.desmosome`,
              defaultMessage: `A spot-like cell-cell anchor links intermediate filaments to resist tensile stress`,
            });
          case `gap junction`:
            return e.formatMessage({
              id: `learningBlock.cellJunctions.summary.gap`,
              defaultMessage: `Aligned channels pass ions and small molecules directly between cytoplasms`,
            });
          case `hemidesmosome`:
            return e.formatMessage({
              id: `learningBlock.cellJunctions.summary.hemidesmosome`,
              defaultMessage: `Intermediate filaments attach each cell to the basal lamina through integrins`,
            });
        }
      }),
      (M = ({ values: e, setValues: n }) => {
        let i = r(),
          o = O(e);
        return (0, T.jsx)(l, {
          screenReaderContent: (0, T.jsx)(t, {
            id: `learningBlock.cellJunctions.controls.description`,
            defaultMessage: `Select a junction to compare its location, connection, and function in the same two epithelial cells.`,
          }),
          children: (0, T.jsx)(m, {
            inputs: [
              {
                min: 0,
                max: E.length - 1,
                step: 1,
                value: E.indexOf(o.initial_junction),
                options: D.map((e) => ({
                  ...e,
                  label: A(i, E[e.value]),
                  ariaLabel: k(i, E[e.value]),
                })),
                ariaLabel: i.formatMessage({
                  id: `learningBlock.cellJunctions.controls.junctionAria`,
                  defaultMessage: `Selected epithelial junction`,
                }),
                onChange: (e) =>
                  n(
                    { ...o, initial_junction: E[Math.round(e)] },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (N = ({ values: e }) => {
        let t = r(),
          n = O(e);
        return (0, T.jsx)(u, {
          reserveLines: 2,
          children: (0, T.jsx)(c, { content: j(t, n.initial_junction) }),
        });
      }),
      (P = `var(--learning-block-color-primary)`),
      (F = `var(--learning-block-color-secondary)`),
      (I = `var(--learning-block-color-companion)`),
      (L = `var(--learning-block-accent)`),
      (R = `var(--learning-block-accent-surface)`),
      (z = ({ values: e, presentationMode: n }) => {
        let i = r(),
          { initial_junction: a } = O(e),
          o = n === `thumbnail`,
          s = a === `tight junction`,
          c = a === `adherens junction`,
          l = a === `desmosome`,
          u = a === `gap junction`,
          d = a === `hemidesmosome`,
          f = i.formatMessage(
            {
              id: `learningBlock.cellJunctions.visualization.alt`,
              defaultMessage: `Two adjacent epithelial cells with an apical surface above and basal lamina below. {junction} is highlighted. {summary}`,
            },
            { junction: k(i, a), summary: j(i, a) },
          );
        return o
          ? (0, T.jsx)(`div`, {
              role: `img`,
              "aria-label": f,
              className: `flex h-full w-full items-center justify-center`,
              children: (0, T.jsxs)(`svg`, {
                "aria-hidden": `true`,
                viewBox: `0 0 120 120`,
                className: `h-full w-full`,
                children: [
                  (0, T.jsx)(`path`, {
                    d: `M15 16 Q14 10 21 10 H55 V101 H29 Q15 101 15 87 Z`,
                    fill: `color-mix(in srgb, var(--learning-block-color-secondary) 16%, var(--bg-primary))`,
                    stroke: F,
                    strokeWidth: `2.5`,
                  }),
                  (0, T.jsx)(`path`, {
                    d: `M105 16 Q106 10 99 10 H65 V101 H91 Q105 101 105 87 Z`,
                    fill: `color-mix(in srgb, var(--learning-block-color-secondary) 16%, var(--bg-primary))`,
                    stroke: F,
                    strokeWidth: `2.5`,
                  }),
                  (0, T.jsx)(`path`, {
                    d: `M12 107 Q28 103 44 107 T76 107 T108 107`,
                    fill: `none`,
                    stroke: I,
                    strokeWidth: `4`,
                    strokeLinecap: `round`,
                  }),
                  s
                    ? (0, T.jsxs)(T.Fragment, {
                        children: [
                          [18, 25, 32].map((e) =>
                            (0, T.jsx)(
                              `path`,
                              {
                                d: `M52 ${e} Q56 ${e - 4} 60 ${e} Q64 ${e + 4} 68 ${e}`,
                                fill: `none`,
                                stroke: L,
                                strokeWidth: `3.5`,
                                strokeLinecap: `round`,
                              },
                              `thumbnail-tight-${e}`,
                            ),
                          ),
                          (0, T.jsx)(g, {
                            from: { x: 60, y: 3 },
                            to: { x: 60, y: 14 },
                            variant: `roundedArrowAccent`,
                            strokeWidth: 2.5,
                          }),
                        ],
                      })
                    : null,
                  c
                    ? (0, T.jsxs)(T.Fragment, {
                        children: [
                          (0, T.jsx)(`path`, {
                            d: `M51 45 L51 62 M69 45 L69 62 M51 50 L69 50 M51 57 L69 57`,
                            fill: `none`,
                            stroke: L,
                            strokeWidth: `3.5`,
                            strokeLinecap: `round`,
                          }),
                          (0, T.jsx)(`path`, {
                            d: `M48 48 Q34 45 23 43 M48 57 Q34 61 23 63 M72 48 Q86 45 97 43 M72 57 Q86 61 97 63`,
                            fill: `none`,
                            stroke: P,
                            strokeWidth: `2.5`,
                            strokeLinecap: `round`,
                          }),
                        ],
                      })
                    : null,
                  l
                    ? (0, T.jsxs)(T.Fragment, {
                        children: [
                          (0, T.jsx)(`rect`, {
                            x: `48`,
                            y: `43`,
                            width: `8`,
                            height: `27`,
                            rx: `3`,
                            fill: L,
                          }),
                          (0, T.jsx)(`rect`, {
                            x: `64`,
                            y: `43`,
                            width: `8`,
                            height: `27`,
                            rx: `3`,
                            fill: L,
                          }),
                          (0, T.jsx)(`path`, {
                            d: `M56 49 L64 55 M56 61 L64 55 M48 48 Q34 43 21 40 M48 63 Q34 68 21 71 M72 48 Q86 43 99 40 M72 63 Q86 68 99 71`,
                            fill: `none`,
                            stroke: I,
                            strokeWidth: `2.8`,
                            strokeLinecap: `round`,
                          }),
                        ],
                      })
                    : null,
                  u
                    ? (0, T.jsxs)(T.Fragment, {
                        children: [
                          (0, T.jsx)(`rect`, {
                            x: `49`,
                            y: `48`,
                            width: `8`,
                            height: `20`,
                            rx: `3`,
                            fill: L,
                          }),
                          (0, T.jsx)(`rect`, {
                            x: `63`,
                            y: `48`,
                            width: `8`,
                            height: `20`,
                            rx: `3`,
                            fill: L,
                          }),
                          (0, T.jsx)(g, {
                            from: { x: 25, y: 58 },
                            to: { x: 95, y: 58 },
                            variant: `roundedArrowAccent`,
                            strokeWidth: 3,
                          }),
                          (0, T.jsx)(`circle`, {
                            cx: `34`,
                            cy: `58`,
                            r: `3`,
                            fill: I,
                          }),
                          (0, T.jsx)(`circle`, {
                            cx: `80`,
                            cy: `58`,
                            r: `3`,
                            fill: I,
                          }),
                        ],
                      })
                    : null,
                  d
                    ? (0, T.jsx)(T.Fragment, {
                        children: [35, 85].map((e) =>
                          (0, T.jsxs)(
                            `g`,
                            {
                              children: [
                                (0, T.jsx)(`path`, {
                                  d: `M${e - 17} 99 Q${e} 82 ${e + 17} 99 L${e + 15} 103 H${e - 15} Z`,
                                  fill: R,
                                  stroke: L,
                                  strokeWidth: `3`,
                                }),
                                (0, T.jsx)(`path`, {
                                  d: `M${e - 8} 101 V108 M${e + 8} 101 V108 M${e} 85 V59 M${e - 10} 88 L${e - 17} 67 M${e + 10} 88 L${e + 17} 67`,
                                  fill: `none`,
                                  stroke: I,
                                  strokeWidth: `2.5`,
                                  strokeLinecap: `round`,
                                }),
                              ],
                            },
                            `thumbnail-hemi-${e}`,
                          ),
                        ),
                      })
                    : null,
                ],
              }),
            })
          : (0, T.jsx)(`div`, {
              role: `img`,
              "aria-label": f,
              "data-learning-block-wide-width": `44rem`,
              "data-cell-junctions-visualization": !0,
              className: `text-token-text-primary mx-auto flex w-full items-center justify-center px-6 pb-6`,
              children: (0, T.jsxs)(`div`, {
                className: `flex h-full min-h-0 w-full flex-col gap-1`,
                children: [
                  (0, T.jsxs)(`div`, {
                    "data-cell-junctions-label-row": !0,
                    className: `grid h-10 shrink-0 grid-cols-2 items-start gap-x-3`,
                    children: [
                      (0, T.jsx)(`div`, {
                        className: `text-token-text-secondary min-w-0 text-xs font-semibold`,
                        children: (0, T.jsx)(t, {
                          id: `learningBlock.cellJunctions.label.apical`,
                          defaultMessage: `Apical surface`,
                        }),
                      }),
                      (0, T.jsx)(`div`, {
                        className: `min-w-0 text-right text-xs font-semibold`,
                        style: { color: L },
                        children: k(i, a),
                      }),
                    ],
                  }),
                  (0, T.jsxs)(`svg`, {
                    "aria-hidden": `true`,
                    "data-cell-junctions-diagram": !0,
                    viewBox: `112 18 336 278`,
                    className: `min-h-0 w-full flex-1`,
                    children: [
                      (0, T.jsx)(v, {
                        asset: C.epithelialCell,
                        x: 139,
                        y: 45,
                        width: 135,
                        height: 225,
                      }),
                      (0, T.jsx)(`g`, {
                        transform: `translate(560 0) scale(-1 1)`,
                        children: (0, T.jsx)(v, {
                          asset: C.epithelialCell,
                          x: 139,
                          y: 45,
                          width: 135,
                          height: 225,
                        }),
                      }),
                      Array.from({ length: 16 }, (e, t) => {
                        let n = 155 + t * 16;
                        return n > 264 && n < 296
                          ? null
                          : (0, T.jsx)(
                              `path`,
                              {
                                d: `M${n} 45 L${n - 2} 31 Q${n} 26 ${n + 2} 31 L${n + 1} 45`,
                                fill: `none`,
                                stroke: F,
                                strokeWidth: `1.7`,
                                opacity: `0.52`,
                              },
                              `microvillus-${n}`,
                            );
                      }),
                      (0, T.jsx)(`path`, {
                        d: `M126 281 Q155 276 184 282 T242 282 T300 282 T358 282 T416 282 T446 281`,
                        fill: `none`,
                        stroke: I,
                        strokeWidth: `5`,
                        strokeLinecap: `round`,
                      }),
                      (0, T.jsx)(`path`, {
                        d: `M128 290 Q156 285 184 291 T242 291 T300 291 T358 291 T416 291 T444 290`,
                        fill: `none`,
                        stroke: I,
                        strokeWidth: `1.5`,
                        strokeLinecap: `round`,
                        opacity: `0.65`,
                      }),
                      (0, T.jsx)(`path`, {
                        d: `M273 56 L273 265`,
                        stroke: F,
                        strokeWidth: `2`,
                        opacity: `0.55`,
                      }),
                      (0, T.jsx)(`path`, {
                        d: `M287 56 L287 265`,
                        stroke: F,
                        strokeWidth: `2`,
                        opacity: `0.55`,
                      }),
                      (0, T.jsx)(`g`, {
                        opacity: s ? 1 : 0.2,
                        children: [53, 61, 69].map((e) =>
                          (0, T.jsx)(
                            `path`,
                            {
                              d: `M270 ${e} Q275 ${e - 5} 280 ${e} Q285 ${e + 5} 290 ${e}`,
                              fill: `none`,
                              stroke: s ? L : P,
                              strokeWidth: s ? 4 : 2.5,
                              strokeLinecap: `round`,
                            },
                            `tight-${e}`,
                          ),
                        ),
                      }),
                      (0, T.jsxs)(`g`, {
                        opacity: c ? 1 : 0.16,
                        children: [
                          (0, T.jsx)(`path`, {
                            d: `M265 94 L265 116 M295 94 L295 116`,
                            stroke: c ? L : P,
                            strokeWidth: c ? 6 : 4,
                            strokeLinecap: `round`,
                          }),
                          [98, 105, 112].map((e) =>
                            (0, T.jsx)(
                              `path`,
                              {
                                d: `M266 ${e} L294 ${e}`,
                                stroke: c ? L : P,
                                strokeWidth: `2`,
                              },
                              `adherens-${e}`,
                            ),
                          ),
                          [90, 96, 102, 108, 114, 120].map((e, t) =>
                            (0, T.jsx)(
                              `path`,
                              {
                                d: `M${266 - t * 3} ${e} Q218 ${e + (t % 2 == 0 ? -9 : 9)} 170 ${e + (t % 2 == 0 ? -3 : 3)} M${294 + t * 3} ${e} Q342 ${e + (t % 2 == 0 ? -9 : 9)} 390 ${e + (t % 2 == 0 ? -3 : 3)}`,
                                fill: `none`,
                                stroke: c ? P : F,
                                strokeWidth: c ? 2.2 : 1.7,
                                strokeLinecap: `round`,
                                opacity: c ? 0.95 : 0.4,
                              },
                              `actin-${e}`,
                            ),
                          ),
                        ],
                      }),
                      (0, T.jsxs)(`g`, {
                        opacity: l ? 1 : 0.16,
                        children: [
                          (0, T.jsx)(`rect`, {
                            x: `260`,
                            y: `138`,
                            width: `11`,
                            height: `34`,
                            rx: `4`,
                            fill: l ? L : P,
                          }),
                          (0, T.jsx)(`rect`, {
                            x: `289`,
                            y: `138`,
                            width: `11`,
                            height: `34`,
                            rx: `4`,
                            fill: l ? L : P,
                          }),
                          [144, 151, 158, 165].map((e, t) =>
                            (0, T.jsx)(
                              `path`,
                              {
                                d: `M271 ${e} L277 ${e + (t % 2 == 0 ? 4 : -4)} L283 ${e + (t % 2 == 0 ? -4 : 4)} L289 ${e}`,
                                fill: `none`,
                                stroke: l ? L : P,
                                strokeWidth: `1.8`,
                                strokeLinejoin: `round`,
                              },
                              `desmosome-${e}`,
                            ),
                          ),
                          [139, 147, 155, 163, 171].map((e, t) =>
                            (0, T.jsx)(
                              `path`,
                              {
                                d: `M260 ${e} C240 ${e - 3} 224 ${125 + t * 14} 184 ${127 + t * 15} M300 ${e} C320 ${e - 3} 336 ${125 + t * 14} 376 ${127 + t * 15}`,
                                fill: `none`,
                                stroke: l ? I : F,
                                strokeWidth: l ? 2.4 : 1.7,
                                strokeLinecap: `round`,
                              },
                              `intermediate-${e}`,
                            ),
                          ),
                        ],
                      }),
                      (0, T.jsxs)(`g`, {
                        opacity: u ? 1 : 0.2,
                        children: [
                          (0, T.jsx)(`rect`, {
                            x: `263`,
                            y: `193`,
                            width: `10`,
                            height: `26`,
                            rx: `4`,
                            fill: u ? L : P,
                          }),
                          (0, T.jsx)(`rect`, {
                            x: `287`,
                            y: `193`,
                            width: `10`,
                            height: `26`,
                            rx: `4`,
                            fill: u ? L : P,
                          }),
                          [198, 204, 210, 216].map((e) =>
                            (0, T.jsx)(
                              `path`,
                              {
                                d: `M269 ${e} L291 ${e}`,
                                stroke: u ? L : P,
                                strokeWidth: `2.2`,
                                strokeLinecap: `round`,
                              },
                              `gap-${e}`,
                            ),
                          ),
                          u
                            ? (0, T.jsxs)(T.Fragment, {
                                children: [
                                  (0, T.jsx)(b, {
                                    anchor: { x: 205, y: 206 },
                                    toward: { x: 264, y: 206 },
                                    size: 1,
                                    color: L,
                                    strokeWidth: 3,
                                  }),
                                  (0, T.jsx)(b, {
                                    anchor: { x: 297, y: 206 },
                                    toward: { x: 355, y: 206 },
                                    size: 1,
                                    color: L,
                                    strokeWidth: 3,
                                  }),
                                  [225, 239, 322, 336].map((e) =>
                                    (0, T.jsx)(
                                      `circle`,
                                      { cx: e, cy: `206`, r: `3`, fill: L },
                                      `signal-${e}`,
                                    ),
                                  ),
                                ],
                              })
                            : null,
                        ],
                      }),
                      (0, T.jsx)(`g`, {
                        opacity: d ? 1 : 0.16,
                        children: [204, 356].map((e) =>
                          (0, T.jsxs)(
                            `g`,
                            {
                              children: [
                                (0, T.jsx)(`path`, {
                                  d: `M${e - 24} 266 Q${e} 242 ${e + 24} 266 L${e + 21} 271 L${e - 21} 271 Z`,
                                  fill: d ? R : `var(--bg-primary)`,
                                  stroke: d ? L : P,
                                  strokeWidth: d ? 3 : 2,
                                }),
                                (0, T.jsx)(`path`, {
                                  d: `M${e - 12} 271 L${e - 12} 282 M${e} 271 L${e} 282 M${e + 12} 271 L${e + 12} 282`,
                                  stroke: d ? L : P,
                                  strokeWidth: `2`,
                                  strokeLinecap: `round`,
                                }),
                                [-19, -9, 0, 9, 19].map((t, n) =>
                                  (0, T.jsx)(
                                    `path`,
                                    {
                                      d: `M${e + t} ${258 + Math.abs(t) * 0.16} C${e + t * 1.3} ${245 - n * 2} ${e + t * 1.8} ${227 - n * 3} ${e + t * 2.5} ${216 - n * 4}`,
                                      fill: `none`,
                                      stroke: d ? I : F,
                                      strokeWidth: d ? 2.1 : 1.6,
                                      strokeLinecap: `round`,
                                    },
                                    `hemi-filament-${e}-${t}`,
                                  ),
                                ),
                              ],
                            },
                            `hemi-${e}`,
                          ),
                        ),
                      }),
                      s
                        ? (0, T.jsx)(T.Fragment, {
                            children: (0, T.jsx)(b, {
                              anchor: { x: 280, y: 16 },
                              toward: { x: 280, y: 66 },
                              size: 1,
                              color: L,
                              strokeWidth: 3,
                            }),
                          })
                        : null,
                      c
                        ? (0, T.jsxs)(T.Fragment, {
                            children: [
                              (0, T.jsx)(b, {
                                anchor: { x: 220, y: 105 },
                                toward: { x: 157, y: 105 },
                                size: 1,
                                color: P,
                                strokeWidth: 2.5,
                              }),
                              (0, T.jsx)(b, {
                                anchor: { x: 340, y: 105 },
                                toward: { x: 403, y: 105 },
                                size: 1,
                                color: P,
                                strokeWidth: 2.5,
                              }),
                            ],
                          })
                        : null,
                      l
                        ? (0, T.jsxs)(T.Fragment, {
                            children: [
                              (0, T.jsx)(b, {
                                anchor: { x: 216, y: 162 },
                                toward: { x: 152, y: 173 },
                                size: 1,
                                color: I,
                                strokeWidth: 2.6,
                              }),
                              (0, T.jsx)(b, {
                                anchor: { x: 344, y: 162 },
                                toward: { x: 408, y: 173 },
                                size: 1,
                                color: I,
                                strokeWidth: 2.6,
                              }),
                            ],
                          })
                        : null,
                    ],
                  }),
                  (0, T.jsxs)(`div`, {
                    "data-cell-junctions-label-row": !0,
                    className: `grid h-10 shrink-0 grid-cols-2 items-end gap-x-3`,
                    children: [
                      (0, T.jsxs)(`div`, {
                        className: `text-token-text-secondary min-w-0 text-xs font-semibold`,
                        children: [
                          c
                            ? (0, T.jsx)(t, {
                                id: `learningBlock.cellJunctions.label.actin`,
                                defaultMessage: `Actin belt`,
                              })
                            : null,
                          l || d
                            ? (0, T.jsx)(t, {
                                id: `learningBlock.cellJunctions.label.intermediate`,
                                defaultMessage: `Intermediate filaments`,
                              })
                            : null,
                          u
                            ? (0, T.jsx)(t, {
                                id: `learningBlock.cellJunctions.label.signal`,
                                defaultMessage: `Small signals`,
                              })
                            : null,
                        ],
                      }),
                      (0, T.jsx)(`div`, {
                        className: `text-token-text-secondary min-w-0 text-right text-xs font-semibold`,
                        children: (0, T.jsx)(t, {
                          id: `learningBlock.cellJunctions.label.basal`,
                          defaultMessage: `Basal lamina`,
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
B();
export { N as Caption, M as Controls, z as Visualization };
//# sourceMappingURL=visualization-233ea45db85c.js.map
