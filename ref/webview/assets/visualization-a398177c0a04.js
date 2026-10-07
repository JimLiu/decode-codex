import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  cfn as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import {
  a as o,
  i as s,
  n as c,
} from "./visualization-animations-af8398eaaec2.js";
import { n as l, s as u } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as d,
  n as f,
  r as p,
  t as m,
} from "./control-panel-8a714d48e044.js";
import {
  i as h,
  o as g,
  r as _,
  t as v,
} from "./format-number-input-b026fe0339b2.js";
import { r as y, t as ee } from "./input-selector-group-55b516b8b3e2.js";
import {
  a as b,
  n as x,
  o as te,
} from "./adaptive-slider-field-38d0711e14bf.js";
import { n as S, t as C } from "./escape-latex-text-77b4ee5f398b.js";
import {
  a as w,
  c as T,
  d as E,
  f as D,
  p as O,
  r as ne,
  u as k,
} from "./geometry-shapes-e8be07501c19.js";
import {
  a as A,
  c as j,
  d as M,
  l as N,
  u as P,
} from "./classify-ada82896e961.js";
import { n as F, t as re } from "./type-18b6b503ca52.js";
var I,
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
  ie,
  J,
  ae,
  oe,
  Y,
  X,
  se,
  ce,
  Z,
  le,
  Q,
  ue,
  $,
  de,
  fe,
  pe;
function me() {
  return (me = e(() => {
    (u(),
      (I = i()),
      n(),
      x(),
      y(),
      d(),
      S(),
      h(),
      A(),
      c(),
      O(),
      w(),
      re(),
      (L = a()),
      (R = { min: 1, max: 24, step: 0.2, defaultValue: 12 }),
      (z = { min: 1, max: 12, step: 0.1, defaultValue: 5 }),
      (B = F.parameters.mass),
      (V = F.parameters.volume),
      (H = { baseMin: R.min, baseMax: R.max, step: R.step }),
      (U = { baseMin: z.min, baseMax: z.max, step: z.step }),
      (W = Math.PI * 2),
      (G = 360),
      (K = 272),
      (q = { x: 100, y: 26, width: T.viewBoxWidth, height: 220 }),
      (ie = q.height + T.strokeInset * 2),
      (J = k(ie)),
      ({ topFaceBottomY: ae } = E(J)),
      (oe = D(J)),
      (Y = (e, t, n) => Math.min(Math.max(e, t), n)),
      (X = (e, t, n) => (n === t ? 0 : Y((e - t) / (n - t), 0, 1))),
      (se = ({ x: e, y: t, width: n, height: r }) => ({
        left: `${(e / G) * 100}%`,
        top: `${(t / K) * 100}%`,
        width: `${(n / G) * 100}%`,
        height: `${(r / K) * 100}%`,
      })),
      (ce = se(q)),
      (Z = (e, t, n = 2) =>
        v(e, t, { maximumFractionDigits: n, useGrouping: !1 })),
      (le = ({ values: e }) => {
        let t = r(),
          n = Y(e.mass, B.min, B.max),
          i = Y(e.volume, V.min, V.max),
          a = `\\rho=\\frac{${C(Z(t, n))}\\,\\mathrm{kg}}{${C(Z(t, i))}\\,\\mathrm{L}}=${C(Z(t, n / i))}\\,\\mathrm{kg/L}`;
        return (0, L.jsx)(m, {
          children: (0, L.jsx)(f, { content: a, format: `katex` }),
        });
      }),
      (Q = (e, t, n, r, i) => {
        let a = t.left + i() * Math.max(1, t.right - t.left),
          o = t.top + i() * Math.max(1, t.bottom - t.top),
          s = i() * W;
        return {
          id: e,
          x: a,
          y: o,
          vx: Math.cos(s) * r,
          vy: Math.sin(s) * r,
          r: n,
        };
      }),
      (ue = (e) =>
        N(M(j(P(e))))
          .replace(/\s+/g, ``)
          .replace(/\\left|\\right/g, ``)
          .replace(/\\(?:dfrac|tfrac|frac)\{([^{}]+)\}\{([^{}]+)\}/g, `$1/$2`)
          .replace(/[{}]/g, ``)
          .replace(/\\/g, ``)
          .toLowerCase()),
      ($ = (e, t) => {
        for (let n of t) {
          let t = e.match(RegExp(`${n}=(-?\\d*\\.?\\d+(?:e[+-]?\\d+)?)`, `i`));
          if (!t) continue;
          let r = Number(t[1]);
          if (Number.isFinite(r)) return r;
        }
        return null;
      }),
      (de = (e) => {
        let t = ue(e),
          n = $(t, [`rho`, `d`]),
          r = $(t, [`m`]),
          i = $(t, [`v`]),
          a = r,
          o = i;
        return (
          (a != null && o != null && o > 0) ||
            (n != null && o != null && o > 0
              ? (a = n * o)
              : a != null && n != null && n > 0
                ? (o = a / n)
                : n == null
                  ? a == null
                    ? o == null
                      ? ((a = R.defaultValue), (o = z.defaultValue))
                      : (a = R.defaultValue)
                    : (o = z.defaultValue)
                  : ((o = z.defaultValue), (a = n * o))),
          {
            mass: Y(Math.abs(a ?? R.defaultValue), B.min, B.max),
            volume: Y(Math.abs(o ?? z.defaultValue), V.min, V.max),
          }
        );
      }),
      (fe = ({ values: e, valuesVersion: n, setValues: i }) => {
        "use forget";
        let a = r(),
          { inputSelectorProps: o } = b({
            allowed: B,
            control: H,
            onChange: (t) =>
              i(
                { ...e, mass: t },
                l.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
            value: e.mass,
            valuesVersion: n,
          }),
          { inputSelectorProps: s } = b({
            allowed: V,
            control: U,
            onChange: (t) =>
              i(
                { ...e, volume: t },
                l.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
            value: e.volume,
            valuesVersion: n,
          });
        return (0, L.jsx)(p, {
          screenReaderContent: (0, L.jsx)(L.Fragment, {
            children: (0, L.jsx)(t, {
              id: `learningBlock.massDensityVolumeRelation.massAndVolumeSlidersUpdateDensityWith`,
              defaultMessage: `Mass and volume sliders update density, with larger mass represented by larger colliding particles in the liquid.`,
            }),
          }),
          children: (0, L.jsx)(ee, {
            inputs: [
              { variable: `m`, unit: `kg`, ...o, ..._(a) },
              { variable: `V`, unit: `L`, ...s, ..._(a) },
            ],
          }),
        });
      }),
      (pe = ({ content: e, values: t, presentationMode: n }) => {
        "use no forget";
        let i = r(),
          a = (0, I.useId)().replaceAll(`:`, ``),
          c = `${a}-cylinder-shadow`,
          l = `${a}-fluid-clip`,
          u = `${a}-fluid`,
          d = n === `thumbnail`,
          f = (0, I.useMemo)(() => de(e), [e]),
          { bounds: p, safeValue: m } = te({
            allowed: B,
            control: H,
            value: t.mass ?? f.mass,
          }),
          { bounds: h, safeValue: _ } = te({
            allowed: V,
            control: U,
            value: t.volume ?? f.volume,
          }),
          v = m / _,
          y = X(v, p.min / h.max, p.max / h.min),
          ee = X(_, 0, h.max),
          b = X(m, p.min, p.max),
          x = s(),
          S = o(`mass-density-volume-relation`),
          [C, w] = (0, I.useState)(0),
          [, E] = (0, I.useState)(0),
          D = (0, I.useRef)([]),
          O = (0, I.useRef)({ left: 0, right: 0, top: 0, bottom: 0 }),
          k = (0, I.useRef)(0),
          A = T.viewBoxWidth,
          j = 218.4,
          M = Math.max(16, 190.4 * ee),
          N = 2 + y * 2.2,
          P = Math.max(ae + N, j - M),
          F = j - P,
          re = Array.from({ length: 31 }, (e, t) => {
            let n = t / 30,
              r = 0 + n * A,
              i = P + Math.sin(n * W * 1.7 + C) * N;
            return `${t === 0 ? `M` : `L`} ${r.toFixed(2)} ${i.toFixed(2)}`;
          }).join(` `),
          R = 1.8 + b * 3.2,
          z = 12 + y * 18;
        ((0, I.useEffect)(() => {
          let e = {
            left: 0 + R + 1,
            right: 0 + A - R - 1,
            top: P + R + 1,
            bottom: 214 - R - 1,
          };
          O.current = e;
          let t = D.current;
          for (let n of t) {
            n.r = R;
            let t = Math.hypot(n.vx, n.vy) || 1,
              r = z / t;
            ((n.vx *= r),
              (n.vy *= r),
              (n.x = Y(n.x, e.left, e.right)),
              (n.y = Y(n.y, e.top, e.bottom)));
          }
          for (t.length > 24 && (t.length = 24); t.length < 24; ) {
            let n = Q(k.current, e, R, z, S);
            for (
              let r = 0;
              r < 18 &&
              t.some((e) => {
                let t = e.x - n.x,
                  r = e.y - n.y,
                  i = e.r + n.r + 0.8;
                return t * t + r * r < i * i;
              });
              r += 1
            )
              n = Q(k.current, e, R, z, S);
            (t.push(n), (k.current += 1));
          }
          x || E((e) => e + 1);
        }, [x, A, 0, M, P, j, 214, 24, R, z, S]),
          (0, I.useEffect)(() => {
            if (!x) return;
            let e = 0,
              t = 0,
              n = (r) => {
                t === 0 && (t = r);
                let i = Math.min((r - t) / 1e3, 0.05);
                t = r;
                let a = D.current,
                  o = O.current;
                for (let e of a)
                  ((e.x += e.vx * i),
                    (e.y += e.vy * i),
                    e.x <= o.left
                      ? ((e.x = o.left), (e.vx = Math.abs(e.vx)))
                      : e.x >= o.right &&
                        ((e.x = o.right), (e.vx = -Math.abs(e.vx))),
                    e.y <= o.top
                      ? ((e.y = o.top), (e.vy = Math.abs(e.vy)))
                      : e.y >= o.bottom &&
                        ((e.y = o.bottom), (e.vy = -Math.abs(e.vy))));
                for (let e = 0; e < a.length; e += 1) {
                  let t = a[e];
                  if (t)
                    for (let n = e + 1; n < a.length; n += 1) {
                      let e = a[n];
                      if (!e) continue;
                      let r = e.x - t.x,
                        i = e.y - t.y,
                        o = t.r + e.r,
                        s = r * r + i * i;
                      if (s <= 0 || s >= o * o) continue;
                      let c = Math.sqrt(s),
                        l = r / c,
                        u = i / c,
                        d = o - c;
                      ((t.x -= l * d * 0.5),
                        (t.y -= u * d * 0.5),
                        (e.x += l * d * 0.5),
                        (e.y += u * d * 0.5));
                      let f = e.vx - t.vx,
                        p = e.vy - t.vy,
                        m = f * l + p * u;
                      m < 0 &&
                        ((t.vx += m * l),
                        (t.vy += m * u),
                        (e.vx -= m * l),
                        (e.vy -= m * u));
                    }
                }
                (w((e) => (e + i * (1.05 + y * 0.85)) % W),
                  (e = requestAnimationFrame(n)));
              };
            return (
              (e = requestAnimationFrame(n)),
              () => {
                cancelAnimationFrame(e);
              }
            );
          }, [x, y]));
        let G = i.formatMessage(
          {
            id: `learningBlock.massDensityVolumeRelation.massDensityVolumeVisualizationALiquidTank`,
            defaultMessage: `Mass density volume visualization. A liquid tank contains colliding particles whose size depends on mass. Mass is {massCount, plural, one {{mass} kilogram} other {{mass} kilograms}}, volume is {volumeCount, plural, one {{volume} liter} other {{volume} liters}}, and density is {densityCount, plural, one {{density} kilogram per liter} other {{density} kilograms per liter}}.`,
          },
          {
            massCount: g(m, { maximumFractionDigits: 2 }),
            volumeCount: g(_, { maximumFractionDigits: 2 }),
            densityCount: g(v, { maximumFractionDigits: 2 }),
            mass: Z(i, m),
            volume: Z(i, _),
            density: Z(i, v),
          },
        );
        return (0, L.jsx)(`div`, {
          role: `img`,
          "aria-label": G,
          className: `grid h-full w-full place-items-center`,
          children: (0, L.jsxs)(`div`, {
            className: `relative aspect-[360/272] w-full max-w-[360px] ${d ? `max-h-full` : `h-full max-h-[272px]`}`,
            children: [
              (0, L.jsxs)(`svg`, {
                className: `pointer-events-none absolute inset-0 h-full w-full`,
                viewBox: `0 0 360 272`,
                preserveAspectRatio: `xMidYMid meet`,
                "aria-hidden": !0,
                children: [
                  (0, L.jsx)(`defs`, {
                    children: (0, L.jsxs)(`radialGradient`, {
                      id: c,
                      cx: `50%`,
                      cy: `50%`,
                      r: `50%`,
                      children: [
                        (0, L.jsx)(`stop`, {
                          offset: `0%`,
                          stopColor: `var(--bg-tooltip)`,
                          stopOpacity: 0.1,
                        }),
                        (0, L.jsx)(`stop`, {
                          offset: `100%`,
                          stopColor: `var(--bg-tooltip)`,
                          stopOpacity: 0,
                        }),
                      ],
                    }),
                  }),
                  (0, L.jsx)(`ellipse`, {
                    cx: `180`,
                    cy: `246.4`,
                    rx: `160`,
                    ry: `25.6`,
                    fill: `url(#${c})`,
                  }),
                ],
              }),
              (0, L.jsxs)(`div`, {
                className: `absolute`,
                style: ce,
                children: [
                  (0, L.jsx)(ne, {
                    className: `absolute inset-0 h-full w-full`,
                    cylinderBodyHeight: J,
                  }),
                  (0, L.jsxs)(`svg`, {
                    className: `absolute inset-0 h-full w-full`,
                    viewBox: `0 0 ${T.viewBoxWidth} ${q.height}`,
                    preserveAspectRatio: `xMidYMid meet`,
                    "aria-hidden": !0,
                    children: [
                      (0, L.jsxs)(`defs`, {
                        children: [
                          (0, L.jsx)(`clipPath`, {
                            id: l,
                            clipPathUnits: `userSpaceOnUse`,
                            children: (0, L.jsx)(`path`, { d: oe }),
                          }),
                          (0, L.jsxs)(`linearGradient`, {
                            id: u,
                            x1: `0%`,
                            y1: `0%`,
                            x2: `0%`,
                            y2: `100%`,
                            children: [
                              (0, L.jsx)(`stop`, {
                                offset: `0%`,
                                stopColor: `var(--learning-block-accent)`,
                                stopOpacity: 0.3 + y * 0.32,
                              }),
                              (0, L.jsx)(`stop`, {
                                offset: `100%`,
                                stopColor: `var(--learning-block-accent)`,
                                stopOpacity: 0.56 + y * 0.28,
                              }),
                            ],
                          }),
                        ],
                      }),
                      (0, L.jsxs)(`g`, {
                        clipPath: `url(#${l})`,
                        children: [
                          (0, L.jsx)(`rect`, {
                            x: 0,
                            y: P,
                            width: A,
                            height: F,
                            fill: `url(#${u})`,
                            opacity: 0.62,
                          }),
                          D.current.map((e) =>
                            (0, L.jsx)(
                              `circle`,
                              {
                                cx: e.x,
                                cy: e.y,
                                r: e.r,
                                fill: `var(--learning-block-accent)`,
                                opacity: 0.3 + y * 0.4,
                                stroke: `var(--bg-tooltip)`,
                                strokeOpacity: 0.22,
                                strokeWidth: 0.6,
                              },
                              `particle-${e.id}`,
                            ),
                          ),
                          (0, L.jsx)(`path`, {
                            d: re,
                            fill: `none`,
                            stroke: `var(--learning-block-accent)`,
                            strokeWidth: 1.9,
                            opacity: 0.9,
                          }),
                        ],
                      }),
                    ],
                  }),
                  (0, L.jsx)(ne, {
                    className: `pointer-events-none absolute inset-0 z-10 h-full w-full`,
                    cylinderBodyHeight: J,
                    shellFillOpacity: 0,
                  }),
                ],
              }),
            ],
          }),
        });
      }));
  }))();
}
me();
export {
  le as MassDensityVolumeRelationCaption,
  fe as MassDensityVolumeRelationControls,
  pe as MassDensityVolumeRelationVisualization,
};
//# sourceMappingURL=visualization-a398177c0a04.js.map
