import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Atn as t,
  DT as n,
  Dtn as r,
  Hcn as i,
  IT as a,
  Nin as o,
  Oin as s,
  Otn as c,
  Stn as l,
  Ucn as u,
  _tn as d,
  cfn as f,
  eln as p,
  jT as m,
  ktn as h,
  ltn as g,
  sfn as _,
  utn as v,
  vtn as y,
  xtn as b,
} from "./app-shared-122c56612a72.js";
function x(e) {
  let t = (0, k.c)(12),
    { items: n, animate: i } = e,
    a = i !== void 0 && i,
    o = (0, A.useRef)(null),
    s;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = new Map()), (t[0] = s))
    : (s = t[0]);
  let [c, l] = (0, A.useState)(s),
    u;
  t[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = {
        columns: 0,
        width: 0,
        animate: !1,
        ids: [],
        assignments: new Map(),
      }),
      (t[1] = u))
    : (u = t[1]);
  let d = (0, A.useRef)(u),
    f,
    p;
  (t[2] !== a || t[3] !== n
    ? ((f = () => {
        let e = o.current;
        if (!e) return;
        let t = n.map(T),
          r = new Map(
            Array.from(e.querySelectorAll(`:scope > [data-masonry-item]`), w),
          ),
          i = t.flatMap((e) => {
            let t = r.get(e);
            return t == null ? [] : [t];
          }),
          s = () => {
            let n = getComputedStyle(e),
              r = Number(n.getPropertyValue(`--masonry-columns`)) || 1,
              o = parseFloat(n.rowGap),
              s = e.clientWidth,
              c = d.current,
              u = t
                .slice(0, Math.min(t.length, c.ids.length))
                .every((e, t) => e === c.ids[t]),
              f = new Map(),
              p = Array(r).fill(0),
              m = i.map(C),
              h = t.map((e, t) => {
                let n =
                    (c.columns === r && u ? c.assignments.get(e) : void 0) ??
                    p.indexOf(Math.min(...p)),
                  i = p[n];
                return (
                  f.set(e, n),
                  (p[n] = p[n] + (m[t] + o)),
                  { column: n, top: i }
                );
              }),
              g =
                a &&
                c.width === s &&
                c.columns === r &&
                (c.animate || !u || t.length !== c.ids.length);
            if (
              ((d.current = {
                columns: r,
                width: s,
                animate: g,
                ids: t,
                assignments: f,
              }),
              (e.style.height = `${Math.max(0, ...p) - (t.length > 0 ? o : 0)}px`),
              a)
            ) {
              let e = (s - (r - 1) * o) / r;
              l(
                new Map(
                  t.map((t, r) => [
                    t,
                    {
                      x:
                        h[r].column *
                        (e + o) *
                        (n.direction === `rtl` ? -1 : 1),
                      y: h[r].top,
                      animate: g && c.ids.includes(t),
                    },
                  ]),
                ),
              );
              return;
            }
            for (let [e, t] of i.entries()) {
              let { column: n, top: r } = h[e];
              ((t.style.gridColumn = `${n + 1}`),
                (t.style.gridRow = `1`),
                (t.style.transform = `translateY(${r}px)`));
            }
          },
          c,
          u = new ResizeObserver(() => {
            (c != null && cancelAnimationFrame(c),
              (c = requestAnimationFrame(s)));
          });
        u.observe(e);
        for (let e of i) u.observe(e);
        return (
          s(),
          () => {
            (u.disconnect(), c != null && cancelAnimationFrame(c));
          }
        );
      }),
      (p = [n, a]),
      (t[2] = a),
      (t[3] = n),
      (t[4] = f),
      (t[5] = p))
    : ((f = t[4]), (p = t[5])),
    (0, A.useLayoutEffect)(f, p));
  let m;
  t[6] !== a || t[7] !== n || t[8] !== c
    ? ((m = a
        ? (0, j.jsx)(r, {
            initial: !1,
            mode: `popLayout`,
            children: n.map((e) =>
              (0, j.jsx)(
                E,
                { id: e.id, position: c.get(e.id), children: e.content },
                e.id,
              ),
            ),
          })
        : n.map(S)),
      (t[6] = a),
      (t[7] = n),
      (t[8] = c),
      (t[9] = m))
    : (m = t[9]);
  let h;
  return (
    t[10] === m
      ? (h = t[11])
      : ((h = (0, j.jsx)(`div`, {
          className: `@container`,
          children: (0, j.jsx)(`div`, {
            ref: o,
            className: `relative grid grid-cols-[repeat(var(--masonry-columns),minmax(0,1fr))] items-start gap-3 [--masonry-columns:1] sm:gap-4 @sm:[--masonry-columns:2] @xl:[--masonry-columns:3] @3xl:[--masonry-columns:4] @5xl:[--masonry-columns:5] @7xl:[--masonry-columns:6]`,
            children: m,
          }),
        })),
        (t[10] = m),
        (t[11] = h)),
    h
  );
}
function S(e) {
  return (0, j.jsx)(
    `div`,
    { className: `min-w-0`, "data-masonry-item": e.id, children: e.content },
    e.id,
  );
}
function C(e) {
  return e.offsetHeight;
}
function w(e) {
  return [e.dataset.masonryItem, e];
}
function T(e) {
  let { id: t } = e;
  return t;
}
function E(e) {
  let r = (0, k.c)(23),
    { id: i, ref: a, position: o, children: s } = e,
    c = t(),
    u = y(o?.x ?? 0),
    d = y(o?.y ?? 0),
    f;
  r[0] !== o || r[1] !== u || r[2] !== d
    ? ((f = () => {
        if (!o?.animate) {
          (u.jump(o?.x ?? 0), d.jump(o?.y ?? 0));
          return;
        }
        let e = [g(u, o.x, n), g(d, o.y, n)];
        return () => e.forEach(D);
      }),
      (r[0] = o),
      (r[1] = u),
      (r[2] = d),
      (r[3] = f))
    : (f = r[3]);
  let p = o?.x,
    h = o?.y,
    _ = o?.animate,
    v;
  (r[4] !== p || r[5] !== h || r[6] !== _ || r[7] !== u || r[8] !== d
    ? ((v = [p, h, _, u, d]),
      (r[4] = p),
      (r[5] = h),
      (r[6] = _),
      (r[7] = u),
      (r[8] = d),
      (r[9] = v))
    : (v = r[9]),
    (0, A.useLayoutEffect)(f, v));
  let b = !c,
    x = !c,
    S;
  r[10] !== u || r[11] !== d
    ? ((S = { x: u, y: d }), (r[10] = u), (r[11] = d), (r[12] = S))
    : (S = r[12]);
  let C, w, T;
  r[13] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((T = { opacity: 1 }),
      (C = { opacity: 0 }),
      (w = { opacity: { duration: 150 / 1e3, ease: m } }),
      (r[13] = C),
      (r[14] = w),
      (r[15] = T))
    : ((C = r[13]), (w = r[14]), (T = r[15]));
  let E;
  return (
    r[16] !== s ||
    r[17] !== i ||
    r[18] !== a ||
    r[19] !== b ||
    r[20] !== x ||
    r[21] !== S
      ? ((E = (0, j.jsx)(l.div, {
          ref: a,
          className: `col-start-1 row-start-1 min-w-0`,
          "data-masonry-item": i,
          "aria-hidden": b,
          inert: x,
          initial: !1,
          style: S,
          animate: T,
          exit: C,
          transition: w,
          children: s,
        })),
        (r[16] = s),
        (r[17] = i),
        (r[18] = a),
        (r[19] = b),
        (r[20] = x),
        (r[21] = S),
        (r[22] = E))
      : (E = r[22]),
    E
  );
}
function D(e) {
  return e.stop();
}
function O(e) {
  let t = (0, k.c)(5),
    { square: n } = e,
    r;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((r = (0, j.jsx)(`span`, {
        className: `sr-only`,
        children: (0, j.jsx)(o, {
          id: `libraryNext.results.loading`,
          defaultMessage: `Loading library`,
          description: `Accessible status while the Library is fetching its first page of results`,
        }),
      })),
      (t[0] = r))
    : (r = t[0]);
  let a;
  t[1] === n
    ? (a = t[2])
    : ((a = M.map((e, t) => ({
        id: `loading-${t}`,
        content: (0, j.jsx)(`div`, {
          className: i(
            `w-full rounded-2xl bg-text/10`,
            n ? `aspect-square` : e,
          ),
        }),
      }))),
      (t[1] = n),
      (t[2] = a));
  let s;
  return (
    t[3] === a
      ? (s = t[4])
      : ((s = (0, j.jsxs)(`div`, {
          className: `pt-4`,
          role: `status`,
          children: [
            r,
            (0, j.jsx)(`div`, {
              "aria-hidden": !0,
              children: (0, j.jsx)(x, { items: a }),
            }),
          ],
        })),
        (t[3] = a),
        (t[4] = s)),
    s
  );
}
var k, A, j, M;
function N() {
  return (N = e(() => {
    ((k = _()),
      u(),
      v(),
      c(),
      b(),
      h(),
      d(),
      (A = f()),
      s(),
      a(),
      (j = p()),
      (M = [
        `aspect-6/5`,
        `aspect-7/5`,
        `aspect-square`,
        `aspect-27/20`,
        `aspect-6/5`,
        `aspect-7/5`,
        `aspect-square`,
        `aspect-27/20`,
        `aspect-6/5`,
        `aspect-7/5`,
        `aspect-square`,
        `aspect-6/5`,
        `aspect-7/5`,
        `aspect-square`,
        `aspect-6/5`,
        `aspect-7/5`,
        `aspect-square`,
        `aspect-27/20`,
        `aspect-6/5`,
        `aspect-7/5`,
      ]));
  }))();
}
export { x as n, N as r, O as t };
//# sourceMappingURL=library-masonry-994352c5ca28.js.map
