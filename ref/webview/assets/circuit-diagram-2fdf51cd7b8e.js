import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { eln as t } from "./app-shared-122c56612a72.js";
var n, r, i, a, o, s, c, l, u, d, f, p, m, h, g, _, v, y, b, x, S, C, w, T, E;
function D() {
  return (D = e(() => {
    ((n = t()),
      (r = `color-mix(in srgb, var(--text-primary) 78%, var(--bg-primary))`),
      (i = `var(--text-secondary)`),
      (a = 2.4),
      (o = 4),
      (s = (e, t, n) => Math.min(Math.max(e, t), n)),
      (c = (e) => Math.round(s(e, 3, 6))),
      (l = (e) => c(3 + s(e, 0, 1) * 3)),
      (u = (e) => Number(e.toFixed(2)).toString()),
      (d = ({ x: e, y: t }) => `${u(e)} ${u(t)}`),
      (f = (e, t) => {
        let n = t.x - e.x,
          r = t.y - e.y,
          i = Math.hypot(n, r);
        return i === 0
          ? null
          : {
              length: i,
              perpendicularX: -r / i,
              perpendicularY: n / i,
              unitX: n / i,
              unitY: r / i,
            };
      }),
      (p = (e, t, n, r = 0) => ({
        x: e.x + t.unitX * n + t.perpendicularX * r,
        y: e.y + t.unitY * n + t.perpendicularY * r,
      })),
      (m = (e) =>
        e.length < 2
          ? ``
          : e.map((e, t) => `${t === 0 ? `M` : `L`} ${d(e)}`).join(` `)),
      (h = (e) => m(e)),
      (g = (e, t, n = o) => {
        let r = f(e, t);
        if (r == null) return [];
        let i = Math.min(14, r.length * 0.22),
          a = Math.max(0, r.length - i * 2),
          s = Math.min(7, Math.max(3, r.length * 0.1)),
          l = c(n) * 2,
          u = [e, p(e, r, i)];
        for (let t = 1; t <= l; t += 1)
          u.push(p(e, r, i + (a * t) / (l + 1), t % 2 == 0 ? s : -s));
        return (u.push(p(e, r, r.length - i), t), u);
      }),
      (_ = (e, t, n = o) => m(g(e, t, n))),
      (v = (e) =>
        e.type === `wire` ? e.points : g(e.from, e.to, e.waveCount)),
      (y = (e, t) => e.x === t.x && e.y === t.y),
      (b = (e) => {
        let t = [],
          n = null;
        for (let r of e) {
          let e = v(r);
          if (e.length < 2) continue;
          let i = n != null && y(n, e[0]),
            a = +!!i;
          for (let n = a; n < e.length; n += 1) {
            let r = n === 0 && !i;
            t.push(`${r ? `M` : `L`} ${d(e[n])}`);
          }
          n = e[e.length - 1];
        }
        return t.join(` `);
      }),
      (x = ({ points: e, stroke: t = r, strokeWidth: i = a }) => {
        "use forget";
        let o = h(e);
        return o === ``
          ? null
          : (0, n.jsx)(`path`, {
              "data-circuit-wire": !0,
              d: o,
              fill: `none`,
              stroke: t,
              strokeWidth: i,
              strokeLinecap: `round`,
              strokeLinejoin: `round`,
            });
      }),
      (S = ({
        from: e,
        to: t,
        stroke: i = r,
        strokeWidth: s = a,
        waveCount: l = o,
      }) => {
        "use forget";
        let u = c(l),
          d = _(e, t, u);
        return d === ``
          ? null
          : (0, n.jsx)(`path`, {
              "data-circuit-resistor": !0,
              "data-wave-count": u,
              d,
              fill: `none`,
              stroke: i,
              strokeWidth: s,
              strokeLinecap: `round`,
              strokeLinejoin: `round`,
            });
      }),
      (C = ({
        from: e,
        to: t,
        showPolarity: o = !0,
        stroke: c = r,
        strokeWidth: l = a,
        voltageRatio: d = 0,
      }) => {
        "use forget";
        let m = f(e, t);
        if (m == null) return null;
        let h = Math.min(14, m.length * 0.18),
          g = p(e, m, m.length / 2 - h / 2),
          _ = p(e, m, m.length / 2 + h / 2),
          v = Math.min(18, m.length * 0.18),
          y = v * 0.58,
          b = (e, t) => ({
            start: {
              x: e.x - m.perpendicularX * t,
              y: e.y - m.perpendicularY * t,
            },
            end: {
              x: e.x + m.perpendicularX * t,
              y: e.y + m.perpendicularY * t,
            },
          }),
          S = b(g, v),
          C = b(_, y),
          w = v + 10,
          T = { x: g.x + m.perpendicularX * w, y: g.y + m.perpendicularY * w },
          E = { x: _.x + m.perpendicularX * w, y: _.y + m.perpendicularY * w },
          D = s(d, 0, 1),
          O = 0.08 + D * 0.2,
          k = l + 4 + D * 2;
        return (0, n.jsxs)(`g`, {
          "data-circuit-battery": !0,
          "data-voltage": D.toFixed(3),
          children: [
            (0, n.jsx)(x, { points: [e, g], stroke: c, strokeWidth: l }),
            (0, n.jsx)(x, { points: [_, t], stroke: c, strokeWidth: l }),
            D > 0 &&
              (0, n.jsx)(`line`, {
                "data-circuit-voltage-emphasis": !0,
                x1: S.start.x,
                y1: S.start.y,
                x2: S.end.x,
                y2: S.end.y,
                stroke: `var(--learning-block-accent, var(--icon-accent))`,
                strokeWidth: u(k),
                strokeLinecap: `round`,
                opacity: u(O),
              }),
            (0, n.jsx)(`line`, {
              x1: S.start.x,
              y1: S.start.y,
              x2: S.end.x,
              y2: S.end.y,
              stroke: c,
              strokeWidth: l + 0.8,
              strokeLinecap: `round`,
            }),
            (0, n.jsx)(`line`, {
              x1: C.start.x,
              y1: C.start.y,
              x2: C.end.x,
              y2: C.end.y,
              stroke: c,
              strokeWidth: l + 0.8,
              strokeLinecap: `round`,
            }),
            o &&
              (0, n.jsxs)(`g`, {
                fill: i,
                fontSize: 10,
                fontWeight: 600,
                textAnchor: `middle`,
                children: [
                  (0, n.jsx)(`text`, { x: T.x, y: T.y + 3, children: `+` }),
                  (0, n.jsx)(`text`, { x: E.x, y: E.y + 3, children: `−` }),
                ],
              }),
          ],
        });
      }),
      (w = ({ at: e, fill: t = r, radius: i = 3.2 }) => {
        "use forget";
        return (0, n.jsx)(`circle`, {
          "data-circuit-junction": !0,
          cx: e.x,
          cy: e.y,
          r: i,
          fill: t,
        });
      }),
      (T = ({
        at: e,
        children: t,
        className: r = `text-[10px] font-medium`,
        fill: a = i,
        textAnchor: o = `middle`,
      }) => {
        "use forget";
        return (0, n.jsx)(`text`, {
          x: e.x,
          y: e.y,
          fill: a,
          textAnchor: o,
          className: r,
          children: t,
        });
      }),
      (E = ({
        segments: e,
        amperageRatio: t,
        animated: r = !0,
        direction: i = `forward`,
      }) => {
        "use forget";
        let a = s(t, 0, 1);
        if (a <= 0) return null;
        let o = b(e);
        if (o === ``) return null;
        let c = {
          "--circuit-current-duration": `${(2.4 - a * 1.7).toFixed(2)}s`,
        };
        return (0, n.jsx)(`path`, {
          "data-circuit-conventional-current": !0,
          "data-animated": r,
          "data-amperage": a.toFixed(3),
          "data-current-convention": `conventional`,
          "data-direction": i,
          d: o,
          fill: `none`,
          stroke: `var(--learning-block-accent, var(--icon-accent))`,
          strokeWidth: `3`,
          strokeLinecap: `round`,
          strokeLinejoin: `round`,
          strokeDasharray: `2.5 9.5`,
          opacity: `1`,
          className: `learning-block-circuit-conventional-current`,
          pointerEvents: `none`,
          style: c,
        });
      }));
  }))();
}
export { S as a, D as c, T as i, E as n, x as o, w as r, l as s, C as t };
//# sourceMappingURL=circuit-diagram-2fdf51cd7b8e.js.map
