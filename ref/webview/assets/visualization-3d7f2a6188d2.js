import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Oin as t,
  Rin as n,
  cfn as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { n as a, t as o } from "./learning-block-time-loop-b6cb74cababb.js";
import { n as s, s as c } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as l,
  n as ee,
  r as te,
  t as ne,
} from "./control-panel-8a714d48e044.js";
import { r as re, t as ie } from "./input-selector-group-55b516b8b3e2.js";
import { i as ae, r as u } from "./learning-block-stroke-9948196f3e51.js";
import {
  i as oe,
  s as d,
  u as se,
} from "./learning-block-pointer-label-ef1d0378e54b.js";
import {
  a as f,
  i as ce,
  n as p,
  o as le,
  r as m,
  s as h,
} from "./model-89c283b46546.js";
var g,
  _,
  v,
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
  Q,
  $,
  ue,
  de,
  fe;
function pe() {
  return (pe = e(() => {
    (c(),
      (g = r()),
      t(),
      l(),
      re(),
      se(),
      ae(),
      a(),
      le(),
      (_ = i()),
      (v = 444),
      (y = -30),
      (b = 64),
      (x = 176),
      (S = 120),
      (C = 168),
      (w = 6),
      (T = 0.6),
      (E = [
        24, 48, 72, 96, 120, 144, 168, 192, 216, 240, 264, 288, 312, 336, 360,
      ]),
      (D = `var(--learning-block-color-primary)`),
      (O = `var(--text-primary)`),
      (k = `var(--learning-block-color-yellow)`),
      (A = `var(--learning-block-color-companion)`),
      (j = `var(--learning-block-color-purple)`),
      (M = `var(--learning-block-color-orange)`),
      (N = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (P = [
        { x: 48, y: 80 },
        { x: 96, y: 80 },
        { x: 288, y: 80 },
        { x: 336, y: 80 },
        { x: 72, y: 96 },
        { x: 120, y: 96 },
        { x: 264, y: 96 },
        { x: 312, y: 96 },
      ]),
      (F = [
        { x: 96, y: 224 },
        { x: 288, y: 224 },
      ]),
      (I = [
        { x: 48, y: 216 },
        { x: 96, y: 232 },
        { x: 144, y: 216 },
        { x: 240, y: 216 },
        { x: 288, y: 232 },
        { x: 336, y: 216 },
      ]),
      (L = [
        { x: 64, y: 88 },
        { x: 368, y: 88 },
      ]),
      (R = (e, t, n) => Math.min(Math.max(e, t), n)),
      (z = (e) => {
        let t = R(e, 0, 1);
        return t * t * (3 - 2 * t);
      }),
      (B = (e, t, n) => e + (t - e) * z(n)),
      (V = (e, t) => R((e - t) / T, 0, 1)),
      (H = (e, t) => {
        switch (t) {
          case `diffusion`:
            return f(e, t);
          case `facilitatedDiffusion`:
            return e.formatMessage({
              id: `learningBlock.cellMembraneTransport.control.facilitated`,
              defaultMessage: `Facilitated`,
            });
          case `activeTransport`:
            return e.formatMessage({
              id: `learningBlock.cellMembraneTransport.control.active`,
              defaultMessage: `Active`,
            });
        }
      }),
      (U = (e, t) => {
        switch (t) {
          case `diffusion`:
            return e.formatMessage({
              id: `learningBlock.cellMembraneTransport.aria.diffusion`,
              defaultMessage: `Small nonpolar molecules move directly through the phospholipid bilayer from higher solute concentration in the extracellular fluid to lower solute concentration in the cytoplasm. No transport protein or ATP is used.`,
            });
          case `facilitatedDiffusion`:
            return e.formatMessage({
              id: `learningBlock.cellMembraneTransport.aria.facilitatedDiffusion`,
              defaultMessage: `Solute particles move from higher concentration in the extracellular fluid to lower concentration in the cytoplasm through a channel protein. No ATP is used.`,
            });
          case `activeTransport`:
            return e.formatMessage({
              id: `learningBlock.cellMembraneTransport.aria.activeTransportHydrolysis`,
              defaultMessage: `In this example of active transport, ATP is hydrolyzed into ADP and phosphate to power a pump that moves a solute particle from lower concentration in the extracellular fluid to higher concentration in the cytoplasm, against its concentration gradient.`,
            });
        }
      }),
      (W = ({ x: e, y: t, opacity: n = 1, dataElement: r }) =>
        (0, _.jsx)(`circle`, {
          cx: e,
          cy: t,
          r: w,
          fill: D,
          opacity: n,
          "data-transport-element": r,
        })),
      (G = ({ children: e, locale: t, position: n }) =>
        (0, _.jsx)(`div`, {
          className: `text-token-text-secondary flex shrink-0 items-center justify-center text-center text-xs [overflow-wrap:anywhere] hyphens-auto ${n === `top` ? `h-12 px-12` : `h-10 px-6`}`,
          "data-transport-label": n,
          dir: `auto`,
          lang: t,
          children: e,
        })),
      (K = () =>
        (0, _.jsxs)(`g`, {
          "data-transport-element": `phospholipid-bilayer`,
          children: [
            E.map((e) =>
              (0, _.jsxs)(
                `g`,
                {
                  children: [
                    (0, _.jsx)(u, {
                      from: { x: e - 4, y: 124 },
                      to: { x: e - 4, y: 140 },
                      variant: `solidAccent`,
                      color: A,
                      strokeWidth: 2,
                    }),
                    (0, _.jsx)(u, {
                      from: { x: e + 4, y: 124 },
                      to: { x: e + 4, y: 140 },
                      variant: `solidAccent`,
                      color: A,
                      strokeWidth: 2,
                    }),
                    (0, _.jsx)(`circle`, { cx: e, cy: S, r: 6, fill: k }),
                  ],
                },
                `top-${e}`,
              ),
            ),
            E.map((e) =>
              (0, _.jsxs)(
                `g`,
                {
                  children: [
                    (0, _.jsx)(u, {
                      from: { x: e - 4, y: 164 },
                      to: { x: e - 4, y: 148 },
                      variant: `solidAccent`,
                      color: A,
                      strokeWidth: 2,
                    }),
                    (0, _.jsx)(u, {
                      from: { x: e + 4, y: 164 },
                      to: { x: e + 4, y: 148 },
                      variant: `solidAccent`,
                      color: A,
                      strokeWidth: 2,
                    }),
                    (0, _.jsx)(`circle`, { cx: e, cy: C, r: 6, fill: k }),
                  ],
                },
                `bottom-${e}`,
              ),
            ),
          ],
        })),
      (q = ({ progress: e }) =>
        (0, _.jsxs)(_.Fragment, {
          children: [
            P.map((e, t) => (0, _.jsx)(W, { ...e }, `high-${t}`)),
            F.map((e, t) => (0, _.jsx)(W, { ...e }, `low-${t}`)),
            [
              { x: 180, offset: 0 },
              { x: 204, offset: 0.3 },
            ].map(({ x: t, offset: n }) => {
              let r = V(e, n),
                i = B(1, 0.35, R((r - 0.82) / 0.18, 0, 1));
              return (0, _.jsx)(
                W,
                {
                  x: t,
                  y: B(96, 224, r),
                  opacity: i,
                  dataElement: `moving-diffusion-particle`,
                },
                `moving-${t}`,
              );
            }),
          ],
        })),
      (J = () =>
        (0, _.jsxs)(`g`, {
          "data-transport-element": `channel-protein`,
          children: [
            (0, _.jsx)(`path`, {
              d: `M 168 104 C 156 112 156 132 166 144 C 156 156 156 176 168 184 L 186 174 C 176 164 176 154 186 144 C 176 134 176 124 186 114 Z`,
              fill: j,
            }),
            (0, _.jsx)(`path`, {
              d: `M 216 104 C 228 112 228 132 218 144 C 228 156 228 176 216 184 L 198 174 C 208 164 208 154 198 144 C 208 134 208 124 198 114 Z`,
              fill: j,
            }),
            (0, _.jsx)(`rect`, {
              x: 186,
              y: 104,
              width: 12,
              height: 80,
              rx: 6,
              fill: N,
            }),
          ],
        })),
      (Y = ({ progress: e }) =>
        (0, _.jsxs)(_.Fragment, {
          children: [
            P.map((e, t) => (0, _.jsx)(W, { ...e }, `high-${t}`)),
            F.map((e, t) => (0, _.jsx)(W, { ...e }, `low-${t}`)),
            (0, _.jsx)(J, {}),
            (0, _.jsx)(u, {
              from: { x: 192, y: 96 },
              to: { x: 192, y: 224 },
              variant: `guideDashed`,
              color: O,
              strokeWidth: 1.5,
              dashArray: `3 4`,
              opacity: 0.55,
            }),
            [0, 0.19, 0.38].map((t) => {
              let n = (e - t) / T,
                r = R(n, 0, 1),
                i = z(R(n / 0.12, 0, 1)),
                a = 1 - z(R((n - 0.82) / 0.18, 0, 1));
              return (0, _.jsx)(
                W,
                {
                  x: 192,
                  y: B(96, 224, r),
                  opacity: i * a,
                  dataElement: `moving-facilitated-particle`,
                },
                `channel-particle-${t}`,
              );
            }),
          ],
        })),
      (X = ({ progress: e }) => {
        let t = z(R((e - 0.28) / 0.32, 0, 1)),
          n = z(R((e - 0.62) / 0.18, 0, 1)),
          r = t * 6 - n * 6;
        return (0, _.jsxs)(`g`, {
          "data-transport-element": `pump-protein`,
          transform: `translate(${r} 0)`,
          children: [
            (0, _.jsx)(`path`, {
              d: `M 168 112 C 156 120 160 136 168 144 C 160 152 156 168 168 176 L 188 168 C 180 160 180 152 188 144 C 180 136 180 128 188 120 Z`,
              fill: j,
            }),
            (0, _.jsx)(`path`, {
              d: `M 216 112 C 228 120 224 136 216 144 C 224 152 228 168 216 176 L 196 168 C 204 160 204 152 196 144 C 204 136 204 128 196 120 Z`,
              fill: j,
            }),
            (0, _.jsx)(u, {
              from: { x: t > 0.5 ? 184 : 200, y: 132 },
              to: { x: t > 0.5 ? 204 : 180, y: 144 },
              variant: `solidAccent`,
              color: N,
              strokeWidth: 5,
            }),
            (0, _.jsx)(u, {
              from: { x: t > 0.5 ? 204 : 180, y: 144 },
              to: { x: t > 0.5 ? 184 : 200, y: 156 },
              variant: `solidAccent`,
              color: N,
              strokeWidth: 5,
            }),
          ],
        });
      }),
      (Z = ({ progress: e }) => {
        let t = z(R((e - 0.04) / 0.2, 0, 1)),
          n = z(R((e - 0.24) / 0.12, 0, 1)),
          r = z(R((e - 0.24) / 0.24, 0, 1)),
          i =
            z(R((e - 0.24) / 0.06, 0, 1)) * (1 - z(R((e - 0.48) / 0.12, 0, 1))),
          a = {
            contentClassName: `overflow-visible text-[var(--learning-block-tooltip-text)]`,
            contentVariant: `compact_math`,
            fill: oe,
            pointerHeight: 0,
            pointerSide: `bottom`,
            stroke: N,
            strokeWidth: 2,
          };
        return (0, _.jsxs)(_.Fragment, {
          children: [
            (0, _.jsx)(`foreignObject`, {
              x: 268 - t * 48,
              y: 68 + t * 4,
              width: 72,
              height: 40,
              "data-transport-energy": `atp`,
              "data-transport-energy-opacity": 1 - n,
              opacity: 1 - n,
              children: (0, _.jsx)(d, {
                ...a,
                bodyWidth: 62,
                latex: `\\mathrm{ATP}`,
              }),
            }),
            (0, _.jsx)(`foreignObject`, {
              x: 220 + r * 8,
              y: 72 - r * 8,
              width: 76,
              height: 40,
              "data-transport-energy": `adp`,
              "data-transport-energy-opacity": n,
              opacity: n,
              children: (0, _.jsx)(d, {
                ...a,
                bodyWidth: 66,
                latex: `\\mathrm{ADP}`,
              }),
            }),
            (0, _.jsx)(`foreignObject`, {
              x: 220 + r * 74,
              y: 72 + r * 2,
              width: 58,
              height: 40,
              "data-transport-energy": `phosphate`,
              "data-transport-energy-opacity": n,
              opacity: n,
              children: (0, _.jsx)(d, {
                ...a,
                bodyWidth: 48,
                latex: `\\mathrm{P_i}`,
              }),
            }),
            (0, _.jsxs)(`g`, {
              "data-transport-element": `hydrolysis-energy`,
              "data-transport-energy-opacity": i,
              opacity: i,
              transform: `translate(222 104)`,
              children: [
                (0, _.jsx)(u, {
                  from: { x: 0, y: 0 },
                  to: { x: 8, y: 8 },
                  variant: `solidAccent`,
                  color: M,
                  strokeWidth: 2.5,
                }),
                (0, _.jsx)(u, {
                  from: { x: 8, y: 8 },
                  to: { x: 0, y: 8 },
                  variant: `solidAccent`,
                  color: M,
                  strokeWidth: 2.5,
                }),
                (0, _.jsx)(u, {
                  from: { x: 0, y: 8 },
                  to: { x: 8, y: 16 },
                  variant: `solidAccent`,
                  color: M,
                  strokeWidth: 2.5,
                }),
              ],
            }),
          ],
        });
      }),
      (Q = ({ progress: e }) => {
        let t = z(R(e / 0.28, 0, 1)),
          n = z(R((e - 0.28) / 0.38, 0, 1)),
          r = z(R((e - 0.66) / 0.2, 0, 1)),
          i = e < 0.28 ? B(88, 120, t) : B(120, 216, n),
          a = e < 0.28 ? B(224, 200, t) : B(200, 224, r),
          o = B(1, 0.45, R((e - 0.82) / 0.1, 0, 1));
        return (0, _.jsxs)(_.Fragment, {
          children: [
            L.map((e, t) => (0, _.jsx)(W, { ...e }, `low-${t}`)),
            I.map((e, t) => (0, _.jsx)(W, { ...e }, `high-${t}`)),
            (0, _.jsx)(X, { progress: e }),
            (0, _.jsx)(W, {
              x: a,
              y: i,
              opacity: o,
              dataElement: `moving-active-particle`,
            }),
            (0, _.jsx)(Z, { progress: e }),
          ],
        });
      }),
      ($ = ({ mechanism: e, progress: t, thumbnail: r }) => {
        let i = n(),
          a = f(i, e),
          o = e === `activeTransport`,
          s = o
            ? i.formatMessage({
                id: `learningBlock.cellMembraneTransport.region.extracellularLower`,
                defaultMessage: `Extracellular fluid · Lower solute concentration`,
              })
            : i.formatMessage({
                id: `learningBlock.cellMembraneTransport.region.extracellularHigher`,
                defaultMessage: `Extracellular fluid · Higher solute concentration`,
              }),
          c = o
            ? i.formatMessage({
                id: `learningBlock.cellMembraneTransport.region.cytoplasmHigher`,
                defaultMessage: `Cytoplasm · Higher solute concentration`,
              })
            : i.formatMessage({
                id: `learningBlock.cellMembraneTransport.region.cytoplasmLower`,
                defaultMessage: `Cytoplasm · Lower solute concentration`,
              }),
          l = i.formatMessage(
            {
              id: `learningBlock.cellMembraneTransport.visualizationAriaLabel`,
              defaultMessage: `{mechanism}. {description}`,
            },
            { mechanism: a, description: U(i, e) },
          );
        return (0, _.jsxs)(`div`, {
          className: `mx-auto flex w-full max-w-[430px] flex-col justify-center ${r ? `h-full` : `learning-block-wide-safe-bottom h-[226px] sm:h-[254px]`}`,
          "data-transport-mechanism": e,
          role: `img`,
          "aria-label": l,
          children: [
            r
              ? null
              : (0, _.jsx)(G, {
                  locale: i.locale,
                  position: `top`,
                  children: s,
                }),
            (0, _.jsx)(`div`, {
              className: `min-h-0 w-full flex-1`,
              "data-transport-scene": !0,
              children: (0, _.jsxs)(`svg`, {
                width: `100%`,
                height: `100%`,
                viewBox: `${y} ${b} ${v} ${x}`,
                "aria-hidden": `true`,
                className: `h-full w-full`,
                children: [
                  (0, _.jsx)(K, {}),
                  e === `diffusion`
                    ? (0, _.jsx)(q, { progress: t })
                    : e === `facilitatedDiffusion`
                      ? (0, _.jsx)(Y, { progress: t })
                      : (0, _.jsx)(Q, { progress: t }),
                ],
              }),
            }),
            r
              ? null
              : (0, _.jsx)(G, {
                  locale: i.locale,
                  position: `bottom`,
                  children: c,
                }),
          ],
        });
      }),
      (ue = ({ values: e }) => {
        "use forget";
        let t = n();
        return (0, _.jsx)(ne, {
          children: (0, _.jsx)(ee, { children: ce(e, t) }),
        });
      }),
      (de = ({ values: e, setValues: t }) => {
        "use forget";
        let r = n(),
          i = h(e),
          a = Math.max(0, m.indexOf(i.mechanism));
        return (0, _.jsx)(te, {
          children: (0, _.jsx)(ie, {
            inputs: [
              {
                ariaLabel: r.formatMessage({
                  id: `learningBlock.cellMembraneTransport.controlLabel`,
                  defaultMessage: `Transport mechanism`,
                }),
                min: p.min,
                max: p.max,
                step: p.step,
                value: a,
                options: m.map((e, t) => ({
                  value: t,
                  label: H(r, e),
                  ariaLabel: f(r, e),
                })),
                onChange: (e) => {
                  (0, g.startTransition)(() => {
                    let n = m[Math.round(e)] ?? i.mechanism;
                    t(
                      (e) => h({ ...e, mechanism: n }),
                      s.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    );
                  });
                },
              },
            ],
          }),
        });
      }),
      (fe = ({ values: e, presentationMode: t }) => {
        "use forget";
        let r = h(e).mechanism,
          i = t === `thumbnail`,
          a = n(),
          s = a.formatMessage(
            {
              id: `learningBlock.cellMembraneTransport.visualizationAriaLabel`,
              defaultMessage: `{mechanism}. {description}`,
            },
            { mechanism: f(a, r), description: U(a, r) },
          );
        return i
          ? (0, _.jsx)($, { mechanism: r, progress: 0.56, thumbnail: !0 })
          : (0, _.jsx)(
              o,
              {
                ariaLabel: s,
                durationSeconds: 4,
                timeStepSeconds: 0.05,
                endPauseSeconds: 0.8,
                children: ({ progress: e }) =>
                  (0, _.jsx)($, { mechanism: r, progress: e, thumbnail: !1 }),
              },
              r,
            );
      }));
  }))();
}
pe();
export { ue as Caption, de as Controls, fe as Visualization };
//# sourceMappingURL=visualization-3d7f2a6188d2.js.map
