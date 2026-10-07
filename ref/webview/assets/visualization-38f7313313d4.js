import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ein as t,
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
import { o as f, r as p } from "./input-selector-0899bf1ff342.js";
import { n as m, r as h, t as g } from "./input-selector-group-55b516b8b3e2.js";
import { i as _, r as v } from "./learning-block-stroke-9948196f3e51.js";
import { o as y, u as b } from "./learning-block-pointer-label-ef1d0378e54b.js";
import { n as x, t as S } from "./use-learning-block-drag-fe2770a378b9.js";
import { n as C, t as w } from "./learning-block-path-6cee608f096f.js";
import {
  a as T,
  i as E,
  n as D,
  o as O,
  r as k,
  t as A,
} from "./model-f80a40d80f01.js";
var j, M, N, P, F, I, L, R, z, B, V, H, U, W, G, K, q, J, Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    (s(),
      (j = i()),
      n(),
      c(),
      f(),
      h(),
      b(),
      S(),
      C(),
      _(),
      E(),
      (M = a()),
      (N = 660),
      (P = 450),
      (F = 30),
      (I = 40),
      (L = 322),
      (R = 116),
      (z = 18),
      (B = 642),
      (V = [18, 46, 74, 102, 130]),
      (H = [186, 214, 242, 270, 298]),
      (U = D()),
      (W = p([
        { value: 3, label: `3` },
        { value: 4, label: `4` },
        { value: 5, label: `5` },
      ])),
      (G = [3, 4, 5].map((e) =>
        p(
          U.filter((t) => t.octave === e).map((e) => ({
            value: e.index % 7,
            label: e.pitch,
          })),
        ),
      )),
      (K = (e) => F + I * (e + 0.5)),
      (q = (e, t) => `${(e / t) * 100}%`),
      (J = ({ color: e, label: t }) =>
        (0, M.jsxs)(`span`, {
          className: `text-token-text-secondary inline-flex min-w-0 items-center gap-1.5 text-xs font-semibold`,
          children: [
            (0, M.jsx)(`svg`, {
              "aria-hidden": !0,
              className: `block h-2 w-5 shrink-0`,
              viewBox: `0 0 20 8`,
              children: (0, M.jsx)(v, {
                from: { x: 0, y: 4 },
                to: { x: 20, y: 4 },
                variant: `guideDashed`,
                color: e,
                strokeWidth: 1.5,
                dashArray: `4 3`,
              }),
            }),
            (0, M.jsx)(`span`, { className: `truncate`, children: t }),
          ],
        })),
      (Y = ({ selectedIndex: e }) => {
        let t = Math.max(0, Math.min(e - 3, 8)),
          n = U.slice(t, t + 7),
          r = 25 + (e - t) * 19,
          i = 76 - e * 4;
        return (0, M.jsxs)(`svg`, {
          "aria-hidden": !0,
          className: `mx-auto block h-auto w-full max-w-[170px]`,
          viewBox: `0 0 170 136`,
          children: [
            [8, 16, 24, 32, 40, 56, 64, 72, 80, 88].map((e) =>
              (0, M.jsx)(
                v,
                {
                  from: { x: 15, y: e },
                  to: { x: 159, y: e },
                  variant: `solidNeutral`,
                  strokeWidth: 1.2,
                  opacity: 0.72,
                },
                e,
              ),
            ),
            (0, M.jsx)(v, {
              from: { x: 15, y: 8 },
              to: { x: 15, y: 88 },
              variant: `solidNeutral`,
              strokeWidth: 1.4,
            }),
            (0, M.jsx)(w, {
              path: `M 11 8 C 5 16, 6 30, 10 38 C 12 42, 12 46, 8 48 C 12 50, 12 54, 10 58 C 6 66, 5 80, 11 88`,
              variant: `solidNeutral`,
              strokeWidth: 1.6,
            }),
            (0, M.jsx)(v, {
              from: { x: 19, y: 32 },
              to: { x: 159, y: 32 },
              variant: `guideDashed`,
              color: `var(--learning-block-color-companion)`,
              strokeWidth: 1.2,
              dashArray: `4 3`,
            }),
            (0, M.jsx)(v, {
              from: { x: 19, y: 64 },
              to: { x: 159, y: 64 },
              variant: `guideDashed`,
              color: `var(--learning-block-color-secondary)`,
              strokeWidth: 1.2,
              dashArray: `4 3`,
            }),
            T(e)
              ? (0, M.jsx)(v, {
                  from: { x: r - 8, y: i },
                  to: { x: r + 8, y: i },
                  variant: `solidNeutral`,
                  strokeWidth: 1.4,
                })
              : null,
            (0, M.jsx)(`ellipse`, {
              cx: r,
              cy: i,
              rx: 5.5,
              ry: 3.9,
              fill: `var(--learning-block-accent)`,
              transform: `rotate(-20 ${r} ${i})`,
            }),
            (0, M.jsx)(v, {
              from: { x: r, y: i + 5 },
              to: { x: r, y: 95 },
              variant: `solidAccent`,
              strokeWidth: 1.5,
            }),
            n.map((t, r) => {
              let i = 15 + r * 19,
                a = t.index === e;
              return (0, M.jsxs)(
                `g`,
                {
                  children: [
                    (0, M.jsx)(`rect`, {
                      x: i,
                      y: 98,
                      width: 19,
                      height: 34,
                      rx: 1.5,
                      fill: a
                        ? `color-mix(in srgb, var(--learning-block-accent) 15%, var(--white))`
                        : `var(--white)`,
                      stroke: a
                        ? `var(--learning-block-accent)`
                        : `var(--black)`,
                      strokeWidth: a ? 1.4 : 0.8,
                    }),
                    t.hasBlackKeyAfter && r < n.length - 1
                      ? (0, M.jsx)(`rect`, {
                          x: i + 14.5,
                          y: 98,
                          width: 9,
                          height: 19,
                          rx: 1,
                          fill: `var(--black)`,
                        })
                      : null,
                  ],
                },
                t.pitch,
              );
            }),
          ],
        });
      }),
      (X = ({ values: e, setValues: n, presentationMode: i = `standard` }) => {
        let a = r(),
          s = O(e.selectedIndex),
          c = A(s),
          l = k(s),
          u = new Set(l.map((e) => e.index)),
          d = i === `thumbnail`,
          f = (0, j.useRef)(null),
          p = x({
            elementRef: f,
            disabled: d,
            onDrag: ({ clientX: e, bounds: t }) => {
              let r = ((e - t.left) / t.width) * N,
                i = O((r - F) / I - 0.5);
              i !== s &&
                n(
                  (e) => ({ ...e, selectedIndex: i }),
                  o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                );
            },
          }),
          m = a.formatMessage(
            t(
              d
                ? {
                    id: `learning_blocks.grand_staff_piano_map_v5.thumbnail.aria`,
                    defaultMessage: `Grand-staff thumbnail showing the {pitch} note connected to its matching piano key.`,
                  }
                : {
                    id: `learning_blocks.grand_staff_piano_map_v5.visual.aria`,
                    defaultMessage: `Grand staff and piano keyboard showing {pitch}. The matching white key and the other {letter} notes are highlighted. Treble G4 and bass F3 are reference lines; middle C is shared by both clefs.`,
                  },
            ),
            { pitch: c.pitch, letter: c.letter },
          );
        return d
          ? (0, M.jsx)(`div`, {
              role: `img`,
              "aria-label": m,
              className: `w-full`,
              children: (0, M.jsx)(Y, { selectedIndex: s }),
            })
          : (0, M.jsxs)(`div`, {
              "data-learning-block-wide-width": `520px`,
              className: `text-token-text-primary mx-auto flex w-full max-w-[520px] flex-col gap-2 px-6 pb-3`,
              children: [
                (0, M.jsxs)(`div`, {
                  className: `flex flex-col items-center gap-1.5 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-4`,
                  children: [
                    (0, M.jsx)(`div`, {
                      className: `text-token-text-secondary text-center text-xs`,
                      children: a.formatMessage({
                        id: `learning_blocks.grand_staff_piano_map_v5.visual.drag_instruction`,
                        defaultMessage: `C3–C5 · drag white keys`,
                      }),
                    }),
                    (0, M.jsxs)(`div`, {
                      className: `flex flex-wrap items-center justify-center gap-x-4 gap-y-1`,
                      children: [
                        (0, M.jsx)(J, {
                          color: `var(--learning-block-color-companion)`,
                          label: a.formatMessage({
                            id: `learning_blocks.grand_staff_piano_map_v5.visual.treble_reference`,
                            defaultMessage: `Treble · G4 line`,
                          }),
                        }),
                        (0, M.jsx)(J, {
                          color: `var(--learning-block-color-secondary)`,
                          label: a.formatMessage({
                            id: `learning_blocks.grand_staff_piano_map_v5.visual.bass_reference`,
                            defaultMessage: `Bass · F3 line`,
                          }),
                        }),
                      ],
                    }),
                  ],
                }),
                (0, M.jsxs)(`div`, {
                  role: `img`,
                  "aria-label": m,
                  className: `relative w-full`,
                  children: [
                    (0, M.jsxs)(`svg`, {
                      ref: f,
                      "aria-hidden": !0,
                      viewBox: `0 0 ${N} ${P}`,
                      className: `block h-auto w-full cursor-ew-resize touch-none`,
                      preserveAspectRatio: `xMidYMid meet`,
                      onPointerDown: (e) => p.startDrag(`pitch`, e),
                      onPointerMove: p.handlePointerMove,
                      onPointerUp: p.handlePointerEnd,
                      onPointerCancel: p.handlePointerEnd,
                      children: [
                        V.map((e) =>
                          (0, M.jsx)(
                            v,
                            {
                              from: { x: z, y: e },
                              to: { x: B, y: e },
                              variant: `solidNeutral`,
                              strokeWidth: 1.5,
                              opacity: 0.68,
                            },
                            `treble-${e}`,
                          ),
                        ),
                        H.map((e) =>
                          (0, M.jsx)(
                            v,
                            {
                              from: { x: z, y: e },
                              to: { x: B, y: e },
                              variant: `solidNeutral`,
                              strokeWidth: 1.5,
                              opacity: 0.68,
                            },
                            `bass-${e}`,
                          ),
                        ),
                        (0, M.jsx)(v, {
                          from: { x: z, y: 18 },
                          to: { x: z, y: 298 },
                          variant: `solidNeutral`,
                          strokeWidth: 2,
                        }),
                        (0, M.jsx)(w, {
                          path: `M 13 18 C 2 38, 4 88, 12 114 C 16 128, 16 148, 8 158 C 16 168, 16 188, 12 202 C 4 228, 2 278, 13 298`,
                          variant: `solidNeutral`,
                          strokeWidth: 2.7,
                        }),
                        (0, M.jsx)(v, {
                          from: { x: 24, y: 102 },
                          to: { x: B, y: 102 },
                          variant: `guideDashed`,
                          color: `var(--learning-block-color-companion)`,
                          strokeWidth: 1.7,
                          opacity: 0.8,
                          dashArray: `7 6`,
                        }),
                        (0, M.jsx)(v, {
                          from: { x: 24, y: 214 },
                          to: { x: B, y: 214 },
                          variant: `guideDashed`,
                          color: `var(--learning-block-color-secondary)`,
                          strokeWidth: 1.7,
                          opacity: 0.8,
                          dashArray: `7 6`,
                        }),
                        (0, M.jsx)(w, {
                          path: `M 52 130 C 41 120, 42 100, 52 88 C 66 72, 69 52, 57 35 C 46 19, 40 40, 47 58 C 55 79, 72 92, 67 110 C 63 124, 42 121, 41 109 C 40 94, 62 86, 70 101 C 78 116, 66 138, 53 148 C 46 153, 44 145, 48 136`,
                          variant: `solidNeutral`,
                          strokeWidth: 2.8,
                        }),
                        (0, M.jsx)(w, {
                          path: `M 56 197 C 36 190, 33 219, 45 229 C 55 237, 67 229, 67 216 C 68 247, 51 274, 36 284`,
                          variant: `solidNeutral`,
                          strokeWidth: 3.2,
                        }),
                        (0, M.jsx)(`circle`, {
                          cx: 76,
                          cy: 208,
                          r: 2.8,
                          fill: `var(--text-primary)`,
                        }),
                        (0, M.jsx)(`circle`, {
                          cx: 76,
                          cy: 222,
                          r: 2.8,
                          fill: `var(--text-primary)`,
                        }),
                        U.map((e) => {
                          let t = K(e.index),
                            n = e.index === s,
                            r = u.has(e.index),
                            i = n
                              ? `var(--learning-block-accent)`
                              : r
                                ? `var(--learning-block-color-primary)`
                                : `var(--text-tertiary)`;
                          return (0, M.jsxs)(
                            `g`,
                            {
                              children: [
                                (0, M.jsx)(v, {
                                  from: { x: t, y: e.staffY + 13 },
                                  to: { x: t, y: 315 },
                                  variant: r ? `solidAccent` : `guideDashed`,
                                  color: i,
                                  strokeWidth: r ? 2 : 1,
                                  opacity: r ? 0.86 : 0.28,
                                  dashArray: r ? void 0 : `3 6`,
                                }),
                                T(e.index)
                                  ? (0, M.jsx)(v, {
                                      from: { x: t - 20, y: e.staffY },
                                      to: { x: t + 20, y: e.staffY },
                                      variant: `solidNeutral`,
                                      strokeWidth: 1.9,
                                    })
                                  : null,
                                e.index === 7 && n
                                  ? (0, M.jsxs)(M.Fragment, {
                                      children: [
                                        (0, M.jsx)(`ellipse`, {
                                          cx: t - 12,
                                          cy: e.staffY,
                                          rx: 10.5,
                                          ry: 7.4,
                                          fill: `var(--learning-block-accent)`,
                                          transform: `rotate(-20 ${t - 12} ${e.staffY})`,
                                        }),
                                        (0, M.jsx)(`ellipse`, {
                                          cx: t + 12,
                                          cy: e.staffY,
                                          rx: 10.5,
                                          ry: 7.4,
                                          fill: `var(--learning-block-accent)`,
                                          transform: `rotate(-20 ${t + 12} ${e.staffY})`,
                                        }),
                                      ],
                                    })
                                  : (0, M.jsx)(`ellipse`, {
                                      cx: t,
                                      cy: e.staffY,
                                      rx: r ? 10.5 : 8.5,
                                      ry: r ? 7.4 : 6,
                                      fill: i,
                                      opacity: r ? 1 : 0.7,
                                      transform: `rotate(-20 ${t} ${e.staffY})`,
                                    }),
                              ],
                            },
                            e.pitch,
                          );
                        }),
                        U.map((e) => {
                          let t = F + e.index * I,
                            n = e.index === s,
                            r = u.has(e.index);
                          return (0, M.jsxs)(
                            `g`,
                            {
                              children: [
                                (0, M.jsx)(`rect`, {
                                  x: t,
                                  y: L,
                                  width: I,
                                  height: R,
                                  rx: 2,
                                  fill: n
                                    ? `color-mix(in srgb, var(--learning-block-accent) 14%, var(--white))`
                                    : r
                                      ? `color-mix(in srgb, var(--learning-block-color-secondary) 12%, var(--white))`
                                      : `var(--white)`,
                                  stroke: n
                                    ? `var(--learning-block-accent)`
                                    : `var(--black)`,
                                  strokeWidth: n ? 2.2 : 1,
                                }),
                                r
                                  ? (0, M.jsx)(`rect`, {
                                      x: t + 5,
                                      y: 403,
                                      width: 30,
                                      height: 3,
                                      rx: 1.5,
                                      fill: n
                                        ? `var(--learning-block-accent)`
                                        : `var(--learning-block-color-primary)`,
                                    })
                                  : null,
                              ],
                            },
                            `key-${e.pitch}`,
                          );
                        }),
                        U.slice(0, -1).map((e) =>
                          e.hasBlackKeyAfter
                            ? (0, M.jsx)(
                                `rect`,
                                {
                                  x: F + I * (e.index + 1) - 10,
                                  y: L,
                                  width: 20,
                                  height: 66,
                                  rx: 1.5,
                                  fill: `var(--black)`,
                                },
                                `black-${e.pitch}`,
                              )
                            : null,
                        ),
                      ],
                    }),
                    l.map((e) => {
                      let t = e.index === s,
                        n = t
                          ? `var(--learning-block-accent)`
                          : `var(--learning-block-color-primary)`,
                        r =
                          e.index === 7 && t
                            ? a.formatMessage({
                                id: `learning_blocks.grand_staff_piano_map_v5.visual.middle_c_spellings`,
                                defaultMessage: `Bass C4 · Treble C4`,
                              })
                            : e.pitch;
                      return (0, M.jsx)(
                        y,
                        {
                          className: `pointer-events-none absolute z-10 -translate-x-1/2`,
                          contentClassName: `text-xs font-semibold`,
                          contentStyle: { color: n },
                          fill: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                          pointerSide: `top`,
                          stroke: n,
                          strokeWidth: 1,
                          style: {
                            left: q(K(e.index), N),
                            top: `calc(${q(e.staffY, P)} + 8px)`,
                          },
                          children: r,
                        },
                        `staff-label-${e.pitch}`,
                      );
                    }),
                    (0, M.jsx)(`div`, {
                      "aria-hidden": !0,
                      className: `pointer-events-none absolute bottom-1 grid h-5 items-end`,
                      style: {
                        gridTemplateColumns: `repeat(15, minmax(0, 1fr))`,
                        left: q(F, N),
                        width: q(I * 15, N),
                      },
                      children: U.map((e) => {
                        let t = e.index === s,
                          n = u.has(e.index);
                        return (0, M.jsx)(
                          `span`,
                          {
                            className: `text-center text-xs leading-4 font-semibold`,
                            style: {
                              color: t
                                ? `var(--learning-block-accent)`
                                : n
                                  ? `var(--learning-block-color-primary)`
                                  : `var(--black)`,
                            },
                            children: n ? e.pitch : e.letter,
                          },
                          `key-label-${e.pitch}`,
                        );
                      }),
                    }),
                  ],
                }),
              ],
            });
      }),
      (Z = ({ values: e, setValues: t }) => {
        let n = r(),
          i = O(e.selectedIndex),
          a = A(i),
          o = G[a.octave - 3];
        return (0, M.jsx)(u, {
          screenReaderContent: n.formatMessage({
            id: `learning_blocks.grand_staff_piano_map_v5.controls.help`,
            defaultMessage: `Choose a natural pitch from C3 to C5, or drag across the white keys to move through the staff one position at a time.`,
          }),
          children: (0, M.jsx)(g, {
            inputs: [
              m(
                `selectedIndex`,
                {
                  variable: n.formatMessage({
                    id: `learning_blocks.grand_staff_piano_map_v5.controls.octave`,
                    defaultMessage: `Octave`,
                  }),
                  min: 3,
                  max: 5,
                  step: 1,
                },
                { ...e, selectedIndex: i },
                t,
                {
                  options: W,
                  showValueInput: !1,
                  value: a.octave,
                  mapValue: (e) => O((e - 3) * 7 + (i % 7)),
                  ariaLabel: n.formatMessage({
                    id: `learning_blocks.grand_staff_piano_map_v5.controls.octave_aria`,
                    defaultMessage: `Choose an octave`,
                  }),
                  ariaValueText: String(a.octave),
                },
              ),
              m(
                `selectedIndex`,
                { variable: ``, min: 0, max: 6, step: 1 },
                { ...e, selectedIndex: i },
                t,
                {
                  options: o,
                  showValueInput: !1,
                  value: i % 7,
                  mapValue: (e) => O((a.octave - 3) * 7 + e),
                  ariaLabel: n.formatMessage({
                    id: `learning_blocks.grand_staff_piano_map_v5.controls.pitch_aria`,
                    defaultMessage: `Choose a natural pitch`,
                  }),
                  ariaValueText: a.pitch,
                },
              ),
            ],
          }),
        });
      }),
      (Q = ({ values: e }) => {
        let t = r(),
          n = A(e.selectedIndex),
          i = k(n.index)
            .map((e) => e.pitch)
            .join(` · `),
          a =
            n.index === 7
              ? t.formatMessage(
                  {
                    id: `learning_blocks.grand_staff_piano_map_v5.caption.middle_c`,
                    defaultMessage: `C4: below treble = above bass · {comparisons}`,
                  },
                  { comparisons: i },
                )
              : t.formatMessage(
                  {
                    id: `learning_blocks.grand_staff_piano_map_v5.caption.pitch`,
                    defaultMessage: `{pitch} → {pitch} key · same letter: {comparisons}`,
                  },
                  { pitch: n.pitch, comparisons: i },
                );
        return (0, M.jsx)(d, { children: (0, M.jsx)(l, { children: a }) });
      }));
  }))();
}
$();
export { Q as Caption, Z as Controls, X as Visualization };
//# sourceMappingURL=visualization-38f7313313d4.js.map
