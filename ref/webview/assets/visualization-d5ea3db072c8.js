import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  cfn as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { n as o, t as ee } from "./learning-block-time-loop-b6cb74cababb.js";
import { n as s, s as c } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as l,
  n as u,
  r as d,
  t as f,
} from "./control-panel-8a714d48e044.js";
import { r as p, t as te } from "./input-selector-group-55b516b8b3e2.js";
import { i as m, r as ne } from "./learning-block-stroke-9948196f3e51.js";
import {
  o as re,
  u as ie,
} from "./learning-block-pointer-label-ef1d0378e54b.js";
import { n as ae, t as h } from "./learning-block-path-6cee608f096f.js";
import {
  n as oe,
  t as se,
} from "./use-learning-block-wide-layout-e19667543b03.js";
import { n as ce, t as g } from "./svg-arrow-110061980a04.js";
var _, v, y, b;
function x() {
  return (x = e(() => {
    ((_ = [
      {
        id: `filtration`,
        activeSegment: null,
        exchanges: [`blood-to-tubule`, `blood-to-tubule`],
        waterMarks: 4,
        soluteMarks: 4,
        lumenDash: `3 9`,
      },
      {
        id: `proximal`,
        activeSegment: 0,
        exchanges: [
          `tubule-to-blood`,
          `tubule-to-blood`,
          `tubule-to-blood`,
          `blood-to-tubule`,
        ],
        waterMarks: 3,
        soluteMarks: 3,
        lumenDash: `3 8`,
      },
      {
        id: `descending`,
        activeSegment: 1,
        exchanges: [`tubule-to-blood`, `tubule-to-blood`],
        waterMarks: 1,
        soluteMarks: 3,
        lumenDash: `3 4`,
      },
      {
        id: `ascending`,
        activeSegment: 2,
        exchanges: [`tubule-to-blood`, `tubule-to-blood`],
        waterMarks: 1,
        soluteMarks: 1,
        lumenDash: `3 13`,
      },
      {
        id: `distal`,
        activeSegment: 3,
        exchanges: [`tubule-to-blood`, `blood-to-tubule`],
        waterMarks: 2,
        soluteMarks: 1,
        lumenDash: `3 11`,
      },
      {
        id: `collecting`,
        activeSegment: 4,
        exchanges: [`tubule-to-blood`, `tubule-to-blood`, `blood-to-tubule`],
        waterMarks: 1,
        soluteMarks: 2,
        lumenDash: `3 7`,
      },
    ]),
      (v = _.length),
      (y = (e) => {
        let t =
          typeof e.stepIndex == `number` && Number.isFinite(e.stepIndex)
            ? e.stepIndex
            : 0;
        return { stepIndex: Math.min(v - 1, Math.max(0, Math.round(t))) };
      }),
      (b = (e) => {
        let { stepIndex: t } = y(e);
        return { stepIndex: t, ..._[t] };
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
    (c(),
      (S = i()),
      n(),
      se(),
      l(),
      p(),
      ie(),
      ae(),
      m(),
      o(),
      ce(),
      x(),
      (C = a()),
      (w = `var(--learning-block-color-primary)`),
      (T = `var(--red-400)`),
      (E = `var(--learning-block-accent)`),
      (D = `var(--learning-block-color-companion)`),
      (O = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (k = 6),
      (A = 0.08),
      (j = (e, t) => {
        switch (t) {
          case `filtration`:
            return e.formatMessage({
              id: `learningBlock.nephron.stage.filtration`,
              defaultMessage: `Glomerular filtration`,
            });
          case `proximal`:
            return e.formatMessage({
              id: `learningBlock.nephron.stage.proximal`,
              defaultMessage: `Proximal tubule`,
            });
          case `descending`:
            return e.formatMessage({
              id: `learningBlock.nephron.stage.descending`,
              defaultMessage: `Descending limb`,
            });
          case `ascending`:
            return e.formatMessage({
              id: `learningBlock.nephron.stage.ascending`,
              defaultMessage: `Ascending limb`,
            });
          case `distal`:
            return e.formatMessage({
              id: `learningBlock.nephron.stage.distal`,
              defaultMessage: `Distal tubule`,
            });
          case `collecting`:
            return e.formatMessage({
              id: `learningBlock.nephron.stage.collecting`,
              defaultMessage: `Collecting duct and urine`,
            });
        }
      }),
      (M = (e, t) =>
        t === `filtration`
          ? e.formatMessage({
              id: `learningBlock.nephron.label.corpuscle`,
              defaultMessage: `Glomerulus + capsule`,
            })
          : t === `collecting`
            ? e.formatMessage({
                id: `learningBlock.nephron.label.collecting`,
                defaultMessage: `Collecting duct`,
              })
            : j(e, t)),
      (N = (e, t) => {
        switch (t) {
          case `filtration`:
            return e.formatMessage({
              id: `learningBlock.nephron.caption.filtration`,
              defaultMessage: `Water and small solutes enter Bowman's space; cells and most protein stay in blood.`,
            });
          case `proximal`:
            return e.formatMessage({
              id: `learningBlock.nephron.caption.proximal`,
              defaultMessage: `Most water and nutrients return to blood; hydrogen ions and wastes are secreted.`,
            });
          case `descending`:
            return e.formatMessage({
              id: `learningBlock.nephron.caption.descending`,
              defaultMessage: `Water leaves the permeable descending limb, concentrating the filtrate.`,
            });
          case `ascending`:
            return e.formatMessage({
              id: `learningBlock.nephron.caption.ascending`,
              defaultMessage: `Salt leaves the thick ascending limb; water stays, diluting the filtrate.`,
            });
          case `distal`:
            return e.formatMessage({
              id: `learningBlock.nephron.caption.distal`,
              defaultMessage: `Useful solutes return to blood; selected ions and wastes are secreted.`,
            });
          case `collecting`:
            return e.formatMessage({
              id: `learningBlock.nephron.caption.collecting`,
              defaultMessage: `Water returns and selected ions are secreted; what remains leaves as urine.`,
            });
        }
      }),
      (P = (e, t) => {
        switch (t) {
          case `filtration`:
            return e.formatMessage({
              id: `learningBlock.nephron.cue.filtration`,
              defaultMessage: `Water + small solutes enter`,
            });
          case `proximal`:
            return e.formatMessage({
              id: `learningBlock.nephron.cue.proximal`,
              defaultMessage: `Water + nutrients out · wastes in`,
            });
          case `descending`:
            return e.formatMessage({
              id: `learningBlock.nephron.cue.descending`,
              defaultMessage: `Water out · filtrate concentrates`,
            });
          case `ascending`:
            return e.formatMessage({
              id: `learningBlock.nephron.cue.ascending`,
              defaultMessage: `Salt out · filtrate dilutes`,
            });
          case `distal`:
            return e.formatMessage({
              id: `learningBlock.nephron.cue.distal`,
              defaultMessage: `Useful ions out · wastes in`,
            });
          case `collecting`:
            return e.formatMessage({
              id: `learningBlock.nephron.cue.collecting`,
              defaultMessage: `Water out · ions in · urine remains`,
            });
        }
      }),
      (F = `M 167 104 C 184 111, 186 126, 202 118 C 217 108, 221 99, 232 112 C 244 126, 256 125, 267 114 C 278 103, 287 113, 286 134`),
      (I = `M 286 134 L 286 247 C 286 267, 296 276, 311 276`),
      (L = `M 311 276 C 326 276, 335 267, 335 247 L 335 133`),
      (R = `M 335 133 C 336 112, 347 105, 357 119 C 367 133, 377 133, 386 120 C 396 107, 406 108, 416 122 C 426 137, 441 137, 450 125`),
      (z = `M 450 125 L 450 271`),
      (B = `M 151 55 C 172 34, 199 34, 217 49 C 236 65, 258 67, 273 53 C 287 41, 299 43, 309 56 C 326 79, 351 78, 367 58 C 378 43, 393 44, 407 58 C 421 73, 440 75, 459 62 L 512 62 M 217 49 C 234 70, 229 94, 225 110 M 273 53 C 275 78, 259 83, 259 113 M 309 56 C 313 80, 341 90, 351 115 M 367 58 C 360 83, 389 93, 399 119 M 414 66 C 419 86, 443 100, 451 117 M 268 139 L 261 242 C 259 289, 280 294, 309 294 C 341 294, 357 285, 357 248 L 357 139 M 392 140 L 392 243 M 476 137 L 476 265`),
      (V = [
        {
          path: F,
          endTangent: { from: { x: 286, y: 119 }, to: { x: 286, y: 134 } },
        },
        {
          path: I,
          endTangent: { from: { x: 296, y: 276 }, to: { x: 311, y: 276 } },
        },
        {
          path: L,
          endTangent: { from: { x: 335, y: 148 }, to: { x: 335, y: 133 } },
        },
        {
          path: R,
          endTangent: { from: { x: 437, y: 135 }, to: { x: 450, y: 125 } },
        },
        {
          path: z,
          endTangent: { from: { x: 450, y: 255 }, to: { x: 450, y: 271 } },
        },
      ]),
      (H = [
        {
          path: `M 233.2 104 C 257.8 111, 260.7 126, 283.9 118 C 305.6 108, 311.4 99, 327.4 112 C 344.8 126, 362.2 125, 378.1 114 C 394.1 103, 407.1 113, 405.7 134`,
          endTangent: { from: { x: 405.7, y: 119 }, to: { x: 405.7, y: 134 } },
        },
        {
          path: `M 405.7 134 L 405.7 247 C 405.7 267, 420.2 276, 441.9 276`,
          endTangent: { from: { x: 420.2, y: 276 }, to: { x: 441.9, y: 276 } },
        },
        {
          path: `M 441.9 276 C 463.7 276, 476.8 267, 476.8 247 L 476.8 133`,
          endTangent: { from: { x: 476.8, y: 148 }, to: { x: 476.8, y: 133 } },
        },
        {
          path: `M 476.8 133 C 478.2 112, 494.1 105, 508.6 119 C 523.1 133, 537.6 133, 550.7 120 C 565.2 107, 579.7 108, 594.2 122 C 608.7 137, 630.4 137, 643.5 125`,
          endTangent: { from: { x: 624.7, y: 135 }, to: { x: 643.5, y: 125 } },
        },
        {
          path: `M 643.5 125 L 643.5 271`,
          endTangent: { from: { x: 643.5, y: 255 }, to: { x: 643.5, y: 271 } },
        },
      ]),
      (U = `M 209.9 55 C 240.4 34, 279.6 34, 305.6 49 C 333.2 65, 365.1 67, 386.8 53 C 407.1 41, 424.6 43, 439.1 56 C 463.7 79, 499.9 78, 523.1 58 C 539.1 43, 560.9 44, 581.1 58 C 601.4 73, 629 75, 656.5 62 L 733.4 62 M 305.6 49 C 330.3 70, 323.1 94, 317.3 110 M 386.8 53 C 389.8 78, 366.6 83, 366.6 113 M 439.1 56 C 444.8 80, 485.4 90, 499.9 115 M 523.1 58 C 513 83, 555 93, 569.5 119 M 591.3 66 C 598.5 86, 633.4 100, 644.9 117 M 379.6 139 L 369.4 242 C 366.6 289, 397 294, 439.1 294 C 485.4 294, 508.6 285, 508.6 248 L 508.6 139 M 559.4 140 L 559.4 243 M 681.2 137 L 681.2 265`),
      (W = {
        filtration: [
          { from: { x: 122, y: 79 }, to: { x: 101, y: 104 } },
          { from: { x: 149, y: 86 }, to: { x: 162, y: 111 } },
        ],
        proximal: [
          { from: { x: 190, y: 115 }, to: { x: 186, y: 84 } },
          { from: { x: 225, y: 112 }, to: { x: 218, y: 82 } },
          { from: { x: 262, y: 117 }, to: { x: 267, y: 83 } },
          { from: { x: 246, y: 78 }, to: { x: 241, y: 107 } },
        ],
        descending: [
          { from: { x: 286, y: 169 }, to: { x: 253, y: 169 } },
          { from: { x: 286, y: 220 }, to: { x: 252, y: 220 } },
        ],
        ascending: [
          { from: { x: 335, y: 216 }, to: { x: 368, y: 216 } },
          { from: { x: 335, y: 167 }, to: { x: 369, y: 167 } },
        ],
        distal: [
          { from: { x: 363, y: 122 }, to: { x: 364, y: 88 } },
          { from: { x: 424, y: 86 }, to: { x: 414, y: 117 } },
        ],
        collecting: [
          { from: { x: 450, y: 161 }, to: { x: 482, y: 161 } },
          { from: { x: 450, y: 243 }, to: { x: 482, y: 243 } },
          { from: { x: 482, y: 206 }, to: { x: 453, y: 206 } },
        ],
      }),
      (G = {
        filtration: [
          { from: { x: 173.8, y: 79 }, to: { x: 152.8, y: 104 } },
          { from: { x: 200.8, y: 86 }, to: { x: 213.8, y: 111 } },
        ],
        proximal: [
          { from: { x: 266.5, y: 115 }, to: { x: 260.7, y: 84 } },
          { from: { x: 317.3, y: 112 }, to: { x: 307.1, y: 82 } },
          { from: { x: 370.9, y: 117 }, to: { x: 378.1, y: 83 } },
          { from: { x: 347.7, y: 78 }, to: { x: 340.4, y: 107 } },
        ],
        descending: [
          { from: { x: 405.7, y: 169 }, to: { x: 357.8, y: 169 } },
          { from: { x: 405.7, y: 220 }, to: { x: 356.4, y: 220 } },
        ],
        ascending: [
          { from: { x: 476.8, y: 216 }, to: { x: 524.6, y: 216 } },
          { from: { x: 476.8, y: 167 }, to: { x: 526, y: 167 } },
        ],
        distal: [
          { from: { x: 517.3, y: 122 }, to: { x: 518.8, y: 88 } },
          { from: { x: 605.8, y: 86 }, to: { x: 591.3, y: 117 } },
        ],
        collecting: [
          { from: { x: 643.5, y: 161 }, to: { x: 689.9, y: 161 } },
          { from: { x: 643.5, y: 243 }, to: { x: 689.9, y: 243 } },
          { from: { x: 689.9, y: 206 }, to: { x: 647.9, y: 206 } },
        ],
      }),
      (K = {
        filtration: { left: `50%`, top: `18%`, pointerSide: `bottom` },
        proximal: { left: `43%`, top: `29%`, pointerSide: `bottom` },
        descending: { left: `33%`, top: `70%`, pointerSide: `right` },
        ascending: { left: `73%`, top: `70%`, pointerSide: `left` },
        distal: { left: `72%`, top: `29%`, pointerSide: `bottom` },
        collecting: { left: `58%`, top: `58%`, pointerSide: `right` },
      }),
      (q = {
        filtration: { left: `29%`, top: `18%`, pointerSide: `bottom` },
        proximal: { left: `43%`, top: `27%`, pointerSide: `bottom` },
        descending: { left: `43%`, top: `66%`, pointerSide: `right` },
        ascending: { left: `69%`, top: `66%`, pointerSide: `left` },
        distal: { left: `69%`, top: `27%`, pointerSide: `bottom` },
        collecting: { left: `87%`, top: `58%`, pointerSide: `left` },
      }),
      (J = ({ intl: e, stage: t, wide: n }) => {
        let r = (n ? q : K)[t];
        return (0, C.jsx)(re, {
          "aria-hidden": !0,
          bodyHeight: 20,
          className: `pointer-events-none absolute -translate-x-1/2 -translate-y-1/2`,
          contentClassName: `text-token-text-primary text-xs font-semibold`,
          fill: O,
          paddingX: 6,
          pointerHeight: 4,
          pointerSide: r.pointerSide,
          pointerWidth: 7,
          stroke: `var(--border-light)`,
          strokeWidth: 1,
          style: { left: r.left, top: r.top },
          children: M(e, t),
        });
      }),
      (Y = ({ waterMarks: e, soluteMarks: t }) =>
        (0, C.jsxs)(`span`, {
          "aria-hidden": !0,
          className: `inline-flex shrink-0 items-center gap-1`,
          children: [
            Array.from({ length: e }, (e, t) =>
              (0, C.jsx)(
                `span`,
                {
                  className: `inline-block h-2 w-2 rounded-full`,
                  style: { backgroundColor: w },
                },
                `water-${t}`,
              ),
            ),
            Array.from({ length: t }, (e, t) =>
              (0, C.jsx)(
                `span`,
                {
                  className: `inline-block h-2 w-2 rotate-45`,
                  style: { backgroundColor: D },
                },
                `solute-${t}`,
              ),
            ),
          ],
        })),
      (X = ({ values: e, presentationMode: n = `standard` }) => {
        "use forget";
        let i = r(),
          a = b(e),
          o = n === `thumbnail`,
          { isWideLayout: s, visualizationRef: c } = oe({
            disabled: n === `thumbnail`,
            minWidth: 640,
          }),
          l = i.formatMessage(
            {
              id: `learningBlock.nephron.visualizationAria`,
              defaultMessage: `Nephron diagram with separate blood and filtrate routes. Current focus: {stage}. {sentence}`,
            },
            { stage: j(i, a.id), sentence: N(i, a.id) },
          ),
          u = (s ? G : W)[a.id],
          d = s ? H : V,
          f = i.formatMessage({
            id: `learningBlock.nephron.animationAria`,
            defaultMessage: `Animated filtrate flow through the nephron`,
          }),
          p = (e) =>
            (0, C.jsxs)(`div`, {
              className: `relative h-full w-full max-w-[760px]`,
              style: s
                ? {
                    maxWidth: `none`,
                    transform: `translateX(-25%)`,
                    width: `200%`,
                  }
                : void 0,
              children: [
                (0, C.jsxs)(`svg`, {
                  role: `img`,
                  "aria-label": l,
                  viewBox: o
                    ? `55 30 470 274`
                    : s
                      ? `0 0 780 330`
                      : `0 0 550 330`,
                  className: `h-full w-full`,
                  preserveAspectRatio: `xMidYMid meet`,
                  children: [
                    (0, C.jsx)(ne, {
                      from: { x: 34, y: 148 },
                      to: { x: s ? 738 : 516, y: 148 },
                      variant: `guideDashed`,
                    }),
                    (0, C.jsx)(h, {
                      path: s
                        ? `M 34.5 78 L 111.3 78 C 127.3 78, 133.1 81, 146.1 84`
                        : `M 30 78 L 83 78 C 94 78, 98 81, 107 84`,
                      endTangent: s
                        ? { from: { x: 134.6, y: 81 }, to: { x: 146.1, y: 84 } }
                        : { from: { x: 99, y: 81 }, to: { x: 107, y: 84 } },
                      variant: `roundedArrowAccent`,
                      color: T,
                      strokeWidth: o ? 7 : 8,
                    }),
                    (0, C.jsx)(h, {
                      path: s ? U : B,
                      variant: `solidAccent`,
                      color: T,
                      strokeWidth: o ? 2.8 : 3.2,
                      opacity: 0.78,
                    }),
                    (0, C.jsxs)(`g`, {
                      transform: s ? `translate(51.8 0)` : void 0,
                      children: [
                        (0, C.jsx)(`circle`, {
                          cx: 135,
                          cy: 84,
                          r: 37,
                          fill: `var(--learning-block-accent-surface)`,
                          stroke: a.id === `filtration` ? E : w,
                          strokeWidth: a.id === `filtration` ? 4 : 2.5,
                        }),
                        (0, C.jsx)(h, {
                          path: `M 111 83 C 118 63, 130 104, 137 76 C 143 56, 152 103, 160 78 M 111 95 C 121 105, 128 66, 139 91 C 148 109, 154 66, 164 94`,
                          variant: `solidAccent`,
                          color: T,
                          strokeWidth: 4,
                        }),
                        (0, C.jsx)(`circle`, {
                          cx: 125,
                          cy: 81,
                          r: 2.7,
                          fill: T,
                        }),
                        (0, C.jsx)(`circle`, {
                          cx: 144,
                          cy: 93,
                          r: 2.7,
                          fill: T,
                        }),
                        (0, C.jsx)(`circle`, {
                          cx: 153,
                          cy: 78,
                          r: 2.7,
                          fill: T,
                        }),
                      ],
                    }),
                    d.map((t, n) => {
                      let r = a.activeSegment === n;
                      return (0, C.jsxs)(
                        `g`,
                        {
                          opacity: r ? 1 : 0.76,
                          children: [
                            (0, C.jsx)(h, {
                              path: t.path,
                              variant: `solidAccent`,
                              color: r ? E : w,
                              strokeWidth: r ? 18 : 14,
                            }),
                            (0, C.jsx)(h, {
                              path: t.path,
                              variant: `solidNeutral`,
                              color: O,
                              strokeWidth: r ? 7 : 5,
                            }),
                            (0, C.jsx)(h, {
                              path: t.path,
                              endTangent: t.endTangent,
                              variant: `roundedArrowAccent`,
                              color: r ? D : w,
                              strokeWidth: r ? 2.5 : 1.6,
                              dashArray: r ? a.lumenDash : `2 14`,
                              opacity: r ? 1 : 0.7,
                              strokeDashoffset: r ? -e * 24 : void 0,
                            }),
                          ],
                        },
                        n,
                      );
                    }),
                    (0, C.jsx)(h, {
                      path: s
                        ? `M 643.5 270 L 643.5 302`
                        : `M 450 270 L 450 302`,
                      endTangent: s
                        ? {
                            from: { x: 643.5, y: 289 },
                            to: { x: 643.5, y: 302 },
                          }
                        : { from: { x: 450, y: 289 }, to: { x: 450, y: 302 } },
                      variant: `roundedArrowAccent`,
                      color: a.id === `collecting` ? E : w,
                      strokeWidth: a.id === `collecting` ? 8 : 6,
                    }),
                    u.map((e, t) => {
                      let n = a.exchanges[t];
                      return (0, C.jsx)(
                        g,
                        {
                          anchor: e.from,
                          toward: e.to,
                          size: 1,
                          minLength: o ? 16 : 19,
                          maxLength: o ? 24 : 30,
                          strokeWidth: o ? 2 : 2.6,
                          color: n === `tubule-to-blood` ? D : E,
                        },
                        `${a.id}-${t}`,
                      );
                    }),
                  ],
                }),
                o
                  ? null
                  : (0, C.jsxs)(C.Fragment, {
                      children: [
                        (0, C.jsxs)(`div`, {
                          className: `pointer-events-none absolute inset-x-0 top-0 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-xs font-semibold`,
                          children: [
                            (0, C.jsxs)(`span`, {
                              className: `inline-flex items-center gap-1.5`,
                              children: [
                                (0, C.jsx)(`span`, {
                                  className: `inline-block h-1 w-5 rounded-full`,
                                  style: { backgroundColor: T },
                                }),
                                (0, C.jsx)(t, {
                                  id: `learningBlock.nephron.label.blood`,
                                  defaultMessage: `Blood`,
                                }),
                              ],
                            }),
                            (0, C.jsxs)(`span`, {
                              className: `inline-flex items-center gap-1.5`,
                              children: [
                                (0, C.jsx)(`span`, {
                                  className: `inline-block h-2 w-5 rounded-full border-2`,
                                  style: { borderColor: w },
                                }),
                                (0, C.jsx)(t, {
                                  id: `learningBlock.nephron.label.filtrate`,
                                  defaultMessage: `Filtrate`,
                                }),
                              ],
                            }),
                          ],
                        }),
                        (0, C.jsx)(`span`, {
                          "aria-hidden": !0,
                          className: `text-token-text-secondary pointer-events-none absolute left-0 text-xs`,
                          style: { top: `39%` },
                          children: (0, C.jsx)(t, {
                            id: `learningBlock.nephron.label.cortex`,
                            defaultMessage: `Cortex`,
                          }),
                        }),
                        (0, C.jsx)(`span`, {
                          "aria-hidden": !0,
                          className: `text-token-text-secondary pointer-events-none absolute left-0 text-xs`,
                          style: { top: `48%` },
                          children: (0, C.jsx)(t, {
                            id: `learningBlock.nephron.label.medulla`,
                            defaultMessage: `Medulla`,
                          }),
                        }),
                        a.id === `filtration`
                          ? (0, C.jsxs)(C.Fragment, {
                              children: [
                                (0, C.jsx)(`span`, {
                                  "aria-hidden": !0,
                                  className: `text-token-text-secondary pointer-events-none absolute text-xs`,
                                  style: { left: `2%`, top: `12%` },
                                  children: (0, C.jsx)(t, {
                                    id: `learningBlock.nephron.label.afferent`,
                                    defaultMessage: `Afferent`,
                                  }),
                                }),
                                (0, C.jsx)(`span`, {
                                  "aria-hidden": !0,
                                  className: `text-token-text-secondary pointer-events-none absolute text-xs`,
                                  style: { right: `2%`, top: `12%` },
                                  children: (0, C.jsx)(t, {
                                    id: `learningBlock.nephron.label.efferent`,
                                    defaultMessage: `Efferent`,
                                  }),
                                }),
                              ],
                            })
                          : (0, C.jsx)(`span`, {
                              "aria-hidden": !0,
                              className: `text-token-text-secondary pointer-events-none absolute right-0 text-right text-xs`,
                              style: { top: `12%` },
                              children: (0, C.jsx)(t, {
                                id: `learningBlock.nephron.label.capillaries`,
                                defaultMessage: `Peritubular blood`,
                              }),
                            }),
                        (0, C.jsx)(J, { intl: i, stage: a.id, wide: s }),
                        (0, C.jsxs)(`div`, {
                          className: `pointer-events-none absolute inset-x-0 bottom-0 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center text-xs font-semibold`,
                          children: [
                            (0, C.jsx)(Y, {
                              waterMarks: a.waterMarks,
                              soluteMarks: a.soluteMarks,
                            }),
                            (0, C.jsx)(`span`, { children: P(i, a.id) }),
                          ],
                        }),
                      ],
                    }),
              ],
            });
        return (0, C.jsx)(`div`, {
          ref: c,
          className: o
            ? `text-token-text-primary flex h-full w-full items-center justify-center`
            : `text-token-text-primary flex h-[300px] w-full items-center justify-center px-6 pb-6 max-sm:h-[270px]`,
          children: o
            ? p(0)
            : (0, C.jsx)(ee, {
                ariaLabel: f,
                durationSeconds: k,
                timeStepSeconds: A,
                children: ({ progress: e }) => p(e),
              }),
        });
      }),
      (Z = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = b(e);
        return (0, C.jsxs)(f, {
          reserveLines: 3,
          children: [
            (0, C.jsx)(u, { variant: `title`, children: j(t, n.id) }),
            (0, C.jsx)(u, { children: N(t, n.id) }),
          ],
        });
      }),
      (Q = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = b(e);
        return (0, C.jsx)(d, {
          screenReaderContent: (0, C.jsx)(t, {
            id: `learningBlock.nephron.controls.description`,
            defaultMessage: `Step along the filtrate pathway to compare filtration, reabsorption, and secretion in each nephron segment.`,
          }),
          children: (0, C.jsx)(te, {
            inputs: [
              {
                ariaLabel: i.formatMessage({
                  id: `learningBlock.nephron.controls.ariaLabel`,
                  defaultMessage: `Filtrate pathway stage`,
                }),
                ariaValueText: j(i, a.id),
                min: 0,
                max: v - 1,
                step: 1,
                value: a.stepIndex,
                sliderStyle: `stepped`,
                formatValueForInput: () => ``,
                onChange: (e) => {
                  (0, S.startTransition)(() => {
                    n(
                      y({ stepIndex: e }),
                      s.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    );
                  });
                },
              },
            ],
          }),
        });
      }));
  }))();
}
$();
export { Z as NephronCaption, Q as NephronControls, X as NephronVisualization };
//# sourceMappingURL=visualization-d5ea3db072c8.js.map
