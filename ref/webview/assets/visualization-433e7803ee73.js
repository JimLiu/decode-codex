import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ein as t,
  Hcn as n,
  Oin as r,
  Rin as i,
  Ucn as a,
  eln as o,
} from "./app-shared-122c56612a72.js";
import { n as s, s as c } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as l,
  n as u,
  r as d,
  t as f,
} from "./control-panel-8a714d48e044.js";
import { o as p, r as m } from "./input-selector-0899bf1ff342.js";
import { r as h, t as g } from "./input-selector-group-55b516b8b3e2.js";
import { n as _, t as v } from "./learning-block-path-6cee608f096f.js";
var y, b, x, S, C, w, T, E, D, O, k, A;
function j() {
  return (j = e(() => {
    ((y = `_visual_zkode_1`),
      (b = `_scene_zkode_7`),
      (x = `_thumbnail_zkode_13`),
      (S = `_callout_zkode_17`),
      (C = `_sequence_zkode_29`),
      (w = `_sequenceItem_zkode_42`),
      (T = `_sequenceActive_zkode_46`),
      (E = `_muted_zkode_50`),
      (D = `_related_zkode_55`),
      (O = `_active_zkode_60`),
      (k = `_context_zkode_65`),
      (A = {
        visual: y,
        scene: b,
        thumbnail: x,
        callout: S,
        sequence: C,
        sequenceItem: w,
        sequenceActive: T,
        muted: E,
        related: D,
        active: O,
        context: k,
      }));
  }))();
}
var M, N, P, F, I, L, R, z, B, V, H, U, W, G, K, q, J, Y, X, Z;
function Q() {
  return (Q = e(() => {
    (c(),
      a(),
      r(),
      l(),
      p(),
      h(),
      _(),
      j(),
      (M = o()),
      (N = [
        `nucleus`,
        `ribosomes`,
        `rough-er`,
        `smooth-er`,
        `golgi`,
        `mitochondria`,
        `plasma-membrane`,
        `cytoplasm`,
        `lysosome`,
      ]),
      (P = [...N.slice(0, 8), `cell-wall`, `chloroplast`, `central-vacuole`]),
      (F = [`nucleus`, `ribosomes`, `rough-er`, `golgi`]),
      (I = t({ id: `cell-organelles.vesicle`, defaultMessage: `vesicle` })),
      (L = [
        {
          message: t({
            id: `cell-organelles.nucleus`,
            defaultMessage: `Nucleus`,
          }),
          active: [`nucleus`],
        },
        {
          message: t({
            id: `cell-organelles.er-ribosomes`,
            defaultMessage: `ribosomes on rough ER`,
          }),
          active: [`ribosomes`, `rough-er`],
        },
        { message: I, active: [] },
        {
          message: t({ id: `cell-organelles.golgi`, defaultMessage: `Golgi` }),
          active: [`golgi`],
        },
        { message: I, active: [] },
      ]),
      (R = {
        nucleus: t({
          id: `cell-organelles.nucleus`,
          defaultMessage: `Nucleus`,
        }),
        ribosomes: t({
          id: `cell-organelles.ribosomes`,
          defaultMessage: `Ribosomes`,
        }),
        "rough-er": t({
          id: `cell-organelles.rough-er`,
          defaultMessage: `Rough ER`,
        }),
        "smooth-er": t({
          id: `cell-organelles.smooth-er`,
          defaultMessage: `Smooth ER`,
        }),
        golgi: t({ id: `cell-organelles.golgi`, defaultMessage: `Golgi` }),
        mitochondria: t({
          id: `cell-organelles.mitochondria`,
          defaultMessage: `Mitochondria`,
        }),
        "plasma-membrane": t({
          id: `cell-organelles.plasma-membrane`,
          defaultMessage: `Plasma membrane`,
        }),
        cytoplasm: t({
          id: `cell-organelles.cytoplasm`,
          defaultMessage: `Cytoplasm`,
        }),
        lysosome: t({
          id: `cell-organelles.lysosome`,
          defaultMessage: `Lysosome`,
        }),
        "cell-wall": t({
          id: `cell-organelles.cell-wall`,
          defaultMessage: `Cell wall`,
        }),
        chloroplast: t({
          id: `cell-organelles.chloroplast`,
          defaultMessage: `Chloroplast`,
        }),
        "central-vacuole": t({
          id: `cell-organelles.central-vacuole`,
          defaultMessage: `Central vacuole`,
        }),
      }),
      (z = {
        nucleus: t({
          id: `cell-organelles.feature-nucleus`,
          defaultMessage: `nucleolus within the nuclear envelope`,
        }),
        ribosomes: t({
          id: `cell-organelles.feature-ribosomes`,
          defaultMessage: `small dots, free or on rough ER`,
        }),
        "rough-er": t({
          id: `cell-organelles.feature-rough-er`,
          defaultMessage: `folded membranes studded with ribosomes`,
        }),
        "smooth-er": t({
          id: `cell-organelles.feature-smooth-er`,
          defaultMessage: `smooth membrane tubules`,
        }),
        golgi: t({
          id: `cell-organelles.feature-golgi`,
          defaultMessage: `stacked membranes with budding vesicles`,
        }),
        mitochondria: t({
          id: `cell-organelles.feature-mitochondria`,
          defaultMessage: `inner membrane folded into cristae`,
        }),
        "plasma-membrane": t({
          id: `cell-organelles.feature-plasma-membrane`,
          defaultMessage: `thin selective boundary around cytoplasm`,
        }),
        cytoplasm: t({
          id: `cell-organelles.feature-cytoplasm`,
          defaultMessage: `fluid-filled space around organelles`,
        }),
        lysosome: t({
          id: `cell-organelles.feature-lysosome`,
          defaultMessage: `small enzyme-filled sac`,
        }),
        "cell-wall": t({
          id: `cell-organelles.feature-cell-wall`,
          defaultMessage: `rigid outer layer beyond the membrane`,
        }),
        chloroplast: t({
          id: `cell-organelles.feature-chloroplast`,
          defaultMessage: `internal stacks of photosynthetic membranes`,
        }),
        "central-vacuole": t({
          id: `cell-organelles.feature-central-vacuole`,
          defaultMessage: `large fluid-filled central compartment`,
        }),
      }),
      (B = {
        nucleus: t({
          id: `cell-organelles.function-nucleus`,
          defaultMessage: `Stores DNA; its instructions guide ribosomes to build proteins`,
        }),
        ribosomes: t({
          id: `cell-organelles.function-ribosomes`,
          defaultMessage: `Build proteins; rough-ER ribosomes make many membrane and secreted proteins`,
        }),
        "rough-er": t({
          id: `cell-organelles.function-rough-er`,
          defaultMessage: `Processes proteins from its ribosomes, then sends them in vesicles to the Golgi`,
        }),
        "smooth-er": t({
          id: `cell-organelles.function-smooth-er`,
          defaultMessage: `Synthesizes lipids and has no attached ribosomes`,
        }),
        golgi: t({
          id: `cell-organelles.function-golgi`,
          defaultMessage: `Modifies, sorts, and packages proteins into transport vesicles`,
        }),
        mitochondria: t({
          id: `cell-organelles.function-mitochondria`,
          defaultMessage: `Carry out cellular respiration and supply ATP in animal and plant cells`,
        }),
        "plasma-membrane": t({
          id: `cell-organelles.function-plasma-membrane`,
          defaultMessage: `Controls what enters and leaves through the selective cell boundary`,
        }),
        cytoplasm: t({
          id: `cell-organelles.function-cytoplasm`,
          defaultMessage: `Surrounds the organelles; many cellular activities happen here`,
        }),
        lysosome: t({
          id: `cell-organelles.function-lysosome`,
          defaultMessage: `Breaks down worn-out parts and other cellular material`,
        }),
        "cell-wall": t({
          id: `cell-organelles.function-cell-wall`,
          defaultMessage: `Supports and protects the plant cell; the membrane just inside controls traffic`,
        }),
        chloroplast: t({
          id: `cell-organelles.function-chloroplast`,
          defaultMessage: `Captures light for photosynthesis; plant mitochondria still carry out respiration`,
        }),
        "central-vacuole": t({
          id: `cell-organelles.function-central-vacuole`,
          defaultMessage: `Stores water and other materials; helps maintain pressure and shape`,
        }),
      }),
      (V = (e) => {
        let t = e.cell_type === `plant` ? `plant` : `animal`,
          n = t === `plant` ? P : N,
          r = Number.isFinite(e.selectedStructure)
            ? Math.max(
                0,
                Math.min(n.length - 1, Math.round(e.selectedStructure)),
              )
            : 0;
        return { cellType: t, structures: n, index: r, selected: n[r] };
      }),
      (H = (e, t, r = !1) =>
        n(
          e === t
            ? A.active
            : r && F.includes(e) && F.includes(t)
              ? A.related
              : A.muted,
        )),
      (U = ({ points: e }) =>
        (0, M.jsx)(M.Fragment, {
          children: e.map(([e, t], n) =>
            (0, M.jsx)(
              `circle`,
              { cx: e, cy: t, r: `2.6`, fill: `var(--learning-block-accent)` },
              `${e}-${t}-${n}`,
            ),
          ),
        })),
      (W = ({ x: e, y: t, rotate: n, scale: r = 1 }) =>
        (0, M.jsxs)(`g`, {
          transform: `translate(${e} ${t}) rotate(${n}) scale(${r})`,
          children: [
            (0, M.jsx)(`ellipse`, {
              cx: `0`,
              cy: `0`,
              rx: `47`,
              ry: `22`,
              fill: `color-mix(in srgb, var(--learning-block-color-third) 22%, var(--bg-primary))`,
              stroke: `var(--learning-block-color-third)`,
              strokeWidth: `2.6`,
            }),
            (0, M.jsx)(`path`, {
              d: `M -37 0 C -31 -14,-23 13,-15 0 S 0 -14,8 0 S 23 14,38 0`,
              fill: `none`,
              stroke: `var(--learning-block-color-third)`,
              strokeWidth: `2.2`,
              strokeLinecap: `round`,
            }),
            (0, M.jsx)(`path`, {
              d: `M -26 -10 L -21 -4 M -5 11 L 0 5 M 21 -11 L 24 -5`,
              fill: `none`,
              stroke: `var(--learning-block-color-third)`,
              strokeWidth: `1.8`,
              strokeLinecap: `round`,
            }),
          ],
        })),
      (G = ({ x: e, y: t, rotate: n, scale: r = 1 }) =>
        (0, M.jsxs)(`g`, {
          transform: `translate(${e} ${t}) rotate(${n}) scale(${r})`,
          children: [
            (0, M.jsx)(`ellipse`, {
              cx: `0`,
              cy: `0`,
              rx: `50`,
              ry: `24`,
              fill: `color-mix(in srgb, var(--learning-block-color-secondary) 18%, var(--bg-primary))`,
              stroke: `var(--learning-block-color-secondary)`,
              strokeWidth: `2.5`,
            }),
            [-23, -8, 8, 23].map((e) =>
              (0, M.jsx)(
                `g`,
                {
                  children: (0, M.jsx)(`path`, {
                    d: `M ${e - 6} -9 L ${e + 6} -9 M ${e - 7} -4 L ${e + 7} -4 M ${e - 7} 1 L ${e + 7} 1 M ${e - 6} 6 L ${e + 6} 6`,
                    fill: `none`,
                    stroke: `var(--learning-block-color-secondary)`,
                    strokeWidth: `1.6`,
                    strokeLinecap: `round`,
                  }),
                },
                e,
              ),
            ),
          ],
        })),
      (K = ({ className: e, children: t }) =>
        (0, M.jsx)(`g`, { className: e, children: t })),
      (q = ({ plant: e, selected: t }) =>
        (0, M.jsxs)(M.Fragment, {
          children: [
            e
              ? (0, M.jsxs)(M.Fragment, {
                  children: [
                    (0, M.jsx)(`rect`, {
                      x: `10`,
                      y: `18`,
                      width: `140`,
                      height: `84`,
                      rx: `15`,
                      fill: `color-mix(in srgb, var(--learning-block-color-secondary) 10%, var(--bg-primary))`,
                      stroke: `var(--learning-block-color-secondary)`,
                      strokeWidth: t === `cell-wall` ? `3.2` : `2`,
                    }),
                    (0, M.jsx)(`rect`, {
                      x: `15`,
                      y: `23`,
                      width: `130`,
                      height: `74`,
                      rx: `12`,
                      fill: `color-mix(in srgb, var(--learning-block-color-companion) 8%, var(--bg-primary))`,
                      stroke: `var(--learning-block-color-companion)`,
                      strokeWidth: t === `plasma-membrane` ? `2.4` : `1.6`,
                    }),
                    (0, M.jsx)(`path`, {
                      d: `M 94 39 C 110 34,133 38,136 49 L 136 66 C 133 77,112 82,95 77 C 87 71,86 47,94 39 Z`,
                      fill: `color-mix(in srgb, var(--learning-block-color-companion) 18%, var(--bg-primary))`,
                      stroke: `var(--learning-block-color-companion)`,
                      strokeWidth: t === `central-vacuole` ? `2.5` : `1.6`,
                      className: H(t, `central-vacuole`),
                    }),
                  ],
                })
              : (0, M.jsx)(`path`, {
                  d: `M 12 62 C 7 36,31 18,60 20 C 88 15,126 18,142 35 C 153 51,149 79,132 91 C 110 105,72 96,46 100 C 25 103,14 88,12 62 Z`,
                  fill: `color-mix(in srgb, var(--learning-block-color-companion) 9%, var(--bg-primary))`,
                  stroke: `var(--learning-block-color-companion)`,
                  strokeWidth: t === `plasma-membrane` ? `2.8` : `2`,
                }),
            (0, M.jsx)(`g`, {
              className: H(t, `rough-er`, !0),
              children: (0, M.jsx)(`path`, {
                d: `M 33 39 C 42 28,65 28,75 40 M 28 48 C 38 32,69 31,80 47 M 31 80 C 42 92,68 92,79 78`,
                fill: `none`,
                stroke: `var(--learning-block-color-primary)`,
                strokeWidth: `2.4`,
                strokeLinecap: `round`,
              }),
            }),
            (0, M.jsx)(`g`, {
              className: H(t, `ribosomes`, !0),
              children: [32, 42, 53, 65, 76].map((e, t) =>
                (0, M.jsx)(
                  `circle`,
                  {
                    cx: e,
                    cy: t === 0 || t === 4 ? 46 : 38,
                    r: `1.5`,
                    fill: `var(--learning-block-accent)`,
                  },
                  e,
                ),
              ),
            }),
            (0, M.jsxs)(`g`, {
              className: H(t, `nucleus`, !0),
              children: [
                (0, M.jsx)(`circle`, {
                  cx: `55`,
                  cy: `61`,
                  r: `19`,
                  fill: `color-mix(in srgb, var(--learning-block-color-primary) 24%, var(--bg-primary))`,
                  stroke: `var(--learning-block-color-primary)`,
                  strokeWidth: `2.2`,
                }),
                (0, M.jsx)(`circle`, {
                  cx: `57`,
                  cy: `61`,
                  r: `5`,
                  fill: `var(--learning-block-color-primary)`,
                }),
              ],
            }),
            (0, M.jsx)(`g`, {
              className: H(t, `smooth-er`),
              children: (0, M.jsx)(`path`, {
                d: `M 81 34 C 88 29,99 32,103 38 M 81 42 C 88 37,97 40,102 46`,
                fill: `none`,
                stroke: `var(--learning-block-color-secondary)`,
                strokeWidth: `2`,
                strokeLinecap: `round`,
              }),
            }),
            (0, M.jsxs)(`g`, {
              className: H(t, `golgi`, !0),
              children: [
                (0, M.jsx)(`path`, {
                  d: `M 85 84 C 94 77,110 77,119 83 M 84 89 C 94 82,110 82,121 88 M 85 94 C 95 88,109 88,120 93`,
                  fill: `none`,
                  stroke: `var(--learning-block-color-fourth)`,
                  strokeWidth: `2.1`,
                  strokeLinecap: `round`,
                }),
                (0, M.jsx)(`circle`, {
                  cx: `125`,
                  cy: `88`,
                  r: `2`,
                  fill: `var(--learning-block-color-fourth)`,
                }),
              ],
            }),
            (0, M.jsxs)(`g`, {
              className: H(t, `mitochondria`),
              children: [
                (0, M.jsx)(`ellipse`, {
                  cx: e ? `30` : `123`,
                  cy: e ? `78` : `57`,
                  rx: `12`,
                  ry: `6.5`,
                  fill: `color-mix(in srgb, var(--learning-block-color-third) 24%, var(--bg-primary))`,
                  stroke: `var(--learning-block-color-third)`,
                  strokeWidth: `1.7`,
                }),
                (0, M.jsx)(`path`, {
                  d: e
                    ? `M 21 78 L 25 75 L 29 80 L 33 75 L 39 78`
                    : `M 114 57 L 118 54 L 122 59 L 127 54 L 132 57`,
                  fill: `none`,
                  stroke: `var(--learning-block-color-third)`,
                  strokeWidth: `1.4`,
                  strokeLinecap: `round`,
                }),
              ],
            }),
            e
              ? (0, M.jsxs)(`g`, {
                  className: H(t, `chloroplast`),
                  children: [
                    (0, M.jsx)(`ellipse`, {
                      cx: `121`,
                      cy: `29`,
                      rx: `15`,
                      ry: `6.5`,
                      fill: `color-mix(in srgb, var(--learning-block-color-secondary) 22%, var(--bg-primary))`,
                      stroke: `var(--learning-block-color-secondary)`,
                      strokeWidth: `1.7`,
                    }),
                    (0, M.jsx)(`path`, {
                      d: `M 113 27 L 129 27 M 111 29 L 131 29 M 113 31 L 129 31`,
                      fill: `none`,
                      stroke: `var(--learning-block-color-secondary)`,
                      strokeWidth: `1.1`,
                      strokeLinecap: `round`,
                    }),
                  ],
                })
              : (0, M.jsx)(`g`, {
                  className: H(t, `lysosome`),
                  children: (0, M.jsx)(`circle`, {
                    cx: `129`,
                    cy: `77`,
                    r: `5.5`,
                    fill: `color-mix(in srgb, var(--learning-block-accent) 20%, var(--bg-primary))`,
                    stroke: `var(--learning-block-accent)`,
                    strokeWidth: `1.6`,
                  }),
                }),
          ],
        })),
      (J = (e, t) => e.formatMessage(t)),
      (Y = ({ values: e, presentationMode: t = `standard` }) => {
        let r = i(),
          { cellType: a, selected: o } = V(e),
          s = a === `plant`,
          c = F.includes(o) && t !== `thumbnail`,
          l = r.formatMessage(
            {
              id: `cell-organelles.visual-aria`,
              defaultMessage: `Typical {cellType} cell cutaway. Selected: {structure}; {feature}. {functionText}. {pathText}`,
            },
            {
              cellType: s
                ? r.formatMessage({
                    id: `cell-organelles.plant`,
                    defaultMessage: `plant`,
                  })
                : r.formatMessage({
                    id: `cell-organelles.animal`,
                    defaultMessage: `animal`,
                  }),
              structure: J(r, R[o]),
              feature: J(r, z[o]),
              functionText: J(r, B[o]),
              pathText: c
                ? r.formatMessage({
                    id: `cell-organelles.protein-path-aria`,
                    defaultMessage: `Protein path: nucleus to rough-ER ribosomes to a transport vesicle to the Golgi to a transport vesicle.`,
                  })
                : ``,
            },
          );
        return t === `thumbnail`
          ? (0, M.jsx)(`div`, {
              "data-learning-block-wide-width": `full`,
              className: n(A.visual, A.thumbnail, `text-token-text-primary`),
              role: `img`,
              "aria-label": l,
              children: (0, M.jsx)(`svg`, {
                className: A.scene,
                viewBox: `0 0 160 120`,
                "aria-hidden": `true`,
                children: (0, M.jsx)(q, { plant: s, selected: o }),
              }),
            })
          : (0, M.jsxs)(`div`, {
              "data-learning-block-wide-width": `full`,
              className: n(A.visual, `text-token-text-primary`),
              role: `img`,
              "aria-label": l,
              children: [
                (0, M.jsxs)(`svg`, {
                  className: A.scene,
                  viewBox: `0 0 760 330`,
                  preserveAspectRatio: `xMidYMid meet`,
                  "aria-hidden": `true`,
                  children: [
                    s
                      ? (0, M.jsxs)(M.Fragment, {
                          children: [
                            (0, M.jsx)(`rect`, {
                              x: `68`,
                              y: `49`,
                              width: `624`,
                              height: `241`,
                              rx: `40`,
                              fill: `color-mix(in srgb, var(--learning-block-color-secondary) 9%, var(--bg-primary))`,
                              stroke: `var(--learning-block-color-secondary)`,
                              strokeWidth: o === `cell-wall` ? `7` : `5`,
                              className:
                                o === `cell-wall` ? A.active : A.context,
                            }),
                            (0, M.jsx)(`rect`, {
                              x: `81`,
                              y: `62`,
                              width: `598`,
                              height: `215`,
                              rx: `31`,
                              fill: `color-mix(in srgb, var(--learning-block-color-companion) ${o === `cytoplasm` ? `16%` : `7%`}, var(--bg-primary))`,
                              stroke: `var(--learning-block-color-companion)`,
                              strokeWidth:
                                o === `plasma-membrane` ? `4.5` : `2.4`,
                              className:
                                o === `plasma-membrane` ? A.active : A.context,
                            }),
                          ],
                        })
                      : (0, M.jsx)(`path`, {
                          d: `M 76 188 C 52 122,116 54,226 51 C 327 32,427 59,521 54 C 638 48,706 108,681 188 C 696 250,622 296,520 289 C 426 305,340 278,248 289 C 159 300,88 263,76 188 Z`,
                          fill: `color-mix(in srgb, var(--learning-block-color-companion) ${o === `cytoplasm` ? `17%` : `8%`}, var(--bg-primary))`,
                          stroke: `var(--learning-block-color-companion)`,
                          strokeWidth: o === `plasma-membrane` ? `4.5` : `2.8`,
                          className:
                            o === `plasma-membrane` || o === `cytoplasm`
                              ? A.active
                              : A.context,
                        }),
                    (0, M.jsx)(K, {
                      className: H(o, `cytoplasm`),
                      children: [
                        [121, 209],
                        [158, 123],
                        [218, 257],
                        [284, 80],
                        [393, 91],
                        [622, 214],
                      ].map(([e, t], n) =>
                        (0, M.jsx)(
                          `circle`,
                          {
                            cx: e,
                            cy: t,
                            r: `3.5`,
                            fill: `var(--learning-block-color-companion)`,
                          },
                          n,
                        ),
                      ),
                    }),
                    s
                      ? (0, M.jsx)(K, {
                          className: H(o, `central-vacuole`),
                          children: (0, M.jsx)(`path`, {
                            d: `M 439 111 C 494 91,619 97,637 128 C 650 154,643 182,620 198 C 594 212,482 211,445 201 C 421 192,411 169,414 144 C 416 129,423 117,439 111 Z`,
                            fill: `color-mix(in srgb, var(--learning-block-color-companion) 15%, var(--bg-primary))`,
                            stroke: `var(--learning-block-color-companion)`,
                            strokeWidth:
                              o === `central-vacuole` ? `3.6` : `2.2`,
                          }),
                        })
                      : null,
                    (0, M.jsx)(K, {
                      className: H(o, `rough-er`, !0),
                      children: [
                        `M 175 118 C 185 84,239 79,269 94 C 285 103,288 125,279 142`,
                        `M 166 127 C 177 78,241 67,280 86 C 304 99,303 135,287 157`,
                        `M 168 142 C 160 102,188 69,222 63`,
                        `M 279 173 C 300 192,290 229,263 246 C 231 266,182 249,170 226`,
                        `M 289 162 C 326 191,301 241,274 256`,
                      ].map((e) =>
                        (0, M.jsx)(
                          `path`,
                          {
                            d: e,
                            fill: `none`,
                            stroke: `var(--learning-block-color-primary)`,
                            strokeWidth: `4`,
                            strokeLinecap: `round`,
                          },
                          e,
                        ),
                      ),
                    }),
                    (0, M.jsx)(K, {
                      className: H(o, `ribosomes`, !0),
                      children: (0, M.jsx)(U, {
                        points: [
                          [177, 119],
                          [189, 101],
                          [208, 91],
                          [229, 88],
                          [251, 91],
                          [271, 103],
                          [283, 120],
                          [282, 143],
                          [168, 131],
                          [171, 108],
                          [183, 88],
                          [205, 75],
                          [274, 87],
                          [293, 105],
                          [300, 128],
                          [295, 152],
                          [278, 179],
                          [289, 198],
                          [284, 220],
                          [265, 242],
                          [239, 252],
                          [210, 251],
                          [185, 240],
                          [172, 220],
                          [337, 115],
                          [365, 228],
                          [383, 207],
                          [132, 153],
                          [327, 260],
                        ],
                      }),
                    }),
                    (0, M.jsxs)(K, {
                      className: H(o, `nucleus`, !0),
                      children: [
                        (0, M.jsx)(`circle`, {
                          cx: `225`,
                          cy: `166`,
                          r: `64`,
                          fill: `color-mix(in srgb, var(--learning-block-color-primary) 22%, var(--bg-primary))`,
                          stroke: `var(--learning-block-color-primary)`,
                          strokeWidth: o === `nucleus` ? `3.6` : `2.4`,
                        }),
                        (0, M.jsx)(`circle`, {
                          cx: `225`,
                          cy: `166`,
                          r: `52`,
                          fill: `none`,
                          stroke: `var(--learning-block-color-primary)`,
                          strokeWidth: `1.5`,
                          strokeDasharray: `3 4`,
                        }),
                        (0, M.jsx)(`path`, {
                          d: `M 190 149 C 200 135,209 153,219 143 S 237 157,248 143 M 190 178 C 203 160,216 194,229 175 S 247 193,260 174 M 199 202 C 212 188,221 207,238 198`,
                          fill: `none`,
                          stroke: `var(--learning-block-color-primary)`,
                          strokeWidth: `2`,
                          strokeLinecap: `round`,
                        }),
                        (0, M.jsx)(`circle`, {
                          cx: `230`,
                          cy: `168`,
                          r: `13`,
                          fill: `var(--learning-block-color-primary)`,
                        }),
                      ],
                    }),
                    (0, M.jsx)(K, {
                      className: H(o, `smooth-er`),
                      children: [
                        `M 315 91 C 342 72,374 79,391 98 C 405 114,425 110,437 99`,
                        `M 309 105 C 333 91,356 95,370 112 C 385 130,415 129,440 114`,
                        `M 306 121 C 324 116,340 123,345 140 C 351 157,367 165,390 164`,
                        `M 320 140 C 327 153,319 167,311 178`,
                      ].map((e) =>
                        (0, M.jsx)(
                          `path`,
                          {
                            d: e,
                            fill: `none`,
                            stroke: `var(--learning-block-color-secondary)`,
                            strokeWidth: `4.2`,
                            strokeLinecap: `round`,
                          },
                          e,
                        ),
                      ),
                    }),
                    c
                      ? (0, M.jsxs)(`g`, {
                          className: A.related,
                          children: [
                            (0, M.jsx)(v, {
                              path: `M 299 207 C 307 208,313 209,321 211`,
                              endTangent: {
                                from: { x: 313, y: 209 },
                                to: { x: 321, y: 211 },
                              },
                              variant: `roundedArrowAccent`,
                              strokeWidth: 2.5,
                            }),
                            (0, M.jsx)(`circle`, {
                              cx: `340`,
                              cy: `215`,
                              r: `9`,
                              fill: `color-mix(in srgb, var(--learning-block-accent) 18%, var(--bg-primary))`,
                              stroke: `var(--learning-block-accent)`,
                              strokeWidth: `2`,
                            }),
                            (0, M.jsx)(v, {
                              path: `M 352 215 C 368 215,380 216,397 219`,
                              endTangent: {
                                from: { x: 389, y: 217 },
                                to: { x: 397, y: 219 },
                              },
                              variant: `roundedArrowAccent`,
                              strokeWidth: 2.5,
                            }),
                          ],
                        })
                      : null,
                    (0, M.jsxs)(`g`, {
                      className: H(o, `golgi`, !0),
                      transform: s ? `translate(42 47) scale(.9 .82)` : void 0,
                      children: [
                        [
                          `M 430 221 C 456 194,507 191,542 207`,
                          `M 424 230 C 454 203,511 203,551 221`,
                          `M 420 240 C 453 215,511 216,555 235`,
                          `M 419 251 C 452 229,507 230,550 247`,
                        ].map((e) =>
                          (0, M.jsx)(
                            `path`,
                            {
                              d: e,
                              fill: `none`,
                              stroke: `var(--learning-block-color-fourth)`,
                              strokeWidth: `4.5`,
                              strokeLinecap: `round`,
                            },
                            e,
                          ),
                        ),
                        (0, M.jsx)(`circle`, {
                          cx: `563`,
                          cy: `215`,
                          r: `7`,
                          fill: `color-mix(in srgb, var(--learning-block-color-fourth) 25%, var(--bg-primary))`,
                          stroke: `var(--learning-block-color-fourth)`,
                          strokeWidth: `1.8`,
                        }),
                        (0, M.jsx)(`circle`, {
                          cx: `570`,
                          cy: `237`,
                          r: `5`,
                          fill: `var(--learning-block-color-fourth)`,
                        }),
                        (0, M.jsx)(`circle`, {
                          cx: `555`,
                          cy: `255`,
                          r: `4`,
                          fill: `var(--learning-block-color-fourth)`,
                        }),
                      ],
                    }),
                    (0, M.jsxs)(K, {
                      className: H(o, `mitochondria`),
                      children: [
                        (0, M.jsx)(W, {
                          x: s ? 131 : 367,
                          y: s ? 221 : 247,
                          rotate: s ? -20 : 8,
                          scale: s ? 0.82 : 1,
                        }),
                        (0, M.jsx)(W, {
                          x: s ? 363 : 570,
                          y: s ? 249 : 117,
                          rotate: s ? 6 : -17,
                          scale: s ? 0.82 : 1,
                        }),
                      ],
                    }),
                    s
                      ? (0, M.jsxs)(K, {
                          className: H(o, `chloroplast`),
                          children: [
                            (0, M.jsx)(G, {
                              x: 568,
                              y: 89,
                              rotate: 8,
                              scale: 0.88,
                            }),
                            (0, M.jsx)(G, {
                              x: 620,
                              y: 248,
                              rotate: -8,
                              scale: 0.88,
                            }),
                          ],
                        })
                      : (0, M.jsxs)(K, {
                          className: H(o, `lysosome`),
                          children: [
                            (0, M.jsx)(`circle`, {
                              cx: `615`,
                              cy: `196`,
                              r: `20`,
                              fill: `color-mix(in srgb, var(--learning-block-accent) 15%, var(--bg-primary))`,
                              stroke: `var(--learning-block-accent)`,
                              strokeWidth: `2.4`,
                            }),
                            (0, M.jsx)(`circle`, {
                              cx: `607`,
                              cy: `194`,
                              r: `2.5`,
                              fill: `var(--learning-block-accent)`,
                            }),
                            (0, M.jsx)(`circle`, {
                              cx: `620`,
                              cy: `188`,
                              r: `2.2`,
                              fill: `var(--learning-block-accent)`,
                            }),
                            (0, M.jsx)(`circle`, {
                              cx: `620`,
                              cy: `202`,
                              r: `3`,
                              fill: `var(--learning-block-accent)`,
                            }),
                          ],
                        }),
                  ],
                }),
                (0, M.jsxs)(`div`, {
                  className: A.callout,
                  children: [
                    (0, M.jsx)(`span`, {
                      className: `text-token-text-primary text-xs font-semibold`,
                      children: J(r, R[o]),
                    }),
                    (0, M.jsx)(`span`, {
                      className: `text-token-text-secondary text-xs`,
                      children: J(r, z[o]),
                    }),
                  ],
                }),
                c
                  ? (0, M.jsx)(`div`, {
                      className: n(A.sequence, `text-xs`),
                      "aria-hidden": `true`,
                      children: L.map((e, t) =>
                        (0, M.jsxs)(
                          `span`,
                          {
                            className: n(
                              A.sequenceItem,
                              e.active.includes(o) && A.sequenceActive,
                            ),
                            children: [
                              J(r, e.message),
                              t < L.length - 1 ? ` →` : ``,
                            ],
                          },
                          `${e.message.id}-${t}`,
                        ),
                      ),
                    })
                  : null,
              ],
            });
      }),
      (X = ({ values: e, setValues: t }) => {
        let n = i(),
          { cellType: r, structures: a, index: o } = V(e),
          c = m([
            {
              value: 0,
              label: n.formatMessage({
                id: `cell-organelles.animal-option`,
                defaultMessage: `Animal`,
              }),
            },
            {
              value: 1,
              label: n.formatMessage({
                id: `cell-organelles.plant-option`,
                defaultMessage: `Plant`,
              }),
            },
          ]),
          l = m(a.map((e, t) => ({ value: t, label: J(n, R[e]) }))),
          u = n.formatMessage({
            id: `cell-organelles.structure-aria`,
            defaultMessage: `Cell structure`,
          });
        return (0, M.jsx)(d, {
          screenReaderContent: n.formatMessage({
            id: `cell-organelles.controls-help`,
            defaultMessage: `Choose a cell type and a structure to locate it and learn its function.`,
          }),
          children: (0, M.jsx)(g, {
            inputs: [
              {
                min: 0,
                max: 1,
                step: 1,
                value: +(r === `plant`),
                options: c,
                ariaLabel: n.formatMessage({
                  id: `cell-organelles.cell-aria`,
                  defaultMessage: `Cell type`,
                }),
                onChange: (e) =>
                  t((t) => {
                    let n = V(t),
                      r = e === 1 ? `plant` : `animal`,
                      i = (r === `plant` ? P : N).indexOf(n.selected);
                    return {
                      ...t,
                      cell_type: r,
                      selectedStructure: i >= 0 ? i : 0,
                    };
                  }, s.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE),
              },
              {
                min: 0,
                max: a.length - 1,
                step: 1,
                value: o,
                options: l,
                ariaLabel: u,
                variable: u,
                onChange: (e) =>
                  t(
                    (t) => ({ ...t, selectedStructure: Math.round(e) }),
                    s.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (Z = ({ values: e }) => {
        let t = i(),
          { selected: n } = V(e);
        return (0, M.jsx)(f, {
          children: (0, M.jsx)(u, { content: J(t, B[n]) }),
        });
      }));
  }))();
}
Q();
export { Z as Caption, X as Controls, Y as Visualization };
//# sourceMappingURL=visualization-433e7803ee73.js.map
