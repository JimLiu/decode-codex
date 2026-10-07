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
  a as u,
  n as d,
  r as ee,
  t as f,
} from "./control-panel-8a714d48e044.js";
import { r as te, t as ne } from "./input-selector-group-55b516b8b3e2.js";
import { n as re, t as ie } from "./learning-block-path-6cee608f096f.js";
import {
  a as ae,
  i as oe,
  n as se,
  o as ce,
  r as le,
  s as p,
  t as m,
} from "./model-135f4cf52f9c.js";
var h;
function g() {
  return (g = e(() => {
    h =
      `` +
      new URL(`blood-circulation-169a80832bc6.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var _,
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
  fe,
  pe,
  me;
function he() {
  return (he = e(() => {
    (l(),
      (_ = i()),
      n(),
      u(),
      te(),
      re(),
      o(),
      g(),
      ce(),
      (v = a()),
      (y = 384),
      (b = 336),
      (x = `104 44 176 168`),
      (S = `140 116 112 184`),
      (C = 64),
      (w = 40),
      (T = 256),
      (E = `translate(-23 -20) scale(1.12)`),
      (D = `var(--red-400)`),
      (O = `var(--blue-400)`),
      (k = `var(--bg-primary)`),
      (A = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (j = 0.98),
      (M = 0.1),
      (N = 12),
      (P = 0.05),
      (F = [0, 0.5]),
      (I = [
        [
          {
            from: { x: 184, y: 160 },
            control1: { x: 172, y: 152 },
            control2: { x: 156, y: 136 },
            to: { x: 144, y: 116 },
          },
          {
            from: { x: 144, y: 116 },
            control1: { x: 136, y: 100 },
            control2: { x: 140, y: 88 },
            to: { x: 152, y: 80 },
          },
        ],
        [
          {
            from: { x: 184, y: 160 },
            control1: { x: 196, y: 152 },
            control2: { x: 228, y: 136 },
            to: { x: 240, y: 116 },
          },
          {
            from: { x: 240, y: 116 },
            control1: { x: 248, y: 100 },
            control2: { x: 244, y: 88 },
            to: { x: 232, y: 80 },
          },
        ],
      ]),
      (L = [
        [
          {
            from: { x: 156, y: 84 },
            control1: { x: 168, y: 104 },
            control2: { x: 184, y: 136 },
            to: { x: 200, y: 152 },
          },
        ],
        [
          {
            from: { x: 228, y: 84 },
            control1: { x: 216, y: 104 },
            control2: { x: 208, y: 136 },
            to: { x: 200, y: 152 },
          },
        ],
      ]),
      (R = [
        {
          from: { x: 204, y: 164 },
          control1: { x: 216, y: 154 },
          control2: { x: 214, y: 138 },
          to: { x: 202, y: 132 },
        },
        {
          from: { x: 202, y: 132 },
          control1: { x: 198, y: 158 },
          control2: { x: 200, y: 190 },
          to: { x: 200, y: 220 },
        },
        {
          from: { x: 200, y: 220 },
          control1: { x: 200, y: 242 },
          control2: { x: 202, y: 264 },
          to: { x: 202, y: 280 },
        },
      ]),
      (z = [
        {
          from: { x: 180, y: 280 },
          control1: { x: 180, y: 252 },
          control2: { x: 180, y: 222 },
          to: { x: 180, y: 196 },
        },
        {
          from: { x: 180, y: 196 },
          control1: { x: 180, y: 180 },
          control2: { x: 180, y: 168 },
          to: { x: 180, y: 164 },
        },
      ]),
      (B = 8),
      (V = (e, t) => {
        let n = 1 - t,
          r = n * n,
          i = t * t;
        return {
          x:
            r * n * e.from.x +
            3 * r * t * e.control1.x +
            3 * n * i * e.control2.x +
            i * t * e.to.x,
          y:
            r * n * e.from.y +
            3 * r * t * e.control1.y +
            3 * n * i * e.control2.y +
            i * t * e.to.y,
        };
      }),
      (H = (e) =>
        e.flatMap((e) =>
          Array.from({ length: B }, (t, n) => ({
            from: V(e, n / B),
            to: V(e, (n + 1) / B),
          })),
        )),
      (U = (e) =>
        e
          .map(
            (e, t) =>
              `${t === 0 ? `M${e.from.x} ${e.from.y} ` : ``}C${e.control1.x} ${e.control1.y} ${e.control2.x} ${e.control2.y} ${e.to.x} ${e.to.y}`,
          )
          .join(` `)),
      (W = (e) =>
        H(e).reduce(
          (e, { from: t, to: n }) => e + Math.hypot(n.x - t.x, n.y - t.y),
          0,
        )),
      (G = (e, t) => ({
        from: e,
        control1: { x: e.x + (t.x - e.x) / 3, y: e.y + (t.y - e.y) / 3 },
        control2: {
          x: e.x + (2 * (t.x - e.x)) / 3,
          y: e.y + (2 * (t.y - e.y)) / 3,
        },
        to: t,
      })),
      (K = (e, t) => {
        let n = G(e[e.length - 1].to, t[0].from),
          r = W(e),
          i = W([n]),
          a = W(t),
          o = r + i + a;
        return {
          curve: [...e, n, ...t],
          oxygenTransitionProgress: (r + i / 2) / o,
        };
      }),
      (q = I.map((e, t) => K(e, L[t]))),
      (J = K(R, z)),
      (Y = ({
        curve: e,
        color: t,
        opacity: n,
        focused: r,
        route: i,
        segment: a,
        vessel: o,
      }) => {
        let s = e[e.length - 1];
        return (0, v.jsx)(`g`, {
          "data-circulation-route": i,
          "data-circulation-segment": a,
          "data-circulation-vessel": o,
          "data-focused": r ? `true` : `false`,
          opacity: n,
          style: { transition: `opacity 240ms ease` },
          children: (0, v.jsx)(ie, {
            path: U(e),
            endTangent: s ? { from: s.control2, to: s.to } : void 0,
            variant: `roundedArrowAccent`,
            color: t,
            strokeWidth: r ? 6 : 4,
          }),
        });
      }),
      (X = (e, t) => {
        let n = H(e),
          r = n.map(({ from: e, to: t }) => Math.hypot(t.x - e.x, t.y - e.y)),
          i = r.reduce((e, t) => e + t, 0),
          a = Math.min(Math.max(t, 0), 1) * i,
          o = 0;
        for (let [e, t] of n.entries()) {
          let i = r[e] ?? 0;
          if (o + i >= a || e === n.length - 1) {
            let e = i === 0 ? 0 : (a - o) / i;
            return {
              x: t.from.x + (t.to.x - t.from.x) * e,
              y: t.from.y + (t.to.y - t.from.y) * e,
            };
          }
          o += i;
        }
        return e[0]?.from ?? { x: 0, y: 0 };
      }),
      (Z = ({ path: e, firstColor: t, secondColor: n, progress: r }) => {
        let i = X(e.curve, r),
          a = r < e.oxygenTransitionProgress ? t : n;
        return (0, v.jsxs)(`g`, {
          transform: `translate(${i.x} ${i.y})`,
          children: [
            (0, v.jsx)(`circle`, { r: 4.5, fill: k }),
            (0, v.jsx)(`circle`, { r: 4, fill: a }),
          ],
        });
      }),
      (Q = [
        { x: 170, y: 166, number: 1 },
        { x: 192, y: 72, number: 2 },
        { x: 214, y: 148, number: 3 },
      ]),
      ($ = [
        { x: 216, y: 166, number: 1 },
        { x: 224, y: 278, number: 2 },
        { x: 166, y: 150, number: 3 },
      ]),
      (ue = ({ x: e, y: t, number: n }) =>
        (0, v.jsx)(`foreignObject`, {
          x: e - 10,
          y: t - 10,
          width: 20,
          height: 20,
          overflow: `visible`,
          "aria-hidden": `true`,
          children: (0, v.jsx)(`div`, {
            className: `text-token-text-primary flex h-5 w-5 items-center justify-center rounded-full border text-xs font-semibold`,
            style: {
              backgroundColor: A,
              borderColor: `var(--learning-block-accent)`,
            },
            children: n,
          }),
        })),
      (de = ({ circulation: e }) =>
        (0, v.jsxs)(`div`, {
          className: `text-token-text-primary flex min-h-12 shrink-0 flex-col items-center justify-center rounded-lg border px-2 py-1 text-center`,
          style: {
            backgroundColor: A,
            borderColor: `var(--border-light)`,
            width: `min(336px, calc(100% - 48px))`,
          },
          children: [
            (0, v.jsx)(`div`, {
              className: `text-xs leading-4 font-semibold`,
              children:
                e === `pulmonary`
                  ? (0, v.jsx)(t, {
                      id: `learningBlock.bloodCirculation.routeGuide.pulmonary`,
                      defaultMessage: `1 Right ventricle → 2 Lungs → 3 Left atrium`,
                    })
                  : (0, v.jsx)(t, {
                      id: `learningBlock.bloodCirculation.routeGuide.systemic`,
                      defaultMessage: `1 Left ventricle → 2 Body tissues → 3 Right atrium`,
                    }),
            }),
            (0, v.jsxs)(`div`, {
              className: `flex items-center gap-1 text-xs leading-4`,
              children: [
                (0, v.jsx)(`span`, {
                  className: `inline-block h-2 w-2 rounded-full`,
                  style: { backgroundColor: e === `pulmonary` ? O : D },
                }),
                e === `pulmonary`
                  ? (0, v.jsx)(t, {
                      id: `learningBlock.bloodCirculation.oxygenTransition.pulmonary`,
                      defaultMessage: `oxygen-poor → oxygen-rich`,
                    })
                  : (0, v.jsx)(t, {
                      id: `learningBlock.bloodCirculation.oxygenTransition.systemic`,
                      defaultMessage: `oxygen-rich → oxygen-poor`,
                    }),
                (0, v.jsx)(`span`, {
                  className: `inline-block h-2 w-2 rounded-full`,
                  style: { backgroundColor: e === `pulmonary` ? D : O },
                }),
              ],
            }),
          ],
        })),
      (fe = ({ values: e }) => {
        "use forget";
        let t = r(),
          { circulation: n } = p(e);
        return (0, v.jsx)(f, {
          children: (0, v.jsx)(d, { children: se(t, n) }),
        });
      }),
      (pe = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = p(e),
          o = i.formatMessage({
            id: `learningBlock.bloodCirculation.selectorAriaLabel`,
            defaultMessage: `Circulation focus`,
          });
        return (0, v.jsx)(ee, {
          screenReaderContent: (0, v.jsx)(t, {
            id: `learningBlock.bloodCirculation.controlsDescription`,
            defaultMessage: `Choose the circulation loop to focus.`,
          }),
          children: (0, v.jsx)(ne, {
            inputs: [
              {
                ariaLabel: o,
                min: m.min,
                max: m.max,
                step: m.step,
                value: oe(a.circulation),
                options: [
                  {
                    value: 0,
                    label: i.formatMessage({
                      id: `learningBlock.bloodCirculation.control.pulmonary`,
                      defaultMessage: `Pulmonary`,
                    }),
                  },
                  {
                    value: 1,
                    label: i.formatMessage({
                      id: `learningBlock.bloodCirculation.control.systemic`,
                      defaultMessage: `Systemic`,
                    }),
                  },
                ],
                onChange: (e) => {
                  (0, _.startTransition)(() => {
                    n(
                      p({ circulation: le(e) }),
                      c.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    );
                  });
                },
              },
            ],
          }),
        });
      }),
      (me = ({ values: e, presentationMode: t = `standard` }) => {
        "use forget";
        let n = r(),
          i = p(e),
          a = i.circulation === `pulmonary`,
          o = t === `thumbnail`,
          c = a ? j : M,
          l = a ? M : j,
          u = ae(n, i.circulation),
          d = n.formatMessage({
            id: `learningBlock.bloodCirculation.animationAriaLabel`,
            defaultMessage: `Animated blood circulation route`,
          }),
          ee = a ? x : S,
          f = (e) =>
            (0, v.jsxs)(`div`, {
              className: o
                ? `flex h-full w-full items-center justify-center`
                : `learning-block-wide-safe-bottom flex h-full w-full flex-col items-center justify-center gap-2`,
              children: [
                (0, v.jsx)(`svg`, {
                  width: `100%`,
                  height: o ? `100%` : void 0,
                  viewBox: o ? ee : [`0`, `0`, y, b].join(` `),
                  role: `img`,
                  "aria-label": u,
                  className: o
                    ? `h-full w-full`
                    : `min-h-0 w-full max-w-[520px] flex-1`,
                  "data-blood-circulation-focus": a ? `pulmonary` : `systemic`,
                  children: (0, v.jsxs)(`g`, {
                    transform: E,
                    children: [
                      (0, v.jsx)(`image`, {
                        href: h,
                        x: C,
                        y: w,
                        width: T,
                        height: T,
                        preserveAspectRatio: `xMidYMid meet`,
                      }),
                      I.map((e, t) =>
                        (0, v.jsx)(
                          Y,
                          {
                            curve: e,
                            color: O,
                            opacity: c,
                            focused: a,
                            route: `pulmonary`,
                            segment: `oxygen-poor`,
                            vessel: `pulmonary-artery`,
                          },
                          t,
                        ),
                      ),
                      L.map((e, t) =>
                        (0, v.jsx)(
                          Y,
                          {
                            curve: e,
                            color: D,
                            opacity: c,
                            focused: a,
                            route: `pulmonary`,
                            segment: `oxygen-rich`,
                            vessel: `pulmonary-vein`,
                          },
                          t,
                        ),
                      ),
                      (0, v.jsx)(Y, {
                        curve: R,
                        color: D,
                        opacity: l,
                        focused: !a,
                        route: `systemic`,
                        segment: `oxygen-rich`,
                        vessel: `systemic-arteries`,
                      }),
                      (0, v.jsx)(Y, {
                        curve: z,
                        color: O,
                        opacity: l,
                        focused: !a,
                        route: `systemic`,
                        segment: `oxygen-poor`,
                        vessel: `systemic-veins`,
                      }),
                      e != null && a
                        ? q.flatMap((t, n) =>
                            F.map((r) =>
                              (0, v.jsx)(
                                Z,
                                {
                                  path: t,
                                  firstColor: O,
                                  secondColor: D,
                                  progress: (e + r) % 1,
                                },
                                n + `-` + r,
                              ),
                            ),
                          )
                        : null,
                      e != null && !a
                        ? F.map((t) =>
                            (0, v.jsx)(
                              Z,
                              {
                                path: J,
                                firstColor: D,
                                secondColor: O,
                                progress: (e + t) % 1,
                              },
                              t,
                            ),
                          )
                        : null,
                      o
                        ? null
                        : (a ? Q : $).map((e) =>
                            (0, v.jsx)(ue, { ...e }, e.number),
                          ),
                    ],
                  }),
                }),
                o ? null : (0, v.jsx)(de, { circulation: i.circulation }),
              ],
            });
        return o
          ? f(null)
          : (0, v.jsx)(s, {
              durationSeconds: N,
              timeStepSeconds: P,
              ariaLabel: d,
              children: ({ progress: e }) => f(e),
            });
      }));
  }))();
}
he();
export {
  fe as BloodCirculationCaption,
  pe as BloodCirculationControls,
  me as BloodCirculationVisualization,
};
//# sourceMappingURL=visualization-a12b4e936ab5.js.map
