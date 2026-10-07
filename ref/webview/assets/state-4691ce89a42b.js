import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  FE as t,
  GJt as n,
  IE as r,
  KJt as i,
  ME as a,
  Nin as o,
  Oin as s,
  PE as c,
  R7t as l,
  eln as u,
  f7t as d,
  jjt as f,
  kjt as p,
  sfn as m,
} from "./app-shared-122c56612a72.js";
import {
  $7t as h,
  D5t as g,
  Q7t as _,
  R5t as v,
  Ren as y,
  Sen as b,
  X7t as x,
  Y9t as S,
  Z7t as C,
  e9t as w,
  xen as T,
  zen as E,
} from "./app-initial-69cd8dbddec5.js";
import { r as D, t as O } from "./library-masonry-994352c5ca28.js";
function k(e) {
  if (
    e.defaultPrevented ||
    e.altKey ||
    e.ctrlKey ||
    e.metaKey ||
    e.nativeEvent.isComposing ||
    !(e.target instanceof HTMLElement) ||
    !e.currentTarget.contains(e.target) ||
    e.target.closest(
      `[role="menu"], input:not([type="checkbox"]), textarea, [contenteditable="true"]`,
    )
  )
    return;
  let t = e.target.closest(`[role="row"]`);
  if (t == null) return;
  let n = Array.from(e.currentTarget.querySelectorAll(`[role="row"]`)),
    r = A(t),
    i = e.target.closest(`[data-library-column]`),
    a;
  if (e.key === `ArrowUp` || e.key === `ArrowDown`) {
    let r = n[n.indexOf(t) + (e.key === `ArrowDown` ? 1 : -1)];
    if (r != null) {
      let e = A(r);
      a =
        e.find((e) => e.dataset.libraryColumn === i?.dataset.libraryColumn) ??
        e.find((e) => e.dataset.libraryColumn === `name`);
    }
  } else if (e.key === `ArrowLeft` || e.key === `ArrowRight`) {
    let n = getComputedStyle(t).direction === `rtl` ? -1 : 1,
      o = e.key === `ArrowRight` ? n : -n;
    a =
      r[
        (i == null
          ? r.findIndex((e) => e.dataset.libraryColumn === `name`)
          : r.indexOf(i)) + (i == null && o > 0 ? 0 : o)
      ];
  } else return;
  if ((e.preventDefault(), a != null)) {
    let e =
      a.tabIndex >= 0
        ? a
        : (a.querySelector(`button:not(:disabled), [role="checkbox"]`) ?? a);
    (e.focus({ preventScroll: !0 }),
      e.scrollIntoView({ block: `nearest`, inline: `nearest` }));
  }
}
function A(e) {
  return Array.from(e.querySelectorAll(`[data-library-column]`)).filter(
    (e) =>
      getComputedStyle(e).display !== `none` &&
      getComputedStyle(e).visibility !== `hidden` &&
      (e.tabIndex >= 0 ||
        e.querySelector(`button:not(:disabled), [role="checkbox"]`) != null),
  );
}
function j() {
  return (j = e(() => {}))();
}
function M(e) {
  let n = (0, N.c)(13),
    {
      loading: r,
      hasData: i,
      error: s,
      onRetry: c,
      viewMode: l,
      squareLoading: u,
      listLoading: d,
      notice: f,
      pagination: p,
      children: m,
    } = e,
    h = u !== void 0 && u;
  if (r) {
    let e;
    return (
      n[0] !== d || n[1] !== h || n[2] !== l
        ? ((e =
            l === `grid`
              ? (0, P.jsx)(O, { square: h })
              : (0, P.jsx)(P.Fragment, {
                  children:
                    d ??
                    (0, P.jsx)(`div`, {
                      className: `flex justify-center py-12`,
                      children: (0, P.jsx)(t, {}),
                    }),
                })),
          (n[0] = d),
          (n[1] = h),
          (n[2] = l),
          (n[3] = e))
        : (e = n[3]),
      e
    );
  }
  let g = i ? m : null,
    _;
  n[4] !== s || n[5] !== i || n[6] !== c || n[7] !== p
    ? ((_ =
        s == null
          ? p
          : (0, P.jsxs)(`div`, {
              role: `alert`,
              className: i
                ? `flex items-center justify-center gap-3 py-4`
                : `flex flex-col items-center gap-4 py-12`,
              children: [
                s,
                (0, P.jsx)(a, {
                  onClick: c,
                  children: (0, P.jsx)(o, {
                    id: `libraryNext.results.retry`,
                    defaultMessage: `Try again`,
                    description: `Retry fetching Library results`,
                  }),
                }),
              ],
            })),
      (n[4] = s),
      (n[5] = i),
      (n[6] = c),
      (n[7] = p),
      (n[8] = _))
    : (_ = n[8]);
  let v;
  return (
    n[9] !== f || n[10] !== g || n[11] !== _
      ? ((v = (0, P.jsxs)(P.Fragment, { children: [f, g, _] })),
        (n[9] = f),
        (n[10] = g),
        (n[11] = _),
        (n[12] = v))
      : (v = n[12]),
    v
  );
}
var N, P;
function F() {
  return (F = e(() => {
    ((N = m()), s(), c(), r(), D(), (P = u()));
  }))();
}
var I;
function L() {
  return (L = e(() => {
    (d(),
      i(),
      f(),
      y(),
      T(),
      x(),
      w(),
      g(),
      (I = l(n, ({ get: e }) => {
        e(_);
        let t = [],
          n = [],
          r = !1,
          i = 0;
        for (let a of e(S)) {
          if (E(a)) continue;
          let o = e(h, a).data?.metadata,
            s = !e(C, a) && i < 4,
            {
              data: c,
              isPending: l,
              isFetching: u,
              isError: d,
              error: f,
            } = e(v, a, { enabled: s });
          if ((s && (l || u) && i++, (r ||= o == null && l), d && o == null)) {
            if (f instanceof p && [403, 404, 410].includes(f.status)) continue;
            n.push(a);
          }
          let m = c?.metadata,
            g =
              o == null ||
              (m != null &&
                (!m.access.can_read || m.deleted_at != null || b(m, o)))
                ? m
                : o;
          g != null &&
            g.deleted_at == null &&
            g.access.can_read &&
            g.site_project_id == null &&
            t.push(g);
        }
        return { pages: t, pending: r, failed: n };
      })));
  }))();
}
export { k as a, F as i, I as n, j as o, M as r, L as t };
//# sourceMappingURL=state-4691ce89a42b.js.map
