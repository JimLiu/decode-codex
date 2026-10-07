import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  cfn as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { n as o, t as s } from "./learning-block-time-loop-b6cb74cababb.js";
import { n as c, s as l } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as ee,
  n as te,
  r as u,
  t as ne,
} from "./control-panel-8a714d48e044.js";
import { n as re, t as d } from "./learning-block-katex-c3eca68090f3.js";
import { r as ie, t as ae } from "./input-selector-group-55b516b8b3e2.js";
import {
  o as f,
  u as oe,
} from "./learning-block-pointer-label-ef1d0378e54b.js";
import { n as se, t as ce } from "./learning-block-path-6cee608f096f.js";
import {
  n as p,
  t as le,
} from "./use-learning-block-wide-layout-e19667543b03.js";
import {
  a as ue,
  c as m,
  i as de,
  n as h,
  o as g,
  r as fe,
  s as pe,
  t as _,
} from "./model-4ade1fb3e1f8.js";
var v,
  y,
  b,
  x,
  S,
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
  Q;
function $() {
  return ($ = e(() => {
    (l(),
      (v = i()),
      n(),
      le(),
      ee(),
      ie(),
      re(),
      oe(),
      se(),
      o(),
      pe(),
      (y = a()),
      (b = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (x = `var(--learning-block-accent)`),
      (S = `var(--text-tertiary)`),
      (C = 8),
      (w = 0.06),
      (T = (e, t, n, r) => ({ from: e, control1: t, control2: n, to: r })),
      (E = (e, t) =>
        T(
          e,
          { x: e.x + (t.x - e.x) / 3, y: e.y + (t.y - e.y) / 3 },
          { x: e.x + (2 * (t.x - e.x)) / 3, y: e.y + (2 * (t.y - e.y)) / 3 },
          t,
        )),
      (D = [
        T(
          { x: 274, y: 62 },
          { x: 124, y: 48 },
          { x: 66, y: 117 },
          { x: 78, y: 221 },
        ),
        T(
          { x: 78, y: 221 },
          { x: 84, y: 283 },
          { x: 126, y: 314 },
          { x: 178, y: 337 },
        ),
      ]),
      (O = [
        T(
          { x: 187, y: 321 },
          { x: 181, y: 274 },
          { x: 188, y: 220 },
          { x: 215, y: 177 },
        ),
      ]),
      (k = [
        T(
          { x: 454, y: 321 },
          { x: 465, y: 262 },
          { x: 450, y: 211 },
          { x: 418, y: 196 },
        ),
        T(
          { x: 418, y: 196 },
          { x: 354, y: 185 },
          { x: 280, y: 192 },
          { x: 229, y: 176 },
        ),
      ]),
      (A = [
        T(
          { x: 238, y: 143 },
          { x: 296, y: 125 },
          { x: 362, y: 126 },
          { x: 399, y: 144 },
        ),
      ]),
      (j = [
        T(
          { x: 220, y: 182 },
          { x: 245, y: 203 },
          { x: 268, y: 223 },
          { x: 297, y: 242 },
        ),
      ]),
      (M = [
        T(
          { x: 413, y: 181 },
          { x: 393, y: 205 },
          { x: 367, y: 223 },
          { x: 342, y: 242 },
        ),
      ]),
      (N = [
        T(
          { x: 299, y: 273 },
          { x: 266, y: 303 },
          { x: 228, y: 321 },
          { x: 198, y: 338 },
        ),
      ]),
      (P = [E({ x: 209, y: 346 }, { x: 295, y: 346 })]),
      (F = [E({ x: 345, y: 346 }, { x: 431, y: 346 })]),
      (I = [
        T(
          { x: 462, y: 337 },
          { x: 527, y: 307 },
          { x: 569, y: 265 },
          { x: 565, y: 213 },
        ),
        T(
          { x: 565, y: 213 },
          { x: 563, y: 112 },
          { x: 506, y: 49 },
          { x: 366, y: 62 },
        ),
      ]),
      (L = {
        fixation: [D],
        "assimilation and food web": [O, k, A],
        ammonification: [j, M, N],
        nitrification: [P, F],
        denitrification: [I],
      }),
      (R = {
        fixation: [D],
        "assimilation and food web": [
          [...O, ...A],
          [...k, ...A],
        ],
        ammonification: [
          [...j, ...N],
          [...M, ...N],
        ],
        nitrification: [[...P, ...F]],
        denitrification: [I],
      }),
      (z = Object.keys(L)),
      (B = (e) =>
        e
          .map(
            ({ from: e, control1: t, control2: n, to: r }, i) =>
              `${i === 0 ? `M${e.x} ${e.y} ` : ``}C${t.x} ${t.y} ${n.x} ${n.y} ${r.x} ${r.y}`,
          )
          .join(` `)),
      (V = (e, t) => {
        let n = 1 - t;
        return {
          x:
            n ** 3 * e.from.x +
            3 * n ** 2 * t * e.control1.x +
            3 * n * t ** 2 * e.control2.x +
            t ** 3 * e.to.x,
          y:
            n ** 3 * e.from.y +
            3 * n ** 2 * t * e.control1.y +
            3 * n * t ** 2 * e.control2.y +
            t ** 3 * e.to.y,
        };
      }),
      (H = (e, t) => {
        let n = Math.min(Math.max(t, 0), 0.999999) * e.length,
          r = Math.floor(n);
        return V(e[r] ?? e[0], n - r);
      }),
      (U = (e, t) => e === `whole cycle` || e === t),
      (W = ({ focus: e, route: t }) => {
        let n = U(e, t);
        return (0, y.jsx)(`g`, {
          opacity: n ? 1 : 0.62,
          style: { transition: `opacity 180ms ease` },
          children: L[t].map((e, r) => {
            let i = e[e.length - 1];
            return (0, y.jsx)(
              ce,
              {
                path: B(e),
                endTangent: { from: i.control2, to: i.to },
                variant: `roundedArrowAccent`,
                color: n ? x : S,
                strokeWidth: n ? 3.5 : 2.5,
              },
              `${t}-${r}`,
            );
          }),
        });
      }),
      (G = ({ focus: e, progress: t }) =>
        (0, y.jsx)(y.Fragment, {
          children: z
            .filter((t) => U(e, t))
            .flatMap((e) =>
              R[e].map((n, r) => {
                let i = H(n, (t + r * 0.18) % 1);
                return (0, y.jsxs)(
                  `g`,
                  {
                    transform: `translate(${i.x} ${i.y})`,
                    children: [
                      (0, y.jsx)(`circle`, { r: `6`, fill: b }),
                      (0, y.jsx)(`circle`, { r: `4`, fill: x }),
                    ],
                  },
                  `${e}-${r}`,
                );
              }),
            ),
        })),
      (K = ({
        children: e,
        focused: t,
        left: n,
        pointerSide: r,
        subtitle: i,
        top: a,
      }) =>
        (0, y.jsx)(f, {
          "aria-hidden": !0,
          className: `pointer-events-none absolute -translate-x-1/2 -translate-y-1/2`,
          contentClassName: t
            ? `text-token-text-primary`
            : `text-token-text-secondary`,
          fill: b,
          stroke: t ? x : `var(--border-light)`,
          strokeWidth: 1,
          pointerSide: r,
          bodyHeight: i ? 38 : 24,
          paddingX: 8,
          style: { left: n, opacity: t ? 1 : 0.86, top: a },
          children: (0, y.jsxs)(`span`, {
            className: `flex flex-col items-center text-xs`,
            children: [
              (0, y.jsx)(`span`, { className: `font-semibold`, children: e }),
              i
                ? (0, y.jsx)(`span`, {
                    className: `text-token-text-secondary`,
                    children: i,
                  })
                : null,
            ],
          }),
        })),
      (q = ({ children: e, focused: t, left: n, top: r }) =>
        (0, y.jsx)(f, {
          "aria-hidden": !0,
          className: `pointer-events-none absolute -translate-x-1/2 -translate-y-1/2`,
          contentClassName: t
            ? `text-token-text-primary text-xs`
            : `text-token-text-secondary text-xs`,
          fill: b,
          stroke: t
            ? `var(--learning-block-color-third)`
            : `var(--border-light)`,
          strokeWidth: 1,
          pointerHeight: 0,
          pointerSide: `bottom`,
          bodyHeight: 22,
          paddingX: 7,
          style: { left: n, opacity: t ? 1 : 0.84, top: r },
          children: e,
        })),
      (J = ({ values: e }) => {
        "use forget";
        let t = r(),
          { focus_process: n } = m(e);
        return (0, y.jsx)(ne, {
          children: (0, y.jsx)(te, { children: fe(t, n) }),
        });
      }),
      (Y = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = m(e);
        return (0, y.jsx)(u, {
          screenReaderContent: (0, y.jsx)(t, {
            id: `learningBlock.nitrogenCycle.controlsDescription`,
            defaultMessage: `Choose a nitrogen-cycle process to trace.`,
          }),
          children: (0, y.jsx)(ae, {
            inputs: [
              {
                ariaLabel: i.formatMessage({
                  id: `learningBlock.nitrogenCycle.selectorAriaLabel`,
                  defaultMessage: `Nitrogen-cycle process`,
                }),
                min: _.min,
                max: _.max,
                step: _.step,
                value: ue(a.focus_process),
                options: [
                  { value: 0, label: g(i, `whole cycle`) },
                  { value: 1, label: g(i, `fixation`) },
                  {
                    value: 2,
                    label: i.formatMessage({
                      id: `learningBlock.nitrogenCycle.control.assimilationCompact`,
                      defaultMessage: `Assimilation`,
                    }),
                    ariaLabel: g(i, `assimilation and food web`),
                  },
                  { value: 3, label: g(i, `ammonification`) },
                  { value: 4, label: g(i, `nitrification`) },
                  { value: 5, label: g(i, `denitrification`) },
                ],
                onChange: (e) => {
                  (0, v.startTransition)(() => {
                    n(
                      m({ focus_process: de(e) }),
                      c.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    );
                  });
                },
              },
            ],
          }),
        });
      }),
      (X = ({ focus: e, progress: n, wide: r }) => {
        let i = (t) => U(e, t);
        return (0, y.jsx)(`div`, {
          className: `flex h-full items-center justify-center px-6 pb-3`,
          style: r
            ? { transform: `translateX(-25%)`, width: `200%` }
            : { width: `100%` },
          children: (0, y.jsxs)(`div`, {
            className: `relative w-full max-w-[540px]`,
            style: { aspectRatio: `640 / 410` },
            children: [
              (0, y.jsxs)(`svg`, {
                viewBox: `0 0 640 410`,
                width: `100%`,
                height: `100%`,
                preserveAspectRatio: `xMidYMid meet`,
                "aria-hidden": !0,
                className: `absolute inset-0`,
                children: [
                  (0, y.jsx)(`path`, {
                    d: `M20 191 C104 185 164 194 242 190 C337 184 462 196 620 190 L620 408 L20 408 Z`,
                    fill: `var(--learning-block-accent-surface, var(--bg-secondary))`,
                    opacity: `0.48`,
                  }),
                  (0, y.jsx)(`path`, {
                    d: `M20 191 C104 185 164 194 242 190 C337 184 462 196 620 190`,
                    fill: `none`,
                    stroke: `var(--border-light)`,
                    strokeWidth: `2`,
                  }),
                  z.map((t) => (0, y.jsx)(W, { focus: e, route: t }, t)),
                  (0, y.jsxs)(`g`, {
                    opacity: i(`assimilation and food web`) ? 1 : 0.82,
                    children: [
                      (0, y.jsx)(`path`, {
                        d: `M213 189 L213 136 M214 163 C189 154 187 141 190 128 C205 131 214 142 214 154 M215 149 C235 142 240 127 238 117 C224 120 215 132 215 141`,
                        fill: `none`,
                        stroke: `var(--learning-block-color-secondary)`,
                        strokeWidth: `5`,
                        strokeLinecap: `round`,
                      }),
                      (0, y.jsx)(`path`, {
                        d: `M205 189 C205 199 201 207 194 213 M214 189 C216 205 215 217 215 226 M223 189 C224 202 228 210 235 216`,
                        fill: `none`,
                        stroke: `var(--learning-block-color-secondary)`,
                        strokeWidth: `2.5`,
                        strokeLinecap: `round`,
                      }),
                      (0, y.jsx)(`circle`, {
                        cx: `198`,
                        cy: `211`,
                        r: `3.5`,
                        fill: `var(--learning-block-color-third)`,
                      }),
                      (0, y.jsx)(`circle`, {
                        cx: `231`,
                        cy: `215`,
                        r: `3.5`,
                        fill: `var(--learning-block-color-third)`,
                      }),
                    ],
                  }),
                  (0, y.jsxs)(`g`, {
                    fill: `var(--learning-block-color-companion)`,
                    opacity:
                      i(`assimilation and food web`) || i(`ammonification`)
                        ? 1
                        : 0.82,
                    children: [
                      (0, y.jsx)(`ellipse`, {
                        cx: `428`,
                        cy: `158`,
                        rx: `28`,
                        ry: `15`,
                      }),
                      (0, y.jsx)(`circle`, { cx: `452`, cy: `148`, r: `12` }),
                      (0, y.jsx)(`path`, {
                        d: `M449 139 L451 124 L458 139 M441 141 L438 127 L447 137 M408 169 L405 187 L412 187 L418 173 M438 170 L440 187 L447 187 L443 167 M401 153 C386 144 386 132 393 126`,
                      }),
                    ],
                  }),
                  (0, y.jsxs)(`g`, {
                    opacity: i(`ammonification`) ? 1 : 0.84,
                    children: [
                      (0, y.jsx)(`path`, {
                        d: `M306 274 L307 259 M324 275 L324 261 M340 274 L338 258`,
                        stroke: `var(--learning-block-color-fourth)`,
                        strokeWidth: `3.5`,
                        strokeLinecap: `round`,
                      }),
                      (0, y.jsx)(`path`, {
                        d: `M295 261 Q307 247 318 261 Z M316 264 Q325 251 333 264 Z M331 261 Q340 248 349 261 Z`,
                        fill: `var(--learning-block-color-fourth)`,
                      }),
                    ],
                  }),
                  [126, 147, 166].map((e, t) =>
                    (0, y.jsx)(
                      `ellipse`,
                      {
                        cx: e,
                        cy: 221 + (t % 2) * 10,
                        rx: `7`,
                        ry: `3.5`,
                        fill: `var(--learning-block-color-third)`,
                        opacity: i(`fixation`) ? 1 : 0.76,
                        transform: `rotate(${t % 2 == 0 ? -22 : 18} ${e} ${221 + (t % 2) * 10})`,
                      },
                      `fix-${e}`,
                    ),
                  ),
                  [283, 305, 338, 360].map((e, t) =>
                    (0, y.jsx)(
                      `ellipse`,
                      {
                        cx: e,
                        cy: 376 + (t % 2) * 9,
                        rx: `7`,
                        ry: `3.5`,
                        fill: `var(--learning-block-color-third)`,
                        opacity: i(`nitrification`) ? 1 : 0.76,
                        transform: `rotate(${t % 2 == 0 ? -22 : 18} ${e} ${376 + (t % 2) * 9})`,
                      },
                      `nit-${e}`,
                    ),
                  ),
                  [476, 497, 518].map((e, t) =>
                    (0, y.jsx)(
                      `ellipse`,
                      {
                        cx: e,
                        cy: 221 + (t % 2) * 10,
                        rx: `7`,
                        ry: `3.5`,
                        fill: `var(--learning-block-color-third)`,
                        opacity: i(`denitrification`) ? 1 : 0.76,
                        transform: `rotate(${t % 2 == 0 ? -22 : 18} ${e} ${221 + (t % 2) * 10})`,
                      },
                      `denit-${e}`,
                    ),
                  ),
                  (0, y.jsx)(G, { focus: e, progress: n }),
                ],
              }),
              (0, y.jsx)(K, {
                left: `50%`,
                top: `8%`,
                pointerSide: `bottom`,
                focused: i(`fixation`) || i(`denitrification`),
                children: (0, y.jsx)(t, {
                  id: `learningBlock.nitrogenCycle.atmosphere`,
                  defaultMessage: `Atmospheric N₂`,
                }),
              }),
              (0, y.jsx)(K, {
                left: `33.5%`,
                top: `23%`,
                pointerSide: `bottom`,
                focused: i(`assimilation and food web`) || i(`ammonification`),
                subtitle: (0, y.jsx)(t, {
                  id: `learningBlock.nitrogenCycle.organicN`,
                  defaultMessage: `organic N`,
                }),
                children: (0, y.jsx)(t, {
                  id: `learningBlock.nitrogenCycle.plants`,
                  defaultMessage: `Plants`,
                }),
              }),
              (0, y.jsx)(K, {
                left: `67%`,
                top: `23%`,
                pointerSide: `bottom`,
                focused: i(`assimilation and food web`) || i(`ammonification`),
                subtitle: (0, y.jsx)(t, {
                  id: `learningBlock.nitrogenCycle.animalOrganicN`,
                  defaultMessage: `organic N`,
                }),
                children: (0, y.jsx)(t, {
                  id: `learningBlock.nitrogenCycle.animals`,
                  defaultMessage: `Animals`,
                }),
              }),
              (0, y.jsx)(K, {
                left: `50%`,
                top: `57%`,
                pointerSide: `bottom`,
                focused: i(`ammonification`),
                children: (0, y.jsx)(t, {
                  id: `learningBlock.nitrogenCycle.waste`,
                  defaultMessage: `Waste & remains`,
                }),
              }),
              i(`fixation`)
                ? (0, y.jsx)(q, {
                    left: `23%`,
                    top: `68%`,
                    focused: !0,
                    children: (0, y.jsx)(t, {
                      id: `learningBlock.nitrogenCycle.fixers`,
                      defaultMessage: `N-fixers`,
                    }),
                  })
                : null,
              i(`denitrification`)
                ? (0, y.jsx)(q, {
                    left: `77%`,
                    top: `68%`,
                    focused: !0,
                    children: (0, y.jsx)(t, {
                      id: `learningBlock.nitrogenCycle.denitrifiers`,
                      defaultMessage: `Denitrifiers`,
                    }),
                  })
                : null,
              i(`nitrification`)
                ? (0, y.jsx)(q, {
                    left: `50%`,
                    top: `94%`,
                    focused: !0,
                    children: (0, y.jsx)(t, {
                      id: `learningBlock.nitrogenCycle.nitrifiers`,
                      defaultMessage: `Nitrifiers`,
                    }),
                  })
                : null,
              e === `ammonification`
                ? (0, y.jsx)(q, {
                    left: `50%`,
                    top: `72%`,
                    focused: !0,
                    children: (0, y.jsx)(t, {
                      id: `learningBlock.nitrogenCycle.decomposers`,
                      defaultMessage: `Decomposers`,
                    }),
                  })
                : null,
              (0, y.jsx)(K, {
                left: `29%`,
                top: `84.5%`,
                pointerSide: `top`,
                focused:
                  i(`fixation`) ||
                  i(`assimilation and food web`) ||
                  i(`ammonification`) ||
                  i(`nitrification`),
                children: (0, y.jsx)(d, { latex: `\\mathrm{NH}_4^+` }),
              }),
              (0, y.jsx)(K, {
                left: `50%`,
                top: `84.5%`,
                pointerSide: `top`,
                focused: i(`nitrification`),
                children: (0, y.jsx)(d, { latex: `\\mathrm{NO}_2^-` }),
              }),
              (0, y.jsx)(K, {
                left: `71%`,
                top: `84.5%`,
                pointerSide: `top`,
                focused:
                  i(`assimilation and food web`) ||
                  i(`nitrification`) ||
                  i(`denitrification`),
                children: (0, y.jsx)(d, { latex: `\\mathrm{NO}_3^-` }),
              }),
            ],
          }),
        });
      }),
      (Z = ({ focus: e }) => {
        let t = (t) => U(e, t);
        return (0, y.jsxs)(`svg`, {
          viewBox: `0 0 120 90`,
          width: `100%`,
          height: `100%`,
          preserveAspectRatio: `xMidYMid meet`,
          role: `img`,
          "aria-label": h(r(), e),
          children: [
            (0, y.jsx)(`path`, {
              d: `M4 45 Q31 42 58 45 T116 45 L116 88 L4 88 Z`,
              fill: `var(--learning-block-accent-surface, var(--bg-secondary))`,
              opacity: `0.72`,
            }),
            (0, y.jsx)(`path`, {
              d: `M51 13 C21 12 11 25 14 49 C16 64 25 71 37 75`,
              fill: `none`,
              stroke: t(`fixation`) ? x : S,
              strokeWidth: t(`fixation`) ? 3.4 : 2.4,
              strokeLinecap: `round`,
            }),
            (0, y.jsx)(`path`, {
              d: `M81 75 C99 69 109 59 106 42 C103 21 93 12 68 13`,
              fill: `none`,
              stroke: t(`denitrification`) ? x : S,
              strokeWidth: t(`denitrification`) ? 3.4 : 2.4,
              strokeLinecap: `round`,
            }),
            (0, y.jsx)(`path`, {
              d: `M39 74 L53 74 M68 74 L81 74`,
              fill: `none`,
              stroke: t(`nitrification`) ? x : S,
              strokeWidth: t(`nitrification`) ? 3.4 : 2.4,
              strokeLinecap: `round`,
            }),
            (0, y.jsx)(`path`, {
              d: `M37 68 C38 56 41 50 44 43 M81 68 C80 53 67 46 48 42 M48 36 C57 31 68 31 77 37`,
              fill: `none`,
              stroke: t(`assimilation and food web`) ? x : S,
              strokeWidth: t(`assimilation and food web`) ? 3.4 : 2.4,
              strokeLinecap: `round`,
            }),
            (0, y.jsx)(`path`, {
              d: `M44 44 L57 56 M78 43 L66 56 M57 63 L41 72`,
              fill: `none`,
              stroke: t(`ammonification`) ? x : S,
              strokeWidth: t(`ammonification`) ? 3.4 : 2.4,
              strokeLinecap: `round`,
            }),
            (0, y.jsx)(`circle`, {
              cx: `60`,
              cy: `13`,
              r: `5`,
              fill: b,
              stroke: x,
              strokeWidth: `2`,
            }),
            (0, y.jsx)(`circle`, {
              cx: `37`,
              cy: `74`,
              r: `4`,
              fill: b,
              stroke: x,
              strokeWidth: `1.8`,
            }),
            (0, y.jsx)(`circle`, {
              cx: `60`,
              cy: `74`,
              r: `4`,
              fill: b,
              stroke: x,
              strokeWidth: `1.8`,
            }),
            (0, y.jsx)(`circle`, {
              cx: `83`,
              cy: `74`,
              r: `4`,
              fill: b,
              stroke: x,
              strokeWidth: `1.8`,
            }),
            (0, y.jsx)(`path`, {
              d: `M44 46 L44 29 M44 36 C38 34 38 30 39 26 M44 32 C50 29 50 25 50 23`,
              fill: `none`,
              stroke: `var(--learning-block-color-secondary)`,
              strokeWidth: `3`,
              strokeLinecap: `round`,
            }),
            (0, y.jsx)(`ellipse`, {
              cx: `81`,
              cy: `38`,
              rx: `8`,
              ry: `5`,
              fill: `var(--learning-block-color-companion)`,
            }),
            (0, y.jsx)(`circle`, {
              cx: `88`,
              cy: `35`,
              r: `3.5`,
              fill: `var(--learning-block-color-companion)`,
            }),
            (0, y.jsx)(`path`, {
              d: `M53 57 Q57 52 61 57 Z M61 59 Q66 53 70 59 Z`,
              fill: `var(--learning-block-color-fourth)`,
            }),
          ],
        });
      }),
      (Q = ({ values: e, presentationMode: t = `standard` }) => {
        "use forget";
        let n = r(),
          { isWideLayout: i, visualizationRef: a } = p({
            disabled: t === `thumbnail`,
            minWidth: 640,
          }),
          { focus_process: o } = m(e);
        return t === `thumbnail`
          ? (0, y.jsx)(`div`, {
              className: `flex h-full w-full items-center justify-center p-1`,
              children: (0, y.jsx)(Z, { focus: o }),
            })
          : (0, y.jsx)(`div`, {
              ref: a,
              className: `text-token-text-primary @container relative w-full`,
              style: { height: i ? `330px` : `250px` },
              role: `img`,
              "aria-label": h(n, o),
              children: (0, y.jsx)(s, {
                durationSeconds: C,
                timeStepSeconds: w,
                ariaLabel: n.formatMessage({
                  id: `learningBlock.nitrogenCycle.animationAriaLabel`,
                  defaultMessage: `Animated nitrogen-cycle flow`,
                }),
                children: ({ progress: e }) =>
                  (0, y.jsx)(X, { focus: o, progress: e, wide: i }),
              }),
            });
      }));
  }))();
}
$();
export {
  J as NitrogenCycleCaption,
  Y as NitrogenCycleControls,
  Q as NitrogenCycleVisualization,
};
//# sourceMappingURL=visualization-d8a58039d256.js.map
