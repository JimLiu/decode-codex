import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as t,
  LE as n,
  RE as r,
  Ucn as i,
  eln as a,
  hlt as o,
  mlt as s,
  sfn as c,
} from "./app-shared-122c56612a72.js";
import {
  Gp as l,
  QY as u,
  Uln as d,
  Vln as f,
  Wp as p,
  ZY as m,
} from "./app-initial-69cd8dbddec5.js";
function h(e) {
  let n = (0, g.c)(29),
    {
      action: r,
      icon: i,
      label: a,
      preview: o,
      previewLineCount: s,
      trailing: c,
    } = e,
    l = s === void 0 ? 1 : s,
    u,
    d,
    p;
  if (
    n[0] !== r ||
    n[1] !== i ||
    n[2] !== a ||
    n[3] !== o ||
    n[4] !== l ||
    n[5] !== c
  ) {
    p = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      u = t(
        `flex min-h-10 w-full gap-3 rounded-lg px-2 py-2 text-start select-none`,
        r != null &&
          `cursor-interaction hover:bg-surface-secondary/92 focus-visible:bg-surface-secondary/92 focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-ring`,
        o == null ? `items-center` : `items-start`,
      );
      let e;
      n[9] === a
        ? (e = n[10])
        : ((e = (0, _.jsx)(`span`, {
            className: `min-w-0 flex-1 truncate text-default`,
            children: a,
          })),
          (n[9] = a),
          (n[10] = e));
      let s;
      n[11] === c
        ? (s = n[12])
        : ((s =
            c == null
              ? null
              : (0, _.jsx)(`span`, {
                  className: `shrink-0 text-xs whitespace-nowrap text-tertiary tabular-nums`,
                  children: c,
                })),
          (n[11] = c),
          (n[12] = s));
      let m;
      n[13] !== e || n[14] !== s
        ? ((m = (0, _.jsxs)(`span`, {
            className: `flex min-h-6 items-center gap-2 text-sm`,
            children: [e, s],
          })),
          (n[13] = e),
          (n[14] = s),
          (n[15] = m))
        : (m = n[15]);
      let h;
      n[16] !== o || n[17] !== l
        ? ((h =
            o == null
              ? null
              : (0, _.jsx)(`span`, {
                  className: t(
                    `block text-sm leading-5 text-secondary`,
                    l === 2 ? `!line-clamp-2` : `truncate`,
                  ),
                  children: o,
                })),
          (n[16] = o),
          (n[17] = l),
          (n[18] = h))
        : (h = n[18]);
      let g;
      n[19] !== m || n[20] !== h
        ? ((g = (0, _.jsxs)(`span`, {
            className: `min-w-0 flex-1`,
            children: [m, h],
          })),
          (n[19] = m),
          (n[20] = h),
          (n[21] = g))
        : (g = n[21]);
      let v;
      if (
        (n[22] !== i || n[23] !== g
          ? ((v = (0, _.jsxs)(_.Fragment, { children: [i, g] })),
            (n[22] = i),
            (n[23] = g),
            (n[24] = v))
          : (v = n[24]),
        (d = v),
        r?.type === `link`)
      ) {
        p = (0, _.jsx)(f, {
          className: t(u, `no-underline`),
          href: r.href,
          initiator: `markdown_link_click`,
          openAsWebsite: !0,
          originHostId: r.originHostId,
          children: d,
        });
        break bb0;
      }
    }
    ((n[0] = r),
      (n[1] = i),
      (n[2] = a),
      (n[3] = o),
      (n[4] = l),
      (n[5] = c),
      (n[6] = u),
      (n[7] = d),
      (n[8] = p));
  } else ((u = n[6]), (d = n[7]), (p = n[8]));
  if (p !== Symbol.for(`react.early_return_sentinel`)) return p;
  let m;
  return (
    n[25] !== r || n[26] !== u || n[27] !== d
      ? ((m =
          r?.type === `select`
            ? (0, _.jsx)(`button`, {
                type: `button`,
                className: u,
                onClick: r.onSelect,
                children: d,
              })
            : (0, _.jsx)(`div`, { className: u, children: d })),
        (n[25] = r),
        (n[26] = u),
        (n[27] = d),
        (n[28] = m))
      : (m = n[28]),
    m
  );
}
var g, _;
function v() {
  return (v = e(() => {
    ((g = c()), i(), d(), (_ = a()));
  }))();
}
function y(e) {
  let t = (0, x.c)(14),
    {
      children: n,
      className: r,
      emptyState: i,
      items: a,
      title: o,
      titleTrailing: s,
      visibleItemLimit: c,
    } = e;
  if (a.length === 0 && i == null) return null;
  let l;
  t[0] === o
    ? (l = t[1])
    : ((l = (0, S.jsx)(`span`, { className: `min-w-0 truncate`, children: o })),
      (t[0] = o),
      (t[1] = l));
  let u;
  t[2] !== l || t[3] !== s
    ? ((u = (0, S.jsxs)(`h2`, {
        className: `mb-2 flex min-w-0 items-center justify-between gap-3 px-2 text-sm text-tertiary select-none`,
        children: [l, s],
      })),
      (t[2] = l),
      (t[3] = s),
      (t[4] = u))
    : (u = t[4]);
  let d;
  t[5] !== n || t[6] !== i || t[7] !== a || t[8] !== c
    ? ((d =
        a.length === 0
          ? (0, S.jsx)(`div`, {
              className: `px-2 py-1 text-sm text-tertiary`,
              children: i,
            })
          : (0, S.jsx)(m, {
              items: a,
              getKey: b,
              listClassName: `flex flex-col gap-1`,
              paginationButtonClassName: `ms-11 mt-2`,
              visibleItemIncrement: a.length,
              visibleItemLimit: c,
              children: n,
            })),
      (t[5] = n),
      (t[6] = i),
      (t[7] = a),
      (t[8] = c),
      (t[9] = d))
    : (d = t[9]);
  let f;
  return (
    t[10] !== r || t[11] !== u || t[12] !== d
      ? ((f = (0, S.jsxs)(`section`, { className: r, children: [u, d] })),
        (t[10] = r),
        (t[11] = u),
        (t[12] = d),
        (t[13] = f))
      : (f = t[13]),
    f
  );
}
function b(e) {
  return e.id;
}
var x, S;
function C() {
  return (C = e(() => {
    ((x = c()), u(), (S = a()));
  }))();
}
function w(e) {
  let t = (0, O.c)(7),
    { sections: n, onSelect: r } = e,
    i;
  if (t[0] !== r || t[1] !== n) {
    let e;
    (t[3] === r
      ? (e = t[4])
      : ((e = (e) => (0, k.jsx)(E, { section: e, onSelect: r }, e.id)),
        (t[3] = r),
        (t[4] = e)),
      (i = n.map(e)),
      (t[0] = r),
      (t[1] = n),
      (t[2] = i));
  } else i = t[2];
  let a;
  return (
    t[5] === i
      ? (a = t[6])
      : ((a = (0, k.jsx)(`div`, {
          className: `h-full min-h-0 overflow-y-auto px-3 py-5`,
          children: (0, k.jsx)(`div`, {
            className: `mx-auto w-full max-w-[var(--thread-content-max-width)]`,
            children: i,
          }),
        })),
        (t[5] = i),
        (t[6] = a)),
    a
  );
}
function T(e) {
  let t = (0, O.c)(16),
    {
      avatarPalette: r,
      backAriaLabel: i,
      label: a,
      seed: o,
      trailing: c,
      onBack: l,
    } = e,
    u;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = (0, k.jsx)(n, { "aria-hidden": !1, asset: s })), (t[0] = u))
    : (u = t[0]);
  let d;
  t[1] !== i || t[2] !== l
    ? ((d = (0, k.jsx)(`button`, {
        type: `button`,
        className: `flex size-6 cursor-interaction items-center justify-center rounded-md text-secondary hover:bg-surface-secondary/92 hover:text-default focus-visible:bg-surface-secondary/92 focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-ring`,
        "aria-label": i,
        onClick: l,
        children: u,
      })),
      (t[1] = i),
      (t[2] = l),
      (t[3] = d))
    : (d = t[3]);
  let f;
  t[4] !== r || t[5] !== o
    ? ((f = (0, k.jsx)(p, {
        className: `size-6`,
        palette: r,
        seed: o,
        "aria-hidden": !0,
      })),
      (t[4] = r),
      (t[5] = o),
      (t[6] = f))
    : (f = t[6]);
  let m;
  t[7] === a
    ? (m = t[8])
    : ((m = (0, k.jsx)(`span`, {
        className: `min-w-0 flex-1 truncate text-sm font-medium`,
        children: a,
      })),
      (t[7] = a),
      (t[8] = m));
  let h;
  t[9] === c
    ? (h = t[10])
    : ((h =
        c == null
          ? null
          : (0, k.jsx)(`span`, {
              className: `max-w-1/2 min-w-0 truncate text-xs text-tertiary select-none`,
              children: c,
            })),
      (t[9] = c),
      (t[10] = h));
  let g;
  return (
    t[11] !== d || t[12] !== f || t[13] !== m || t[14] !== h
      ? ((g = (0, k.jsxs)(`div`, {
          className: `flex h-full min-w-0 items-center gap-2 px-4`,
          children: [d, f, m, h],
        })),
        (t[11] = d),
        (t[12] = f),
        (t[13] = m),
        (t[14] = h),
        (t[15] = g))
      : (g = t[15]),
    g
  );
}
function E(e) {
  let t = (0, O.c)(5),
    { section: n, onSelect: r } = e,
    i;
  t[0] === r
    ? (i = t[1])
    : ((i = (e) => (0, k.jsx)(D, { item: e, onSelect: r })),
      (t[0] = r),
      (t[1] = i));
  let a;
  return (
    t[2] !== n || t[3] !== i
      ? ((a = (0, k.jsx)(y, { ...n, children: i })),
        (t[2] = n),
        (t[3] = i),
        (t[4] = a))
      : (a = t[4]),
    a
  );
}
function D(e) {
  let t = (0, O.c)(13),
    { item: n, onSelect: r } = e,
    i;
  t[0] !== n.id || t[1] !== r
    ? ((i = { type: `select`, onSelect: () => r(n.id) }),
      (t[0] = n.id),
      (t[1] = r),
      (t[2] = i))
    : (i = t[2]);
  let a;
  t[3] !== n.avatarPalette || t[4] !== n.avatarSeed
    ? ((a = (0, k.jsx)(p, {
        className: `size-6`,
        palette: n.avatarPalette,
        seed: n.avatarSeed,
        "aria-hidden": !0,
      })),
      (t[3] = n.avatarPalette),
      (t[4] = n.avatarSeed),
      (t[5] = a))
    : (a = t[5]);
  let o;
  return (
    t[6] !== n.label ||
    t[7] !== n.preview ||
    t[8] !== n.previewLineCount ||
    t[9] !== n.trailing ||
    t[10] !== i ||
    t[11] !== a
      ? ((o = (0, k.jsx)(h, {
          action: i,
          icon: a,
          label: n.label,
          preview: n.preview,
          previewLineCount: n.previewLineCount,
          trailing: n.trailing,
        })),
        (t[6] = n.label),
        (t[7] = n.preview),
        (t[8] = n.previewLineCount),
        (t[9] = n.trailing),
        (t[10] = i),
        (t[11] = a),
        (t[12] = o))
      : (o = t[12]),
    o
  );
}
var O, k;
function A() {
  return (A = e(() => {
    ((O = c()), o(), r(), l(), v(), C(), (k = a()));
  }))();
}
export { w as n, A as r, T as t };
//# sourceMappingURL=subagent-panel-d27c2c58ea7d.js.map
