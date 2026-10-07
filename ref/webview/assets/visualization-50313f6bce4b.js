import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Nin as n,
  Oin as r,
  Rin as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { n as o, t as s } from "./learning-block-time-loop-b6cb74cababb.js";
import {
  a as c,
  n as l,
  r as u,
  t as d,
} from "./control-panel-8a714d48e044.js";
import { o as f, r as p } from "./input-selector-0899bf1ff342.js";
import {
  n as m,
  r as h,
  t as ee,
} from "./input-selector-group-55b516b8b3e2.js";
import {
  o as te,
  u as ne,
} from "./learning-block-pointer-label-ef1d0378e54b.js";
import { n as g, t as _ } from "./learning-block-path-6cee608f096f.js";
import {
  a as v,
  i as y,
  n as b,
  o as re,
  r as ie,
  s as x,
} from "./model-2389f073136d.js";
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
    (r(),
      c(),
      f(),
      h(),
      ne(),
      g(),
      o(),
      re(),
      (S = a()),
      (C = `var(--learning-block-color-primary)`),
      (w = `var(--learning-block-color-secondary)`),
      (T = `var(--learning-block-color-companion)`),
      (E = `var(--learning-block-accent)`),
      (D = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (O = `var(--text-tertiary)`),
      (k = t({
        increasing: {
          id: `learningBlock.carbonCycle.atmosphereIncreasing`,
          defaultMessage: `Atmosphere · CO₂ ↑`,
        },
        ordinary: {
          id: `learningBlock.carbonCycle.atmosphere`,
          defaultMessage: `Atmosphere · CO₂`,
        },
      })),
      (A = (e, t, n, r) => ({ from: e, control1: t, control2: n, to: r })),
      (j = A(
        { x: 108, y: 42 },
        { x: 89, y: 68 },
        { x: 92, y: 99 },
        { x: 111, y: 119 },
      )),
      (M = A(
        { x: 268, y: 132 },
        { x: 297, y: 101 },
        { x: 272, y: 65 },
        { x: 234, y: 42 },
      )),
      (N = A(
        { x: 154, y: 145 },
        { x: 178, y: 142 },
        { x: 197, y: 141 },
        { x: 214, y: 146 },
      )),
      (P = A(
        { x: 276, y: 166 },
        { x: 282, y: 184 },
        { x: 253, y: 197 },
        { x: 222, y: 200 },
      )),
      (F = A(
        { x: 171, y: 199 },
        { x: 26, y: 197 },
        { x: 43, y: 81 },
        { x: 75, y: 42 },
      )),
      (I = A(
        { x: 465, y: 42 },
        { x: 522, y: 63 },
        { x: 529, y: 119 },
        { x: 507, y: 149 },
      )),
      (L = A(
        { x: 412, y: 149 },
        { x: 382, y: 113 },
        { x: 393, y: 70 },
        { x: 419, y: 42 },
      )),
      (R = A(
        { x: 245, y: 209 },
        { x: 262, y: 227 },
        { x: 285, y: 238 },
        { x: 308, y: 244 },
      )),
      (z = A(
        { x: 362, y: 242 },
        { x: 400, y: 189 },
        { x: 375, y: 81 },
        { x: 341, y: 42 },
      )),
      (B = [
        j,
        A(j.to, { x: 135, y: 139 }, { x: 184, y: 140 }, { x: 239, y: 151 }),
        A(
          { x: 239, y: 151 },
          { x: 286, y: 165 },
          { x: 253, y: 195 },
          { x: 193, y: 200 },
        ),
        A(
          { x: 193, y: 200 },
          { x: 26, y: 197 },
          { x: 43, y: 81 },
          { x: 75, y: 42 },
        ),
      ]),
      (V = [I, A(I.to, { x: 488, y: 178 }, { x: 432, y: 178 }, L.from), L]),
      (H = [R, A(R.to, { x: 327, y: 247 }, { x: 344, y: 248 }, z.from), z]),
      (U = ({ from: e, control1: t, control2: n, to: r }) =>
        `M${e.x} ${e.y} C${t.x} ${t.y}, ${n.x} ${n.y}, ${r.x} ${r.y}`),
      (W = ({ from: e, control1: t, control2: n, to: r }, i) => {
        let a = 1 - i;
        return {
          x:
            a ** 3 * e.x +
            3 * a ** 2 * i * t.x +
            3 * a * i ** 2 * n.x +
            i ** 3 * r.x,
          y:
            a ** 3 * e.y +
            3 * a ** 2 * i * t.y +
            3 * a * i ** 2 * n.y +
            i ** 3 * r.y,
        };
      }),
      (G = (e, t) => {
        let n = (t % 1) * e.length,
          r = Math.min(Math.floor(n), e.length - 1);
        return W(e[r], n - r);
      }),
      (K = ({
        curve: e,
        route: t,
        focus: n,
        color: r,
        increased: i,
        dashed: a,
      }) => {
        let o = t === n || i;
        return (0, S.jsx)(_, {
          path: U(e),
          endTangent: { from: e.control2, to: e.to },
          variant: `roundedArrowAccent`,
          color: i ? E : r,
          strokeWidth: i ? 6.5 : o ? 4.5 : 3,
          opacity: o ? 0.98 : 0.56,
          dashArray: a ? `7 6` : void 0,
          style: { transition: `opacity 200ms ease, stroke-width 200ms ease` },
        });
      }),
      (q = ({ route: e, progress: t, offsets: n, color: r }) =>
        (0, S.jsx)(S.Fragment, {
          children: n.map((n) => {
            let i = G(e, t + n);
            return (0, S.jsx)(
              `circle`,
              {
                cx: i.x,
                cy: i.y,
                r: `4.2`,
                fill: r,
                stroke: D,
                strokeWidth: `1.4`,
              },
              n,
            );
          }),
        })),
      (J = ({
        children: e,
        left: t,
        top: n,
        pointerSide: r = `bottom`,
        emphasis: i = !1,
      }) =>
        (0, S.jsx)(te, {
          "aria-hidden": !0,
          className: i
            ? `text-token-text-primary absolute z-10 -translate-x-1/2 -translate-y-1/2 text-xs font-semibold`
            : `text-token-text-secondary absolute z-10 -translate-x-1/2 -translate-y-1/2 text-xs`,
          fill: D,
          pointerHeight: 0,
          pointerSide: r,
          style: { left: t, top: n },
          children: e,
        })),
      (Y = ({ values: e }) => {
        let t = i();
        return (0, S.jsx)(d, {
          reserveLines: 3,
          children: (0, S.jsx)(l, { children: ie(t, x(e)) }),
        });
      }),
      (X = ({ values: e, setValues: t }) => {
        let r = i(),
          a = x(e),
          o = p([
            {
              value: 0,
              label: r.formatMessage({
                id: `learningBlock.carbonCycle.control.biological`,
                defaultMessage: `Biological`,
              }),
            },
            {
              value: 1,
              label: r.formatMessage({
                id: `learningBlock.carbonCycle.control.ocean`,
                defaultMessage: `Ocean`,
              }),
            },
            {
              value: 2,
              label: r.formatMessage({
                id: `learningBlock.carbonCycle.control.longTerm`,
                defaultMessage: `Long-term`,
              }),
            },
          ]),
          s = p([
            {
              value: 0,
              label: r.formatMessage({
                id: `learningBlock.carbonCycle.control.ordinary`,
                defaultMessage: `Ordinary`,
              }),
            },
            {
              value: 1,
              label: r.formatMessage({
                id: `learningBlock.carbonCycle.control.increased`,
                defaultMessage: `More burning`,
              }),
            },
          ]);
        return (0, S.jsx)(u, {
          screenReaderContent: (0, S.jsx)(n, {
            id: `learningBlock.carbonCycle.controlsDescription`,
            defaultMessage: `Choose a carbon pathway and compare ordinary cycling with increased fossil-fuel burning.`,
          }),
          children: (0, S.jsx)(ee, {
            inputs: [
              m(
                `initial_pathway`,
                {
                  min: 0,
                  max: 2,
                  step: 1,
                  variable: r.formatMessage({
                    id: `learningBlock.carbonCycle.pathwayLabel`,
                    defaultMessage: `Pathway`,
                  }),
                },
                a,
                t,
                {
                  ariaLabel: r.formatMessage({
                    id: `learningBlock.carbonCycle.pathwayAriaLabel`,
                    defaultMessage: `Carbon pathway`,
                  }),
                  options: o,
                  value: v(a.initial_pathway),
                  mapValue: y,
                },
              ),
              m(
                `burning`,
                {
                  min: 0,
                  max: 1,
                  step: 1,
                  variable: r.formatMessage({
                    id: `learningBlock.carbonCycle.burningLabel`,
                    defaultMessage: `Burning`,
                  }),
                },
                a,
                t,
                {
                  ariaLabel: r.formatMessage({
                    id: `learningBlock.carbonCycle.burningAriaLabel`,
                    defaultMessage: `Fossil-fuel burning`,
                  }),
                  options: s,
                  value: +(a.burning === `increased fossil-fuel burning`),
                  mapValue: (e) =>
                    e === 1
                      ? `increased fossil-fuel burning`
                      : `ordinary cycling`,
                },
              ),
            ],
          }),
        });
      }),
      (Z = ({ focus: e, increased: t, ariaLabel: n }) =>
        (0, S.jsx)(`div`, {
          role: `img`,
          "aria-label": n,
          className: `text-token-text-primary relative mx-auto h-full w-full max-w-[380px]`,
          children: (0, S.jsxs)(`svg`, {
            "aria-hidden": !0,
            className: `absolute inset-0 h-full w-full`,
            viewBox: `0 0 100 100`,
            children: [
              (0, S.jsx)(`rect`, {
                x: `6`,
                y: `6`,
                width: `88`,
                height: `19`,
                rx: `9.5`,
                fill: t
                  ? `var(--learning-block-accent-surface)`
                  : `color-mix(in srgb, var(--learning-block-color-companion) 20%, transparent)`,
              }),
              (0, S.jsx)(`path`, {
                d: `M6 60 C23 53, 37 56, 53 60 L53 94 L6 94 Z`,
                fill: `color-mix(in srgb, var(--learning-block-color-secondary) 30%, transparent)`,
              }),
              (0, S.jsx)(`path`, {
                d: `M53 60 C68 57, 82 55, 94 59 L94 94 L53 94 Z`,
                fill: `color-mix(in srgb, var(--learning-block-color-companion) 28%, transparent)`,
              }),
              (0, S.jsx)(`path`, {
                d: `M6 82 C31 79, 65 86, 94 81 L94 94 L6 94 Z`,
                fill: `color-mix(in srgb, var(--learning-block-color-secondary) 44%, transparent)`,
              }),
              (0, S.jsx)(`path`, {
                d: `M25 61 L25 50`,
                stroke: w,
                strokeWidth: `3`,
              }),
              (0, S.jsx)(`circle`, { cx: `25`, cy: `45`, r: `7`, fill: w }),
              (0, S.jsx)(`circle`, {
                cx: `19`,
                cy: `50`,
                r: `4.5`,
                fill: w,
                opacity: `0.86`,
              }),
              (0, S.jsx)(`circle`, {
                cx: `31`,
                cy: `50`,
                r: `4.5`,
                fill: w,
                opacity: `0.86`,
              }),
              (0, S.jsx)(`ellipse`, {
                cx: `43`,
                cy: `58`,
                rx: `7`,
                ry: `4`,
                fill: C,
                opacity: `0.78`,
              }),
              (0, S.jsx)(`circle`, {
                cx: `49`,
                cy: `55`,
                r: `3`,
                fill: C,
                opacity: `0.78`,
              }),
              (0, S.jsx)(_, {
                path: `M25 27 C14 34, 14 43, 18 46`,
                endTangent: { from: { x: 14, y: 43 }, to: { x: 18, y: 46 } },
                variant: `roundedArrowAccent`,
                color: w,
                strokeWidth: e === `biological cycle` ? 3.4 : 2,
                opacity: e === `biological cycle` ? 1 : 0.62,
              }),
              (0, S.jsx)(_, {
                path: `M35 51 C42 42, 38 34, 34 27`,
                endTangent: { from: { x: 38, y: 34 }, to: { x: 34, y: 27 } },
                variant: `roundedArrowAccent`,
                color: w,
                strokeWidth: e === `biological cycle` ? 3.4 : 2,
                opacity: e === `biological cycle` ? 1 : 0.62,
              }),
              (0, S.jsx)(_, {
                path: `M79 27 C91 35, 90 50, 84 58`,
                endTangent: { from: { x: 90, y: 50 }, to: { x: 84, y: 58 } },
                variant: `roundedArrowAccent`,
                color: T,
                strokeWidth: e === `ocean exchange` ? 3.4 : 2,
                opacity: e === `ocean exchange` ? 1 : 0.62,
              }),
              (0, S.jsx)(_, {
                path: `M64 58 C57 44, 63 34, 69 27`,
                endTangent: { from: { x: 63, y: 34 }, to: { x: 69, y: 27 } },
                variant: `roundedArrowAccent`,
                color: T,
                strokeWidth: e === `ocean exchange` ? 3.4 : 2,
                opacity: e === `ocean exchange` ? 1 : 0.62,
              }),
              (0, S.jsx)(_, {
                path: `M43 75 C47 79, 49 82, 52 86`,
                endTangent: { from: { x: 49, y: 82 }, to: { x: 52, y: 86 } },
                variant: `roundedArrowAccent`,
                color: C,
                strokeWidth:
                  e === `long-term storage and combustion` ? 2.7 : 1.8,
                opacity: e === `long-term storage and combustion` ? 1 : 0.62,
                dashArray: `3 2`,
              }),
              (0, S.jsx)(_, {
                path: `M59 84 C69 62, 63 42, 56 27`,
                endTangent: { from: { x: 63, y: 42 }, to: { x: 56, y: 27 } },
                variant: `roundedArrowAccent`,
                color: t ? E : C,
                strokeWidth: t ? 4 : 2,
                opacity:
                  t || e === `long-term storage and combustion` ? 1 : 0.62,
              }),
            ],
          }),
        })),
      (Q = ({ values: e, presentationMode: t = `standard` }) => {
        "use forget";
        let r = i(),
          a = x(e),
          { initial_pathway: o, burning: c } = a,
          l = c === `increased fossil-fuel burning`,
          u = t === `thumbnail`,
          d = b(r, a, u);
        if (u) return (0, S.jsx)(Z, { focus: o, increased: l, ariaLabel: d });
        let f = r.formatMessage({
          id: `learningBlock.carbonCycle.animationAriaLabel`,
          defaultMessage: `Animated carbon transfers`,
        });
        return (0, S.jsx)(`div`, {
          className: `h-[300px] w-full sm:h-[330px]`,
          children: (0, S.jsx)(s, {
            durationSeconds: 5.2,
            timeStepSeconds: 0.08,
            ariaLabel: f,
            children: ({ progress: e }) =>
              (0, S.jsx)(`div`, {
                role: `img`,
                "aria-label": d,
                className: `text-token-text-primary mx-auto flex h-full w-full max-w-[680px] items-center justify-center px-6 pb-10`,
                children: (0, S.jsxs)(`div`, {
                  className: `relative h-full min-h-0 w-full`,
                  children: [
                    (0, S.jsxs)(`svg`, {
                      "aria-hidden": !0,
                      className: `absolute inset-0 h-full w-full`,
                      viewBox: `0 0 560 260`,
                      preserveAspectRatio: `none`,
                      children: [
                        (0, S.jsx)(`rect`, {
                          x: `16`,
                          y: `2`,
                          width: `528`,
                          height: `42`,
                          rx: `21`,
                          fill: l
                            ? `var(--learning-block-accent-surface)`
                            : `color-mix(in srgb, var(--learning-block-color-companion) 15%, transparent)`,
                        }),
                        (l ? [468, 484, 500, 516, 532] : [500, 516]).map((e) =>
                          (0, S.jsx)(
                            `circle`,
                            {
                              cx: e,
                              cy: `23`,
                              r: l ? 4.3 : 3.2,
                              fill: l ? E : T,
                              opacity: l ? 0.9 : 0.5,
                            },
                            e,
                          ),
                        ),
                        (0, S.jsx)(`path`, {
                          d: `M16 158 C108 141, 234 145, 328 159 L328 260 L16 260 Z`,
                          fill: `color-mix(in srgb, var(--learning-block-color-secondary) 18%, transparent)`,
                        }),
                        (0, S.jsx)(`path`, {
                          d: `M328 159 C401 152, 491 151, 544 158 L544 260 L328 260 Z`,
                          fill: `color-mix(in srgb, var(--learning-block-color-companion) 18%, transparent)`,
                        }),
                        (0, S.jsx)(`path`, {
                          d: `M16 211 C108 202, 232 209, 328 217 L328 260 L16 260 Z`,
                          fill: `color-mix(in srgb, var(--learning-block-color-secondary) 28%, transparent)`,
                        }),
                        (0, S.jsx)(`path`, {
                          d: `M16 245 C171 239, 396 250, 544 243 L544 260 L16 260 Z`,
                          fill: `color-mix(in srgb, var(--learning-block-color-secondary) 34%, transparent)`,
                        }),
                        (0, S.jsx)(`path`, {
                          d: `M127 168 L127 126`,
                          stroke: w,
                          strokeWidth: `6`,
                        }),
                        (0, S.jsx)(`circle`, {
                          cx: `127`,
                          cy: `117`,
                          r: `20`,
                          fill: w,
                          opacity: `0.9`,
                        }),
                        (0, S.jsx)(`circle`, {
                          cx: `108`,
                          cy: `133`,
                          r: `14`,
                          fill: w,
                          opacity: `0.82`,
                        }),
                        (0, S.jsx)(`circle`, {
                          cx: `147`,
                          cy: `135`,
                          r: `14`,
                          fill: w,
                          opacity: `0.82`,
                        }),
                        (0, S.jsx)(`ellipse`, {
                          cx: `243`,
                          cy: `158`,
                          rx: `29`,
                          ry: `17`,
                          fill: C,
                          opacity: `0.76`,
                        }),
                        (0, S.jsx)(`circle`, {
                          cx: `267`,
                          cy: `146`,
                          r: `11`,
                          fill: C,
                          opacity: `0.76`,
                        }),
                        (0, S.jsx)(`path`, {
                          d: `M226 172 L224 191 M249 172 L252 191`,
                          stroke: C,
                          strokeWidth: `4`,
                          strokeLinecap: `round`,
                          opacity: `0.72`,
                        }),
                        (0, S.jsx)(`rect`, {
                          x: `328`,
                          y: `220`,
                          width: `53`,
                          height: `26`,
                          rx: `3`,
                          fill: O,
                          opacity: `0.5`,
                        }),
                        (0, S.jsx)(`rect`, {
                          x: `335`,
                          y: `201`,
                          width: `10`,
                          height: `23`,
                          rx: `2`,
                          fill: O,
                          opacity: `0.64`,
                        }),
                        (0, S.jsx)(`rect`, {
                          x: `355`,
                          y: `195`,
                          width: `10`,
                          height: `29`,
                          rx: `2`,
                          fill: O,
                          opacity: `0.64`,
                        }),
                        (0, S.jsx)(`path`, {
                          d: `M430 189 q12 -8 24 0 q12 8 24 0 M447 208 q12 -8 24 0 q12 8 24 0`,
                          fill: `none`,
                          stroke: T,
                          strokeWidth: `3.5`,
                          opacity: `0.75`,
                        }),
                        (0, S.jsx)(K, {
                          curve: j,
                          route: `biological cycle`,
                          focus: o,
                          color: w,
                        }),
                        (0, S.jsx)(K, {
                          curve: M,
                          route: `biological cycle`,
                          focus: o,
                          color: w,
                        }),
                        (0, S.jsx)(K, {
                          curve: N,
                          route: `biological cycle`,
                          focus: o,
                          color: w,
                        }),
                        (0, S.jsx)(K, {
                          curve: P,
                          route: `biological cycle`,
                          focus: o,
                          color: w,
                        }),
                        (0, S.jsx)(K, {
                          curve: F,
                          route: `biological cycle`,
                          focus: o,
                          color: w,
                        }),
                        (0, S.jsx)(K, {
                          curve: I,
                          route: `ocean exchange`,
                          focus: o,
                          color: T,
                        }),
                        (0, S.jsx)(K, {
                          curve: L,
                          route: `ocean exchange`,
                          focus: o,
                          color: T,
                        }),
                        (0, S.jsx)(K, {
                          curve: R,
                          route: `long-term storage and combustion`,
                          focus: o,
                          color: C,
                          dashed: !0,
                        }),
                        (0, S.jsx)(K, {
                          curve: z,
                          route: `long-term storage and combustion`,
                          focus: o,
                          color: C,
                          increased: l,
                        }),
                        o === `biological cycle`
                          ? (0, S.jsxs)(S.Fragment, {
                              children: [
                                (0, S.jsx)(q, {
                                  route: B,
                                  progress: e,
                                  offsets: [0, 0.34, 0.67],
                                  color: w,
                                }),
                                (0, S.jsx)(q, {
                                  route: [M],
                                  progress: e,
                                  offsets: [0.52],
                                  color: w,
                                }),
                              ],
                            })
                          : null,
                        o === `ocean exchange`
                          ? (0, S.jsx)(q, {
                              route: V,
                              progress: e,
                              offsets: [0, 0.48],
                              color: T,
                            })
                          : null,
                        o === `long-term storage and combustion`
                          ? (0, S.jsx)(q, {
                              route: H,
                              progress: e,
                              offsets: l ? [0, 0.25, 0.5, 0.75] : [0, 0.56],
                              color: l ? E : C,
                            })
                          : null,
                        l && o !== `long-term storage and combustion`
                          ? (0, S.jsx)(q, {
                              route: [z],
                              progress: e,
                              offsets: [0, 0.25, 0.5, 0.75],
                              color: E,
                            })
                          : null,
                      ],
                    }),
                    (0, S.jsx)(J, {
                      left: `49%`,
                      top: `9%`,
                      emphasis: !0,
                      children: (0, S.jsx)(n, {
                        ...k[l ? `increasing` : `ordinary`],
                      }),
                    }),
                    (0, S.jsx)(J, {
                      left: `34%`,
                      top: `62%`,
                      children: (0, S.jsx)(n, {
                        id: `learningBlock.carbonCycle.livingThings`,
                        defaultMessage: `Plants · animals`,
                      }),
                    }),
                    (0, S.jsx)(J, {
                      left: `24%`,
                      top: `87%`,
                      children: (0, S.jsx)(n, {
                        id: `learningBlock.carbonCycle.soil`,
                        defaultMessage: `Dead matter & soil`,
                      }),
                    }),
                    (0, S.jsx)(J, {
                      left: `83%`,
                      top: `83%`,
                      children: (0, S.jsx)(n, {
                        id: `learningBlock.carbonCycle.ocean`,
                        defaultMessage: `Ocean`,
                      }),
                    }),
                    (0, S.jsx)(J, {
                      left: `57%`,
                      top: `96%`,
                      children: (0, S.jsx)(n, {
                        id: `learningBlock.carbonCycle.fossil`,
                        defaultMessage: `Fossil fuels & rock`,
                      }),
                    }),
                    o === `biological cycle`
                      ? (0, S.jsxs)(S.Fragment, {
                          children: [
                            (0, S.jsx)(J, {
                              left: `30%`,
                              top: `28%`,
                              emphasis: !0,
                              children: (0, S.jsx)(n, {
                                id: `learningBlock.carbonCycle.photosynthesis`,
                                defaultMessage: `Photosynthesis ↓`,
                              }),
                            }),
                            (0, S.jsx)(J, {
                              left: `55%`,
                              top: `39%`,
                              emphasis: !0,
                              children: (0, S.jsx)(n, {
                                id: `learningBlock.carbonCycle.respiration`,
                                defaultMessage: `Respiration ↑`,
                              }),
                            }),
                            (0, S.jsx)(J, {
                              left: `34%`,
                              top: `50%`,
                              emphasis: !0,
                              children: (0, S.jsx)(n, {
                                id: `learningBlock.carbonCycle.feeding`,
                                defaultMessage: `Feeding →`,
                              }),
                            }),
                            (0, S.jsx)(J, {
                              left: `38%`,
                              top: `73%`,
                              emphasis: !0,
                              children: (0, S.jsx)(n, {
                                id: `learningBlock.carbonCycle.deathAndDecomposition`,
                                defaultMessage: `Death ↓ · decomposition ↑`,
                              }),
                            }),
                          ],
                        })
                      : null,
                    o === `ocean exchange`
                      ? (0, S.jsxs)(S.Fragment, {
                          children: [
                            (0, S.jsx)(J, {
                              left: `80%`,
                              top: `31%`,
                              emphasis: !0,
                              children: (0, S.jsx)(n, {
                                id: `learningBlock.carbonCycle.oceanUptake`,
                                defaultMessage: `CO₂ enters ↓`,
                              }),
                            }),
                            (0, S.jsx)(J, {
                              left: `64%`,
                              top: `49%`,
                              emphasis: !0,
                              children: (0, S.jsx)(n, {
                                id: `learningBlock.carbonCycle.oceanRelease`,
                                defaultMessage: `CO₂ returns ↑`,
                              }),
                            }),
                          ],
                        })
                      : null,
                    o === `long-term storage and combustion`
                      ? (0, S.jsx)(J, {
                          left: `42%`,
                          top: `76%`,
                          emphasis: !0,
                          children: (0, S.jsx)(n, {
                            id: `learningBlock.carbonCycle.burial`,
                            defaultMessage: `Slow burial ↘`,
                          }),
                        })
                      : null,
                    o === `long-term storage and combustion` || l
                      ? (0, S.jsx)(J, {
                          left: `75%`,
                          top: o === `ocean exchange` ? `69%` : `53%`,
                          emphasis: !0,
                          children: (0, S.jsx)(n, {
                            id: `learningBlock.carbonCycle.combustion`,
                            defaultMessage: `Combustion ↑`,
                          }),
                        })
                      : null,
                  ],
                }),
              }),
          }),
        });
      }));
  }))();
}
$();
export {
  Y as CarbonCycleCaption,
  X as CarbonCycleControls,
  Q as CarbonCycleVisualization,
};
//# sourceMappingURL=visualization-50313f6bce4b.js.map
