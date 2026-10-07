import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { eln as t } from "./app-shared-122c56612a72.js";
var n, r, i, a, o, s, c, l, u, d;
function f() {
  return (f = e(() => {
    ((n = t()),
      (r = `var(--learning-block-accent)`),
      (i = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (a = 0.62),
      (o = ({
        color: e,
        dashArray: t,
        opacity: n,
        strokeWidth: r,
        variant: i,
      }) => {
        switch (i ?? `solidAccent`) {
          case `roundedArrowAccent`:
            return {
              color: e ?? `var(--learning-block-accent)`,
              strokeWidth: r ?? 2,
              opacity: n,
              hasArrowHead: !0,
              hasCaps: !1,
            };
          case `guideDashed`:
            return {
              color: e ?? `var(--text-primary)`,
              strokeWidth: r ?? 1,
              opacity: n ?? 0.2,
              dashArray: t ?? `4 4`,
              hasArrowHead: !1,
              hasCaps: !1,
            };
          case `solidNeutral`:
            return {
              color: e ?? `var(--text-primary)`,
              strokeWidth: r ?? 1,
              hasArrowHead: !1,
              hasCaps: !1,
            };
          case `cappedNeutral`:
            return {
              color: e ?? `var(--text-primary)`,
              strokeWidth: r ?? 1,
              hasArrowHead: !1,
              hasCaps: !0,
            };
          case `solidAccent`:
            return {
              color: e ?? `var(--learning-block-accent)`,
              strokeWidth: r ?? 2,
              hasArrowHead: !1,
              hasCaps: !1,
            };
        }
      }),
      (s = ({
        endClearancePx: e = 10,
        from: t,
        startClearancePx: n = 6,
        to: r,
      }) => {
        let i = r.x - t.x,
          a = r.y - t.y,
          o = Math.hypot(i, a),
          s = Math.max(0, o - 12),
          c = n + e,
          l = c > 0 ? Math.min(1, s / c) : 1,
          u = n * l,
          d = e * l;
        if (o <= 12 || d < Math.min(5, e)) return null;
        let f = i / o,
          p = a / o;
        return {
          from: { x: t.x + f * u, y: t.y + p * u },
          to: { x: r.x - f * d, y: r.y - p * d },
        };
      }),
      (c = ({
        arrowHeadHalfWidth: e = 4,
        arrowHeadLength: t = 4,
        capLength: n = 6,
        from: r,
        to: i,
        variant: a,
      }) => {
        let s = i.x - r.x,
          c = i.y - r.y,
          l = Math.hypot(s, c);
        if (l <= 2 ** -52) return null;
        let u = s / l,
          d = c / l,
          f = -d,
          p = u,
          m = o({ variant: a }),
          h = {};
        if (m.hasArrowHead) {
          let n = { x: i.x - u * t, y: i.y - d * t };
          h.arrowHead = {
            left: { x: n.x + f * e, y: n.y + p * e },
            right: { x: n.x - f * e, y: n.y - p * e },
            tip: i,
          };
        }
        if (m.hasCaps) {
          let e = n / 2,
            t = { x: f * e, y: p * e };
          h.caps = {
            fromEnd: { x: r.x + t.x, y: r.y + t.y },
            fromStart: { x: r.x - t.x, y: r.y - t.y },
            toEnd: { x: i.x + t.x, y: i.y + t.y },
            toStart: { x: i.x - t.x, y: i.y - t.y },
          };
        }
        return h;
      }),
      (l = (e) => (e > 90 ? e - 180 : e < -90 ? e + 180 : e)),
      (u = ({
        from: e,
        label: t,
        labelClampBounds: n,
        labelFontSize: r = 12,
        to: i,
        labelPlacement: o = `auto`,
        labelOffsetPx: s = 10,
        labelOrientation: c = `horizontal`,
      }) => {
        let u = i.x - e.x,
          d = i.y - e.y,
          f = Math.hypot(u, d);
        if (f <= 2 ** -52) return null;
        let p = u / f,
          m = -(d / f),
          h = p;
        switch (o) {
          case `left`:
            ((m = -1), (h = 0));
            break;
          case `right`:
            ((m = 1), (h = 0));
            break;
          case `above`:
            ((m = 0), (h = -1));
            break;
          case `below`:
            ((m = 0), (h = 1));
            break;
          case `auto`:
            (h > 0 || (Math.abs(h) <= 2 ** -52 && m > 0)) &&
              ((m = -m), (h = -h));
        }
        let g = s,
          _ = (t ? Array.from(t).length : 0) * r * a,
          v = r;
        if (t && c === `horizontal`) {
          let e = (_ / 2) * Math.abs(m) + (v / 2) * Math.abs(h) + 8;
          g = (s < 0 ? -1 : 1) * Math.max(Math.abs(s), e);
        }
        let y = c === `follow` ? l((Math.atan2(d, u) * 180) / Math.PI) : 0,
          b = (e.x + i.x) / 2 + m * g,
          x = (e.y + i.y) / 2 + h * g;
        if (t && n) {
          let e = (y * Math.PI) / 180,
            t = _ / 2,
            r = v / 2,
            i = Math.abs(Math.cos(e)) * t + Math.abs(Math.sin(e)) * r,
            a = Math.abs(Math.sin(e)) * t + Math.abs(Math.cos(e)) * r;
          ((b = Math.min(Math.max(b, n.left + i), n.right - i)),
            (x = Math.min(Math.max(x, n.top + a), n.bottom - a)));
        }
        return { x: b, y: x, rotation: y };
      }),
      (d = ({
        arrowHeadHalfWidth: e,
        arrowHeadLength: t,
        capLength: r,
        color: a,
        dashArray: s,
        from: l,
        label: d,
        labelClassName: f,
        labelClampBounds: p,
        labelColor: m,
        labelFontSize: h,
        labelOffsetPx: g,
        labelOrientation: _,
        labelPlacement: v,
        opacity: y,
        strokeWidth: b,
        to: x,
        variant: S = `solidAccent`,
        ...C
      }) => {
        let w = o({
            color: a,
            dashArray: s,
            opacity: y,
            strokeWidth: b,
            variant: S,
          }),
          T = c({
            arrowHeadHalfWidth: e,
            arrowHeadLength: t,
            capLength: r,
            from: l,
            to: x,
            variant: S,
          }),
          E = h ?? 12,
          D =
            d && T
              ? u({
                  from: l,
                  label: d,
                  labelClampBounds: p,
                  labelFontSize: E,
                  to: x,
                  labelPlacement: v,
                  labelOffsetPx: g,
                  labelOrientation: _,
                })
              : null;
        return T
          ? (0, n.jsxs)(`g`, {
              ...C,
              children: [
                (0, n.jsxs)(`g`, {
                  fill: `none`,
                  opacity: w.opacity,
                  stroke: w.color,
                  strokeDasharray: w.dashArray,
                  strokeLinecap: `round`,
                  strokeLinejoin: `round`,
                  strokeWidth: w.strokeWidth,
                  children: [
                    T.arrowHead
                      ? (0, n.jsx)(`path`, {
                          d: `M ${l.x} ${l.y} L ${x.x} ${x.y} M ${T.arrowHead.left.x} ${T.arrowHead.left.y} L ${T.arrowHead.tip.x} ${T.arrowHead.tip.y} L ${T.arrowHead.right.x} ${T.arrowHead.right.y}`,
                        })
                      : (0, n.jsx)(`line`, {
                          x1: l.x,
                          y1: l.y,
                          x2: x.x,
                          y2: x.y,
                        }),
                    T.caps
                      ? (0, n.jsxs)(n.Fragment, {
                          children: [
                            (0, n.jsx)(`line`, {
                              x1: T.caps.fromStart.x,
                              y1: T.caps.fromStart.y,
                              x2: T.caps.fromEnd.x,
                              y2: T.caps.fromEnd.y,
                            }),
                            (0, n.jsx)(`line`, {
                              x1: T.caps.toStart.x,
                              y1: T.caps.toStart.y,
                              x2: T.caps.toEnd.x,
                              y2: T.caps.toEnd.y,
                            }),
                          ],
                        })
                      : null,
                  ],
                }),
                d && D
                  ? (0, n.jsx)(`g`, {
                      transform: `translate(${D.x} ${D.y}) rotate(${D.rotation})`,
                      children: (0, n.jsx)(`text`, {
                        x: 0,
                        y: 0,
                        textAnchor: `middle`,
                        dominantBaseline: `middle`,
                        fill: m ?? `var(--text-primary)`,
                        fontSize: E,
                        fontWeight: 600,
                        paintOrder: `stroke`,
                        stroke: i,
                        strokeLinejoin: `round`,
                        strokeWidth: 3,
                        className: f,
                        children: d,
                      }),
                    })
                  : null,
              ],
            })
          : null;
      }));
  }))();
}
export { s as a, u as c, f as i, i as n, o, d as r, c as s, r as t };
//# sourceMappingURL=learning-block-stroke-9948196f3e51.js.map
