import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { eln as t } from "./app-shared-122c56612a72.js";
import { n, t as r } from "./circular-solid-geometry-3f972b28e3c0.js";
import {
  a as i,
  l as a,
  o,
  p as s,
  t as c,
} from "./geometry-shapes-e8be07501c19.js";
var l, u, d, f, p, m;
function h() {
  return (h = e(() => {
    (n(),
      s(),
      i(),
      (l = t()),
      (u = 240),
      (d = u / 2),
      (f = 182),
      (p = (e, t, n) => Math.min(Math.max(e, t), n)),
      (m = ({
        radiusValue: e,
        bodyHeightValue: t,
        radiusRatio: n,
        bodyHeightRatio: i,
        radiusLabel: s,
        dimensionLabel: m,
        dimension: h,
        ariaLabel: g,
        presentationMode: _,
      }) => {
        "use forget";
        let v = _ === `thumbnail`,
          y = (v ? 38 : 30) + p(n, 0, 1) * (v ? 56 : 54),
          b = h === `height` ? 70 : 90,
          x = b + p(i, 0, 1) * (150 - b),
          { heightPx: S, radiusPx: C } = r({
            height: t,
            radius: e,
            preferredHeightPx: x,
            preferredRadiusPx: y,
            maxHeightPx: 150,
            maxRadiusPx: v ? 94 : 84,
          }),
          w = C * 2,
          T = (S / w) * o.viewBoxWidth,
          { baseCenterY: E, viewBoxHeight: D } = a(T),
          O = (w / o.viewBoxWidth) * D,
          k = d - C,
          A = f - (w / o.viewBoxWidth) * E,
          j = A + (w / o.viewBoxWidth) * o.apex.y,
          M = d + C,
          N = d + C * 0.5,
          P = (j + f) / 2,
          F = Math.atan2(f - j, C),
          I = (F * 180) / Math.PI,
          L = F - Math.PI / 2,
          R = N + 6 * Math.cos(L),
          z = P + 6 * Math.sin(L);
        return (0, l.jsx)(`div`, {
          className: `flex h-full w-full items-center justify-center ${v ? `p-1` : `p-4`}`,
          children: (0, l.jsxs)(`svg`, {
            width: `100%`,
            height: `100%`,
            viewBox: `0 0 ${u} ${u}`,
            role: `img`,
            "aria-label": g,
            className: v
              ? `h-full max-h-none w-full max-w-none`
              : `max-h-[260px] max-w-[260px]`,
            children: [
              (0, l.jsx)(c, {
                x: k,
                y: A,
                width: w,
                height: O,
                coneBodyHeight: T,
              }),
              (0, l.jsx)(`line`, {
                x1: d,
                y1: f,
                x2: M,
                y2: f,
                stroke: `var(--text-primary)`,
                strokeWidth: 1,
                strokeDasharray: `2 3`,
                opacity: 0.64,
              }),
              (0, l.jsx)(`text`, {
                x: d + C * 0.5,
                y: 174,
                textAnchor: `middle`,
                dominantBaseline: `middle`,
                fill: `var(--text-primary)`,
                fontSize: 11,
                children: s,
              }),
              (0, l.jsx)(`line`, {
                x1: d,
                y1: j,
                x2: h === `height` ? d : M,
                y2: f,
                stroke: `var(--text-primary)`,
                strokeWidth: 1,
                strokeDasharray: `2 3`,
                opacity: 0.64,
              }),
              h === `height`
                ? (0, l.jsx)(`text`, {
                    x: 114,
                    y: j + S / 2,
                    textAnchor: `middle`,
                    fill: `var(--text-primary)`,
                    fontSize: 11,
                    transform: `rotate(-90 ${d} ${j + S / 2})`,
                    children: m,
                  })
                : (0, l.jsx)(`text`, {
                    x: R,
                    y: z,
                    textAnchor: `middle`,
                    dominantBaseline: `middle`,
                    fill: `var(--text-primary)`,
                    fontSize: 11,
                    transform: `rotate(${I} ${R} ${z})`,
                    children: m,
                  }),
            ],
          }),
        });
      }));
  }))();
}
export { h as n, m as t };
//# sourceMappingURL=cone-visualization-8eed3fccca07.js.map
