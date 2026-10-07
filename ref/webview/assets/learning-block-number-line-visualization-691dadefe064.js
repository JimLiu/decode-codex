import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import { n as i, t as a } from "./learning-block-time-loop-b6cb74cababb.js";
import {
  n as o,
  r as s,
  t as c,
} from "./learning-block-number-line-64155ee3d041.js";
var l, u, d, f, p, m, h, g, _;
function v() {
  return (v = e(() => {
    (t(),
      s(),
      i(),
      (l = r()),
      (u = 0.4),
      (d = 1.8),
      (f = { y: 112, height: 176 }),
      (p = { y: 120, height: 64 }),
      (m = (e, t) => {
        if (t) return t;
        if (e.length === 0) return { min: -4, max: 4 };
        let n = Math.min(...e),
          r = Math.max(...e),
          i = r - n,
          a = i === 0 ? 4 : Math.max(1, i * 0.25);
        return { min: Math.floor(n - a), max: Math.ceil(r + a) };
      }),
      (h = (e) => {
        let t = Math.max(e, 1) / 32,
          n = 10 ** Math.floor(Math.log10(t)),
          r = t / n;
        return (r <= 1 ? 1 : r <= 2 ? 2 : r <= 5 ? 5 : 10) * n;
      }),
      (g = ({
        ariaLabel: e,
        endLabel: t,
        hops: r,
        max: i,
        min: a,
        positions: s,
        presentationMode: u = `standard`,
        startLabel: d,
        visibleHopCount: m,
      }) => {
        let g = n(),
          _ = u === `thumbnail`,
          v = _ ? p : f,
          y = s[0] ?? 0,
          b = s.at(-1) ?? y,
          x = b < y,
          S = h(i - a),
          C = Math.floor((i - a) / S) + 1 > 16 ? S * 2 : S,
          w = m >= r.length;
        return (0, l.jsx)(`div`, {
          className: _
            ? `flex h-full w-full items-center justify-center`
            : `flex h-full w-full items-end justify-center px-6 pt-6 pb-2`,
          children: (0, l.jsx)(`svg`, {
            width: `100%`,
            height: _ ? `100%` : void 0,
            viewBox: `0 ${v.y} ${c.width} ${v.height}`,
            preserveAspectRatio: `xMidYMid meet`,
            overflow: `hidden`,
            role: `img`,
            "aria-label": e,
            focusable: `false`,
            className: _ ? `h-full w-full` : `h-auto max-h-full w-full`,
            children: (0, l.jsx)(o, {
              min: a,
              max: i,
              tickStep: S,
              labelStep: C,
              formatTick: (e) => g.formatNumber(e, { useGrouping: !1 }),
              showTickLabels: !_,
              hops: r.slice(0, m),
              markers: [
                {
                  value: y,
                  label: _ ? void 0 : d,
                  labelPlacement: x ? `after` : `before`,
                  showValue: !_,
                },
                ...(w
                  ? [
                      {
                        value: b,
                        label: _ ? void 0 : t,
                        labelPlacement: x ? `before` : `after`,
                        showValue: !_,
                      },
                    ]
                  : []),
              ],
            }),
          }),
        });
      }),
      (_ = (e) => {
        let {
            animationAriaLabel: t,
            domain: n,
            positions: r,
            presentationMode: i,
          } = e,
          o = r.filter((e, t) => t === 0 || e !== r[t - 1]),
          { min: s, max: c } = m(r, n),
          f = o.slice(1).map((e, t) => ({ from: o[t] ?? e, to: e })),
          p = i === `thumbnail`,
          h = { ...e, max: c, min: s, positions: o };
        if (p || f.length === 0)
          return (0, l.jsx)(g, { ...h, hops: f, visibleHopCount: f.length });
        let _ = Number(((f.length + 1) * u).toFixed(6)),
          v = `${s}-${c}-${o.join(`-`)}`;
        return (0, l.jsx)(
          a,
          {
            ariaLabel: t,
            durationSeconds: _,
            timeStepSeconds: 0.05,
            endPauseSeconds: d,
            children: ({ progress: e }) =>
              (0, l.jsx)(g, {
                ...h,
                hops: f,
                visibleHopCount: Math.min(
                  f.length,
                  Math.floor(e * (f.length + 1)),
                ),
              }),
          },
          v,
        );
      }));
  }))();
}
export { v as n, _ as t };
//# sourceMappingURL=learning-block-number-line-visualization-691dadefe064.js.map
