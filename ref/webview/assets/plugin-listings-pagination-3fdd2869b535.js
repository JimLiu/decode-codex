import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as t,
  Nin as n,
  Oin as r,
  Ucn as i,
  cfn as a,
  eln as o,
  sfn as s,
} from "./app-shared-122c56612a72.js";
import { n as c, r as l } from "./skills-page-grid-df9fa3ff862f.js";
import { n as u, t as d } from "./card-tile-51d14c645725.js";
function f(e) {
  let t = (0, p.c)(2),
    { children: n } = e,
    r;
  return (
    t[0] === n
      ? (r = t[1])
      : ((r = (0, m.jsx)(`div`, {
          className: `@container`,
          children: (0, m.jsx)(c, { gap: `catalog`, children: n }),
        })),
        (t[0] = n),
        (t[1] = r)),
    r
  );
}
var p, m;
function h() {
  return (h = e(() => {
    ((p = s()), l(), (m = o()));
  }))();
}
function g(e) {
  let t = (0, v.c)(5),
    { loadingLabel: n } = e,
    r;
  t[0] === n
    ? (r = t[1])
    : ((r = (0, y.jsx)(`span`, { className: `sr-only`, children: n })),
      (t[0] = n),
      (t[1] = r));
  let i;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((i = (0, y.jsx)(f, { children: b.map(_) })), (t[2] = i))
    : (i = t[2]);
  let a;
  return (
    t[3] === r
      ? (a = t[4])
      : ((a = (0, y.jsxs)(`div`, { role: `status`, children: [r, i] })),
        (t[3] = r),
        (t[4] = a)),
    a
  );
}
function _(e) {
  return (0, y.jsx)(
    `div`,
    {
      "aria-hidden": !0,
      children: (0, y.jsx)(d, {
        actions: (0, y.jsx)(`div`, {
          className: `h-token-button-composer w-14 rounded-lg bg-text/10`,
        }),
        actionsPlacement: `center`,
        className: `pointer-events-none justify-center border-none text-base motion-safe:animate-pulse`,
        description: (0, y.jsx)(`div`, {
          className: t(`h-3 rounded bg-text/10`, e.descriptionWidth),
        }),
        descriptionClassName: `flex flex-col gap-0.5 text-codex-description`,
        icon: (0, y.jsx)(`div`, {
          className: `size-9 shrink-0 rounded-lg bg-text/10`,
        }),
        iconContainer: !1,
        title: (0, y.jsx)(`div`, {
          className: t(`h-3 rounded bg-text/10`, e.titleWidth),
        }),
      }),
    },
    e.key,
  );
}
var v, y, b;
function x() {
  return (x = e(() => {
    ((v = s()),
      i(),
      u(),
      h(),
      (y = o()),
      (b = [
        { key: `first`, descriptionWidth: `w-3/5`, titleWidth: `w-20` },
        { key: `second`, descriptionWidth: `w-1/2`, titleWidth: `w-16` },
        { key: `third`, descriptionWidth: `w-2/3`, titleWidth: `w-24` },
        { key: `fourth`, descriptionWidth: `w-2/5`, titleWidth: `w-16` },
        { key: `fifth`, descriptionWidth: `w-3/5`, titleWidth: `w-20` },
        { key: `sixth`, descriptionWidth: `w-1/2`, titleWidth: `w-16` },
      ]));
  }))();
}
function S(e) {
  let t = (0, w.c)(15),
    {
      hasNextPage: r,
      isFetchingNextPage: i,
      isRefetching: a,
      onLoadNextPage: o,
    } = e,
    s = a !== void 0 && a,
    c = (0, T.useRef)(null),
    l;
  t[0] !== r || t[1] !== i || t[2] !== s || t[3] !== o
    ? ((l = () => {
        r && !i && !s && o();
      }),
      (t[0] = r),
      (t[1] = i),
      (t[2] = s),
      (t[3] = o),
      (t[4] = l))
    : (l = t[4]);
  let u = (0, T.useEffectEvent)(l),
    d;
  t[5] !== r || t[6] !== i || t[7] !== s || t[8] !== u
    ? ((d = () => {
        let e = c.current;
        if (e == null || !r || i || s) return;
        if (typeof IntersectionObserver > `u`) {
          u();
          return;
        }
        let t = new IntersectionObserver((e) => {
          e.some(C) && (t.disconnect(), u());
        });
        return (
          t.observe(e),
          () => {
            t.disconnect();
          }
        );
      }),
      (t[5] = r),
      (t[6] = i),
      (t[7] = s),
      (t[8] = u),
      (t[9] = d))
    : (d = t[9]);
  let f;
  if (
    (t[10] !== r || t[11] !== i || t[12] !== s
      ? ((f = [r, i, s]), (t[10] = r), (t[11] = i), (t[12] = s), (t[13] = f))
      : (f = t[13]),
    (0, T.useEffect)(d, f),
    !r && !i)
  )
    return null;
  let p;
  return (
    t[14] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((p = (0, E.jsx)(`div`, {
          ref: c,
          children: (0, E.jsx)(g, {
            loadingLabel: (0, E.jsx)(n, {
              id: `plugins.page.loading`,
              defaultMessage: `Loading plugins…`,
              description: `Loading title on the plugins page`,
            }),
          }),
        })),
        (t[14] = p))
      : (p = t[14]),
    p
  );
}
function C(e) {
  return e.isIntersecting;
}
var w, T, E;
function D() {
  return (D = e(() => {
    ((w = s()), (T = a()), r(), x(), (E = o()));
  }))();
}
export { f as a, x as i, D as n, h as o, g as r, S as t };
//# sourceMappingURL=plugin-listings-pagination-3fdd2869b535.js.map
