import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { cfn as t, eln as n } from "./app-shared-122c56612a72.js";
var r, i, a, o, s, c, l, u, d, f, p, m, h, g, _, v, y, b, x, S, C, w, T;
function E() {
  return (E = e(() => {
    ((r = t()),
      (i = n()),
      (a = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (o = `var(--learning-block-accent-surface)`),
      (s = `var(--learning-block-color-primary)`),
      (c = `var(--learning-block-accent)`),
      (l = `var(--text-secondary)`),
      (u = `var(--text-secondary)`),
      (d = `var(--learning-block-accent)`),
      (f = a),
      (p = 1.25),
      (m = 5.5),
      (h = 52),
      (g = [72, 96, 128]),
      (_ = Math.SQRT1_2),
      (v = [
        { x: -1, y: 0 },
        { x: 1, y: 0 },
        { x: 0, y: -1 },
        { x: 0, y: 1 },
        { x: -_, y: -_ },
        { x: _, y: -_ },
        { x: -_, y: _ },
        { x: _, y: _ },
      ]),
      (y = (e, t, n) => Math.min(Math.max(e, t), n)),
      (b = (
        e,
        t,
        {
          offset: n,
          avoidPoints: r,
          viewBoxWidth: i = 320,
          viewBoxHeight: a = 240,
        } = {},
      ) => {
        let o = { x: e.x - t.x, y: e.y - t.y },
          s = Math.hypot(o.x, o.y),
          c = s > 2 ** -52 ? { x: o.x / s, y: o.y / s } : { x: 0, y: -1 },
          l = (t, r = n) => {
            let o = Math.abs(t.x) > 0.01 && Math.abs(t.y) > 0.01,
              s = r ?? (o || Math.abs(t.x) > Math.abs(t.y) ? h : 38);
            return {
              x: y(e.x + t.x * s, 40, i - 40),
              y: y(e.y + t.y * s, 20, a - 20),
            };
          },
          u = l(c);
        if (!r?.length) return u;
        let d = (e) =>
            Math.min(
              ...r.map((t) => {
                let n = Math.max(Math.abs(t.x - e.x) - 36, 0),
                  r = Math.max(Math.abs(t.y - e.y) - 16, 0);
                return Math.hypot(n, r);
              }),
            ),
          f = n === void 0 ? [void 0, ...g] : [n];
        return (
          [c, ...v]
            .flatMap((e) =>
              f.map((t) => ({ candidateDirection: e, center: l(e, t) })),
            )
            .map(({ candidateDirection: t, center: n }) => {
              let r = { x: n.x - e.x, y: n.y - e.y },
                i = Math.hypot(r.x, r.y);
              return {
                alignment: i > 2 ** -52 ? (r.x * c.x + r.y * c.y) / i : -1,
                center: n,
                clearance: d(n),
              };
            })
            .filter(({ clearance: e }) => e >= 11.5)
            .sort(
              (e, t) => t.alignment - e.alignment || t.clearance - e.clearance,
            )[0]?.center ?? u
        );
      }),
      (x = (e) => e.map((e) => `${e.x},${e.y}`).join(` `)),
      (S = (e, t = 6) =>
        e === `ArrowLeft`
          ? { x: -t, y: 0 }
          : e === `ArrowRight`
            ? { x: t, y: 0 }
            : e === `ArrowUp`
              ? { x: 0, y: -t }
              : e === `ArrowDown`
                ? { x: 0, y: t }
                : null),
      (C = ({ fill: e = o, points: t, stroke: n = s, strokeWidth: r = 2 }) =>
        (0, i.jsx)(`polygon`, {
          points: x(t),
          fill: e,
          stroke: n,
          strokeLinejoin: `round`,
          strokeWidth: r,
        })),
      (w = ({ center: e, label: t }) =>
        (0, i.jsx)(`foreignObject`, {
          x: e.x - 36,
          y: e.y - 16,
          width: 72,
          height: 32,
          pointerEvents: `none`,
          "aria-hidden": `true`,
          "data-triangle-angle-pill": ``,
          children: (0, i.jsx)(`div`, {
            className: `flex h-full w-full items-center justify-center rounded-full bg-[var(--learning-block-accent)] text-lg font-semibold text-white`,
            children: t,
          }),
        })),
      (T = ({
        ariaLabel: e,
        cx: t,
        cy: n,
        interactive: a = !0,
        isThumbnail: o = !1,
        onKeyDown: s,
        onPointerDown: l,
      }) => {
        let [u, p] = (0, r.useState)(!1);
        return (0, i.jsxs)(`g`, {
          children: [
            (0, i.jsx)(`circle`, {
              cx: t,
              cy: n,
              r: m,
              fill: d,
              stroke: f,
              strokeWidth: 2,
              pointerEvents: `none`,
            }),
            u
              ? (0, i.jsx)(`circle`, {
                  cx: t,
                  cy: n,
                  r: 12,
                  fill: `none`,
                  stroke: c,
                  strokeWidth: 2,
                  pointerEvents: `none`,
                  "aria-hidden": `true`,
                  "data-triangle-focus-halo": ``,
                })
              : null,
            a && !o
              ? (0, i.jsx)(`circle`, {
                  cx: t,
                  cy: n,
                  r: 12,
                  fill: `transparent`,
                  stroke: `transparent`,
                  strokeWidth: 2,
                  className: `cursor-grab outline-none active:cursor-grabbing`,
                  role: `button`,
                  tabIndex: 0,
                  "aria-label": e,
                  onBlur: () => p(!1),
                  onFocus: () => p(!0),
                  onKeyDown: s,
                  onPointerDown: l,
                })
              : null,
          ],
        });
      }));
  }))();
}
export {
  u as a,
  w as c,
  b as d,
  S as f,
  m as i,
  T as l,
  l as n,
  s as o,
  E as p,
  p as r,
  a as s,
  c as t,
  C as u,
};
//# sourceMappingURL=triangle-visual-language-b231e2b57097.js.map
