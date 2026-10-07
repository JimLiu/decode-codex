import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { eln as t } from "./app-shared-122c56612a72.js";
import { n, t as r } from "./learning-block-katex-c3eca68090f3.js";
import {
  c as i,
  i as a,
  n as o,
} from "./learning-block-stroke-9948196f3e51.js";
var s, c, l, u;
function d() {
  return (d = e(() => {
    (n(),
      a(),
      (s = t()),
      (c = (e, t, n) => Math.min(Math.max(e, t), n)),
      (l = ({
        anchor: e,
        anchorPointRadius: t,
        anchorPointStyle: n,
        label: r,
        labelFontSize: a = 10,
        labelOffsetPx: o = 14,
        labelOrientation: s = `horizontal`,
        labelPlacement: l,
        maxLength: u,
        minLength: d,
        size: f,
        strokeWidth: p = 2,
        toward: m,
      }) => {
        let h = m.x - e.x,
          g = m.y - e.y,
          _ = Math.hypot(h, g),
          v = c(f, 0, 1);
        if (_ <= 2 ** -52 || v <= 2 ** -52) return null;
        let y = h / _,
          b = g / _,
          x = -b,
          S = y,
          C = S > 0 || (Math.abs(S) <= 2 ** -52 && x > 0),
          w = n === `hole` ? (t ?? Math.max(4.5, p * 1.7)) : (t ?? 4),
          T = c(_ * 0.16, 12, 24),
          E = Math.max(0, u ?? _ - T),
          D = Math.min(E, d ?? c(_ * 0.18, 14, 24)),
          O = D + (E - D) * v,
          k = c(O * 0.28, 6, 14),
          A = Math.max(0, O - k);
        if (O <= 2 ** -52) return null;
        let j = { x: e.x + y * O, y: e.y + b * O },
          M = { x: e.x + y * A, y: e.y + b * A },
          N = { x: j.x - y * k, y: j.y - b * k },
          P = c(k * 0.52, 4, 10),
          F = { x: N.x + x * P, y: N.y + S * P },
          I = { x: N.x - x * P, y: N.y - S * P },
          L = r
            ? i({
                from: e,
                label: r,
                labelFontSize: a,
                to: j,
                labelPlacement: l ?? `auto`,
                labelOffsetPx: l === void 0 && C ? -o : o,
                labelOrientation: s,
              })
            : null;
        return {
          anchorPointRadius: w,
          head: { left: F, right: I, tip: j },
          label: L,
          shaft: { from: e, to: M },
        };
      }),
      (u = ({
        anchor: e,
        toward: t,
        size: n,
        anchorPointStyle: i,
        anchorPointRadius: a,
        label: c,
        labelFormat: u = `text`,
        labelWidth: d = 64,
        labelHeight: f = 16,
        labelOffsetPx: p = 14,
        labelPlacement: m,
        labelOrientation: h = `horizontal`,
        maxLength: g,
        minLength: _,
        strokeWidth: v = 2,
        color: y = `var(--icon-accent)`,
        labelColor: b = `var(--text-primary)`,
        labelClassName: x,
        labelFontSize: S = 10,
        className: C,
      }) => {
        let w = l({
          anchor: e,
          anchorPointRadius: a,
          anchorPointStyle: i,
          label: c,
          labelFontSize: S,
          labelOffsetPx: p,
          labelOrientation: h,
          labelPlacement: m,
          maxLength: g,
          minLength: _,
          size: n,
          strokeWidth: v,
          toward: t,
        });
        return w
          ? (0, s.jsxs)(`g`, {
              className: C,
              children: [
                (0, s.jsx)(`line`, {
                  x1: w.shaft.from.x,
                  y1: w.shaft.from.y,
                  x2: w.shaft.to.x,
                  y2: w.shaft.to.y,
                  stroke: y,
                  strokeWidth: v,
                  strokeLinecap: `butt`,
                  strokeLinejoin: `round`,
                }),
                (0, s.jsx)(`polygon`, {
                  points: `${w.head.tip.x},${w.head.tip.y} ${w.head.left.x},${w.head.left.y} ${w.head.right.x},${w.head.right.y}`,
                  fill: y,
                  stroke: y,
                  strokeLinejoin: `round`,
                }),
                i === `hole`
                  ? (0, s.jsx)(`circle`, {
                      cx: w.shaft.from.x,
                      cy: w.shaft.from.y,
                      r: w.anchorPointRadius,
                      fill: `white`,
                      stroke: y,
                      strokeWidth: Math.max(1.25, v * 0.65),
                    })
                  : null,
                (() => {
                  if (!c || !w.label) return null;
                  let e = `translate(${w.label.x} ${w.label.y}) rotate(${w.label.rotation})`;
                  return u === `katex`
                    ? (0, s.jsx)(`g`, {
                        transform: e,
                        children: (0, s.jsx)(`foreignObject`, {
                          x: -d / 2,
                          y: -f / 2,
                          width: d,
                          height: f,
                          style: { overflow: `visible` },
                          children: (0, s.jsx)(r, {
                            className: `flex h-full w-full items-center justify-center font-normal${x ? ` ${x}` : ``}`,
                            latex: c,
                            style: { color: b, fontSize: S },
                          }),
                        }),
                      })
                    : (0, s.jsx)(`g`, {
                        transform: e,
                        children: (0, s.jsx)(`text`, {
                          x: 0,
                          y: 0,
                          textAnchor: `middle`,
                          dominantBaseline: `middle`,
                          fill: b,
                          fontSize: S ?? 12,
                          fontWeight: 600,
                          paintOrder: `stroke`,
                          stroke: o,
                          strokeLinejoin: `round`,
                          strokeWidth: 3,
                          className: x,
                          children: c,
                        }),
                      });
                })(),
              ],
            })
          : null;
      }));
  }))();
}
export { d as n, u as t };
//# sourceMappingURL=svg-arrow-110061980a04.js.map
