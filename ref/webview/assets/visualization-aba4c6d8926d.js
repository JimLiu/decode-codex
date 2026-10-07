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
import { n as f, r as p, t as m } from "./input-selector-group-55b516b8b3e2.js";
import { i as h, r as g } from "./learning-block-stroke-9948196f3e51.js";
import { n as _, t as v } from "./use-learning-block-drag-fe2770a378b9.js";
import { n as y, t as b } from "./learning-block-path-6cee608f096f.js";
import { n as x, t as S } from "./svg-arrow-110061980a04.js";
import {
  a as C,
  c as w,
  i as T,
  l as E,
  n as D,
  o as O,
  s as k,
  t as A,
  u as j,
} from "./model-7501d5f703e7.js";
var M, N, P, F, I, L, R, z, B, V, H, U, W, G;
function K() {
  return (K = e(() => {
    (s(),
      (M = i()),
      n(),
      c(),
      p(),
      v(),
      y(),
      h(),
      x(),
      w(),
      (N = a()),
      (P = {
        oxygen: `var(--learning-block-accent)`,
        hydrogen: `var(--learning-block-color-secondary)`,
        bond: `var(--text-tertiary)`,
        dipole: `var(--learning-block-color-third)`,
      }),
      (F = (e, t = A) => ({
        left: `${(e.x / t.width) * 100}%`,
        top: `${(e.y / t.height) * 100}%`,
      })),
      (I = ({
        kind: e,
        point: t,
        charge: n = !0,
        compact: r = !1,
        active: i = !1,
        canvas: a = A,
      }) =>
        (0, N.jsxs)(`div`, {
          className: `pointer-events-none absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center`,
          style: F(t, a),
          children: [
            (0, N.jsx)(`span`, {
              className: `text-token-text-primary flex items-center justify-center rounded-full text-xs font-semibold ${r ? `h-5 min-w-5` : e === `oxygen` ? `h-9 min-w-9` : `h-7 min-w-7`}`,
              style: {
                background:
                  e === `oxygen`
                    ? `var(--learning-block-accent-surface)`
                    : `color-mix(in srgb, var(--learning-block-color-secondary) 18%, var(--bg-primary))`,
                border: `1.5px solid ${P[e]}`,
                boxShadow: i
                  ? `0 0 0 3px color-mix(in srgb, ${P.dipole} 24%, transparent)`
                  : void 0,
              },
              children: e === `oxygen` ? `O` : `H`,
            }),
            n && !r
              ? (0, N.jsx)(`span`, {
                  className: `text-token-text-secondary text-xs font-semibold`,
                  children: e === `oxygen` ? `δ−` : `δ+`,
                })
              : null,
          ],
        })),
      (L = ({ molecule: e, showDipoles: t = !1 }) =>
        (0, N.jsx)(N.Fragment, {
          children: e.hydrogens.map((n, r) => {
            let i = e.oxygen.x - n.x,
              a = e.oxygen.y - n.y,
              o = Math.hypot(i, a),
              s = r === 0 ? 13 : -13,
              c = { x: (-a / o) * s, y: (i / o) * s };
            return (0, N.jsxs)(
              `g`,
              {
                children: [
                  (0, N.jsx)(g, {
                    color: P.bond,
                    from: e.oxygen,
                    strokeWidth: 3.5,
                    to: n,
                    variant: `solidNeutral`,
                  }),
                  t
                    ? (0, N.jsx)(S, {
                        anchor: {
                          x: n.x + c.x + i * 0.13,
                          y: n.y + c.y + a * 0.13,
                        },
                        color: P.dipole,
                        maxLength: 55,
                        minLength: 55,
                        size: 1,
                        strokeWidth: 2.5,
                        toward: { x: e.oxygen.x + c.x, y: e.oxygen.y + c.y },
                      })
                    : null,
                ],
              },
              r,
            );
          }),
        })),
      (R = E({ x: 142, y: 100 }, -29, 72)),
      (z = E({ x: 122, y: 268 }, 180, 70)),
      (B = { width: 100, height: 100 }),
      (V = E({ x: 23, y: 52 }, T, 20)),
      (H = E({ x: 72, y: 52 }, 0, 20)),
      (U = ({ values: e, setValues: n, presentationMode: i }) => {
        let a = r(),
          s = O(e),
          c = i === `thumbnail`,
          l = (0, M.useRef)(null),
          u = k(s.neighbor.oxygen, s.neighborAngle),
          d = _({
            elementRef: l,
            disabled: c,
            shouldThrottle: () => !1,
            onDrag: ({ target: e, clientX: t, clientY: r, bounds: i }) => {
              let a = ((t - i.left) / i.width) * A.width,
                c = ((r - i.top) / i.height) * A.height;
              if (e === `move`) {
                n(
                  (e) => j({ ...e, neighborX: a, neighborY: c }),
                  o.CHATGPT_MATH_BLOCK_EDIT_TYPE_DRAG_POINT,
                );
                return;
              }
              n(
                (e) =>
                  j({
                    ...e,
                    neighborAngle:
                      (Math.atan2(c - s.neighborY, a - s.neighborX) * 180) /
                      Math.PI,
                  }),
                o.CHATGPT_MATH_BLOCK_EDIT_TYPE_DRAG_POINT,
              );
            },
          }),
          f =
            s.alignment === `bonded`
              ? a.formatMessage({
                  id: `learningBlock.waterPolarity.ariaBonded`,
                  defaultMessage: `The moving water is close and a partially positive hydrogen faces a partially negative oxygen, so a new intermolecular hydrogen bond is shown.`,
                })
              : s.alignment === `misaligned`
                ? a.formatMessage({
                    id: `learningBlock.waterPolarity.ariaMisaligned`,
                    defaultMessage: `The moving water is close but poorly aligned, so it forms no new hydrogen bond.`,
                  })
                : a.formatMessage({
                    id: `learningBlock.waterPolarity.ariaFar`,
                    defaultMessage: `The moving water is too far away to form a new hydrogen bond.`,
                  }),
          p = a.formatMessage(
            {
              id: `learningBlock.waterPolarity.visualAria`,
              defaultMessage: `Bent water has an H O H angle of {angleCount, plural, one {{angle} degree} other {{angle} degrees}}, two lone pairs, a partially negative oxygen, and two partially positive hydrogens. Oxygen pulls shared electrons more strongly, so both O H bond dipoles point toward oxygen and create a net dipole. {state}`,
            },
            { angle: a.formatNumber(T * 2), angleCount: T * 2, state: f },
          );
        if (c)
          return (0, N.jsx)(`div`, {
            "aria-label": p,
            className: `text-token-text-primary mx-auto w-full min-w-0`,
            role: `img`,
            style: { aspectRatio: `1 / 1`, maxHeight: 120, maxWidth: 120 },
            children: (0, N.jsxs)(`div`, {
              className: `relative h-full w-full`,
              children: [
                (0, N.jsxs)(`svg`, {
                  "aria-hidden": !0,
                  className: `absolute inset-0 h-full w-full`,
                  viewBox: `0 0 ${B.width} ${B.height}`,
                  children: [
                    (0, N.jsx)(L, { molecule: V }),
                    (0, N.jsx)(L, { molecule: H }),
                    (0, N.jsx)(g, {
                      color: P.oxygen,
                      from: V.hydrogens[0],
                      opacity: 1,
                      strokeWidth: 3,
                      to: H.oxygen,
                      variant: `guideDashed`,
                    }),
                  ],
                }),
                [V, H].map((e, t) =>
                  (0, N.jsxs)(
                    `div`,
                    {
                      children: [
                        (0, N.jsx)(I, {
                          canvas: B,
                          compact: !0,
                          kind: `oxygen`,
                          point: e.oxygen,
                        }),
                        e.hydrogens.map((e, t) =>
                          (0, N.jsx)(
                            I,
                            {
                              canvas: B,
                              compact: !0,
                              kind: `hydrogen`,
                              point: e,
                            },
                            t,
                          ),
                        ),
                      ],
                    },
                    t,
                  ),
                ),
              ],
            }),
          });
        let m = ((90 - T) * Math.PI) / 180,
          h = ((90 + T) * Math.PI) / 180,
          v = { x: D.x + Math.cos(m) * 46, y: D.y + Math.sin(m) * 46 },
          y = { x: D.x + Math.cos(h) * 46, y: D.y + Math.sin(h) * 46 };
        return (0, N.jsxs)(`div`, {
          "aria-label": p,
          className: `text-token-text-primary w-full min-w-0`,
          role: `img`,
          children: [
            (0, N.jsxs)(`div`, {
              className: `text-token-text-secondary flex flex-wrap items-center justify-center gap-x-4 gap-y-0.5 px-6 text-xs`,
              children: [
                (0, N.jsxs)(`span`, {
                  className: `inline-flex items-center gap-1.5`,
                  children: [
                    (0, N.jsx)(`span`, {
                      className: `inline-block h-1 w-5 rounded-full`,
                      style: { background: P.bond },
                    }),
                    (0, N.jsx)(t, {
                      id: `learningBlock.waterPolarity.covalent`,
                      defaultMessage: `polar covalent O–H`,
                    }),
                  ],
                }),
                (0, N.jsxs)(`span`, {
                  className: `inline-flex items-center gap-1.5`,
                  children: [
                    (0, N.jsx)(`span`, {
                      className: `inline-block w-5 border-t-2 border-dashed`,
                      style: { borderColor: P.oxygen },
                    }),
                    (0, N.jsx)(t, {
                      id: `learningBlock.waterPolarity.hydrogen`,
                      defaultMessage: `hydrogen bond H···O`,
                    }),
                  ],
                }),
                (0, N.jsxs)(`span`, {
                  className: `inline-flex items-center gap-1.5`,
                  children: [
                    (0, N.jsx)(`span`, {
                      className: `inline-block h-0.5 w-5`,
                      style: { background: P.dipole },
                    }),
                    (0, N.jsx)(t, {
                      id: `learningBlock.waterPolarity.dipole`,
                      defaultMessage: `O pulls shared e−`,
                    }),
                  ],
                }),
              ],
            }),
            (0, N.jsx)(`div`, {
              className: `text-token-text-secondary mt-0.5 text-center text-xs`,
              children: (0, N.jsx)(t, {
                id: `learningBlock.waterPolarity.drag`,
                defaultMessage: `Drag outlined O · drag ring to rotate`,
              }),
            }),
            (0, N.jsx)(`div`, {
              className: `flex w-full items-center justify-center px-6 pb-4`,
              children: (0, N.jsxs)(`div`, {
                className: `relative w-full`,
                style: {
                  aspectRatio: `${A.width} / ${A.height}`,
                  maxWidth: A.width,
                },
                children: [
                  (0, N.jsxs)(`svg`, {
                    "aria-hidden": !0,
                    className: `absolute inset-0 h-full w-full touch-none`,
                    onPointerCancel: d.handlePointerEnd,
                    onPointerMove: d.handlePointerMove,
                    onPointerUp: d.handlePointerEnd,
                    ref: l,
                    viewBox: `0 0 ${A.width} ${A.height}`,
                    children: [
                      (0, N.jsx)(L, { molecule: R }),
                      (0, N.jsx)(L, { molecule: z }),
                      (0, N.jsx)(L, { molecule: s.central, showDipoles: !0 }),
                      (0, N.jsx)(L, { molecule: s.neighbor }),
                      (0, N.jsx)(g, {
                        color: P.oxygen,
                        from: R.hydrogens[1],
                        opacity: 1,
                        strokeWidth: 2.5,
                        to: D,
                        variant: `guideDashed`,
                      }),
                      (0, N.jsx)(g, {
                        color: P.oxygen,
                        from: s.central.hydrogens[1],
                        opacity: 1,
                        strokeWidth: 2.5,
                        to: z.oxygen,
                        variant: `guideDashed`,
                      }),
                      s.hydrogenBond
                        ? (0, N.jsx)(g, {
                            color: P.oxygen,
                            from: s.hydrogenBond.hydrogen,
                            opacity: 1,
                            strokeWidth: 3.5,
                            to: s.hydrogenBond.oxygen,
                            variant: `guideDashed`,
                          })
                        : null,
                      (0, N.jsx)(b, {
                        color: `var(--text-tertiary)`,
                        path: `M ${v.x} ${v.y} A 46 46 0 0 1 ${y.x} ${y.y}`,
                        strokeWidth: 1.8,
                        variant: `solidNeutral`,
                      }),
                      (0, N.jsx)(S, {
                        anchor: { x: D.x, y: 326 },
                        color: P.oxygen,
                        maxLength: 62,
                        minLength: 62,
                        size: 1,
                        strokeWidth: 3,
                        toward: { x: D.x, y: 245 },
                      }),
                      [
                        [-17, -27],
                        [-8, -36],
                        [8, -36],
                        [17, -27],
                      ].map(([e, t], n) =>
                        (0, N.jsx)(
                          `circle`,
                          {
                            cx: D.x + e,
                            cy: D.y + t,
                            fill: `var(--text-secondary)`,
                            r: 2.6,
                          },
                          n,
                        ),
                      ),
                      (0, N.jsx)(g, {
                        color: P.dipole,
                        from: s.neighbor.oxygen,
                        opacity: 0.8,
                        strokeWidth: 1.7,
                        to: u,
                        variant: `guideDashed`,
                      }),
                      (0, N.jsx)(`circle`, {
                        cx: u.x,
                        cy: u.y,
                        fill: `var(--bg-primary)`,
                        onPointerDown: (e) => d.startDrag(`rotate`, e),
                        r: 11,
                        stroke: P.dipole,
                        strokeWidth: 2.5,
                        style: { cursor: `grab` },
                      }),
                      (0, N.jsx)(`circle`, {
                        cx: s.neighborX,
                        cy: s.neighborY,
                        fill: `transparent`,
                        onPointerDown: (e) => d.startDrag(`move`, e),
                        r: 30,
                        style: { cursor: `grab` },
                      }),
                    ],
                  }),
                  [R, z, s.central, s.neighbor].map((e, t) =>
                    (0, N.jsxs)(
                      `div`,
                      {
                        children: [
                          (0, N.jsx)(I, {
                            active: t === 3,
                            compact: t < 2,
                            kind: `oxygen`,
                            point: e.oxygen,
                          }),
                          e.hydrogens.map((e, n) =>
                            (0, N.jsx)(
                              I,
                              { compact: t < 2, kind: `hydrogen`, point: e },
                              n,
                            ),
                          ),
                        ],
                      },
                      t,
                    ),
                  ),
                  (0, N.jsx)(`span`, {
                    className: `text-token-text-secondary pointer-events-none absolute -translate-x-1/2 text-xs`,
                    style: F({ x: D.x + 90, y: 12 }),
                    children: (0, N.jsx)(t, {
                      id: `learningBlock.waterPolarity.lonePairs`,
                      defaultMessage: `2 lone pairs`,
                    }),
                  }),
                  (0, N.jsx)(`span`, {
                    className: `text-token-text-secondary pointer-events-none absolute -translate-x-1/2 text-xs font-semibold`,
                    style: F({ x: D.x, y: 242 }),
                    children: a.formatMessage(
                      {
                        id: `learningBlock.waterPolarity.bondAngle`,
                        defaultMessage: `{angle}°`,
                      },
                      { angle: a.formatNumber(T * 2) },
                    ),
                  }),
                  (0, N.jsx)(`span`, {
                    className: `pointer-events-none absolute text-xs font-semibold`,
                    style: { ...F({ x: D.x + 22, y: 303 }), color: P.oxygen },
                    children: (0, N.jsx)(t, {
                      id: `learningBlock.waterPolarity.netDipole`,
                      defaultMessage: `net dipole`,
                    }),
                  }),
                ],
              }),
            }),
          ],
        });
      }),
      (W = ({ values: e, setValues: t }) => {
        let n = r(),
          i = O(e);
        return (0, N.jsx)(u, {
          screenReaderContent: n.formatMessage({
            id: `learningBlock.waterPolarity.controlHelp`,
            defaultMessage: `Move the outlined water horizontally or vertically, then rotate it. A new hydrogen bond appears only when a partially positive hydrogen faces a nearby partially negative oxygen.`,
          }),
          children: (0, N.jsx)(m, {
            inputs: [
              f(`neighborX`, { ...C.x, step: 1 }, e, t, {
                variable: n.formatMessage({
                  id: `learningBlock.waterPolarity.horizontal`,
                  defaultMessage: `Horizontal`,
                }),
                ariaLabel: n.formatMessage({
                  id: `learningBlock.waterPolarity.horizontalAria`,
                  defaultMessage: `Move neighboring water horizontally`,
                }),
                value: i.neighborX,
                showValueInput: !1,
              }),
              f(`neighborY`, { ...C.y, step: 1 }, e, t, {
                variable: n.formatMessage({
                  id: `learningBlock.waterPolarity.vertical`,
                  defaultMessage: `Vertical`,
                }),
                ariaLabel: n.formatMessage({
                  id: `learningBlock.waterPolarity.verticalAria`,
                  defaultMessage: `Move neighboring water vertically`,
                }),
                value: i.neighborY,
                showValueInput: !1,
              }),
              f(`neighborAngle`, { ...C.angle, step: 1, unit: `°` }, e, t, {
                variable: n.formatMessage({
                  id: `learningBlock.waterPolarity.rotate`,
                  defaultMessage: `Rotate`,
                }),
                ariaLabel: n.formatMessage({
                  id: `learningBlock.waterPolarity.rotateAria`,
                  defaultMessage: `Rotate neighboring water`,
                }),
                value: i.neighborAngle,
                showValueInput: !1,
              }),
            ],
          }),
        });
      }),
      (G = ({ values: e }) => {
        let n = O(e);
        return (0, N.jsx)(d, {
          reserveLines: 2,
          children: (0, N.jsx)(l, {
            content:
              n.alignment === `bonded`
                ? (0, N.jsx)(t, {
                    id: `learningBlock.waterPolarity.captionBonded`,
                    defaultMessage: `Moving water: δ+ H···δ− O forms a new H bond`,
                  })
                : n.alignment === `misaligned`
                  ? (0, N.jsx)(t, {
                      id: `learningBlock.waterPolarity.captionMisaligned`,
                      defaultMessage: `Rotate moving water: δ+ H must face δ− O`,
                    })
                  : (0, N.jsx)(t, {
                      id: `learningBlock.waterPolarity.captionFar`,
                      defaultMessage: `Bring moving water closer to form an H bond`,
                    }),
          }),
        });
      }));
  }))();
}
K();
export { G as Caption, W as Controls, U as Visualization };
//# sourceMappingURL=visualization-aba4c6d8926d.js.map
