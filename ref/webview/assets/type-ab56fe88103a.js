import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { cfn as t, eln as n } from "./app-shared-122c56612a72.js";
import { i as r, t as i } from "./color-roles-cd6b3c2b72e9.js";
var a, o, s, c, l;
function u() {
  return (u = e(() => {
    ((a = `0 7px 10px -6px rgba(0, 0, 0, 0.40), 0 4px 14px 4px rgba(0, 0, 0, 0.10)`),
      (o = `0 7.7px 11px -6.6px rgba(0, 0, 0, 0.40), 0 4.4px 15.4px 4.4px rgba(0, 0, 0, 0.10)`),
      (s = 1.1),
      (c = `15deg`),
      (l = ({ state: e, reducedMotion: t = !1 }) =>
        e === `rest`
          ? { boxShadow: `none` }
          : e === `interactive`
            ? { boxShadow: a }
            : t
              ? { boxShadow: o }
              : { boxShadow: a, rotate: c, scale: s }));
  }))();
}
function d({ borderRadius: e, color: t, geometry: n }) {
  return n.polygon
    ? (0, m.jsx)(`svg`, {
        "aria-hidden": `true`,
        className: `absolute inset-0 block h-full w-full`,
        "data-learning-block-shape-fill": !0,
        focusable: `false`,
        viewBox: `0 0 ${n.width} ${n.height}`,
        children: (0, m.jsx)(`path`, {
          d: F({
            cornerRadius: n.borderRadius ?? 0,
            height: n.height,
            polygon: n.polygon,
            width: n.width,
          }),
          fill: t,
        }),
      })
    : (0, m.jsx)(`span`, {
        "aria-hidden": `true`,
        className: `absolute inset-0 block`,
        "data-learning-block-shape-fill": !0,
        style: { backgroundColor: t, borderRadius: e },
      });
}
function f({
  className: e,
  color: t,
  dragState: n = `rest`,
  label: r,
  labelColor: i,
  outerLabel: a,
  reducedMotion: o = !1,
  size: s = 48,
  style: c,
  variant: u,
  ...f
}) {
  "use forget";
  let g = w[u],
    C = I(u, s),
    T = t ?? _,
    E = i ?? (T === _ ? v : y),
    D = C.height / g.height,
    O = g.borderRadius === void 0 ? void 0 : g.borderRadius * D,
    k = (0, p.useRef)(null),
    A = (0, p.useRef)(null),
    [M, N] = (0, p.useState)(!1),
    P = l({ reducedMotion: o, state: n });
  h(() => {
    let e = k.current,
      t = A.current;
    if (!e || !t) return;
    let n = !0,
      r = () => {
        let r = j({
          labelBounds: e.getBoundingClientRect(),
          shapeBounds: t.getBoundingClientRect(),
          variant: u,
        });
        n && N((e) => (e === r ? e : r));
      };
    r();
    let i = typeof ResizeObserver > `u` ? null : new ResizeObserver(r);
    (i?.observe(e, { box: `border-box` }),
      i?.observe(t, { box: `border-box` }));
    let a = e.ownerDocument.fonts;
    return (
      a?.addEventListener(`loadingdone`, r),
      a?.ready.then(r),
      () => {
        ((n = !1), i?.disconnect(), a?.removeEventListener(`loadingdone`, r));
      }
    );
  }, [r, s, u]);
  let F = M ? `inside` : `outside`,
    R = a != null && typeof a != `boolean`,
    z = +!M + +!!R,
    B = z > 0,
    V = Math.max(96 * D, C.fallbackSlotHeight + S * z),
    H = [
      `relative inline-flex flex-col items-center text-center align-top`,
      B ? `justify-between` : `justify-start`,
      e,
    ]
      .filter(Boolean)
      .join(` `);
  return (0, m.jsxs)(`div`, {
    ...f,
    className: H,
    "data-learning-block-shape": u,
    "data-learning-block-shape-label-placement": F,
    style: { height: B ? V : C.height, minWidth: C.width, ...c },
    children: [
      (0, m.jsx)(`span`, {
        className: `relative flex shrink-0 items-center justify-center`,
        "data-learning-block-shape-slot": !0,
        style: { height: B ? C.fallbackSlotHeight : C.height, width: C.width },
        children: (0, m.jsx)(`span`, {
          ref: A,
          className: `relative block shrink-0`,
          "data-learning-block-shape-bounds": !0,
          style: { height: C.height, width: C.width },
          children: (0, m.jsxs)(`span`, {
            className: `absolute inset-0 block`,
            "data-learning-block-shape-surface": !0,
            style: {
              borderRadius: g.polygon ? void 0 : O,
              boxShadow: P.boxShadow,
              height: C.height,
              rotate: P.rotate,
              scale: P.scale,
              width: C.width,
            },
            children: [
              (0, m.jsx)(d, { borderRadius: O, color: T, geometry: g }),
              M
                ? (0, m.jsx)(`span`, {
                    className: `${b} absolute inline-flex items-center justify-center text-center`,
                    "data-learning-block-shape-label": !0,
                    style: L(g, E),
                    children: r,
                  })
                : null,
            ],
          }),
        }),
      }),
      B
        ? (0, m.jsxs)(`span`, {
            className: `inline-flex w-max flex-col items-center`,
            children: [
              M
                ? null
                : (0, m.jsx)(`span`, {
                    className: x,
                    "data-learning-block-shape-label": !0,
                    children: r,
                  }),
              R
                ? (0, m.jsx)(`span`, {
                    className: x,
                    "data-learning-block-shape-outer-label": !0,
                    children: a,
                  })
                : null,
            ],
          })
        : null,
      (0, m.jsx)(`span`, {
        ref: k,
        "aria-hidden": `true`,
        className: `${b} invisible absolute inline-flex w-max items-center justify-center font-[590]`,
        "data-learning-block-shape-label-measurement": !0,
        children: r,
      }),
    ],
  });
}
var p, m, h, g, _, v, y, b, x, S, C, w, T, E, D, O, k, A, j, M, N, P, F, I, L;
function R() {
  return (R = e(() => {
    ((p = t()),
      r(),
      u(),
      (m = n()),
      (h = typeof document > `u` ? p.useEffect : p.useLayoutEffect),
      (g = 62.03),
      (_ = `var(${i}, var(--icon-accent, #0285ff))`),
      (v = `var(--learning-block-tooltip-text, var(--text-inverted-static))`),
      (y = `var(--text-inverted-static)`),
      (b = `font-sans text-[13px] leading-[18px] tracking-[-0.08px] whitespace-nowrap`),
      (x = `${b} text-token-text-primary inline-flex items-center justify-center text-center font-normal`),
      (S = 18),
      (C = 0.25),
      (w = {
        roundedSquare: {
          borderRadius: 4,
          height: 48,
          labelCenter: { x: 0.5, y: 0.5 },
          safeInset: 4,
          width: 48,
        },
        circle: {
          borderRadius: 9999,
          height: 48,
          labelCenter: { x: 0.5, y: 0.5 },
          safeInset: 4,
          width: 48,
        },
        roundedRectangle: {
          borderRadius: 4,
          fallbackSlotHeight: 60,
          height: 32,
          labelCenter: { x: 0.5, y: 0.5 },
          safeInset: 4,
          width: 48,
        },
        triangle: {
          borderRadius: 4,
          fallbackSlotHeight: 60,
          height: 48,
          labelCenter: { x: 0.5, y: 7 / 12 },
          polygon: [
            { x: 0.5, y: 0 },
            { x: 1, y: 1 },
            { x: 0, y: 1 },
          ],
          safeInset: 2,
          width: 48,
        },
        hexagon: {
          borderRadius: 4,
          fallbackSlotHeight: 60,
          height: 48,
          labelCenter: { x: 0.5, y: 0.5 },
          polygon: [
            { x: 0.25, y: 0 },
            { x: 0.75, y: 0 },
            { x: 1, y: 0.5 },
            { x: 0.75, y: 1 },
            { x: 0.25, y: 1 },
            { x: 0, y: 0.5 },
          ],
          safeInset: 4,
          width: g,
        },
      }),
      (T = ({ height: e, width: t }) =>
        Number.isFinite(e) && Number.isFinite(t) && e > 0 && t > 0),
      (E = (e, t) => ({ x: t.width / e.width, y: t.height / e.height })),
      (D = (e, t, n) => {
        let r = E(n, t);
        return (
          e.width <= t.width - n.safeInset * r.x * 2 + C &&
          e.height <= t.height - n.safeInset * r.y * 2 + C
        );
      }),
      (O = (e, t, n) => {
        let r = E(n, t),
          i = t.width / 2 - n.safeInset * r.x,
          a = t.height / 2 - n.safeInset * r.y;
        if (i <= 0 || a <= 0) return !1;
        let o = e.width / 2 / i,
          s = e.height / 2 / a;
        return o * o + s * s <= 1 + C / Math.min(i, a);
      }),
      (k = (e, t, n) => {
        let r = E(n, t),
          i = t.height * n.labelCenter.y,
          a = (t.width - n.safeInset * r.x * 2) / t.width,
          o = (t.height - n.safeInset * r.y * 2) / t.height,
          s = i * (1 - o),
          c = i + (t.height - i) * o,
          l = i - e.height / 2,
          u = i + e.height / 2;
        if (l < s || u > c) return !1;
        let d = (t.width / 2) * a * ((l - s) / (c - s));
        return e.width / 2 <= d + C;
      }),
      (A = (e, t, n) => {
        let r = E(n, t),
          i = t.height / 2,
          a = n.safeInset * r.x,
          o = n.safeInset * r.y,
          s = o,
          c = t.height - o,
          l = i - e.height / 2,
          u = i + e.height / 2;
        if (l < s || u > c) return !1;
        let d = (t.width - a * 2) / t.width,
          f = (t.width / 4) * d,
          p = (t.width / 2) * d,
          m = (e) => {
            let t = Math.abs(e - i) / (i - s);
            return p - (p - f) * t;
          },
          h = Math.min(m(l), m(u));
        return e.width / 2 <= h + C;
      }),
      (j = ({ labelBounds: e, shapeBounds: t, variant: n }) => {
        if (!T(e) || !T(t)) return !1;
        let r = w[n];
        switch (n) {
          case `circle`:
            return O(e, t, r);
          case `hexagon`:
            return A(e, t, r);
          case `triangle`:
            return k(e, t, r);
          case `roundedSquare`:
          case `roundedRectangle`:
            return D(e, t, r);
        }
      }),
      (M = (e) => Number(e.toFixed(3)).toString()),
      (N = (e, t) => Math.hypot(t.x - e.x, t.y - e.y)),
      (P = (e, t, n) => {
        let r = N(e, t);
        if (r <= 2 ** -52) return e;
        let i = n / r;
        return { x: e.x + (t.x - e.x) * i, y: e.y + (t.y - e.y) * i };
      }),
      (F = ({ cornerRadius: e, height: t, polygon: n, width: r }) => {
        let i = n.map((e) => ({ x: e.x * r, y: e.y * t }));
        if (i.length < 3) return ``;
        let a = i.map((t, n) => {
            let r = i[(n - 1 + i.length) % i.length],
              a = i[(n + 1) % i.length];
            if (!r || !a) return { incoming: t, outgoing: t, radius: 0 };
            let o = N(t, r),
              s = N(t, a);
            if (o <= 2 ** -52 || s <= 2 ** -52)
              return { incoming: t, outgoing: t, radius: 0 };
            let c = { x: (r.x - t.x) / o, y: (r.y - t.y) / o },
              l = { x: (a.x - t.x) / s, y: (a.y - t.y) / s },
              u = Math.min(1, Math.max(-1, c.x * l.x + c.y * l.y)),
              d = Math.acos(u) / 2,
              f = Math.min(e / Math.max(Math.tan(d), 2 ** -52), o / 2, s / 2);
            return {
              incoming: P(t, r, f),
              outgoing: P(t, a, f),
              radius: f * Math.tan(d),
            };
          }),
          o = a[0];
        if (!o) return ``;
        let s = [`M ${M(o.incoming.x)} ${M(o.incoming.y)}`],
          c = +(
            i.reduce((e, t, n) => {
              let r = i[(n + 1) % i.length];
              return r ? e + t.x * r.y - r.x * t.y : e;
            }, 0) >= 0
          );
        return (
          a.forEach((e, t) => {
            (t > 0 && s.push(`L ${M(e.incoming.x)} ${M(e.incoming.y)}`),
              s.push(
                `A ${M(e.radius)} ${M(e.radius)} 0 0 ${c} ${M(e.outgoing.x)} ${M(e.outgoing.y)}`,
              ));
          }),
          s.push(`L ${M(o.incoming.x)} ${M(o.incoming.y)}`, `Z`),
          s.join(` `)
        );
      }),
      (I = (e, t = 48) => {
        let n = w[e],
          r = (Number.isFinite(t) && t > 0 ? t : 48) / 48;
        return {
          fallbackSlotHeight: (n.fallbackSlotHeight ?? n.height) * r,
          height: n.height * r,
          width: n.width * r,
        };
      }),
      (L = (e, t) => ({
        color: t,
        fontWeight: 590,
        left: `${e.labelCenter.x * 100}%`,
        top: `${e.labelCenter.y * 100}%`,
        transform: `translate(-50%, -50%)`,
      })));
  }))();
}
var z, B, V, H;
function U() {
  return (U = e(() => {
    ((z = `GCF_LCM`),
      (B = `gcf-lcm-v1`),
      (V = {
        first_number: { kind: `integer`, defaultValue: 60, min: 1, max: 100 },
        second_number: { kind: `integer`, defaultValue: 90, min: 1, max: 100 },
      }),
      (H = { type: z, version: 1, thumbnailAssetKey: B, parameters: V }));
  }))();
}
export { R as i, H as n, f as r, U as t };
//# sourceMappingURL=type-ab56fe88103a.js.map
