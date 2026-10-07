import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  BT as t,
  Hcn as n,
  Oin as r,
  Rin as i,
  Ucn as a,
  bE as o,
  cfn as s,
  eln as c,
  sfn as l,
  xE as u,
  zT as d,
} from "./app-shared-122c56612a72.js";
var f, p, m;
function h() {
  return (h = e(() => {
    ((f = `_dots_sybo7_1`),
      (p = `_reducedMotion_sybo7_18`),
      (m = {
        dots: f,
        "dot-field-opacity": `_dot-field-opacity_sybo7_30`,
        reducedMotion: p,
      }));
  }))();
}
function g(e) {
  let t = (0, w.c)(13),
    { ariaLabel: r, background: a, isAnimating: o, presentation: s } = e,
    c = a === void 0 ? `surface` : a,
    l = o === void 0 || o,
    u = s === void 0 ? `default` : s,
    d = i(),
    f = u;
  f === `single` ? (f = `playground`) : f === `fill` && (f = `default`);
  let p;
  t[0] !== r || t[1] !== d
    ? ((p =
        r ??
        d.formatMessage({
          id: `codex.chatGptConversation.imageGeneration.loadingLabel`,
          defaultMessage: `Generating image...`,
          description: `Aria label for the image generation loading placeholder`,
        })),
      (t[0] = r),
      (t[1] = d),
      (t[2] = p))
    : (p = t[2]);
  let m =
      c === `surface` && `dark:bg-primary-ghost-hover bg-primary-soft-active`,
    h;
  t[3] !== u || t[4] !== m
    ? ((h = n(
        `dark:text-white/70 overflow-clip text-secondary`,
        m,
        u === `fill`
          ? `absolute inset-0 size-full`
          : [
              `relative aspect-square`,
              u === `thumbnail` ? `rounded-lg` : `rounded-2xl`,
              u === `single`
                ? `size-[min(100cqw,100cqh)]`
                : `w-full max-w-[400px]`,
            ],
      )),
      (t[3] = u),
      (t[4] = m),
      (t[5] = h))
    : (h = t[5]);
  let g;
  t[6] !== f || t[7] !== l
    ? ((g = (0, E.jsx)(_, { isAnimating: l, presentation: f })),
      (t[6] = f),
      (t[7] = l),
      (t[8] = g))
    : (g = t[8]);
  let v;
  return (
    t[9] !== p || t[10] !== h || t[11] !== g
      ? ((v = (0, E.jsx)(`div`, {
          "aria-busy": !0,
          "aria-label": p,
          className: h,
          children: g,
        })),
        (t[9] = p),
        (t[10] = h),
        (t[11] = g),
        (t[12] = v))
      : (v = t[12]),
    v
  );
}
function _(e) {
  let r = (0, w.c)(11),
    { isAnimating: i, presentation: a } = e,
    o = t(),
    s = u(),
    c = (0, T.useRef)(null),
    l = (0, T.useRef)(null),
    d,
    f;
  (r[0] !== i || r[1] !== s || r[2] !== a || r[3] !== o
    ? ((d = () => {
        if (!i) return;
        let e = c.current,
          t = l.current,
          n = t?.getContext(`2d`);
        if (e == null || t == null || n == null) return;
        let r = Math.PI * 2,
          u = getComputedStyle(e).color || (s ? `white` : `black`),
          d = (e, t) => e + (o ? 0.5 : Math.random()) * (t - e),
          f = (e) => e * I * d(1, 1.35),
          p = {
            durations: {
              offsetX1: f(L.offsetX1),
              offsetY1: f(L.offsetY1),
              offsetX2: f(L.offsetX2),
              offsetY2: f(L.offsetY2),
              fieldSize1: f(L.fieldSize1),
              fieldSize2: f(L.fieldSize2),
            },
            phases: {
              offsetX1: d(0, 1),
              offsetY1: d(0, 1),
              offsetX2: d(0, 1),
              offsetY2: d(0, 1),
              fieldSize1: d(0, 1),
              fieldSize2: d(0, 1),
            },
            bounds: {
              x1Start: d(0.1, 0.32),
              x1End: d(0.68, 0.9),
              y1Start: d(0.1, 0.32),
              y1End: d(0.68, 0.9),
              x2Start: d(0.68, 0.9),
              x2End: d(0.1, 0.32),
              y2Start: d(0.68, 0.9),
              y2End: d(0.1, 0.32),
            },
            fieldSizeRange: {
              firstStart: d(0.42, 0.52),
              firstEnd: d(0.62, 0.75),
              secondStart: d(0.5, 0.62),
              secondEnd: d(0.74, 0.9),
            },
          },
          m = null,
          h = 0,
          g = null,
          _ = !0,
          w = null,
          T = () => {
            let n = e.getBoundingClientRect(),
              r = Math.max(0, Math.floor(n.width)),
              i = Math.max(0, Math.floor(n.height));
            if (r === 0 || i === 0) {
              ((g = null), (_ = !1));
              return;
            }
            let o = Math.max(1, window.devicePixelRatio || 1),
              s = Math.floor(r * o),
              c = Math.floor(i * o);
            (t.width !== s || t.height !== c) &&
              ((t.width = s), (t.height = c));
            let l = a === "default" ? Math.max(1, D / o) : A[a].spacing,
              u = Math.max(1, Math.floor(r / l)),
              d = Math.max(1, Math.floor(i / l)),
              f = (r - (u - 1) * l) * 0.5,
              p = (i - (d - 1) * l) * 0.5,
              m = new Float32Array(u),
              h = new Float32Array(d),
              v = new Float32Array(u),
              y = new Float32Array(d);
            for (let e = 0; e < u; e += 1)
              ((m[e] = f + e * l), (v[e] = u === 1 ? 0.5 : e / (u - 1)));
            for (let e = 0; e < d; e += 1)
              ((h[e] = p + e * l), (y[e] = d === 1 ? 0.5 : e / (d - 1)));
            ((g = {
              width: r,
              height: i,
              dpr: o,
              spacing: l,
              xPositions: m,
              yPositions: h,
              xNormals: v,
              yNormals: y,
            }),
              (_ = !1));
          },
          E = (e) => {
            if (!o && h !== 0 && e - h < 33.333333333333336) {
              m = requestAnimationFrame(E);
              return;
            }
            if (((h = e), (w ??= e), (_ || g == null) && T(), g == null)) {
              m = null;
              return;
            }
            let t = o ? 0 : e - w,
              i = (e, n) => b(t / e + n),
              s = C(
                p.bounds.x1Start,
                p.bounds.x1End,
                S(i(p.durations.offsetX1, p.phases.offsetX1)),
              ),
              c = C(
                p.bounds.y1Start,
                p.bounds.y1End,
                x(i(p.durations.offsetY1, p.phases.offsetY1)),
              ),
              l = C(
                p.bounds.x2Start,
                p.bounds.x2End,
                S(i(p.durations.offsetX2, p.phases.offsetX2)),
              ),
              d = C(
                p.bounds.y2Start,
                p.bounds.y2End,
                x(i(p.durations.offsetY2, p.phases.offsetY2)),
              ),
              f =
                M *
                C(
                  p.fieldSizeRange.firstStart,
                  p.fieldSizeRange.firstEnd,
                  x(i(p.durations.fieldSize1, p.phases.fieldSize1)),
                ),
              D =
                M *
                C(
                  p.fieldSizeRange.secondStart,
                  p.fieldSizeRange.secondEnd,
                  x(i(p.durations.fieldSize2, p.phases.fieldSize2)),
                );
            (n.save(),
              n.setTransform(g.dpr, 0, 0, g.dpr, 0, 0),
              n.clearRect(0, 0, g.width, g.height),
              (n.fillStyle = u));
            let I =
              a === "default" ? Math.max(k, g.spacing * 0.5 * O) : A[a].radius;
            for (let e = 0; e < g.yPositions.length; e += 1) {
              let t = g.yPositions[e],
                i = g.yNormals[e];
              for (let e = 0; e < g.xPositions.length; e += 1) {
                let a = g.xPositions[e],
                  o = g.xNormals[e],
                  u =
                    v(
                      (1 - y(0, f, Math.hypot(o - s, i - c))) * N +
                        (1 - y(0, D, Math.hypot(o - l, i - d))) * P,
                    ) ** +F;
                u <= j ||
                  ((n.globalAlpha = u),
                  n.beginPath(),
                  n.moveTo(a + I, t),
                  n.arc(a, t, I, 0, r),
                  n.fill());
              }
            }
            (n.restore(), (m = o ? null : requestAnimationFrame(E)));
          },
          R = new ResizeObserver(() => {
            ((_ = !0), (m ??= requestAnimationFrame(E)));
          });
        return (
          R.observe(e),
          (m = requestAnimationFrame(E)),
          () => {
            (m != null && cancelAnimationFrame(m), R.disconnect());
          }
        );
      }),
      (f = [i, s, a, o]),
      (r[0] = i),
      (r[1] = s),
      (r[2] = a),
      (r[3] = o),
      (r[4] = d),
      (r[5] = f))
    : ((d = r[4]), (f = r[5])),
    (0, T.useEffect)(d, f));
  let p = (!i || o) && m.reducedMotion,
    h;
  r[6] === p ? (h = r[7]) : ((h = n(m.dots, p)), (r[6] = p), (r[7] = h));
  let g;
  r[8] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((g = (0, E.jsx)(`canvas`, {
        ref: l,
        "aria-hidden": !0,
        className: `block h-full w-full`,
      })),
      (r[8] = g))
    : (g = r[8]);
  let _;
  return (
    r[9] === h
      ? (_ = r[10])
      : ((_ = (0, E.jsx)(`div`, { ref: c, className: h, children: g })),
        (r[9] = h),
        (r[10] = _)),
    _
  );
}
function v(e) {
  return Math.min(1, Math.max(0, e));
}
function y(e, t, n) {
  let r = v((n - e) / (t - e));
  return r * r * (3 - 2 * r);
}
function b(e) {
  let t = e % 1;
  return t <= 0.5 ? t * 2 : 2 - t * 2;
}
function x(e) {
  return e * e * (3 - 2 * e);
}
function S(e) {
  return e < 0.5 ? 4 * e * e * e : 1 - (-2 * e + 2) ** 3 / 2;
}
function C(e, t, n) {
  return e + (t - e) * n;
}
var w, T, E, D, O, k, A, j, M, N, P, F, I, L;
function R() {
  return (R = e(() => {
    ((w = l()),
      a(),
      (T = s()),
      r(),
      d(),
      o(),
      h(),
      (E = c()),
      (D = 12),
      (O = 0.16),
      (k = 0.55),
      (A = {
        playground: { spacing: 14, radius: 1.5 },
        thumbnail: { spacing: 6, radius: 0.75 },
      }),
      (j = 0.03),
      (M = 0.78),
      (N = 1.2),
      (P = 0.82),
      (F = 1.18),
      (I = 1.2),
      (L = {
        offsetX1: 4500,
        offsetY1: 6330,
        offsetX2: 5600,
        offsetY2: 5750,
        fieldSize1: 3600,
        fieldSize2: 2400,
      }));
  }))();
}
export { R as n, g as t };
//# sourceMappingURL=image-loading-state-6a89c07f66ba.js.map
