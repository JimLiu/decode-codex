import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Hcn as n,
  Nin as r,
  Oin as i,
  Rin as a,
  Ucn as o,
  eln as s,
} from "./app-shared-122c56612a72.js";
import { n as c, s as l } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as u,
  n as d,
  r as f,
  t as p,
} from "./control-panel-8a714d48e044.js";
import { o as m, r as h } from "./input-selector-0899bf1ff342.js";
import { r as g, t as _ } from "./input-selector-group-55b516b8b3e2.js";
import { o as v, u as y } from "./learning-block-pointer-label-ef1d0378e54b.js";
import { n as b, t as x } from "./learning-block-path-6cee608f096f.js";
var S, C, w, T, E, D, O, k, A, j, M, N, P;
function F() {
  return (F = e(() => {
    (l(),
      o(),
      i(),
      u(),
      m(),
      g(),
      y(),
      b(),
      (S = s()),
      (C = t({
        movement: {
          id: `learningBlock.skeletonAndMuscleMovement.movement`,
          defaultMessage: `Movement`,
        },
        flexion: {
          id: `learningBlock.skeletonAndMuscleMovement.flexion`,
          defaultMessage: `Flexion (bend)`,
        },
        extension: {
          id: `learningBlock.skeletonAndMuscleMovement.extension`,
          defaultMessage: `Extension (straighten)`,
        },
        biceps: {
          id: `learningBlock.skeletonAndMuscleMovement.biceps`,
          defaultMessage: `Biceps`,
        },
        triceps: {
          id: `learningBlock.skeletonAndMuscleMovement.triceps`,
          defaultMessage: `Triceps`,
        },
        contracted: {
          id: `learningBlock.skeletonAndMuscleMovement.contracted`,
          defaultMessage: `contracted`,
        },
        relaxed: {
          id: `learningBlock.skeletonAndMuscleMovement.relaxed`,
          defaultMessage: `relaxed`,
        },
        humerus: {
          id: `learningBlock.skeletonAndMuscleMovement.humerus`,
          defaultMessage: `Humerus`,
        },
        elbow: {
          id: `learningBlock.skeletonAndMuscleMovement.elbow`,
          defaultMessage: `Elbow joint`,
        },
        tendon: {
          id: `learningBlock.skeletonAndMuscleMovement.tendon`,
          defaultMessage: `Tendon`,
        },
        forearm: {
          id: `learningBlock.skeletonAndMuscleMovement.forearm`,
          defaultMessage: `Forearm bones`,
        },
        visualizationFlexion: {
          id: `learningBlock.skeletonAndMuscleMovement.visualizationFlexion`,
          defaultMessage: `Two labeled arm diagrams compare elbow movement. Flexion is selected: the biceps is shortened and pulls through its tendon, the triceps is lengthened, and the forearm bones rotate upward about the elbow. The extension diagram shows the opposite muscle states.`,
        },
        visualizationExtension: {
          id: `learningBlock.skeletonAndMuscleMovement.visualizationExtension`,
          defaultMessage: `Two labeled arm diagrams compare elbow movement. Extension is selected: the triceps is shortened and pulls through its tendon, the biceps is lengthened, and the forearm bones straighten about the elbow. The flexion diagram shows the opposite muscle states.`,
        },
        thumbnailFlexion: {
          id: `learningBlock.skeletonAndMuscleMovement.thumbnailFlexion`,
          defaultMessage: `Bent elbow: the shortened biceps pulls the forearm through its tendon while the triceps lengthens.`,
        },
        thumbnailExtension: {
          id: `learningBlock.skeletonAndMuscleMovement.thumbnailExtension`,
          defaultMessage: `Straight elbow: the shortened triceps pulls the forearm through its tendon while the biceps lengthens.`,
        },
        flexionCaption: {
          id: `learningBlock.skeletonAndMuscleMovement.flexionCaption`,
          defaultMessage: `Biceps pulls the forearm up through its tendon`,
        },
        extensionCaption: {
          id: `learningBlock.skeletonAndMuscleMovement.extensionCaption`,
          defaultMessage: `Triceps pulls the forearm straight through its tendon`,
        },
      })),
      (w = (e) =>
        Number.isFinite(e) && Math.round(e) === 1 ? `extension` : `flexion`),
      (T = `var(--text-secondary)`),
      (E = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (D = `var(--learning-block-color-primary)`),
      (O = `var(--learning-block-color-companion)`),
      (k = ({ path: e }) =>
        (0, S.jsxs)(S.Fragment, {
          children: [
            (0, S.jsx)(x, { path: e, color: T, strokeWidth: 15 }),
            (0, S.jsx)(x, { path: e, color: E, strokeWidth: 10 }),
          ],
        })),
      (A = ({ movement: e, selected: t }) => {
        let r = a(),
          i = e === `flexion`,
          o = r.formatMessage(i ? C.flexion : C.extension),
          s = r.formatMessage(i ? C.contracted : C.relaxed),
          c = r.formatMessage(i ? C.relaxed : C.contracted),
          l = i ? D : O;
        return (0, S.jsxs)(`section`, {
          className: n(
            `min-w-0 transition-opacity duration-150`,
            t ? `opacity-100` : `opacity-75`,
          ),
          children: [
            (0, S.jsxs)(`div`, {
              className: `flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5`,
              children: [
                (0, S.jsx)(`span`, {
                  className: `text-token-text-primary text-xs font-semibold`,
                  children: o,
                }),
                (0, S.jsxs)(`span`, {
                  className: `text-token-text-secondary flex min-w-0 basis-full flex-wrap gap-x-3 gap-y-0 text-xs`,
                  children: [
                    (0, S.jsxs)(`span`, {
                      className: `inline-flex items-center gap-1`,
                      children: [
                        (0, S.jsx)(`span`, {
                          "aria-hidden": `true`,
                          className: `inline-block h-2 w-2 rounded-full`,
                          style: { backgroundColor: D },
                        }),
                        (0, S.jsx)(`span`, {
                          children: r.formatMessage(C.biceps),
                        }),
                        ` · `,
                        s,
                      ],
                    }),
                    (0, S.jsxs)(`span`, {
                      className: `inline-flex items-center gap-1`,
                      children: [
                        (0, S.jsx)(`span`, {
                          "aria-hidden": `true`,
                          className: `inline-block h-2 w-2 rounded-full`,
                          style: { backgroundColor: O },
                        }),
                        (0, S.jsx)(`span`, {
                          children: r.formatMessage(C.triceps),
                        }),
                        ` · `,
                        c,
                      ],
                    }),
                  ],
                }),
              ],
            }),
            (0, S.jsxs)(`div`, {
              className: `relative mt-1`,
              children: [
                (0, S.jsxs)(`svg`, {
                  "aria-hidden": `true`,
                  className: `block h-[108px] w-full`,
                  viewBox: `0 12 360 126`,
                  preserveAspectRatio: `xMidYMid meet`,
                  children: [
                    (0, S.jsx)(k, { path: `M28 84 C67 83 112 82 177 83` }),
                    i
                      ? (0, S.jsxs)(S.Fragment, {
                          children: [
                            (0, S.jsx)(k, {
                              path: `M202 78 C216 60 234 38 257 19`,
                            }),
                            (0, S.jsx)(k, {
                              path: `M211 87 C225 69 243 48 266 28`,
                            }),
                          ],
                        })
                      : (0, S.jsxs)(S.Fragment, {
                          children: [
                            (0, S.jsx)(k, {
                              path: `M204 80 C245 79 301 79 338 80`,
                            }),
                            (0, S.jsx)(k, {
                              path: `M205 91 C250 94 301 95 339 92`,
                            }),
                          ],
                        }),
                    (0, S.jsx)(`circle`, {
                      cx: `190`,
                      cy: `84`,
                      r: `13`,
                      fill: E,
                      stroke: T,
                      strokeWidth: `4`,
                    }),
                    (0, S.jsx)(`path`, {
                      d: i
                        ? `M53 69 C76 39 131 39 175 68 C143 80 83 79 53 69 Z`
                        : `M39 66 C86 52 135 52 179 69 C139 78 78 77 39 66 Z`,
                      fill: D,
                      fillOpacity: i ? 0.82 : 0.35,
                      stroke: D,
                      strokeWidth: `2`,
                    }),
                    (0, S.jsx)(`path`, {
                      d: i
                        ? `M39 99 C82 87 135 87 179 101 C137 111 80 111 39 99 Z`
                        : `M54 101 C88 87 141 88 179 101 C145 131 83 127 54 101 Z`,
                      fill: O,
                      fillOpacity: i ? 0.35 : 0.82,
                      stroke: O,
                      strokeWidth: `2`,
                    }),
                    (0, S.jsx)(x, {
                      path: i
                        ? `M175 68 C190 63 204 56 218 47 C228 40 237 32 246 24`
                        : `M179 69 C188 70 196 73 204 78`,
                      color: D,
                      strokeWidth: 4,
                      opacity: i ? 1 : 0.48,
                    }),
                    (0, S.jsx)(x, {
                      path: i
                        ? `M179 101 C188 101 196 97 203 94`
                        : `M179 101 C197 102 214 103 238 101`,
                      color: O,
                      strokeWidth: 4,
                      opacity: i ? 0.48 : 1,
                    }),
                    (0, S.jsx)(x, {
                      path: i
                        ? `M226 45 C238 60 251 84 265 112`
                        : `M218 102 C231 105 248 110 265 116`,
                      color: l,
                      strokeWidth: 1.75,
                      opacity: 0.85,
                    }),
                    t
                      ? (0, S.jsx)(x, {
                          path: i
                            ? `M337 110 C328 65 304 38 276 29`
                            : `M267 25 C306 28 333 45 343 66`,
                          color: l,
                          strokeWidth: 3,
                          variant: `roundedArrowAccent`,
                          endTangent: i
                            ? { from: { x: 304, y: 38 }, to: { x: 276, y: 29 } }
                            : {
                                from: { x: 333, y: 45 },
                                to: { x: 343, y: 66 },
                              },
                          arrowHeadLength: 7,
                          arrowHeadHalfWidth: 5,
                        })
                      : null,
                  ],
                }),
                (0, S.jsx)(v, {
                  "aria-hidden": `true`,
                  bodyHeight: 18,
                  className: `absolute bottom-0 left-[74%] -translate-x-1/2`,
                  contentClassName: `text-token-text-secondary text-xs font-semibold`,
                  fill: E,
                  paddingX: 5,
                  pointerHeight: 4,
                  pointerSide: `top`,
                  children: r.formatMessage(C.tendon),
                }),
              ],
            }),
            (0, S.jsxs)(`div`, {
              className: `text-token-text-secondary mt-0.5 grid grid-cols-[1fr_auto_1fr] items-start gap-x-1 text-xs`,
              children: [
                (0, S.jsx)(`span`, {
                  className: `min-w-0 break-words`,
                  children: r.formatMessage(C.humerus),
                }),
                (0, S.jsx)(`span`, {
                  className: `text-center`,
                  children: r.formatMessage(C.elbow),
                }),
                (0, S.jsx)(`span`, {
                  className: `min-w-0 text-right break-words`,
                  children: r.formatMessage(C.forearm),
                }),
              ],
            }),
          ],
        });
      }),
      (j = ({ movement: e }) => {
        let t = e === `flexion`;
        return (0, S.jsxs)(`svg`, {
          "aria-hidden": `true`,
          className: `block h-full w-full`,
          viewBox: `0 0 210 120`,
          preserveAspectRatio: `xMidYMid meet`,
          children: [
            (0, S.jsx)(k, { path: `M18 72 C42 72 69 71 106 72` }),
            t
              ? (0, S.jsxs)(S.Fragment, {
                  children: [
                    (0, S.jsx)(k, { path: `M124 66 C139 51 152 34 169 18` }),
                    (0, S.jsx)(k, { path: `M132 77 C147 62 160 45 177 29` }),
                  ],
                })
              : (0, S.jsxs)(S.Fragment, {
                  children: [
                    (0, S.jsx)(k, { path: `M132 68 C153 68 177 68 196 68` }),
                    (0, S.jsx)(k, { path: `M132 82 C154 83 177 84 196 82` }),
                  ],
                }),
            (0, S.jsx)(`circle`, {
              cx: `118`,
              cy: `73`,
              r: `13`,
              fill: E,
              stroke: T,
              strokeWidth: `4`,
            }),
            (0, S.jsx)(`path`, {
              d: t
                ? `M28 57 C45 29 83 29 108 57 C83 67 48 67 28 57 Z`
                : `M22 56 C54 44 82 44 109 58 C78 67 45 67 22 56 Z`,
              fill: D,
              fillOpacity: t ? 0.9 : 0.38,
              stroke: D,
              strokeWidth: `2`,
            }),
            (0, S.jsx)(`path`, {
              d: t
                ? `M22 88 C51 78 84 79 108 92 C78 102 48 102 22 88 Z`
                : `M28 92 C54 77 91 78 109 93 C84 116 46 113 28 92 Z`,
              fill: O,
              fillOpacity: t ? 0.38 : 0.9,
              stroke: O,
              strokeWidth: `2`,
            }),
            (0, S.jsx)(x, {
              path: t
                ? `M108 57 C121 52 131 45 142 35`
                : `M109 93 C128 94 143 92 156 89`,
              color: t ? D : O,
              strokeWidth: 4,
            }),
            (0, S.jsx)(x, {
              path: t
                ? `M197 104 C187 87 182 71 180 57`
                : `M152 28 C172 28 185 36 191 47`,
              color: t ? D : O,
              strokeWidth: 3,
              variant: `roundedArrowAccent`,
              endTangent: t
                ? { from: { x: 182, y: 71 }, to: { x: 180, y: 57 } }
                : { from: { x: 185, y: 36 }, to: { x: 191, y: 47 } },
              arrowHeadLength: 7,
              arrowHeadHalfWidth: 5,
            }),
          ],
        });
      }),
      (M = ({ values: e, presentationMode: t }) => {
        let r = a(),
          i = w(e.movement);
        return t === `thumbnail`
          ? (0, S.jsx)(`div`, {
              role: `img`,
              "aria-label": r.formatMessage(
                i === `flexion` ? C.thumbnailFlexion : C.thumbnailExtension,
              ),
              className: `text-token-text-primary h-full w-full p-1`,
              children: (0, S.jsx)(j, { movement: i }),
            })
          : (0, S.jsx)(`div`, {
              role: `img`,
              "aria-label": r.formatMessage(
                i === `flexion`
                  ? C.visualizationFlexion
                  : C.visualizationExtension,
              ),
              className: n(
                `text-token-text-primary mx-auto w-full max-w-[760px] min-w-0`,
                `px-6 py-6`,
              ),
              "data-learning-block-wide-width": `full`,
              children: (0, S.jsxs)(`div`, {
                className: `grid gap-2 md:grid-cols-2 md:gap-6`,
                children: [
                  (0, S.jsx)(A, {
                    movement: `flexion`,
                    selected: i === `flexion`,
                  }),
                  (0, S.jsx)(A, {
                    movement: `extension`,
                    selected: i === `extension`,
                  }),
                ],
              }),
            });
      }),
      (N = ({ values: e, setValues: t }) => {
        let n = a(),
          i = w(e.movement),
          o = h([
            { value: 0, label: n.formatMessage(C.flexion) },
            { value: 1, label: n.formatMessage(C.extension) },
          ]),
          s = n.formatMessage(C.movement),
          l = (e) =>
            t({ movement: e }, c.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE);
        return (0, S.jsx)(f, {
          screenReaderContent: (0, S.jsx)(r, {
            id: `learningBlock.skeletonAndMuscleMovement.controlsDescription`,
            defaultMessage: `Choose elbow flexion or extension to compare which muscle contracts, which relaxes, and how the forearm moves.`,
          }),
          children: (0, S.jsx)(`div`, {
            onKeyDown: (e) => {
              if (
                ![`ArrowLeft`, `ArrowRight`, `ArrowUp`, `ArrowDown`].includes(
                  e.key,
                )
              )
                return;
              let t = e.currentTarget.querySelectorAll(`[role="radio"]`),
                n =
                  ((i === `flexion` ? 0 : 1) +
                    (e.key === `ArrowRight` || e.key === `ArrowDown` ? 1 : -1) +
                    t.length) %
                  t.length;
              (e.preventDefault(), l(n), t[n]?.focus());
            },
            children: (0, S.jsx)(_, {
              inputs: [
                {
                  min: 0,
                  max: 1,
                  step: 1,
                  value: i === `flexion` ? 0 : 1,
                  options: o,
                  ariaLabel: s,
                  ariaValueText: n.formatMessage(
                    i === `flexion` ? C.flexion : C.extension,
                  ),
                  onChange: l,
                },
              ],
            }),
          }),
        });
      }),
      (P = ({ values: e }) => {
        let t = a(),
          n = w(e.movement);
        return (0, S.jsx)(p, {
          children: (0, S.jsx)(d, {
            content: t.formatMessage(
              n === `flexion` ? C.flexionCaption : C.extensionCaption,
            ),
          }),
        });
      }));
  }))();
}
F();
export {
  P as SkeletonAndMuscleMovementCaption,
  N as SkeletonAndMuscleMovementControls,
  M as SkeletonAndMuscleMovementVisualization,
};
//# sourceMappingURL=visualization-8f94f68f266f.js.map
