import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { a, n as o, r as s, t as c } from "./control-panel-8a714d48e044.js";
import { o as l, r as u } from "./input-selector-0899bf1ff342.js";
import { n as d, r as f, t as p } from "./input-selector-group-55b516b8b3e2.js";
import { n as m, t as h } from "./learning-block-path-6cee608f096f.js";
import { n as g, t as _ } from "./learning-block-image-icon-22e99e57012f.js";
var v;
function y() {
  return (y = e(() => {
    v =
      `` +
      new URL(
        `image-icon-bird-species-v1@3x-fd99f212ebb0.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var b;
function x() {
  return (x = e(() => {
    b =
      `` +
      new URL(
        `image-icon-dog-species-v1@3x-a5893916a665.webp?as=url`,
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
        `image-icon-human-species-v1@3x-bbc4ef7b3f91.webp?as=url`,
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
        `image-icon-whale-species-v1@3x-b2c8ddbb9a14.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var E;
function D() {
  return (D = e(() => {
    (y(),
      x(),
      C(),
      T(),
      (E = {
        bird: { colorMode: `semantic`, source: v },
        dog: { colorMode: `semantic`, source: b },
        human: { colorMode: `semantic`, source: S },
        whale: { colorMode: `semantic`, source: w },
      }));
  }))();
}
var O, k, A, j, M, N, P, F, I, L, R, z;
function B() {
  return (B = e(() => {
    (n(),
      a(),
      l(),
      f(),
      g(),
      m(),
      D(),
      (O = i()),
      (k = {
        0: `var(--learning-block-color-primary)`,
        1: `var(--learning-block-color-secondary)`,
        2: `var(--learning-block-color-fourth)`,
        3: `var(--learning-block-color-third)`,
      }),
      (A = [
        {
          humerus: `M 52 14 Q 47 55 53 101`,
          humerusWidth: 17,
          forearm: [`M 44 111 Q 39 154 43 198`, `M 60 111 Q 65 153 60 198`],
          forearmWidth: 8,
          wristPoints: [
            [41, 208, 4.5],
            [50, 206, 4.5],
            [59, 207, 4.5],
            [68, 210, 4],
            [43, 216, 4],
            [52, 215, 4],
            [60, 216, 4],
            [68, 217, 3.5],
          ],
          digits: [
            `M 43 225 L 36 237 M 35 239 L 31 247`,
            `M 49 225 L 44 244 M 44 247 L 42 261 M 42 264 L 41 271`,
            `M 55 225 L 54 245 M 54 248 L 54 263 M 54 266 L 54 275`,
            `M 61 226 L 64 245 M 64 248 L 67 262 M 67 265 L 69 272`,
            `M 68 225 L 76 239 M 77 242 L 82 254`,
          ],
          digitWidth: 4.5,
        },
        {
          humerus: `M 148 14 Q 141 56 161 101`,
          humerusWidth: 16,
          forearm: [
            `M 152 112 Q 144 154 147 198`,
            `M 168 110 Q 162 153 163 199`,
          ],
          forearmWidth: 8,
          wristPoints: [
            [145, 208, 4.5],
            [154, 206, 4.5],
            [163, 207, 4.5],
            [171, 210, 4],
            [149, 216, 4],
            [158, 216, 4],
            [167, 217, 4],
          ],
          digits: [
            `M 146 223 L 139 232 M 137 234 L 132 238`,
            `M 151 223 L 145 242 M 144 245 L 137 257 M 135 259 L 131 264`,
            `M 157 224 L 154 244 M 153 247 L 148 261 M 146 264 L 142 270`,
            `M 163 224 L 163 244 M 163 247 L 161 261 M 160 264 L 157 271`,
            `M 169 223 L 172 241 M 172 244 L 171 257 M 170 260 L 168 266`,
          ],
          digitWidth: 4.5,
        },
        {
          humerus: `M 238 14 Q 232 41 255 83`,
          humerusWidth: 16,
          forearm: [`M 245 94 Q 237 139 240 191`, `M 261 92 Q 255 138 256 191`],
          forearmWidth: 7,
          wristPoints: [
            [244, 199, 4],
            [254, 199, 4],
          ],
          wristPaths: [
            `M 242 204 Q 237 222 242 241`,
            `M 255 204 Q 259 222 254 241`,
            `M 242 241 Q 248 246 254 241`,
          ],
          wristPathWidth: 6,
          digits: [
            `M 241 244 L 234 254 M 232 256 L 228 260`,
            `M 247 247 L 247 257 M 247 260 L 249 269 M 249 272 L 249 277`,
            `M 254 244 L 260 251 M 262 253 L 266 256`,
          ],
          digitWidth: 4.5,
        },
        {
          humerus: `M 377 16 Q 366 42 344 77`,
          humerusWidth: 24,
          forearm: [`M 336 90 Q 324 105 321 131`, `M 356 89 Q 354 108 355 131`],
          forearmWidth: 15,
          wristPoints: [
            [315, 140, 5.5],
            [326, 138, 5.5],
            [337, 140, 5.5],
            [348, 140, 5.5],
            [359, 141, 5],
            [323, 149, 5],
            [336, 151, 5],
            [350, 151, 5],
          ],
          digits: [
            `M 315 153 L 306 166 M 304 169 L 298 183`,
            `M 324 155 L 315 172 M 314 175 L 309 191 M 308 194 L 306 208 M 306 211 L 305 220`,
            `M 335 157 L 329 179 M 328 182 L 326 201 M 326 204 L 325 224 M 325 227 L 325 245 M 325 248 L 325 267`,
            `M 347 157 L 349 179 M 349 182 L 351 202 M 351 205 L 353 226 M 353 229 L 355 248 M 355 251 L 356 270`,
            `M 359 153 L 366 168 M 367 171 L 370 187 M 371 190 L 372 205 M 372 208 L 372 220`,
          ],
          digitWidth: 5,
        },
      ]),
      (j = [
        {
          humerus: `M 13 8 L 14 38`,
          humerusWidth: 5,
          forearm: [`M 11 42 L 11 66`, `M 17 42 L 17 66`],
          forearmWidth: 3,
          wristPoints: [
            [11, 71, 2],
            [15, 70, 2],
            [18, 72, 1.75],
          ],
          digits: [`M 11 75 L 7 87`, `M 15 75 L 15 91`, `M 18 75 L 22 86`],
          digitWidth: 2.5,
        },
        {
          humerus: `M 37 8 Q 35 23 40 38`,
          humerusWidth: 5,
          forearm: [`M 36 42 L 35 66`, `M 42 42 L 42 66`],
          forearmWidth: 3,
          wristPoints: [
            [35, 71, 2],
            [39, 70, 2],
            [43, 72, 1.75],
          ],
          digits: [`M 35 75 L 31 82`, `M 39 75 L 37 91`, `M 43 75 L 45 88`],
          digitWidth: 2.5,
        },
        {
          humerus: `M 61 8 Q 59 18 65 31`,
          humerusWidth: 5,
          forearm: [`M 61 35 L 60 62`, `M 67 35 L 67 62`],
          forearmWidth: 3,
          wristPoints: [[63, 66, 2]],
          wristPaths: [`M 60 69 Q 58 76 62 81 Q 66 76 65 69`],
          wristPathWidth: 2.5,
          digits: [`M 61 82 L 56 87`, `M 63 82 L 64 92`, `M 65 82 L 69 87`],
          digitWidth: 2.5,
        },
        {
          humerus: `M 94 8 Q 90 20 83 31`,
          humerusWidth: 7,
          forearm: [`M 81 36 L 78 47`, `M 87 36 L 88 47`],
          forearmWidth: 4,
          wristPoints: [
            [78, 52, 2],
            [82, 51, 2],
            [86, 52, 2],
            [90, 52, 1.75],
          ],
          digits: [
            `M 78 56 L 74 72`,
            `M 82 56 L 79 82`,
            `M 86 56 L 86 92`,
            `M 90 56 L 93 84`,
          ],
          digitWidth: 2.5,
        },
      ]),
      (M = (e) => (e === 1 || e === 2 || e === 3 ? e : 0)),
      (N = (e, t) => {
        switch (t) {
          case 1:
            return e.formatMessage({
              id: `learningBlock.homologousStructures.radiusUlna`,
              defaultMessage: `Radius and ulna`,
            });
          case 2:
            return e.formatMessage({
              id: `learningBlock.homologousStructures.wristBones`,
              defaultMessage: `Wrist bones`,
            });
          case 3:
            return e.formatMessage({
              id: `learningBlock.homologousStructures.digits`,
              defaultMessage: `Digits`,
            });
          default:
            return e.formatMessage({
              id: `learningBlock.homologousStructures.humerus`,
              defaultMessage: `Humerus`,
            });
        }
      }),
      (P = ({ active: e, group: t, path: n, width: r }) =>
        (0, O.jsxs)(`g`, {
          opacity: e ? 1 : 0.5,
          children: [
            (0, O.jsx)(h, {
              color: `var(--text-primary)`,
              opacity: e ? 0.3 : 0.16,
              path: n,
              strokeWidth: r + (e ? 4 : 1.5),
            }),
            (0, O.jsx)(h, { color: k[t], path: n, strokeWidth: r }),
          ],
        })),
      (F = ({ active: e, points: t }) =>
        (0, O.jsx)(`g`, {
          opacity: e ? 1 : 0.54,
          children: t.map(([t, n, r], i) =>
            (0, O.jsx)(
              `circle`,
              {
                cx: t,
                cy: n,
                fill: k[2],
                r,
                stroke: `var(--text-primary)`,
                strokeOpacity: e ? 0.3 : 0.16,
                strokeWidth: e ? 2.5 : 1,
              },
              `${t}-${n}-${i}`,
            ),
          ),
        })),
      (I = ({ isThumbnail: e, selectedGroup: t }) => {
        let n = e ? j : A,
          r = [E.human, E.dog, E.bird, E.whale],
          i = (e) =>
            (0, O.jsxs)(O.Fragment, {
              children: [
                (0, O.jsx)(P, {
                  active: t === 0,
                  group: 0,
                  path: e.humerus,
                  width: e.humerusWidth,
                }),
                e.forearm.map((n, r) =>
                  (0, O.jsx)(
                    P,
                    {
                      active: t === 1,
                      group: 1,
                      path: n,
                      width: e.forearmWidth,
                    },
                    `forearm-${r}`,
                  ),
                ),
                (0, O.jsx)(F, { active: t === 2, points: e.wristPoints }),
                e.wristPaths?.map((n, r) =>
                  (0, O.jsx)(
                    P,
                    {
                      active: t === 2,
                      group: 2,
                      path: n,
                      width: e.wristPathWidth ?? e.digitWidth,
                    },
                    `wrist-${r}`,
                  ),
                ),
                e.digits.map((n, r) =>
                  (0, O.jsx)(
                    P,
                    { active: t === 3, group: 3, path: n, width: e.digitWidth },
                    `digit-${r}`,
                  ),
                ),
              ],
            });
        return e
          ? (0, O.jsx)(`svg`, {
              "aria-hidden": `true`,
              className: `h-full w-full`,
              preserveAspectRatio: `xMidYMid meet`,
              viewBox: `0 0 100 100`,
              children: n.map((e, t) => (0, O.jsx)(`g`, { children: i(e) }, t)),
            })
          : (0, O.jsx)(`div`, {
              className: `grid h-full w-full grid-cols-4`,
              children: n.map((e, t) =>
                (0, O.jsxs)(
                  `svg`,
                  {
                    "aria-hidden": `true`,
                    className: `h-full w-full`,
                    preserveAspectRatio: `xMidYMid meet`,
                    viewBox: `${t * 100} -42 100 322`,
                    children: [
                      r[t]
                        ? (0, O.jsx)(_, {
                            asset: r[t] ?? E.human,
                            x: t * 100 + 15,
                            y: -40,
                            width: 70,
                            height: 39,
                          })
                        : null,
                      i(e),
                    ],
                  },
                  t,
                ),
              ),
            });
      }),
      (L = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = M(e.selectedGroup),
          o = u([0, 1, 2, 3].map((e) => ({ value: e, label: N(i, e) })));
        return (0, O.jsx)(s, {
          screenReaderContent: (0, O.jsx)(t, {
            id: `learningBlock.homologousStructures.controlsDescription`,
            defaultMessage: `Select a bone group to trace its corresponding position across the four vertebrate forelimbs.`,
          }),
          children: (0, O.jsx)(p, {
            inputs: [
              d(
                `selectedGroup`,
                { min: 0, max: 3, step: 1 },
                { selectedGroup: a },
                n,
                {
                  options: o,
                  variable: ``,
                  ariaLabel: i.formatMessage({
                    id: `learningBlock.homologousStructures.traceAria`,
                    defaultMessage: `Trace a corresponding bone group`,
                  }),
                },
              ),
            ],
          }),
        });
      }),
      (R = ({ values: e }) => {
        "use forget";
        let n = M(e.selectedGroup);
        return (0, O.jsx)(c, {
          reserveLines: 2,
          children: (0, O.jsx)(o, {
            children:
              n === 0
                ? (0, O.jsx)(t, {
                    id: `learningBlock.homologousStructures.captionHumerus`,
                    defaultMessage: `One humerus starts each limb; its form varies`,
                  })
                : n === 1
                  ? (0, O.jsx)(t, {
                      id: `learningBlock.homologousStructures.captionForearm`,
                      defaultMessage: `Paired forearm bones follow each humerus`,
                    })
                  : n === 2
                    ? (0, O.jsx)(t, {
                        id: `learningBlock.homologousStructures.captionWrist`,
                        defaultMessage: `Bird wrist and hand fuse into a carpometacarpus`,
                      })
                    : (0, O.jsx)(t, {
                        id: `learningBlock.homologousStructures.captionDigits`,
                        defaultMessage: `Digits keep their position but vary in length`,
                      }),
          }),
        });
      }),
      (z = ({ presentationMode: e, values: n }) => {
        "use forget";
        let i = r(),
          a = M(n.selectedGroup),
          o = e === `thumbnail`,
          s = i.formatMessage(
            {
              id: `learningBlock.homologousStructures.visualizationAria`,
              defaultMessage: `Four vertebrate forelimbs show the same bone sequence: a human arm for grasping, dog foreleg for walking, bird wing for flying, and whale flipper for swimming. {group} is highlighted in each limb.`,
            },
            { group: N(i, a) },
          );
        return o
          ? (0, O.jsx)(`div`, {
              "aria-label": s,
              className: `text-token-text-primary flex h-full w-full items-center justify-center p-1`,
              role: `img`,
              children: (0, O.jsx)(I, { isThumbnail: !0, selectedGroup: a }),
            })
          : (0, O.jsx)(`div`, {
              "aria-label": s,
              "data-learning-block-wide-width": `42rem`,
              className: `text-token-text-primary flex h-full min-h-0 w-full items-center justify-center px-6 pb-6`,
              role: `img`,
              children: (0, O.jsxs)(`div`, {
                className: `w-full max-w-[600px]`,
                children: [
                  (0, O.jsx)(`div`, {
                    className: `aspect-[10/7] w-full sm:aspect-auto sm:h-[252px]`,
                    children: (0, O.jsx)(I, {
                      isThumbnail: !1,
                      selectedGroup: a,
                    }),
                  }),
                  (0, O.jsxs)(`div`, {
                    className: `grid w-full grid-cols-4 gap-1 pt-2 text-center`,
                    children: [
                      (0, O.jsxs)(`div`, {
                        children: [
                          (0, O.jsx)(`div`, {
                            className: `text-xs font-semibold`,
                            children: (0, O.jsx)(t, {
                              id: `learningBlock.homologousStructures.human`,
                              defaultMessage: `Human`,
                            }),
                          }),
                          (0, O.jsx)(`div`, {
                            className: `text-token-text-secondary text-xs`,
                            children: (0, O.jsx)(t, {
                              id: `learningBlock.homologousStructures.grasping`,
                              defaultMessage: `Grasping`,
                            }),
                          }),
                        ],
                      }),
                      (0, O.jsxs)(`div`, {
                        children: [
                          (0, O.jsx)(`div`, {
                            className: `text-xs font-semibold`,
                            children: (0, O.jsx)(t, {
                              id: `learningBlock.homologousStructures.dog`,
                              defaultMessage: `Dog`,
                            }),
                          }),
                          (0, O.jsx)(`div`, {
                            className: `text-token-text-secondary text-xs`,
                            children: (0, O.jsx)(t, {
                              id: `learningBlock.homologousStructures.walking`,
                              defaultMessage: `Walking`,
                            }),
                          }),
                        ],
                      }),
                      (0, O.jsxs)(`div`, {
                        children: [
                          (0, O.jsx)(`div`, {
                            className: `text-xs font-semibold`,
                            children: (0, O.jsx)(t, {
                              id: `learningBlock.homologousStructures.bird`,
                              defaultMessage: `Bird`,
                            }),
                          }),
                          (0, O.jsx)(`div`, {
                            className: `text-token-text-secondary text-xs`,
                            children: (0, O.jsx)(t, {
                              id: `learningBlock.homologousStructures.flying`,
                              defaultMessage: `Flying`,
                            }),
                          }),
                        ],
                      }),
                      (0, O.jsxs)(`div`, {
                        children: [
                          (0, O.jsx)(`div`, {
                            className: `text-xs font-semibold`,
                            children: (0, O.jsx)(t, {
                              id: `learningBlock.homologousStructures.whale`,
                              defaultMessage: `Whale`,
                            }),
                          }),
                          (0, O.jsx)(`div`, {
                            className: `text-token-text-secondary text-xs`,
                            children: (0, O.jsx)(t, {
                              id: `learningBlock.homologousStructures.swimming`,
                              defaultMessage: `Swimming`,
                            }),
                          }),
                        ],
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
export {
  R as HomologousStructuresCaption,
  L as HomologousStructuresControls,
  z as HomologousStructuresVisualization,
};
//# sourceMappingURL=visualization-37b7e2cc8d8b.js.map
