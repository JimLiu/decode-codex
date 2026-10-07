import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Nin as n,
  Oin as r,
  Rin as i,
  cfn as a,
  eln as o,
} from "./app-shared-122c56612a72.js";
import { n as s, s as c } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as l,
  n as u,
  r as d,
  t as f,
} from "./control-panel-8a714d48e044.js";
import { r as p, t as m } from "./input-selector-group-55b516b8b3e2.js";
import { i as h, r as g } from "./learning-block-stroke-9948196f3e51.js";
import {
  n as _,
  r as v,
  t as y,
  u as b,
} from "./learning-block-pointer-label-ef1d0378e54b.js";
import { n as x, t as S } from "./use-learning-block-drag-fe2770a378b9.js";
import { n as C, t as w } from "./learning-block-path-6cee608f096f.js";
import { n as T, t as E } from "./escape-latex-text-77b4ee5f398b.js";
import { n as D, t as O } from "./type-4ea25b9db993.js";
var k, A, j, M, N, P, F, I;
function L() {
  return (L = e(() => {
    (O(),
      (k = (e, t, n) => Math.min(n, Math.max(t, e))),
      (A = (e) => {
        let t = D.parameters.sand_percent,
          n = D.parameters.clay_percent,
          r = Number.isFinite(e.sand_percent)
            ? k(e.sand_percent, t.min, t.max)
            : t.defaultValue,
          i = Number.isFinite(e.clay_percent)
            ? k(e.clay_percent, n.min, n.max)
            : n.defaultValue;
        if (r + i > 100) {
          let e = 100 / (r + i);
          ((r *= e), (i *= e));
        }
        let a = Math.max(0, 100 - r - i);
        return { sand: r, silt: a, clay: i, textureClass: M(r, a, i) };
      }),
      (j = ({ sand: e, silt: t, clay: n }) => {
        let r = [
            { key: `sand`, value: e * 10 },
            { key: `silt`, value: t * 10 },
            { key: `clay`, value: n * 10 },
          ],
          i = r.map(({ value: e }) => Math.floor(e)),
          a = 1e3 - i.reduce((e, t) => e + t, 0),
          o = r
            .map(({ value: e }, t) => ({
              index: t,
              fraction: e - Math.floor(e),
            }))
            .sort((e, t) => t.fraction - e.fraction);
        for (let e = 0; e < a; e += 1) i[o[e].index] += 1;
        return { sand: i[0] / 10, silt: i[1] / 10, clay: i[2] / 10 };
      }),
      (M = (e, t, n) =>
        t + 1.5 * n < 15
          ? `sand`
          : t + 2 * n < 30
            ? `loamySand`
            : (n >= 7 && n < 20 && e > 52) || (n < 7 && t < 50)
              ? `sandyLoam`
              : n >= 7 && n < 27 && t >= 28 && t < 50 && e <= 52
                ? `loam`
                : t >= 50 && n < 27
                  ? t >= 80 && n < 12
                    ? `silt`
                    : `siltLoam`
                  : n >= 20 && n < 35 && e > 45
                    ? `sandyClayLoam`
                    : n >= 27 && n < 40 && e > 20 && e <= 45
                      ? `clayLoam`
                      : n >= 27 && n < 40 && e <= 20
                        ? `siltyClayLoam`
                        : n >= 35 && e > 45
                          ? `sandyClay`
                          : n >= 40 && t >= 40
                            ? `siltyClay`
                            : `clay`),
      (N = (e, t, n) => ({ sand: e, silt: t, clay: n })),
      (P = [
        {
          key: `clay`,
          vertices: [
            N(0, 0, 100),
            N(45, 0, 55),
            N(45, 15, 40),
            N(20, 40, 40),
            N(0, 40, 60),
          ],
        },
        {
          key: `siltyClay`,
          vertices: [N(0, 40, 60), N(20, 40, 40), N(0, 60, 40)],
        },
        {
          key: `sandyClay`,
          vertices: [N(45, 0, 55), N(65, 0, 35), N(45, 20, 35)],
        },
        {
          key: `clayLoam`,
          vertices: [
            N(45, 15, 40),
            N(20, 40, 40),
            N(20, 53, 27),
            N(45, 28, 27),
          ],
        },
        {
          key: `siltyClayLoam`,
          vertices: [N(20, 40, 40), N(0, 60, 40), N(0, 73, 27), N(20, 53, 27)],
        },
        {
          key: `sandyClayLoam`,
          vertices: [
            N(65, 0, 35),
            N(45, 20, 35),
            N(45, 28, 27),
            N(52, 28, 20),
            N(80, 0, 20),
          ],
        },
        {
          key: `loam`,
          vertices: [
            N(45, 28, 27),
            N(23, 50, 27),
            N(43, 50, 7),
            N(52, 41, 7),
            N(52, 28, 20),
          ],
        },
        {
          key: `siltLoam`,
          vertices: [
            N(23, 50, 27),
            N(0, 73, 27),
            N(0, 88, 12),
            N(8, 80, 12),
            N(20, 80, 0),
            N(50, 50, 0),
          ],
        },
        {
          key: `silt`,
          vertices: [N(0, 88, 12), N(0, 100, 0), N(20, 80, 0), N(8, 80, 12)],
        },
        {
          key: `sandyLoam`,
          vertices: [
            N(80, 0, 20),
            N(52, 28, 20),
            N(52, 41, 7),
            N(43, 50, 7),
            N(50, 50, 0),
            N(70, 30, 0),
            N(85, 0, 15),
          ],
        },
        {
          key: `loamySand`,
          vertices: [N(85, 0, 15), N(70, 30, 0), N(85, 15, 0), N(90, 0, 10)],
        },
        { key: `sand`, vertices: [N(90, 0, 10), N(85, 15, 0), N(100, 0, 0)] },
      ]),
      (F = (e, t, n) => ({ x: 110 + 5.8 * t + 2.9 * n, y: 520 - 5 * n })),
      (I = (e, t) => {
        let n = k((520 - t) / 5, 0, 100);
        return {
          sand: 100 - k((e - 110 - 2.9 * n) / 5.8, 0, 100 - n) - n,
          clay: n,
        };
      }));
  }))();
}
var R, z, B, V, H, U, W, G, K, q, J;
function Y() {
  return (Y = e(() => {
    (c(),
      (R = a()),
      r(),
      l(),
      p(),
      T(),
      b(),
      S(),
      C(),
      h(),
      L(),
      (z = o()),
      (B = t({
        sand: {
          id: `learningBlock.soilTextureTriangle.sand`,
          defaultMessage: `Sand`,
        },
        loamySand: {
          id: `learningBlock.soilTextureTriangle.loamySand`,
          defaultMessage: `Loamy sand`,
        },
        sandyLoam: {
          id: `learningBlock.soilTextureTriangle.sandyLoam`,
          defaultMessage: `Sandy loam`,
        },
        loam: {
          id: `learningBlock.soilTextureTriangle.loam`,
          defaultMessage: `Loam`,
        },
        siltLoam: {
          id: `learningBlock.soilTextureTriangle.siltLoam`,
          defaultMessage: `Silt loam`,
        },
        silt: {
          id: `learningBlock.soilTextureTriangle.silt`,
          defaultMessage: `Silt`,
        },
        sandyClayLoam: {
          id: `learningBlock.soilTextureTriangle.sandyClayLoam`,
          defaultMessage: `Sandy clay loam`,
        },
        clayLoam: {
          id: `learningBlock.soilTextureTriangle.clayLoam`,
          defaultMessage: `Clay loam`,
        },
        siltyClayLoam: {
          id: `learningBlock.soilTextureTriangle.siltyClayLoam`,
          defaultMessage: `Silty clay loam`,
        },
        sandyClay: {
          id: `learningBlock.soilTextureTriangle.sandyClay`,
          defaultMessage: `Sandy clay`,
        },
        siltyClay: {
          id: `learningBlock.soilTextureTriangle.siltyClay`,
          defaultMessage: `Silty clay`,
        },
        clay: {
          id: `learningBlock.soilTextureTriangle.clay`,
          defaultMessage: `Clay`,
        },
      })),
      (V = [
        { key: `clay`, x: 400, y: 181, width: 80 },
        { key: `siltyClay`, x: 515, y: 278, width: 68 },
        { key: `sandyClay`, x: 270, y: 304, width: 70 },
        { key: `clayLoam`, x: 404, y: 354, width: 90 },
        { key: `siltyClayLoam`, x: 546, y: 352, width: 96 },
        { key: `sandyClayLoam`, x: 267, y: 388, width: 102 },
        { key: `loam`, x: 403, y: 432, width: 75 },
        { key: `siltLoam`, x: 539, y: 446, width: 82 },
        { key: `silt`, x: 632, y: 493, width: 50 },
        { key: `sandyLoam`, x: 286, y: 461, width: 88 },
        { key: `loamySand`, x: 213, y: 489, width: 88 },
        { key: `sand`, x: 145, y: 503, width: 58 },
      ]),
      (H = { x: 54, y: 0, width: 692, height: 590 }),
      (U = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (W = `color-mix(in srgb, var(--learning-block-color-secondary) 12%, ${U})`),
      (G = (e) => e.map(({ x: e, y: t }) => `${e},${t}`).join(` `)),
      (K = ({ values: e, setValues: t, presentationMode: r = `standard` }) => {
        let a = i(),
          o = A(e),
          c = j(o),
          l = F(o.sand, o.silt, o.clay),
          u = (0, R.useRef)(null),
          d = r === `thumbnail`,
          f = x({
            elementRef: u,
            disabled: d,
            shouldThrottle: () => !1,
            onDrag: ({ bounds: e, clientX: n, clientY: r }) => {
              let i = H.x + ((n - e.left) / e.width) * H.width,
                a = H.y + ((r - e.top) / e.height) * H.height,
                o = I(i, a);
              t(
                (e) => ({ ...e, sand_percent: o.sand, clay_percent: o.clay }),
                s.CHATGPT_MATH_BLOCK_EDIT_TYPE_DRAG_POINT,
              );
            },
          }),
          p = a.formatMessage(
            {
              id: `learningBlock.soilTextureTriangle.visualAria`,
              defaultMessage: `USDA soil texture triangle: {sand}% sand, {silt}% silt, and {clay}% clay, totaling 100%. The composition is {texture}.`,
            },
            {
              sand: a.formatNumber(c.sand, { maximumFractionDigits: 1 }),
              silt: a.formatNumber(c.silt, { maximumFractionDigits: 1 }),
              clay: a.formatNumber(c.clay, { maximumFractionDigits: 1 }),
              texture: a.formatMessage(B[o.textureClass]),
            },
          );
        return (0, z.jsxs)(`div`, {
          className: `text-token-text-primary flex h-full w-full flex-col items-center justify-center gap-1`,
          children: [
            d
              ? null
              : (0, z.jsx)(`div`, {
                  className: `text-token-text-secondary text-xs`,
                  children: (0, z.jsx)(n, {
                    id: `learningBlock.soilTextureTriangle.drag`,
                    defaultMessage: `Drag the composition point`,
                  }),
                }),
            (0, z.jsxs)(`div`, {
              className: `relative aspect-[692/590] w-full max-w-[650px]`,
              children: [
                (0, z.jsxs)(`svg`, {
                  ref: u,
                  viewBox: `${H.x} ${H.y} ${H.width} ${H.height}`,
                  className: `h-full w-full touch-none`,
                  role: `img`,
                  "aria-label": p,
                  onPointerMove: f.handlePointerMove,
                  onPointerUp: f.handlePointerEnd,
                  onPointerCancel: f.handlePointerEnd,
                  children: [
                    P.map((e) =>
                      (0, z.jsx)(
                        `polygon`,
                        {
                          points: G(
                            e.vertices.map(({ sand: e, silt: t, clay: n }) =>
                              F(e, t, n),
                            ),
                          ),
                          fill:
                            e.key === o.textureClass
                              ? `var(--learning-block-accent-surface)`
                              : W,
                          stroke: `none`,
                        },
                        e.key,
                      ),
                    ),
                    d
                      ? null
                      : Array.from({ length: 9 }, (e, t) => (t + 1) * 10).map(
                          (e) => {
                            let t = 520 - e * 5,
                              n = 20 + e * 5;
                            return (0, z.jsxs)(
                              `g`,
                              {
                                children: [
                                  (0, z.jsx)(g, {
                                    from: { x: 110 + e * 2.9, y: t },
                                    to: { x: 690 - e * 2.9, y: t },
                                    variant: `solidNeutral`,
                                    color: U,
                                    strokeWidth: 1,
                                    opacity: 0.72,
                                  }),
                                  (0, z.jsx)(g, {
                                    from: { x: 690 - e * 5.8, y: 520 },
                                    to: { x: 400 - e * 2.9, y: n },
                                    variant: `solidNeutral`,
                                    color: U,
                                    strokeWidth: 1,
                                    opacity: 0.72,
                                  }),
                                  (0, z.jsx)(g, {
                                    from: { x: 110 + e * 5.8, y: 520 },
                                    to: { x: 400 + e * 2.9, y: n },
                                    variant: `solidNeutral`,
                                    color: U,
                                    strokeWidth: 1,
                                    opacity: 0.72,
                                  }),
                                ],
                              },
                              e,
                            );
                          },
                        ),
                    P.map((e) => {
                      let t = e.vertices.map(({ sand: e, silt: t, clay: n }) =>
                        F(e, t, n),
                      );
                      return (0, z.jsx)(
                        w,
                        {
                          points: [...t, t[0]],
                          variant: `solidNeutral`,
                          color: U,
                          strokeWidth: d ? 3 : 2.3,
                          opacity: 0.95,
                        },
                        `${e.key}-boundary`,
                      );
                    }),
                    (0, z.jsx)(w, {
                      path: `M110 520L400 20L690 520Z`,
                      variant: `solidNeutral`,
                      color: `var(--learning-block-color-secondary)`,
                      strokeWidth: d ? 4 : 2,
                      opacity: 0.8,
                    }),
                    (0, z.jsx)(g, {
                      from: { x: 110 + o.clay * 2.9, y: l.y },
                      to: { x: 690 - o.clay * 2.9, y: l.y },
                      variant: `guideDashed`,
                      color: `var(--learning-block-color-primary)`,
                      strokeWidth: d ? 4 : 2.4,
                      opacity: 0.92,
                      dashArray: d ? `14 7` : `7 5`,
                    }),
                    (0, z.jsx)(g, {
                      from: { x: 690 - o.sand * 5.8, y: 520 },
                      to: { x: 400 - o.sand * 2.9, y: 20 + o.sand * 5 },
                      variant: `guideDashed`,
                      color: `var(--learning-block-color-secondary)`,
                      strokeWidth: d ? 4 : 2.4,
                      opacity: 0.92,
                      dashArray: d ? `14 7` : `7 5`,
                    }),
                    (0, z.jsx)(g, {
                      from: { x: 110 + o.silt * 5.8, y: 520 },
                      to: { x: 400 + o.silt * 2.9, y: 20 + o.silt * 5 },
                      variant: `guideDashed`,
                      color: `var(--learning-block-color-companion)`,
                      strokeWidth: d ? 4 : 2.4,
                      opacity: 0.92,
                      dashArray: d ? `14 7` : `7 5`,
                    }),
                    (0, z.jsx)(`circle`, {
                      cx: l.x,
                      cy: l.y,
                      r: 17,
                      fill: `transparent`,
                      onPointerDown: (e) => f.startDrag(`composition`, e),
                    }),
                    (0, z.jsx)(`circle`, {
                      cx: l.x,
                      cy: l.y,
                      r: d ? 12 : 8,
                      fill: y,
                      stroke: _,
                      strokeWidth: d ? 3 : v,
                      style: {
                        cursor: d
                          ? `default`
                          : f.activeTarget
                            ? `grabbing`
                            : `grab`,
                      },
                      onPointerDown: (e) => f.startDrag(`composition`, e),
                    }),
                  ],
                }),
                d
                  ? null
                  : (0, z.jsxs)(`div`, {
                      className: `text-token-text-secondary pointer-events-none absolute inset-0 text-xs`,
                      children: [
                        V.filter((e) => e.key !== o.textureClass).map((e) =>
                          (0, z.jsx)(
                            `span`,
                            {
                              className: `absolute text-center`,
                              style: {
                                left: `${((e.x - H.x) / H.width) * 100}%`,
                                top: `${(e.y / H.height) * 100}%`,
                                width: `${(e.width / H.width) * 100}%`,
                                transform: `translate(-50%, -50%)`,
                                lineHeight: `1.08`,
                                backgroundColor: W,
                              },
                              children: a.formatMessage(B[e.key]),
                            },
                            e.key,
                          ),
                        ),
                        [20, 40, 60, 80].map((e) => {
                          let t = 110 + e * 2.9,
                            n = 520 - e * 5,
                            r = 690 - e * 5.8,
                            i = 400 + e * 2.9,
                            a = 20 + e * 5;
                          return (0, z.jsxs)(
                            `span`,
                            {
                              children: [
                                (0, z.jsx)(`span`, {
                                  className: `text-token-text-tertiary absolute`,
                                  style: {
                                    left: `${((t - H.x) / H.width) * 100}%`,
                                    top: `${(n / H.height) * 100}%`,
                                    transform: `translate(-125%, -50%)`,
                                  },
                                  children: e,
                                }),
                                (0, z.jsx)(`span`, {
                                  className: `text-token-text-tertiary absolute`,
                                  style: {
                                    left: `${((r - H.x) / H.width) * 100}%`,
                                    top: `${(520 / H.height) * 100}%`,
                                    transform: `translate(-50%, 5%)`,
                                  },
                                  children: e,
                                }),
                                (0, z.jsx)(`span`, {
                                  className: `text-token-text-tertiary absolute`,
                                  style: {
                                    left: `${((i - H.x) / H.width) * 100}%`,
                                    top: `${(a / H.height) * 100}%`,
                                    transform: `translate(25%, -50%)`,
                                  },
                                  children: e,
                                }),
                              ],
                            },
                            e,
                          );
                        }),
                        (0, z.jsx)(`span`, {
                          className: `text-token-text-primary absolute font-semibold`,
                          style: {
                            left: `50%`,
                            bottom: `2%`,
                            transform: `translateX(-50%)`,
                          },
                          children: (0, z.jsx)(n, {
                            id: `learningBlock.soilTextureTriangle.sandAxis`,
                            defaultMessage: `Sand % ←`,
                          }),
                        }),
                        (0, z.jsx)(`span`, {
                          className: `text-token-text-primary absolute font-semibold`,
                          style: {
                            left: `12%`,
                            top: `51%`,
                            transform: `translate(-50%, -50%) rotate(-60deg)`,
                          },
                          children: (0, z.jsx)(n, {
                            id: `learningBlock.soilTextureTriangle.clayAxis`,
                            defaultMessage: `Clay % →`,
                          }),
                        }),
                        (0, z.jsx)(`span`, {
                          className: `text-token-text-primary absolute font-semibold`,
                          style: {
                            right: `4%`,
                            top: `51%`,
                            transform: `translate(0, -50%) rotate(60deg)`,
                          },
                          children: (0, z.jsx)(n, {
                            id: `learningBlock.soilTextureTriangle.siltAxis`,
                            defaultMessage: `Silt % →`,
                          }),
                        }),
                      ],
                    }),
                d
                  ? null
                  : (0, z.jsx)(`svg`, {
                      "aria-hidden": !0,
                      className: `pointer-events-none absolute inset-0 h-full w-full`,
                      viewBox: `${H.x} ${H.y} ${H.width} ${H.height}`,
                      children: (0, z.jsx)(`circle`, {
                        cx: l.x,
                        cy: l.y,
                        r: 8,
                        fill: y,
                        stroke: _,
                        strokeWidth: 3,
                      }),
                    }),
              ],
            }),
          ],
        });
      }),
      (q = ({ values: e, setValues: t }) => {
        let n = i(),
          r = A(e),
          a = j(r);
        return (0, z.jsx)(d, {
          screenReaderContent: n.formatMessage({
            id: `learningBlock.soilTextureTriangle.controlsHelp`,
            defaultMessage: `Use the sand and clay controls or drag the composition point. Silt is the remaining percentage, so the three always total 100%.`,
          }),
          children: (0, z.jsx)(m, {
            inputs: [
              {
                variable: E(n.formatMessage(B.sand)),
                unit: `%`,
                min: 0,
                max: 100 - a.clay,
                step: 0.1,
                value: a.sand,
                ariaLabel: n.formatMessage({
                  id: `learningBlock.soilTextureTriangle.sandControl`,
                  defaultMessage: `Sand percentage`,
                }),
                onChange: (e) =>
                  t(
                    (t) => ({ ...t, sand_percent: e, clay_percent: a.clay }),
                    s.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                variable: E(n.formatMessage(B.clay)),
                unit: `%`,
                min: 0,
                max: 100 - a.sand,
                step: 0.1,
                value: a.clay,
                ariaLabel: n.formatMessage({
                  id: `learningBlock.soilTextureTriangle.clayControl`,
                  defaultMessage: `Clay percentage`,
                }),
                onChange: (e) =>
                  t(
                    (t) => ({ ...t, sand_percent: a.sand, clay_percent: e }),
                    s.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (J = ({ values: e }) => {
        let t = i(),
          n = A(e),
          r = j(n);
        return (0, z.jsx)(f, {
          children: (0, z.jsx)(u, {
            content: t.formatMessage(
              {
                id: `learningBlock.soilTextureTriangle.caption`,
                defaultMessage: `{sand}% sand + {silt}% silt + {clay}% clay = 100% · Texture class: {texture}`,
              },
              {
                sand: t.formatNumber(r.sand, { maximumFractionDigits: 1 }),
                silt: t.formatNumber(r.silt, { maximumFractionDigits: 1 }),
                clay: t.formatNumber(r.clay, { maximumFractionDigits: 1 }),
                texture: t.formatMessage(B[n.textureClass]),
              },
            ),
          }),
        });
      }));
  }))();
}
Y();
export { J as Caption, q as Controls, K as Visualization };
//# sourceMappingURL=visualization-e4db12c3d815.js.map
