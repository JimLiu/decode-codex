import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { n as a, t as o } from "./learning-block-time-loop-b6cb74cababb.js";
import { n as s, s as c } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as l,
  n as u,
  r as d,
  t as ee,
} from "./control-panel-8a714d48e044.js";
import { o as f, r as p } from "./input-selector-0899bf1ff342.js";
import { r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { n as g, t as _ } from "./learning-block-path-6cee608f096f.js";
import {
  a as v,
  c as y,
  i as b,
  l as x,
  n as S,
  o as te,
  r as C,
  s as w,
  t as T,
  u as E,
} from "./model-7f8b73e7da12.js";
var D, O;
function k() {
  return (k = e(() => {
    ((D = `_root_1w7dp_2`), (O = { root: D }));
  }))();
}
var A, j, M, N, P, F, I, L, R, z, B, V, H, U, W, G, K, q, J, Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    (c(),
      n(),
      l(),
      f(),
      m(),
      g(),
      a(),
      v(),
      k(),
      (A = i()),
      (j = 560),
      (M = 250),
      (N = `244 4 254 242`),
      (P = `var(--learning-block-color-primary)`),
      (F = `var(--learning-block-color-secondary)`),
      (I = `var(--learning-block-color-companion)`),
      (L = `var(--learning-block-accent-surface)`),
      (R = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (z = 5),
      (B = 0.05),
      (V = [0.08, 0.4, 0.72]),
      (H = [
        {
          from: { x: 536, y: 70 },
          control1: { x: 512, y: 67 },
          control2: { x: 489, y: 74 },
          to: { x: 467, y: 90 },
        },
        {
          from: { x: 467, y: 90 },
          control1: { x: 450, y: 104 },
          control2: { x: 431, y: 113 },
          to: { x: 409, y: 122 },
        },
        {
          from: { x: 409, y: 122 },
          control1: { x: 403, y: 151 },
          control2: { x: 411, y: 194 },
          to: { x: 409, y: 236 },
        },
      ]),
      (U = [
        {
          from: { x: 536, y: 70 },
          control1: { x: 512, y: 67 },
          control2: { x: 489, y: 74 },
          to: { x: 467, y: 90 },
        },
        {
          from: { x: 467, y: 90 },
          control1: { x: 437, y: 114 },
          control2: { x: 405, y: 119 },
          to: { x: 370, y: 123 },
        },
        {
          from: { x: 370, y: 123 },
          control1: { x: 368, y: 155 },
          control2: { x: 371, y: 197 },
          to: { x: 370, y: 236 },
        },
      ]),
      (W = (e) =>
        e
          .map(
            (e, t) =>
              `${t === 0 ? `M${e.from.x} ${e.from.y} ` : ``}C${e.control1.x} ${e.control1.y} ${e.control2.x} ${e.control2.y} ${e.to.x} ${e.to.y}`,
          )
          .join(` `)),
      (G = (e, t) => {
        let n = (((t % 1) + 1) % 1) * e.length,
          r = Math.min(Math.floor(n), e.length - 1),
          i = n - r,
          a = e[r],
          o = 1 - i,
          s = o * o,
          c = i * i;
        return {
          x:
            s * o * a.from.x +
            3 * s * i * a.control1.x +
            3 * o * c * a.control2.x +
            c * i * a.to.x,
          y:
            s * o * a.from.y +
            3 * s * i * a.control1.y +
            3 * o * c * a.control2.y +
            c * i * a.to.y,
        };
      }),
      (K = [
        ...Array.from({ length: 19 }, (e, t) => {
          let n = Math.PI + (Math.PI * t) / 18;
          return `M${370 + Math.cos(n) * 66} ${91 + Math.sin(n) * 64} L${370 + Math.cos(n) * 74} ${91 + Math.sin(n) * 72}`;
        }),
        ...Array.from({ length: 5 }, (e, t) => {
          let n = 104 + t * 21;
          return `M303 ${n} L294 ${n - 2} M437 ${n} L446 ${n - 2}`;
        }),
      ].join(` `)),
      (q = ({ children: e, color: t }) =>
        (0, A.jsxs)(`span`, {
          className: `text-token-text-secondary inline-flex min-w-0 items-center gap-1 text-xs`,
          children: [
            t
              ? (0, A.jsx)(`span`, {
                  "aria-hidden": !0,
                  className: `inline-block h-1.5 w-3 shrink-0 rounded-full`,
                  style: { backgroundColor: t },
                })
              : null,
            (0, A.jsx)(`span`, { className: `min-w-0`, children: e }),
          ],
        })),
      (J = ({ color: e, nutrient: t, point: n, transported: r }) =>
        t === `protein`
          ? (0, A.jsx)(`rect`, {
              x: n.x - 5.5,
              y: n.y - 3.5,
              width: 11,
              height: 7,
              rx: 3.5,
              fill: e,
              stroke: R,
              strokeWidth: 1.5,
              transform: `rotate(-18 ${n.x} ${n.y})`,
            })
          : t === `long-chain fat` && !r
            ? (0, A.jsxs)(`g`, {
                fill: e,
                stroke: R,
                strokeWidth: 1.25,
                children: [
                  (0, A.jsx)(`circle`, { cx: n.x - 3, cy: n.y, r: 3.2 }),
                  (0, A.jsx)(`circle`, { cx: n.x + 3, cy: n.y, r: 3.2 }),
                ],
              })
            : (0, A.jsx)(`circle`, {
                cx: n.x,
                cy: n.y,
                r: t === `long-chain fat` ? 5.5 : 4.5,
                fill: e,
                stroke: R,
                strokeWidth: 1.5,
              })),
      (Y = ({ isThumbnail: e, nutrient: t, progress: n }) => {
        let r = b(t) === `lymph`,
          i = r ? U : H,
          a = r ? I : P,
          o = r ? 0.16 : 0.95,
          s = r ? 0.95 : 0.18,
          c = i[i.length - 1];
        return (0, A.jsxs)(`svg`, {
          "aria-hidden": !0,
          viewBox: e ? N : `0 0 ${j} ${M}`,
          className: `block h-full w-full`,
          preserveAspectRatio: `xMidYMid meet`,
          children: [
            e
              ? null
              : (0, A.jsxs)(A.Fragment, {
                  children: [
                    (0, A.jsx)(`path`, {
                      d: `M20 203 C52 199 69 187 96 188 C128 190 148 176 177 177 C195 178 209 170 222 161 L225 195 C206 208 189 210 169 210 C139 210 124 222 94 220 C65 216 48 227 24 229 Z`,
                      fill: L,
                      stroke: F,
                      strokeWidth: 2.5,
                    }),
                    (0, A.jsx)(`path`, {
                      d: `M34 201 C38 194 36 181 43 177 C50 173 55 179 53 188 C52 193 54 196 57 198 M72 194 C75 186 71 172 79 168 C87 165 92 171 90 181 C88 186 91 190 94 192 M111 188 C115 180 111 166 119 162 C128 159 134 166 131 176 C129 181 133 186 136 188 M151 179 C156 171 152 158 160 154 C169 150 175 158 172 168 C170 173 174 176 178 178 M186 174 C190 165 187 151 196 147 C206 143 211 152 208 162 C206 168 209 170 212 171`,
                      fill: L,
                      stroke: F,
                      strokeLinecap: `round`,
                      strokeLinejoin: `round`,
                      strokeWidth: 2.5,
                    }),
                    (0, A.jsx)(_, {
                      path: `M30 215 C55 212 70 202 96 203 C123 205 144 193 171 193 C190 193 207 187 221 178`,
                      color: F,
                      strokeWidth: 2,
                      opacity: 0.6,
                      variant: `solidAccent`,
                    }),
                    (0, A.jsx)(_, {
                      path: `M213 146 C228 131 238 113 251 101`,
                      endTangent: {
                        from: { x: 238, y: 113 },
                        to: { x: 251, y: 101 },
                      },
                      color: F,
                      strokeWidth: 2.5,
                      dashArray: `5 5`,
                      variant: `roundedArrowAccent`,
                    }),
                  ],
                }),
            (0, A.jsx)(`path`, {
              d: `M263 241 L263 186 C264 163 282 148 295 143 C299 113 298 91 302 72 C308 33 333 11 370 10 C407 11 432 33 438 72 C442 91 441 113 445 143 C458 148 476 163 477 186 L477 241 Z`,
              fill: L,
              stroke: F,
              strokeWidth: e ? 5 : 3,
            }),
            (0, A.jsx)(`path`, {
              d: `M282 234 L282 186 C282 173 292 162 310 157 C316 125 314 101 318 78 C324 46 344 29 370 28 C396 29 416 46 422 78 C426 101 424 125 430 157 C448 162 458 173 458 186 L458 234 Z`,
              fill: R,
            }),
            (0, A.jsx)(_, {
              path: K,
              color: F,
              strokeWidth: e ? 3 : 1.8,
              variant: `solidAccent`,
            }),
            (0, A.jsx)(_, {
              path: `M329 236 C328 204 330 176 326 150 C321 118 330 87 342 66 C351 49 367 49 376 68 C386 89 391 116 388 145 C385 177 391 204 389 236 M411 236 C413 200 410 173 414 145 C418 116 408 87 398 69`,
              color: P,
              strokeWidth: e ? 8 : 5,
              opacity: o,
              variant: `solidAccent`,
            }),
            (0, A.jsx)(_, {
              path: `M329 195 C351 186 367 207 390 193 M326 161 C349 150 367 173 389 159 M325 125 C348 114 368 139 390 123 M330 91 C350 82 368 103 386 91 M390 192 C399 188 406 183 413 177 M389 157 C399 151 406 148 414 143 M390 121 C397 116 402 111 407 105`,
              color: P,
              strokeWidth: e ? 4 : 3,
              opacity: o,
              variant: `solidAccent`,
            }),
            (0, A.jsx)(_, {
              path: `M370 235 C368 205 370 178 369 149 C368 122 370 96 369 71`,
              color: I,
              strokeWidth: e ? 13 : 9,
              opacity: s,
              variant: `solidAccent`,
            }),
            (0, A.jsx)(_, {
              path: `M263 241 L477 241`,
              color: F,
              strokeWidth: e ? 4 : 2,
              opacity: 0.7,
              variant: `solidAccent`,
            }),
            (0, A.jsx)(_, {
              path: W(i),
              endTangent: { from: c.control2, to: c.to },
              color: a,
              strokeWidth: e ? 8 : 5,
              opacity: 0.98,
              variant: `roundedArrowAccent`,
            }),
            V.map((e) => {
              let r = ((n ?? 0.2) + e) % 1;
              return (0, A.jsx)(
                J,
                {
                  color: a,
                  nutrient: t,
                  point: G(i, r),
                  transported: r >= 0.66,
                },
                e,
              );
            }),
          ],
        });
      }),
      (X = ({ values: e }) => {
        let t = r(),
          { nutrient: n } = E(e);
        return (0, A.jsx)(ee, {
          reserveLines: 2,
          children: (0, A.jsx)(u, { children: C(t, n) }),
        });
      }),
      (Z = ({ values: e, setValues: n }) => {
        let i = r(),
          { nutrient: a } = E(e),
          o = p(x(i));
        return (0, A.jsx)(d, {
          screenReaderContent: (0, A.jsx)(t, {
            id: `learningBlock.digestiveTractAbsorption.controls.description`,
            defaultMessage: `Select a nutrient to trace its digested form from the intestinal lumen across a villus into blood or lymph.`,
          }),
          children: (0, A.jsx)(h, {
            inputs: [
              {
                min: T.min,
                max: T.max,
                step: T.step,
                value: y(a),
                options: o,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.digestiveTractAbsorption.control.aria`,
                  defaultMessage: `Nutrient to trace`,
                }),
                onChange: (e) =>
                  n(
                    { nutrient: w(e) },
                    s.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (Q = ({ values: e, presentationMode: n = `standard` }) => {
        let i = r(),
          { nutrient: a } = E(e),
          s = n === `thumbnail`,
          c = b(a) === `lymph`,
          l = S(i, a);
        return s
          ? (0, A.jsx)(`div`, {
              className: `h-full w-full`,
              role: `img`,
              "aria-label": l,
              children: (0, A.jsx)(Y, {
                isThumbnail: !0,
                nutrient: a,
                progress: null,
              }),
            })
          : (0, A.jsx)(o, {
              durationSeconds: z,
              timeStepSeconds: B,
              ariaLabel: i.formatMessage({
                id: `learningBlock.digestiveTractAbsorption.animation.aria`,
                defaultMessage: `Animated nutrient absorption route`,
              }),
              children: ({ progress: e }) =>
                (0, A.jsx)(`div`, {
                  className: `${O.root} text-token-text-primary flex h-full min-h-0 w-full items-center justify-center px-6 pb-6`,
                  role: `img`,
                  "aria-label": l,
                  children: (0, A.jsxs)(`div`, {
                    className: `flex w-full max-w-[480px] flex-col gap-0.5`,
                    children: [
                      (0, A.jsxs)(`div`, {
                        className: `flex min-h-6 flex-wrap items-center justify-center gap-x-5 gap-y-0.5 pe-10 sm:justify-between`,
                        children: [
                          (0, A.jsx)(`span`, {
                            className: `text-xs font-semibold`,
                            children: (0, A.jsx)(t, {
                              id: `learningBlock.digestiveTractAbsorption.label.lumen`,
                              defaultMessage: `Intestinal lumen`,
                            }),
                          }),
                          (0, A.jsx)(q, {
                            color: c ? I : P,
                            children: (0, A.jsx)(`span`, {
                              className: `text-token-text-primary font-semibold`,
                              children: te(i, a),
                            }),
                          }),
                        ],
                      }),
                      (0, A.jsx)(`div`, {
                        className: `w-full`,
                        style: { aspectRatio: `${j} / ${M}` },
                        children: (0, A.jsx)(Y, {
                          isThumbnail: !1,
                          nutrient: a,
                          progress: e,
                        }),
                      }),
                      (0, A.jsx)(`div`, {
                        className: `text-token-text-secondary min-h-4 pe-10 text-center text-xs`,
                        children: (0, A.jsx)(t, {
                          id: `learningBlock.digestiveTractAbsorption.label.surfaceHierarchy`,
                          defaultMessage: `Circular folds → villi → microvilli · more surface area`,
                        }),
                      }),
                      (0, A.jsxs)(`div`, {
                        className: `flex min-h-4 flex-wrap items-center justify-center gap-x-3 gap-y-0.5 pe-10`,
                        children: [
                          (0, A.jsx)(q, {
                            children: (0, A.jsx)(t, {
                              id: `learningBlock.digestiveTractAbsorption.label.epithelium`,
                              defaultMessage: `Epithelium`,
                            }),
                          }),
                          (0, A.jsx)(q, {
                            color: P,
                            children: (0, A.jsx)(t, {
                              id: `learningBlock.digestiveTractAbsorption.label.capillary`,
                              defaultMessage: `Blood capillaries`,
                            }),
                          }),
                          (0, A.jsx)(q, {
                            color: I,
                            children: (0, A.jsx)(t, {
                              id: `learningBlock.digestiveTractAbsorption.label.lacteal`,
                              defaultMessage: `Lacteal (lymph)`,
                            }),
                          }),
                          (0, A.jsx)(q, {
                            children: (0, A.jsx)(t, {
                              id: `learningBlock.digestiveTractAbsorption.label.body`,
                              defaultMessage: `Body side`,
                            }),
                          }),
                        ],
                      }),
                    ],
                  }),
                }),
            });
      }));
  }))();
}
$();
export {
  X as DigestiveTractAbsorptionCaption,
  Z as DigestiveTractAbsorptionControls,
  Q as DigestiveTractAbsorptionVisualization,
};
//# sourceMappingURL=visualization-fd43ef57fe40.js.map
