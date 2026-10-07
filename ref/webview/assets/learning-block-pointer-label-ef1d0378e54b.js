import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { cfn as t, eln as n } from "./app-shared-122c56612a72.js";
import { n as r, t as i } from "./learning-block-katex-c3eca68090f3.js";
var a,
  o,
  s,
  c,
  l,
  u,
  d,
  f,
  p,
  m,
  h,
  g,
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
  L;
function R() {
  return (R = e(() => {
    ((a = t()),
      r(),
      (o = n()),
      (s = (e, t, n) => Math.min(n, Math.max(t, e))),
      (c = typeof document > `u` ? a.useEffect : a.useLayoutEffect),
      (l = `var(--learning-block-accent)`),
      (u = `var(--learning-block-accent)`),
      (d = `var(--bg-primary)`),
      (f = 1.5),
      (p = `600 13px ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`),
      (m = 8.06),
      (g = () =>
        h === void 0
          ? typeof document > `u`
            ? ((h = null), h)
            : ((h = document.createElement(`canvas`).getContext(`2d`)),
              h && (h.font = p),
              h)
          : h),
      (_ = (e) => {
        let t = g();
        return t
          ? ((t.font = p), Math.ceil(t.measureText(e).width))
          : e.length * m;
      }),
      (v = (e) => _(e) + 24),
      (y = (e = 13) => Math.ceil((e / 13) * 18) + 6),
      (b = (e) => e === `top` || e === `bottom`),
      (x = (e) => (b(e) ? 10 : 8)),
      (S = (e) => (b(e) ? 5 : 4)),
      (C = (e, t) => {
        if (typeof e == `function`) return e(t);
        e && (e.current = t);
      }),
      (w = (e) =>
        e === `compact_math` || e === `jumbo_math`
          ? { fontSize: `12px`, lineHeight: `20px`, paddingBottom: `3px` }
          : { fontSize: `13px`, lineHeight: `18px` }),
      (T = (e) => Number(e.toFixed(3)).toString()),
      (E = (e, t, n, r) => {
        if (e.x < 0 || e.x > t || e.y < 0 || e.y > n) return !1;
        if ((e.x >= r && e.x <= t - r) || (e.y >= r && e.y <= n - r)) return !0;
        let i = e.x < r ? r : t - r,
          a = e.y < r ? r : n - r;
        return Math.hypot(e.x - i, e.y - a) <= r;
      }),
      (D = ({ height: e, radius: t, tip: n, toward: r, width: i }) => {
        let a = r.x - n.x,
          o = r.y - n.y,
          s = Math.hypot(a, o);
        if (s <= 2 ** -52) return null;
        let c = a / s,
          l = o / s,
          u = Math.hypot(i, e) + s * 2,
          d = 0;
        for (let r = 1; r <= 128; r += 1) {
          let a = (u * r) / 128,
            o = { x: n.x + c * a, y: n.y + l * a };
          if (!E(o, i, e, t)) {
            d = a;
            continue;
          }
          let s = d,
            f = a;
          for (let r = 0; r < 16; r += 1) {
            let r = (s + f) / 2,
              a = { x: n.x + c * r, y: n.y + l * r };
            E(a, i, e, t) ? (f = r) : (s = r);
          }
          return { x: n.x + c * f, y: n.y + l * f };
        }
        return null;
      }),
      (O = ({
        height: e,
        pointerHeight: t,
        pointerOffset: n,
        pointerSide: r,
        pointerTipOffset: i,
        pointerWidth: a,
        radius: o,
        width: s,
      }) => {
        if (t <= 0 || a <= 0 || o <= 0) return null;
        let c = r === `right` ? s : 0,
          l = { x: r === `right` ? s + t : -t, y: i },
          u = D({
            width: s,
            height: e,
            radius: o,
            tip: l,
            toward: { x: c, y: n - a / 2 },
          }),
          d = D({
            width: s,
            height: e,
            radius: o,
            tip: l,
            toward: { x: c, y: n + a / 2 },
          });
        return u && d
          ? { lowerIntersection: d, tip: l, upperIntersection: u }
          : null;
      }),
      (k = (e) => {
        let {
            height: t,
            pointerHeight: n,
            pointerOffset: r,
            pointerSide: i,
            pointerTipOffset: a,
            pointerWidth: o,
            radius: s,
            width: c,
          } = A(e),
          l = o / 2,
          u = c,
          d = t;
        if (i === `top`)
          return [
            `M ${s} 0`,
            `H ${r - l}`,
            `L ${a} ${-n}`,
            `L ${r + l} 0`,
            `H ${u - s}`,
            `A ${s} ${s} 0 0 1 ${u} ${s}`,
            `V ${d - s}`,
            `A ${s} ${s} 0 0 1 ${u - s} ${d}`,
            `H ${s}`,
            `A ${s} ${s} 0 0 1 0 ${d - s}`,
            `V ${s}`,
            `A ${s} ${s} 0 0 1 ${s} 0`,
            `Z`,
          ].join(` `);
        if (i === `right`) {
          let e = O({
            height: t,
            pointerHeight: n,
            pointerOffset: r,
            pointerSide: i,
            pointerTipOffset: a,
            pointerWidth: o,
            radius: s,
            width: c,
          });
          if (e) {
            let { lowerIntersection: t, tip: n, upperIntersection: r } = e,
              i =
                r.y <= s
                  ? `A ${s} ${s} 0 0 1 ${T(r.x)} ${T(r.y)}`
                  : `A ${s} ${s} 0 0 1 ${u} ${s} V ${T(r.y)}`,
              a =
                t.y >= d - s
                  ? `A ${s} ${s} 0 0 1 ${u - s} ${d}`
                  : `V ${d - s} A ${s} ${s} 0 0 1 ${u - s} ${d}`;
            return [
              `M ${s} 0`,
              `H ${u - s}`,
              i,
              `L ${T(n.x)} ${T(n.y)}`,
              `L ${T(t.x)} ${T(t.y)}`,
              a,
              `H ${s}`,
              `A ${s} ${s} 0 0 1 0 ${d - s}`,
              `V ${s}`,
              `A ${s} ${s} 0 0 1 ${s} 0`,
              `Z`,
            ].join(` `);
          }
          return [
            `M ${s} 0`,
            `H ${u - s}`,
            `A ${s} ${s} 0 0 1 ${u} ${s}`,
            `V ${r - l}`,
            `L ${u + n} ${a}`,
            `L ${u} ${r + l}`,
            `V ${d - s}`,
            `A ${s} ${s} 0 0 1 ${u - s} ${d}`,
            `H ${s}`,
            `A ${s} ${s} 0 0 1 0 ${d - s}`,
            `V ${s}`,
            `A ${s} ${s} 0 0 1 ${s} 0`,
            `Z`,
          ].join(` `);
        }
        if (i === `left`) {
          let e = O({
            height: t,
            pointerHeight: n,
            pointerOffset: r,
            pointerSide: i,
            pointerTipOffset: a,
            pointerWidth: o,
            radius: s,
            width: c,
          });
          if (e) {
            let { lowerIntersection: t, tip: n, upperIntersection: r } = e,
              i =
                t.y >= d - s
                  ? `A ${s} ${s} 0 0 1 ${T(t.x)} ${T(t.y)}`
                  : `A ${s} ${s} 0 0 1 0 ${d - s} V ${T(t.y)}`,
              a =
                r.y <= s
                  ? `A ${s} ${s} 0 0 1 ${s} 0`
                  : `V ${s} A ${s} ${s} 0 0 1 ${s} 0`;
            return [
              `M ${s} 0`,
              `H ${u - s}`,
              `A ${s} ${s} 0 0 1 ${u} ${s}`,
              `V ${d - s}`,
              `A ${s} ${s} 0 0 1 ${u - s} ${d}`,
              `H ${s}`,
              i,
              `L ${T(n.x)} ${T(n.y)}`,
              `L ${T(r.x)} ${T(r.y)}`,
              a,
              `Z`,
            ].join(` `);
          }
          return [
            `M ${s} 0`,
            `H ${u - s}`,
            `A ${s} ${s} 0 0 1 ${u} ${s}`,
            `V ${d - s}`,
            `A ${s} ${s} 0 0 1 ${u - s} ${d}`,
            `H ${s}`,
            `A ${s} ${s} 0 0 1 0 ${d - s}`,
            `V ${r + l}`,
            `L ${-n} ${a}`,
            `L 0 ${r - l}`,
            `V ${s}`,
            `A ${s} ${s} 0 0 1 ${s} 0`,
            `Z`,
          ].join(` `);
        }
        return [
          `M ${s} 0`,
          `H ${u - s}`,
          `A ${s} ${s} 0 0 1 ${u} ${s}`,
          `V ${d - s}`,
          `A ${s} ${s} 0 0 1 ${u - s} ${d}`,
          `H ${r + l}`,
          `L ${a} ${d + n}`,
          `L ${r - l} ${d}`,
          `H ${s}`,
          `A ${s} ${s} 0 0 1 0 ${d - s}`,
          `V ${s}`,
          `A ${s} ${s} 0 0 1 ${s} 0`,
          `Z`,
        ].join(` `);
      }),
      (A = ({
        width: e,
        height: t,
        pointerSide: n,
        pointerOffset: r,
        pointerTipOffset: i,
        pointerWidth: a,
        pointerHeight: o,
        radius: c = t / 2,
      }) => {
        let l = Math.max(e, 0),
          u = Math.max(t, 0),
          d = b(n) ? l : u,
          f = s(a ?? x(n), 0, Math.max(d - 2, 0)),
          p = f / 2,
          m = p + 1,
          h = Math.max(m, d - p - 1);
        return {
          width: l,
          height: u,
          pointerSide: n,
          pointerOffset: s(r ?? d / 2, m, h),
          pointerTipOffset: i ?? r ?? d / 2,
          pointerWidth: f,
          pointerHeight: Math.max(o ?? S(n), 0),
          radius: s(c, 0, Math.min(l, u) / 2),
        };
      }),
      (j = ({ anchorX: e, anchorY: t, height: n, width: r, x: i, y: a }) => {
        let o = [];
        (t <= a &&
          o.push({
            side: `top`,
            offset: e - i,
            tipOffset: e - i,
            distance: a - t,
          }),
          e >= i + r &&
            o.push({
              side: `right`,
              offset: t - a,
              tipOffset: t - a,
              distance: e - (i + r),
            }),
          t >= a + n &&
            o.push({
              side: `bottom`,
              offset: e - i,
              tipOffset: e - i,
              distance: t - (a + n),
            }),
          e <= i &&
            o.push({
              side: `left`,
              offset: t - a,
              tipOffset: t - a,
              distance: i - e,
            }));
        let { distance: s, ...c } = o.sort(
          (e, t) => e.distance - t.distance,
        )[0] ?? {
          side: `bottom`,
          offset: e - i,
          tipOffset: e - i,
          distance: 0,
        };
        return c;
      }),
      (M = (e) => {
        let {
          height: t,
          pointerHeight: n,
          pointerOffset: r,
          pointerSide: i,
          pointerTipOffset: a,
          pointerWidth: o,
          width: s,
        } = A(e);
        return i === `top`
          ? [
              { x: r - o / 2, y: 1 },
              { x: r + o / 2, y: 1 },
              { x: a, y: -n },
            ]
          : i === `right`
            ? [
                { x: s - 1, y: r - o / 2 },
                { x: s - 1, y: r + o / 2 },
                { x: s + n, y: a },
              ]
            : i === `left`
              ? [
                  { x: 1, y: r - o / 2 },
                  { x: 1, y: r + o / 2 },
                  { x: -n, y: a },
                ]
              : [
                  { x: r - o / 2, y: t - 1 },
                  { x: r + o / 2, y: t - 1 },
                  { x: a, y: t + n },
                ];
      }),
      (N = { pointerHeight: 0, pointerSide: `bottom`, pointerWidth: 0 }),
      (P = ({
        context: e,
        fillColor: t,
        strokeColor: n,
        strokeWidth: r,
        x: i,
        y: a,
        ...o
      }) => {
        let { height: s, radius: c, width: l } = A(o),
          u = M(o);
        ((e.fillStyle = t),
          (e.strokeStyle = n),
          (e.lineWidth = r),
          (e.lineJoin = `round`),
          e.setLineDash([]),
          e.beginPath(),
          e.roundRect(i, a, l, s, c),
          e.fill(),
          e.stroke(),
          e.beginPath(),
          e.moveTo(i + u[0].x, a + u[0].y),
          e.lineTo(i + u[1].x, a + u[1].y),
          e.lineTo(i + u[2].x, a + u[2].y),
          e.closePath(),
          e.fill());
      }),
      (F = ({
        children: e,
        className: t,
        fill: n,
        height: r,
        pointerHeight: i,
        pointerOffset: a,
        pointerSide: s,
        pointerTipOffset: c,
        pointerWidth: l,
        radius: u,
        stroke: d,
        strokeWidth: f,
        width: p,
        x: m = 0,
        y: h = 0,
      }) =>
        (0, o.jsxs)(`g`, {
          transform: m === 0 && h === 0 ? void 0 : `translate(${m} ${h})`,
          children: [
            (0, o.jsx)(`path`, {
              d: k({
                width: p,
                height: r,
                pointerSide: s,
                pointerOffset: a,
                pointerTipOffset: c,
                pointerWidth: l,
                pointerHeight: i,
                radius: u,
              }),
              fill: n,
              ...(t ? { className: t } : {}),
              ...(d ? { stroke: d } : {}),
              ...(f == null ? {} : { strokeWidth: f }),
            }),
            e,
          ],
        })),
      (I = (0, a.forwardRef)(function (
        {
          bodyRef: e,
          bodyHeight: t,
          bodyWidth: n,
          children: r,
          className: i,
          contentClassName: s,
          contentStyle: l,
          contentVariant: u = `default`,
          fill: d,
          paddingX: f,
          pointerHeight: p,
          pointerOffset: m,
          pointerSide: h,
          pointerTipOffset: g,
          pointerWidth: _,
          radius: v,
          stroke: y,
          strokeWidth: T,
          style: E,
          ...D
        },
        O,
      ) {
        let k = (0, a.useRef)(null),
          [A, j] = (0, a.useState)(1),
          M = t ?? (u === `compact_math` ? 30 : u === `jumbo_math` ? 32 : 24),
          N = f ?? (u === `compact_math` ? 10 : u === `jumbo_math` ? 6 : 12);
        c(() => {
          let e = k.current;
          if (!e) return;
          let t = () => {
            let t = e.getBoundingClientRect().width;
            j((e) => (Math.abs(t - e) < 0.5 ? e : t));
          };
          if ((t(), typeof ResizeObserver > `u`)) return;
          let n = new ResizeObserver(t);
          return (n.observe(e, { box: `border-box` }), () => n.disconnect());
        }, []);
        let P = Math.max(p ?? S(h), 0),
          I = _ ?? x(h),
          L = h === `left` || h === `right`,
          R = b(h),
          z = Math.max(n ?? A + N * 2, 1),
          B = z + (L ? P : 0),
          V = M + (R ? P : 0),
          H = h === `left` ? P : 0,
          U = h === `top` ? P : 0,
          W = m ?? (R ? z : M) / 2,
          G = g ?? W,
          K = [`inline-flex`, i].filter(Boolean).join(` `);
        return (0, o.jsx)(`span`, {
          ...D,
          ref: (e) => C(O, e),
          className: K,
          style: E,
          children: (0, o.jsxs)(`span`, {
            className: `relative inline-flex items-start whitespace-nowrap`,
            style: { height: `${V}px`, width: `${B}px` },
            children: [
              (0, o.jsx)(`svg`, {
                "aria-hidden": !0,
                className: `pointer-events-none absolute inset-0 overflow-visible`,
                height: V,
                preserveAspectRatio: `none`,
                viewBox: `0 0 ${B} ${V}`,
                width: B,
                children: (0, o.jsx)(F, {
                  x: H,
                  y: U,
                  width: z,
                  height: M,
                  pointerSide: h,
                  pointerOffset: W,
                  pointerTipOffset: G,
                  pointerWidth: I,
                  pointerHeight: P,
                  radius: v,
                  fill: d,
                  stroke: y,
                  strokeWidth: T,
                }),
              }),
              (0, o.jsx)(`span`, {
                ref: (t) => C(e, t),
                className: s,
                style: {
                  ...w(u),
                  ...l,
                  alignItems: `center`,
                  boxSizing: `border-box`,
                  display: `inline-flex`,
                  height: `${M}px`,
                  justifyContent: `center`,
                  marginLeft: `${H}px`,
                  marginTop: `${U}px`,
                  paddingInline: `${N}px`,
                  position: `relative`,
                  width: `${z}px`,
                  zIndex: 1,
                },
                children: (0, o.jsx)(`span`, {
                  ref: k,
                  className: `inline-flex whitespace-nowrap`,
                  children: r,
                }),
              }),
            ],
          }),
        });
      })),
      (L = (0, a.forwardRef)(function (
        { contentClassName: e, contentVariant: t = `default`, latex: n, ...r },
        a,
      ) {
        return (0, o.jsx)(I, {
          ...r,
          ref: a,
          contentClassName: [`overflow-visible`, e].filter(Boolean).join(` `),
          contentVariant: t,
          children: (0, o.jsx)(i, {
            className: `overflow-visible whitespace-nowrap`,
            latex: n,
          }),
        });
      })));
  }))();
}
export {
  N as a,
  F as c,
  _ as d,
  y as f,
  j as h,
  u as i,
  P as l,
  v as m,
  d as n,
  I as o,
  S as p,
  f as r,
  L as s,
  l as t,
  R as u,
};
//# sourceMappingURL=learning-block-pointer-label-ef1d0378e54b.js.map
