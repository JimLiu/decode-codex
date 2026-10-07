import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { cfn as t, eln as n } from "./app-shared-122c56612a72.js";
import { n as r, t as i } from "./linear-679e303fb101.js";
import { n as a, s as o } from "./chatgpt_math_blocks-1c0e05f75070.js";
import { n as s, s as c } from "./build-graph-data-26a534f8bbfd.js";
import { n as l, t as u } from "./interactive-chart-a6cd716b321f.js";
import { n as d, t as f } from "./math-block-graph-a434ba164e72.js";
import {
  a as p,
  i as m,
  n as h,
  r as g,
  t as _,
} from "./math-block-graph-thumbnail-6ff2494315d2.js";
import { i as v, n as y } from "./tokenize-math-block-92dba400da42.js";
var b, x, S, C, w, T, E, D, O, k, A, j, M, N, P, F, I;
function L() {
  return (L = e(() => {
    (o(),
      i(),
      (b = t()),
      y(),
      c(),
      l(),
      d(),
      p(),
      (x = n()),
      (S = 401),
      (C = 121),
      (w = 0.35),
      (T = 0.75),
      (E = 0.18),
      (D = 0.5),
      (O = 1e100),
      (k = (e) => {
        if (
          !e ||
          e.length === 0 ||
          e.some((e) => e.type === `identifier` && e.value === `x`) ||
          e.some(
            (e) =>
              e.type === `identifier` && e.value !== `pi` && e.value !== `e`,
          )
        )
          return null;
        let t = s(e, 0);
        return Number.isFinite(t) ? t : null;
      }),
      (A = (e) =>
        e?.length === 1 && e[0]?.type === `identifier` && e[0]?.value === `x`),
      (j = (e, t) => {
        if (e == null && t == null) return;
        let n = Math.min(e ?? t ?? 0, t ?? e ?? 0),
          r = Math.max(e ?? t ?? 0, t ?? e ?? 0),
          i = Math.max(4, Math.abs(r - n)) * 0.6;
        return { xDomain: [n - i, r + i] };
      }),
      (M = (e, t) => {
        if (e.length === 0) return NaN;
        let n = (e.length - 1) * t,
          r = Math.floor(n),
          i = n - r,
          a = e[r];
        return a + (e[Math.min(r + 1, e.length - 1)] - a) * i;
      }),
      (N = (e, t, n) => {
        if (t == null || n == null || t === n) return j(t, n);
        let r = Math.min(t, n),
          i = Math.max(t, n),
          a = i - r,
          o = Math.max(a * w, T),
          c = [];
        for (let t = 0; t < C; t += 1) {
          let n = r + (a * t) / 120,
            i = s(e, n, void 0);
          Number.isFinite(i) && Math.abs(i) <= O && c.push(i);
        }
        if (c.length < 2) return { xDomain: [r - o, i + o] };
        let l = c.sort((e, t) => e - t),
          u = l.length >= 20 ? M(l, 0.05) : l[0],
          d = l.length >= 20 ? M(l, 0.95) : l[l.length - 1],
          f = Math.min(0, u),
          p = Math.max(0, d),
          m = Math.max((p - f) * E, D);
        return { xDomain: [r - o, i + o], yDomain: [f - m, p + m] };
      }),
      (P = (e, t, n) => {
        let i = h(n),
          a = r()
            .domain(t.xDomain)
            .range([i.padding, i.width - i.padding]),
          o = r()
            .domain(t.yDomain)
            .range([i.height - i.padding, i.padding]);
        return e.map((e) =>
          e
            .map((e, t) => `${t === 0 ? `M` : `L`} ${a(e.x)} ${o(e.y)}`)
            .join(` `),
        );
      }),
      (F = (e, t, n, r) => {
        let i = _(e, void 0, j(t, t), `standard`);
        if (!i) return null;
        let [a, o] = i.xDomain,
          c = (o - a) / 400,
          l = Array.from({ length: S }, (e, t) => a + c * t),
          u = Math.round((t - a) / c);
        if (u < 0 || u >= l.length) return null;
        let d = l.map((t) => {
            let n = s(e, t, void 0);
            return Number.isFinite(n) && Math.abs(n) <= 1e100 ? n : null;
          }),
          f = Array(l.length).fill(null);
        f[u] = 0;
        for (let e = u + 1; e < l.length; e += 1) {
          let t = d[e - 1],
            r = d[e],
            i = f[e - 1];
          if (t == null || r == null || i == null) break;
          f[e] = i + (n * ((t + r) * (l[e] - l[e - 1]))) / 2;
        }
        for (let e = u - 1; e >= 0; --e) {
          let t = d[e + 1],
            r = d[e],
            i = f[e + 1];
          if (t == null || r == null || i == null) break;
          f[e] = i - (n * ((t + r) * (l[e + 1] - l[e]))) / 2;
        }
        let p = [],
          h = [];
        for (let e = 0; e < l.length; e += 1) {
          let t = f[e];
          if (t == null) {
            (h.length > 1 && p.push(h), (h = []));
            continue;
          }
          h.push({ x: l[e], y: t });
        }
        if ((h.length > 1 && p.push(h), p.length === 0)) return null;
        let g = p.flatMap((e) => e.map((e) => e.y)),
          v = Math.min(...g),
          y = Math.max(...g);
        if (v === y) (--v, (y += 1));
        else {
          let e = (y - v) * 0.1;
          ((v -= e), (y += e));
        }
        let b = m({ xDomain: [a, o], yDomain: [v, y] }, r);
        return {
          paths: P(p, b, r),
          segments: p,
          rawSegments: p,
          xDomain: b.xDomain,
          yDomain: b.yDomain,
        };
      }),
      (I = ({ content: e, presentationMode: t, logEdit: n }) => {
        "use forget";
        let r = (0, b.useMemo)(() => v(e), [e]),
          i = k(r?.lowerBound ?? null),
          o = k(r?.upperBound ?? null),
          s = A(r?.lowerBound ?? null),
          c = A(r?.upperBound ?? null),
          l = c || s,
          d = (0, b.useMemo)(
            () =>
              r
                ? c && i != null
                  ? F(r.integrand, i, 1, t)
                  : s && o != null
                    ? F(r.integrand, o, -1, t)
                    : _(r.integrand, void 0, N(r.integrand, i, o), t)
                : null,
            [s, c, r, i, t, o],
          );
        if (!r || !d) return null;
        let p =
          i != null && o != null && i !== o ? { xStart: i, xEnd: o } : void 0;
        if (t === `thumbnail`)
          return (0, x.jsx)(`div`, {
            className: `h-full w-full min-w-0 overflow-hidden`,
            children: (0, x.jsx)(f, {
              ...g(t),
              viewport: d,
              series: [
                l ? { paths: d.paths } : { paths: d.paths, rpn: r.integrand },
              ],
              points: [],
              shadedArea: p,
              showHoverTooltip: !l,
            }),
          });
        let m = { xDomain: d.xDomain, yDomain: d.yDomain },
          h = () => n?.(a.CHATGPT_MATH_BLOCK_EDIT_TYPE_GRAPH_VIEWPORT_PAN),
          y = () => n?.(a.CHATGPT_MATH_BLOCK_EDIT_TYPE_GRAPH_VIEWPORT_RESET);
        return l
          ? (0, x.jsx)(`div`, {
              className: `h-[250px] min-h-[250px] w-full min-w-0 overflow-hidden border-s sm:h-full`,
              children: (0, x.jsx)(u, {
                viewport: m,
                points: [],
                pathOverlays: [
                  {
                    id: `accumulated-integral`,
                    paths: d.rawSegments.map((e) => ({ points: e })),
                    stroke: `var(--icon-accent)`,
                    strokeWidth: 2,
                    opacity: 0.95,
                  },
                ],
                showHoverTooltip: !1,
                onViewportPan: h,
                onViewportReset: y,
              }),
            })
          : (0, x.jsx)(`div`, {
              className: `h-[250px] min-h-[250px] w-full min-w-0 overflow-hidden border-s sm:h-full`,
              children: (0, x.jsx)(u, {
                viewport: m,
                rpn: r.integrand,
                constants: {},
                points: [],
                shadedArea: p ? { ...p, rpn: r.integrand } : void 0,
                showHoverTooltip: !0,
                onViewportPan: h,
                onViewportReset: y,
              }),
            });
      }));
  }))();
}
L();
export { I as IntegralVisualization };
//# sourceMappingURL=visualization-e599abcc637d.js.map
