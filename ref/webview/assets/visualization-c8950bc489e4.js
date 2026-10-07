import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Oin as n,
  Rin as r,
  cfn as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { n as o, t as s } from "./learning-block-time-loop-b6cb74cababb.js";
import {
  a as c,
  n as l,
  r as u,
  t as d,
} from "./control-panel-8a714d48e044.js";
import { n as f, r as p, t as m } from "./input-selector-group-55b516b8b3e2.js";
import { o as h, u as g } from "./learning-block-pointer-label-ef1d0378e54b.js";
import { n as _, t as v } from "./learning-block-path-6cee608f096f.js";
import { n as y, t as b } from "./svg-arrow-110061980a04.js";
var x, S, C;
function w() {
  return (w = e(() => {
    ((x = (e, t) => (Number.isFinite(e) ? Math.min(100, Math.max(0, e)) : t)),
      (S = (e) => {
        let t = x(e.recharge, 55),
          n = x(e.pumping, 35),
          r = 195 - t * 0.82,
          i = (n / 100) * (78 - t * 0.22),
          a = Math.min(i, 263 - r),
          o = r + a,
          s = 263 - o,
          c = Math.max(0, 246 - o);
        return {
          recharge: t,
          pumping: n,
          regionalWaterTableY: r,
          drawdown: a,
          wellWaterY: o,
          saturatedThickness: s,
          waterAboveIntake: c,
          supply: c <= 0 ? `dry` : c < 18 ? `limited` : `steady`,
        };
      }),
      (C = (e, t) => {
        let n = (t - 532) / 72;
        return Math.min(
          263,
          e.regionalWaterTableY + e.drawdown * Math.exp(-(n ** 2)),
        );
      }));
  }))();
}
var T, E, D, O, k, A, j, M, N, P, F, I, L, R, z, B, V, H;
function U() {
  return (U = e(() => {
    ((T = i()),
      n(),
      c(),
      p(),
      g(),
      _(),
      o(),
      y(),
      w(),
      (E = a()),
      (D = `var(--learning-block-color-secondary)`),
      (O = `var(--learning-block-accent)`),
      (k = `var(--learning-block-color-companion)`),
      (A = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (j = t({
        "learningBlocks.aquiferAndGroundwater.supplyStateDry": {
          id: `learningBlocks.aquiferAndGroundwater.supplyStateDry`,
          defaultMessage: `dry`,
        },
        "learningBlocks.aquiferAndGroundwater.supplyStateLimited": {
          id: `learningBlocks.aquiferAndGroundwater.supplyStateLimited`,
          defaultMessage: `limited`,
        },
        "learningBlocks.aquiferAndGroundwater.supplyStateSteady": {
          id: `learningBlocks.aquiferAndGroundwater.supplyStateSteady`,
          defaultMessage: `steady`,
        },
        "learningBlocks.aquiferAndGroundwater.supplyDry": {
          id: `learningBlocks.aquiferAndGroundwater.supplyDry`,
          defaultMessage: `The water table falls below the intake, so the well can run dry`,
        },
        "learningBlocks.aquiferAndGroundwater.supplyLimited": {
          id: `learningBlocks.aquiferAndGroundwater.supplyLimited`,
          defaultMessage: `Only a thin saturated layer reaches the intake, limiting the well supply`,
        },
        "learningBlocks.aquiferAndGroundwater.supplyNoPumping": {
          id: `learningBlocks.aquiferAndGroundwater.supplyNoPumping`,
          defaultMessage: `With no pumping, the water table stays level and the well remains supplied`,
        },
        "learningBlocks.aquiferAndGroundwater.supplySteadyRecharge": {
          id: `learningBlocks.aquiferAndGroundwater.supplySteadyRecharge`,
          defaultMessage: `Recharge keeps the intake submerged, so groundwater continues to reach the well`,
        },
        "learningBlocks.aquiferAndGroundwater.supplySteadyDrawdown": {
          id: `learningBlocks.aquiferAndGroundwater.supplySteadyDrawdown`,
          defaultMessage: `Pumping lowers the water table near the well, while enough saturated aquifer still reaches the intake`,
        },
        "learningBlocks.aquiferAndGroundwater.ariaLevel": {
          id: `learningBlocks.aquiferAndGroundwater.ariaLevel`,
          defaultMessage: `Unconfined aquifer cross-section. Recharge is {recharge, plural, one {# percent} other {# percent}} and pumping is {pumping, plural, one {# percent} other {# percent}}. The water table is level, and the well supply is {supply}.`,
        },
        "learningBlocks.aquiferAndGroundwater.ariaDrawdown": {
          id: `learningBlocks.aquiferAndGroundwater.ariaDrawdown`,
          defaultMessage: `Unconfined aquifer cross-section. Recharge is {recharge, plural, one {# percent} other {# percent}} and pumping is {pumping, plural, one {# percent} other {# percent}}. The water table dips toward the well, and the well supply is {supply}.`,
        },
        "learningBlocks.aquiferAndGroundwater.rechargeLabel": {
          id: `learningBlocks.aquiferAndGroundwater.rechargeLabel`,
          defaultMessage: `Recharge`,
        },
        "learningBlocks.aquiferAndGroundwater.wellLabel": {
          id: `learningBlocks.aquiferAndGroundwater.wellLabel`,
          defaultMessage: `Pumping well`,
        },
        "learningBlocks.aquiferAndGroundwater.unsaturatedLabel": {
          id: `learningBlocks.aquiferAndGroundwater.unsaturatedLabel`,
          defaultMessage: `Unsaturated zone`,
        },
        "learningBlocks.aquiferAndGroundwater.waterTableLabel": {
          id: `learningBlocks.aquiferAndGroundwater.waterTableLabel`,
          defaultMessage: `Water table`,
        },
        "learningBlocks.aquiferAndGroundwater.aquiferLabel": {
          id: `learningBlocks.aquiferAndGroundwater.aquiferLabel`,
          defaultMessage: `Saturated aquifer`,
        },
        "learningBlocks.aquiferAndGroundwater.baseLabel": {
          id: `learningBlocks.aquiferAndGroundwater.baseLabel`,
          defaultMessage: `Low-permeability base`,
        },
        "learningBlocks.aquiferAndGroundwater.animation": {
          id: `learningBlocks.aquiferAndGroundwater.animation`,
          defaultMessage: `Groundwater recharge and flow animation`,
        },
        "learningBlocks.aquiferAndGroundwater.rechargeControl": {
          id: `learningBlocks.aquiferAndGroundwater.rechargeControl`,
          defaultMessage: `Recharge`,
        },
        "learningBlocks.aquiferAndGroundwater.pumpingControl": {
          id: `learningBlocks.aquiferAndGroundwater.pumpingControl`,
          defaultMessage: `Well pumping`,
        },
        "learningBlocks.aquiferAndGroundwater.instructions": {
          id: `learningBlocks.aquiferAndGroundwater.instructions`,
          defaultMessage: `Adjust recharge and well pumping to compare the water table and well supply.`,
        },
        "learningBlocks.aquiferAndGroundwater.rechargeValue": {
          id: `learningBlocks.aquiferAndGroundwater.rechargeValue`,
          defaultMessage: `{value, plural, one {# percent} other {# percent}} recharge`,
        },
        "learningBlocks.aquiferAndGroundwater.pumpingValue": {
          id: `learningBlocks.aquiferAndGroundwater.pumpingValue`,
          defaultMessage: `{value, plural, one {# percent} other {# percent}} well pumping`,
        },
      })),
      (M = (e, t, n, r) => e.formatMessage({ ...j[t], defaultMessage: n }, r)),
      (N = (e, t) =>
        t.supply === `dry`
          ? M(e, `learningBlocks.aquiferAndGroundwater.supplyStateDry`, `dry`)
          : t.supply === `limited`
            ? M(
                e,
                `learningBlocks.aquiferAndGroundwater.supplyStateLimited`,
                `limited`,
              )
            : M(
                e,
                `learningBlocks.aquiferAndGroundwater.supplyStateSteady`,
                `steady`,
              )),
      (P = (e, t) =>
        t.supply === `dry`
          ? M(
              e,
              `learningBlocks.aquiferAndGroundwater.supplyDry`,
              `The water table falls below the intake, so the well can run dry`,
            )
          : t.supply === `limited`
            ? M(
                e,
                `learningBlocks.aquiferAndGroundwater.supplyLimited`,
                `Only a thin saturated layer reaches the intake, limiting the well supply`,
              )
            : t.pumping === 0
              ? M(
                  e,
                  `learningBlocks.aquiferAndGroundwater.supplyNoPumping`,
                  `With no pumping, the water table stays level and the well remains supplied`,
                )
              : t.recharge >= t.pumping
                ? M(
                    e,
                    `learningBlocks.aquiferAndGroundwater.supplySteadyRecharge`,
                    `Recharge keeps the intake submerged, so groundwater continues to reach the well`,
                  )
                : M(
                    e,
                    `learningBlocks.aquiferAndGroundwater.supplySteadyDrawdown`,
                    `Pumping lowers the water table near the well, while enough saturated aquifer still reaches the intake`,
                  )),
      (F = (e, t) => {
        let n = {
          recharge: Math.round(t.recharge),
          pumping: Math.round(t.pumping),
          supply: N(e, t),
        };
        return t.pumping === 0
          ? M(
              e,
              `learningBlocks.aquiferAndGroundwater.ariaLevel`,
              `Unconfined aquifer cross-section. Recharge is {recharge, plural, one {# percent} other {# percent}} and pumping is {pumping, plural, one {# percent} other {# percent}}. The water table is level, and the well supply is {supply}.`,
              n,
            )
          : M(
              e,
              `learningBlocks.aquiferAndGroundwater.ariaDrawdown`,
              `Unconfined aquifer cross-section. Recharge is {recharge, plural, one {# percent} other {# percent}} and pumping is {pumping, plural, one {# percent} other {# percent}}. The water table dips toward the well, and the well supply is {supply}.`,
              n,
            );
      }),
      (I = ({ children: e, pointerSide: t, secondary: n = !1, style: r }) =>
        (0, E.jsx)(h, {
          className: `pointer-events-none absolute z-10`,
          contentClassName: `text-xs font-semibold ${n ? `text-token-text-secondary` : `text-token-text-primary`}`,
          fill: A,
          paddingX: 5,
          pointerHeight: 6,
          pointerSide: t,
          style: r,
          children: e,
        })),
      (L = (e) => {
        let t = Array.from({ length: 85 }, (t, n) => {
          let r = 28 + (644 / 84) * n;
          return { x: r, y: C(e, r) };
        });
        return {
          points: t,
          fill: `${t.map((e, t) => `${t === 0 ? `M` : `L`} ${e.x} ${e.y}`).join(` `)} L 672 263 L 28 263 Z`,
        };
      }),
      (R = ({ state: e, aria: t }) => {
        let n = Array.from({ length: 41 }, (t, n) => {
            let r = 28 + (644 / 40) * n;
            return {
              x: 8 + (104 / 40) * n,
              y: 18 + ((C(e, r) - 78) / 185) * 68,
            };
          }),
          r = n.map((e, t) => `${t === 0 ? `M` : `L`} ${e.x} ${e.y}`).join(` `),
          i = 18 + ((e.wellWaterY - 78) / 185) * 68,
          a = e.pumping > 0 && e.supply !== `dry`;
        return (0, E.jsx)(`div`, {
          "aria-label": t,
          className: `h-full w-full`,
          role: `img`,
          children: (0, E.jsxs)(`svg`, {
            "aria-hidden": `true`,
            className: `h-full w-full`,
            preserveAspectRatio: `xMidYMid meet`,
            viewBox: `0 0 120 100`,
            children: [
              (0, E.jsx)(`path`, {
                d: `M 8 18 C 25 15, 39 21, 58 18 C 78 15, 92 22, 112 18 L 112 86 L 8 86 Z`,
                fill: `color-mix(in srgb, var(--learning-block-color-companion) 18%, var(--bg-primary))`,
              }),
              (0, E.jsx)(`path`, {
                d: `${r} L 112 86 L 8 86 Z`,
                fill: `color-mix(in srgb, var(--learning-block-color-secondary) 48%, var(--bg-primary))`,
              }),
              (0, E.jsx)(v, {
                color: D,
                points: n,
                strokeWidth: 2.8,
                variant: `solidAccent`,
              }),
              (0, E.jsx)(v, {
                color: `var(--text-secondary)`,
                path: `M 8 18 C 25 15, 39 21, 58 18 C 78 15, 92 22, 112 18`,
                strokeWidth: 2,
                variant: `solidNeutral`,
              }),
              (0, E.jsx)(`rect`, {
                fill: `color-mix(in srgb, var(--text-tertiary) 28%, var(--bg-primary))`,
                height: `7`,
                width: `104`,
                x: `8`,
                y: `86`,
              }),
              (0, E.jsx)(v, {
                color: `var(--text-secondary)`,
                path: `M 8 86 L 112 86`,
                strokeWidth: 2,
                variant: `solidNeutral`,
              }),
              e.recharge > 0
                ? (0, E.jsx)(b, {
                    anchor: { x: 32, y: 3 },
                    color: k,
                    maxLength: Math.max(15, n[9].y - 7),
                    minLength: 12,
                    size: Math.max(0.4, e.recharge / 100),
                    strokeWidth: 2.4,
                    toward: { x: 32, y: n[9].y },
                  })
                : null,
              a
                ? (0, E.jsx)(b, {
                    anchor: { x: 50, y: 81 },
                    color: D,
                    maxLength: 28,
                    minLength: 16,
                    size: Math.max(0.45, e.pumping / 100),
                    strokeWidth: 2.5,
                    toward: { x: 83, y: 81 },
                  })
                : null,
              (0, E.jsx)(`rect`, {
                fill: A,
                height: `73`,
                rx: `2`,
                stroke: `var(--text-primary)`,
                strokeWidth: `2.8`,
                width: `9`,
                x: `86`,
                y: `11`,
              }),
              e.supply === `dry`
                ? null
                : (0, E.jsx)(`rect`, {
                    fill: D,
                    height: Math.max(0, 84 - i),
                    width: `5`,
                    x: `88`,
                    y: i,
                  }),
              (0, E.jsx)(v, {
                color: `var(--text-primary)`,
                path: `M 84 84 L 97 84`,
                strokeWidth: 2.5,
                variant: `solidNeutral`,
              }),
            ],
          }),
        });
      }),
      (z = ({ aria: e, intl: t, progress: n, state: r }) => {
        let i = (0, T.useId)().replaceAll(`:`, ``),
          a = `${i}-aquifer-dry-pores`,
          o = `${i}-aquifer-wet-pores`,
          s = `${i}-aquifer-base`,
          { points: c, fill: l } = L(r),
          u = [115, 210, 306, 401, 462],
          d = u.slice(
            0,
            Math.max(
              +(r.recharge > 0),
              Math.round((r.recharge / 100) * u.length),
            ),
          ),
          f = r.pumping > 0 && r.supply !== `dry`,
          p = Math.max(0.42, r.pumping / 100),
          m = `${(r.regionalWaterTableY / 300) * 100}%`;
        return (0, E.jsx)(`div`, {
          "aria-label": e,
          className: `text-token-text-primary flex h-full min-h-0 items-center justify-center px-6 pt-6 pb-14`,
          role: `img`,
          style: {
            height: `clamp(272px, 36cqw, 336px)`,
            marginInlineStart: `50%`,
            transform: `translateX(-50%)`,
            width: `min(200%, 100cqw)`,
          },
          children: (0, E.jsxs)(`div`, {
            className: `relative h-full min-h-0 w-full`,
            children: [
              (0, E.jsxs)(`svg`, {
                "aria-hidden": `true`,
                className: `h-full w-full`,
                preserveAspectRatio: `none`,
                viewBox: `0 0 700 300`,
                children: [
                  (0, E.jsxs)(`defs`, {
                    children: [
                      (0, E.jsxs)(`pattern`, {
                        height: `24`,
                        id: a,
                        patternUnits: `userSpaceOnUse`,
                        width: `36`,
                        children: [
                          (0, E.jsx)(`ellipse`, {
                            cx: `8`,
                            cy: `7`,
                            fill: A,
                            opacity: `0.94`,
                            rx: `4.8`,
                            ry: `2.4`,
                            transform: `rotate(-18 8 7)`,
                          }),
                          (0, E.jsx)(`ellipse`, {
                            cx: `27`,
                            cy: `17`,
                            fill: A,
                            opacity: `0.94`,
                            rx: `4.2`,
                            ry: `2.2`,
                            transform: `rotate(20 27 17)`,
                          }),
                        ],
                      }),
                      (0, E.jsxs)(`pattern`, {
                        height: `24`,
                        id: o,
                        patternUnits: `userSpaceOnUse`,
                        width: `36`,
                        children: [
                          (0, E.jsx)(`ellipse`, {
                            cx: `8`,
                            cy: `7`,
                            fill: D,
                            opacity: `0.88`,
                            rx: `4.8`,
                            ry: `2.4`,
                            transform: `rotate(-18 8 7)`,
                          }),
                          (0, E.jsx)(`ellipse`, {
                            cx: `27`,
                            cy: `17`,
                            fill: D,
                            opacity: `0.88`,
                            rx: `4.2`,
                            ry: `2.2`,
                            transform: `rotate(20 27 17)`,
                          }),
                        ],
                      }),
                      (0, E.jsx)(`pattern`, {
                        height: `11`,
                        id: s,
                        patternUnits: `userSpaceOnUse`,
                        width: `13`,
                        children: (0, E.jsx)(`path`, {
                          d: `M -2 11 L 9 0 M 6 13 L 17 2`,
                          fill: `none`,
                          opacity: `0.8`,
                          stroke: A,
                          strokeWidth: `1.8`,
                        }),
                      }),
                    ],
                  }),
                  (0, E.jsx)(`path`, {
                    d: `M 28 78 C 100 67, 144 83, 218 80 C 292 76, 341 67, 412 77 C 491 89, 562 77, 672 86 L 672 263 L 28 263 Z`,
                    fill: `color-mix(in srgb, var(--learning-block-color-companion) 18%, var(--bg-primary))`,
                  }),
                  (0, E.jsx)(`path`, {
                    d: `M 28 78 C 100 67, 144 83, 218 80 C 292 76, 341 67, 412 77 C 491 89, 562 77, 672 86 L 672 263 L 28 263 Z`,
                    fill: `url(#${a})`,
                  }),
                  (0, E.jsx)(`path`, {
                    d: l,
                    fill: `color-mix(in srgb, var(--learning-block-color-secondary) 28%, var(--bg-primary))`,
                  }),
                  (0, E.jsx)(`path`, { d: l, fill: `url(#${o})` }),
                  (0, E.jsx)(v, {
                    color: D,
                    dashArray: `7 5`,
                    points: c,
                    strokeWidth: 3.6,
                    variant: `guideDashed`,
                  }),
                  (0, E.jsx)(v, {
                    color: `var(--text-secondary)`,
                    path: `M 28 78 C 100 67, 144 83, 218 80 C 292 76, 341 67, 412 77 C 491 89, 562 77, 672 86`,
                    strokeWidth: 2.4,
                    variant: `solidNeutral`,
                  }),
                  (0, E.jsx)(`rect`, {
                    fill: `color-mix(in srgb, var(--text-tertiary) 23%, var(--bg-primary))`,
                    height: `24`,
                    width: `644`,
                    x: `28`,
                    y: 263,
                  }),
                  (0, E.jsx)(`rect`, {
                    fill: `url(#${s})`,
                    height: `24`,
                    width: `644`,
                    x: `28`,
                    y: 263,
                  }),
                  (0, E.jsx)(v, {
                    color: `var(--text-secondary)`,
                    path: `M 28 263 L 672 263`,
                    strokeWidth: 2.5,
                    variant: `solidNeutral`,
                  }),
                  d.map((e, t) => {
                    let i = C(r, e),
                      a = 34 + (t % 2) * 7,
                      o = (n + t * 0.19) % 1;
                    return (0, E.jsxs)(
                      `g`,
                      {
                        children: [
                          (0, E.jsx)(b, {
                            anchor: { x: e, y: a },
                            color: k,
                            maxLength: Math.max(20, i - a - 4),
                            minLength: 18,
                            size: 1,
                            strokeWidth: 2.6,
                            toward: { x: e, y: i },
                          }),
                          (0, E.jsx)(`circle`, {
                            cx: e,
                            cy: a + o * (i - a - 7),
                            fill: k,
                            r: `3.5`,
                          }),
                        ],
                      },
                      e,
                    );
                  }),
                  f
                    ? (0, E.jsxs)(E.Fragment, {
                        children: [
                          (0, E.jsx)(b, {
                            anchor: { x: 315, y: 248 },
                            color: D,
                            maxLength: 94,
                            minLength: 52,
                            size: p,
                            strokeWidth: 4,
                            toward: { x: 428, y: 248 },
                          }),
                          (0, E.jsx)(b, {
                            anchor: { x: 430, y: 248 },
                            color: D,
                            maxLength: 82,
                            minLength: 42,
                            size: p,
                            strokeWidth: 4,
                            toward: { x: 522, y: 248 },
                          }),
                          (0, E.jsx)(b, {
                            anchor: { x: 660, y: 248 },
                            color: D,
                            maxLength: 94,
                            minLength: 52,
                            size: p,
                            strokeWidth: 4,
                            toward: { x: 545, y: 248 },
                          }),
                          (0, E.jsx)(`circle`, {
                            cx: 315 + n * 205,
                            cy: `248`,
                            fill: D,
                            r: `4`,
                          }),
                          (0, E.jsx)(`circle`, {
                            cx: 660 - ((n + 0.34) % 1) * 114,
                            cy: `248`,
                            fill: D,
                            r: `4`,
                          }),
                        ],
                      })
                    : null,
                  (0, E.jsx)(`rect`, {
                    fill: A,
                    height: `217`,
                    rx: `5`,
                    stroke: `var(--text-primary)`,
                    strokeWidth: `2.6`,
                    width: `22`,
                    x: 521,
                    y: `40`,
                  }),
                  r.supply === `dry`
                    ? null
                    : (0, E.jsx)(`rect`, {
                        fill: D,
                        height: 257 - r.wellWaterY,
                        opacity: `0.86`,
                        width: `14`,
                        x: 525,
                        y: r.wellWaterY,
                      }),
                  (0, E.jsx)(v, {
                    color: `var(--text-primary)`,
                    path: `M 521 55 L 508 55 L 508 47 M 521 44 L 544 44`,
                    strokeWidth: 3,
                    variant: `solidNeutral`,
                  }),
                  f
                    ? (0, E.jsx)(b, {
                        anchor: { x: 507, y: 44 },
                        color: O,
                        maxLength: 27,
                        minLength: 14,
                        size: p,
                        strokeWidth: 3,
                        toward: { x: 507, y: 9 },
                      })
                    : null,
                  (0, E.jsx)(v, {
                    color: `var(--text-primary)`,
                    path: `M 515 246 L 549 246`,
                    strokeWidth: 3,
                    variant: `solidNeutral`,
                  }),
                ],
              }),
              (0, E.jsx)(I, {
                pointerSide: `bottom`,
                secondary: !0,
                style: { left: `1%`, top: `0` },
                children: M(
                  t,
                  `learningBlocks.aquiferAndGroundwater.rechargeLabel`,
                  `Recharge`,
                ),
              }),
              (0, E.jsx)(I, {
                pointerSide: `bottom`,
                secondary: !0,
                style: { right: `1%`, top: `0` },
                children: M(
                  t,
                  `learningBlocks.aquiferAndGroundwater.wellLabel`,
                  `Pumping well`,
                ),
              }),
              (0, E.jsx)(I, {
                pointerSide: `bottom`,
                secondary: !0,
                style: { left: `1%`, top: `20%` },
                children: M(
                  t,
                  `learningBlocks.aquiferAndGroundwater.unsaturatedLabel`,
                  `Unsaturated zone`,
                ),
              }),
              (0, E.jsx)(I, {
                pointerSide: `top`,
                style: { left: `1%`, top: m },
                children: M(
                  t,
                  `learningBlocks.aquiferAndGroundwater.waterTableLabel`,
                  `Water table`,
                ),
              }),
              (0, E.jsx)(I, {
                pointerSide: `top`,
                style: { left: `1%`, top: `76%` },
                children: M(
                  t,
                  `learningBlocks.aquiferAndGroundwater.aquiferLabel`,
                  `Saturated aquifer`,
                ),
              }),
              (0, E.jsx)(I, {
                pointerSide: `top`,
                secondary: !0,
                style: { left: `1%`, top: `92%` },
                children: M(
                  t,
                  `learningBlocks.aquiferAndGroundwater.baseLabel`,
                  `Low-permeability base`,
                ),
              }),
            ],
          }),
        });
      }),
      (B = ({ values: e, presentationMode: t = `standard` }) => {
        let n = r(),
          i = S(e),
          a = F(n, i);
        return t === `thumbnail`
          ? (0, E.jsx)(R, { aria: a, state: i })
          : (0, E.jsx)(`div`, {
              className: `@container mx-auto w-full max-w-[760px]`,
              children: (0, E.jsx)(s, {
                ariaLabel: M(
                  n,
                  `learningBlocks.aquiferAndGroundwater.animation`,
                  `Groundwater recharge and flow animation`,
                ),
                durationSeconds: 3.2,
                timeStepSeconds: 0.12,
                children: ({ progress: e }) =>
                  (0, E.jsx)(z, { aria: a, intl: n, progress: e, state: i }),
              }),
            });
      }),
      (V = ({ values: e, setValues: t }) => {
        let n = r(),
          i = S(e),
          a = { recharge: i.recharge, pumping: i.pumping },
          o = M(
            n,
            `learningBlocks.aquiferAndGroundwater.rechargeControl`,
            `Recharge`,
          ),
          s = M(
            n,
            `learningBlocks.aquiferAndGroundwater.pumpingControl`,
            `Well pumping`,
          );
        return (0, E.jsx)(u, {
          screenReaderContent: M(
            n,
            `learningBlocks.aquiferAndGroundwater.instructions`,
            `Adjust recharge and well pumping to compare the water table and well supply.`,
          ),
          children: (0, E.jsx)(m, {
            inputs: [
              f(
                `recharge`,
                { min: 0, max: 100, step: 1, variable: o, unit: `%` },
                a,
                t,
                {
                  ariaLabel: o,
                  ariaValueText: M(
                    n,
                    `learningBlocks.aquiferAndGroundwater.rechargeValue`,
                    `{value, plural, one {# percent} other {# percent}} recharge`,
                    { value: Math.round(i.recharge) },
                  ),
                },
              ),
              f(
                `pumping`,
                { min: 0, max: 100, step: 1, variable: s, unit: `%` },
                a,
                t,
                {
                  ariaLabel: s,
                  ariaValueText: M(
                    n,
                    `learningBlocks.aquiferAndGroundwater.pumpingValue`,
                    `{value, plural, one {# percent} other {# percent}} well pumping`,
                    { value: Math.round(i.pumping) },
                  ),
                },
              ),
            ],
          }),
        });
      }),
      (H = ({ values: e }) => {
        let t = r();
        return (0, E.jsx)(d, {
          children: (0, E.jsx)(l, { children: P(t, S(e)) }),
        });
      }));
  }))();
}
U();
export { H as Caption, V as Controls, B as Visualization };
//# sourceMappingURL=visualization-c8950bc489e4.js.map
