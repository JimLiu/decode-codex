import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as t,
  R5t as n,
  Ucn as r,
  Y5t as i,
  eln as a,
  sfn as o,
} from "./app-shared-122c56612a72.js";
import { HJ as s, Q7 as c, t9 as l } from "./app-initial-69cd8dbddec5.js";
var u, d, f, p, m, h;
function g() {
  return (g = e(() => {
    ((u = `_listHeader_d7z08_2`),
      (d = `_folderStack_d7z08_2`),
      (f = `_folderStackBack_d7z08_2`),
      (p = `_folderStackMiddle_d7z08_2`),
      (m = `_folderStackFront_d7z08_2`),
      (h = {
        listHeader: u,
        folderStack: d,
        folderStackBack: f,
        folderStackMiddle: p,
        folderStackFront: m,
      }));
  }))();
}
function _(e) {
  let n = (0, x.c)(71),
    {
      name: r,
      displayName: i,
      artwork: a,
      badge: o,
      favoriteMarker: s,
      activity: l,
      detail: u,
      sizeBeforeDate: d,
      sharedBy: f,
      source: p,
      onOpen: m,
      onSelect: h,
      href: g,
      actions: _,
      selection: v,
      selected: te,
      isDropTarget: y,
      tree: b,
      reserveDisclosureSpace: ne,
    } = e,
    C = d !== void 0 && d,
    ie = te !== void 0 && te,
    w = y !== void 0 && y,
    T = ne !== void 0 && ne,
    E;
  n[0] !== u || n[1] !== C
    ? ((E =
        u == null
          ? null
          : (0, S.jsx)(`span`, {
              role: `gridcell`,
              "data-library-column": `size`,
              tabIndex: 0,
              className: t(
                `hidden w-22 shrink-0 text-sm leading-5 text-secondary outline-none focus-visible:ring-2 focus-visible:ring-ring @lg/library-row:block`,
                C && `@3xl/library-row:w-40`,
              ),
              children: u,
            })),
      (n[0] = u),
      (n[1] = C),
      (n[2] = E))
    : (E = n[2]);
  let D = E,
    O = w && `rounded-xl ring-2 ring-text`,
    k;
  n[3] === O
    ? (k = n[4])
    : ((k = t(`group relative @container/library-row`, O)),
      (n[3] = O),
      (n[4] = k));
  let A;
  n[5] !== m || n[6] !== h
    ? ((A = (e) => {
        !e.defaultPrevented &&
          (e.key === `Enter` || e.key === ` `) &&
          e.target instanceof HTMLElement &&
          e.target.matches(`[role="gridcell"]`) &&
          (e.preventDefault(), h?.(e) || m?.(e));
      }),
      (n[5] = m),
      (n[6] = h),
      (n[7] = A))
    : (A = n[7]);
  let j = g != null && `relative isolate`,
    M;
  n[8] === j ? (M = n[9]) : ((M = t(`select-none`, j)), (n[8] = j), (n[9] = M));
  let N = m == null && g == null,
    P;
  n[10] !== m || n[11] !== h
    ? ((P = (e) => {
        (e.target instanceof Element &&
          (!e.currentTarget.contains(e.target) ||
            e.target.closest(
              `button, [role=checkbox], a, [data-library-column="selection"]`,
            ))) ||
          h?.(e) ||
          m?.(e);
      }),
      (n[10] = m),
      (n[11] = h),
      (n[12] = P))
    : (P = n[12]);
  let F;
  n[13] === v
    ? (F = n[14])
    : ((F = (0, S.jsx)(`span`, {
        role: `gridcell`,
        "data-library-column": `selection`,
        className: `absolute inset-y-0 -start-6 end-full z-10 flex cursor-default items-center`,
        children: v,
      })),
      (n[13] = v),
      (n[14] = F));
  let I;
  n[15] === b
    ? (I = n[16])
    : ((I = (e) => {
        e.target === e.currentTarget &&
          b?.onToggle != null &&
          (e.key === `ArrowRight` || e.key === `ArrowLeft`) &&
          b.expanded !== (e.key === `ArrowRight`) &&
          (e.preventDefault(), b.onToggle(e.key === `ArrowRight`));
      }),
      (n[15] = b),
      (n[16] = I));
  let L;
  n[17] !== T || n[18] !== b
    ? ((L =
        b != null || T
          ? (0, S.jsx)(ee, { depth: b?.depth ?? 0, disclosure: b?.disclosure })
          : null),
      (n[17] = T),
      (n[18] = b),
      (n[19] = L))
    : (L = n[19]);
  let R;
  n[20] === a
    ? (R = n[21])
    : ((R = (0, S.jsx)(`span`, {
        className: `flex size-full items-center justify-center overflow-hidden rounded-lg border border-default bg-surface`,
        children: a,
      })),
      (n[20] = a),
      (n[21] = R));
  let z;
  n[22] !== o || n[23] !== R
    ? ((z = (0, S.jsxs)(`span`, {
        className: `relative size-8 shrink-0`,
        children: [R, o],
      })),
      (n[22] = o),
      (n[23] = R),
      (n[24] = z))
    : (z = n[24]);
  let B = g != null && `after:absolute after:inset-0 after:z-0`,
    V;
  n[25] === B
    ? (V = n[26])
    : ((V = t(`min-w-0 cursor-interaction truncate text-start`, B)),
      (n[25] = B),
      (n[26] = V));
  let H = i ?? r,
    U;
  n[27] !== g ||
  n[28] !== r ||
  n[29] !== m ||
  n[30] !== h ||
  n[31] !== V ||
  n[32] !== H
    ? ((U = (0, S.jsx)(re, {
        name: r,
        href: g,
        tabIndex: -1,
        className: V,
        onOpen: m,
        onSelect: h,
        children: H,
      })),
      (n[27] = g),
      (n[28] = r),
      (n[29] = m),
      (n[30] = h),
      (n[31] = V),
      (n[32] = H),
      (n[33] = U))
    : (U = n[33]);
  let W;
  n[34] !== s || n[35] !== U
    ? ((W = (0, S.jsxs)(`span`, {
        className: `ms-3 flex min-w-0 flex-1 items-center gap-2 text-base font-normal text-default browser:text-sm`,
        children: [U, s],
      })),
      (n[34] = s),
      (n[35] = U),
      (n[36] = W))
    : (W = n[36]);
  let G;
  n[37] !== I || n[38] !== L || n[39] !== z || n[40] !== W
    ? ((G = (0, S.jsxs)(`div`, {
        role: `gridcell`,
        "data-library-column": `name`,
        tabIndex: 0,
        onKeyDown: I,
        className: `flex min-w-0 flex-1 items-center outline-none focus-visible:ring-2 focus-visible:ring-ring`,
        children: [L, z, W],
      })),
      (n[37] = I),
      (n[38] = L),
      (n[39] = z),
      (n[40] = W),
      (n[41] = G))
    : (G = n[41]);
  let K;
  n[42] !== C || n[43] !== p
    ? ((K =
        p === void 0
          ? null
          : (0, S.jsx)(`span`, {
              role: `gridcell`,
              "data-library-column": `source`,
              tabIndex: 0,
              className: t(
                `hidden shrink-0 items-center gap-2 text-sm leading-5 text-secondary outline-none focus-visible:ring-2 focus-visible:ring-ring @3xl/library-row:flex`,
                C ? `w-40` : `w-60`,
              ),
              children: p,
            })),
      (n[42] = C),
      (n[43] = p),
      (n[44] = K))
    : (K = n[44]);
  let q;
  n[45] === f
    ? (q = n[46])
    : ((q =
        f == null
          ? null
          : (0, S.jsx)(`span`, {
              role: `gridcell`,
              "data-library-column": `shared`,
              tabIndex: 0,
              className: `hidden w-2/5 shrink-0 items-center gap-2 text-sm leading-5 text-secondary outline-none focus-visible:ring-2 focus-visible:ring-ring @3xl/library-row:flex`,
              children: f,
            })),
      (n[45] = f),
      (n[46] = q));
  let J = C ? D : null,
    Y;
  n[47] === l
    ? (Y = n[48])
    : ((Y = (0, S.jsx)(`span`, {
        role: `gridcell`,
        "data-library-column": `date`,
        tabIndex: 0,
        className: `hidden w-40 shrink-0 text-sm leading-5 text-secondary outline-none focus-visible:ring-2 focus-visible:ring-ring @lg/library-row:block`,
        children: l,
      })),
      (n[47] = l),
      (n[48] = Y));
  let X = C ? null : D,
    Z;
  n[49] === _
    ? (Z = n[50])
    : ((Z = (0, S.jsx)(`span`, {
        role: `gridcell`,
        "data-library-column": `actions`,
        className: `relative z-10 flex min-h-9 min-w-9 shrink-0 items-center justify-end opacity-0 group-hover:opacity-100 group-has-[:focus-visible]:opacity-100 has-[[data-state=open]]:opacity-100 @lg/library-row:min-w-16 pointer-coarse:opacity-100`,
        children: _,
      })),
      (n[49] = _),
      (n[50] = Z));
  let Q;
  n[51] !== F ||
  n[52] !== G ||
  n[53] !== K ||
  n[54] !== q ||
  n[55] !== J ||
  n[56] !== Y ||
  n[57] !== X ||
  n[58] !== Z
    ? ((Q = (0, S.jsxs)(`div`, {
        className: `flex min-h-10 min-w-0 items-center gap-4`,
        children: [F, G, K, q, J, Y, X, Z],
      })),
      (n[51] = F),
      (n[52] = G),
      (n[53] = K),
      (n[54] = q),
      (n[55] = J),
      (n[56] = Y),
      (n[57] = X),
      (n[58] = Z),
      (n[59] = Q))
    : (Q = n[59]);
  let $;
  n[60] !== r ||
  n[61] !== ie ||
  n[62] !== M ||
  n[63] !== N ||
  n[64] !== P ||
  n[65] !== Q
    ? (($ = (0, S.jsx)(c, {
        className: M,
        ariaLabel: r,
        density: `row`,
        role: `row`,
        isDisabled: N,
        isSelected: ie,
        onSelect: P,
        title: r,
        children: Q,
      })),
      (n[60] = r),
      (n[61] = ie),
      (n[62] = M),
      (n[63] = N),
      (n[64] = P),
      (n[65] = Q),
      (n[66] = $))
    : ($ = n[66]);
  let ae;
  return (
    n[67] !== $ || n[68] !== k || n[69] !== A
      ? ((ae = (0, S.jsx)(`div`, {
          className: k,
          role: `presentation`,
          onKeyDown: A,
          children: $,
        })),
        (n[67] = $),
        (n[68] = k),
        (n[69] = A),
        (n[70] = ae))
      : (ae = n[70]),
    ae
  );
}
function ee(e) {
  let t = (0, x.c)(8),
    { depth: n, disclosure: r } = e,
    i = r == null || void 0,
    a;
  t[0] === n
    ? (a = t[1])
    : ((a = Array.from({ length: Math.min(n, 2) }, v)), (t[0] = n), (t[1] = a));
  let o;
  t[2] === r
    ? (o = t[3])
    : ((o = (0, S.jsx)(`span`, {
        className: `relative z-10 flex size-4 shrink-0 items-center justify-center`,
        children: r,
      })),
      (t[2] = r),
      (t[3] = o));
  let s;
  return (
    t[4] !== i || t[5] !== a || t[6] !== o
      ? ((s = (0, S.jsxs)(`span`, {
          className: `-ms-1 flex max-w-1/4 min-w-4 items-center pe-1`,
          "aria-hidden": i,
          children: [a, o],
        })),
        (t[4] = i),
        (t[5] = a),
        (t[6] = o),
        (t[7] = s))
      : (s = t[7]),
    s
  );
}
function v(e, t) {
  return (0, S.jsx)(`span`, { className: `w-7 shrink` }, t);
}
function te(e) {
  let n = (0, x.c)(54),
    {
      name: r,
      children: i,
      badge: a,
      caption: o,
      documentHeader: s,
      header: c,
      square: l,
      onOpen: u,
      onSelect: d,
      href: f,
      actions: p,
      actionIndicator: m,
      selection: h,
      selected: g,
      isDropTarget: _,
      selectionActive: ee,
      stretch: v,
      highlighted: te,
    } = e,
    y = g !== void 0 && g,
    b = _ !== void 0 && _,
    ne = ee !== void 0 && ee,
    C = v !== void 0 && v,
    ie = te !== void 0 && te,
    w = s ?? c,
    T = w == null || y || b,
    E =
      !y &&
      !b &&
      `opacity-0 group-hover:opacity-100 group-has-[:focus-visible]:opacity-100`,
    D;
  n[0] === E
    ? (D = n[1])
    : ((D = t(`pointer-events-none absolute inset-0 bg-text/5`, E)),
      (n[0] = E),
      (n[1] = D));
  let O;
  n[2] === D
    ? (O = n[3])
    : ((O = (0, S.jsx)(`span`, { "aria-hidden": `true`, className: D })),
      (n[2] = D),
      (n[3] = O));
  let k = O,
    A = C && `flex h-full flex-col`,
    j;
  n[4] === A
    ? (j = n[5])
    : ((j = t(`group relative min-w-0 break-inside-avoid select-none`, A)),
      (n[4] = A),
      (n[5] = j));
  let M =
      ie && !y && !b
        ? `activity-glow border-content-blue/40 text-content-blue/30`
        : `border-subtle shadow-card`,
    N = (y || b) && `ring-2 ring-text`,
    P = C && `flex flex-1 flex-col`,
    F;
  n[6] !== M || n[7] !== N || n[8] !== P
    ? ((F = t(
        `relative overflow-hidden rounded-2xl border bg-surface-elevated has-[>:focus-visible]:ring-2 has-[>:focus-visible]:ring-text has-[>:focus-visible]:ring-offset-2 has-[>:focus-visible]:ring-offset-surface`,
        M,
        N,
        P,
      )),
      (n[6] = M),
      (n[7] = N),
      (n[8] = P),
      (n[9] = F))
    : (F = n[9]);
  let I = s == null ? l && `aspect-square` : `aspect-4/5`,
    L = C && `flex-1 justify-start`,
    R;
  n[10] !== I || n[11] !== L
    ? ((R = t(
        `flex w-full cursor-interaction flex-col text-start text-sm text-default outline-none`,
        I,
        L,
      )),
      (n[10] = I),
      (n[11] = L),
      (n[12] = R))
    : (R = n[12]);
  let z;
  n[13] !== w || n[14] !== k || n[15] !== T
    ? ((z =
        w == null
          ? null
          : (0, S.jsxs)(`span`, {
              className: `relative flex h-11 w-full shrink-0 items-center gap-2 border-b border-subtle ps-3 pe-12`,
              children: [w, !T && k],
            })),
      (n[13] = w),
      (n[14] = k),
      (n[15] = T),
      (n[16] = z))
    : (z = n[16]);
  let B;
  n[17] !== i ||
  n[18] !== f ||
  n[19] !== r ||
  n[20] !== u ||
  n[21] !== d ||
  n[22] !== R ||
  n[23] !== z
    ? ((B = (0, S.jsxs)(re, {
        name: r,
        href: f,
        className: R,
        onOpen: u,
        onSelect: d,
        children: [z, i],
      })),
      (n[17] = i),
      (n[18] = f),
      (n[19] = r),
      (n[20] = u),
      (n[21] = d),
      (n[22] = R),
      (n[23] = z),
      (n[24] = B))
    : (B = n[24]);
  let V = T && k,
    H =
      w == null
        ? `absolute end-3 top-3`
        : `absolute end-2 top-2 flex size-7 items-center justify-center`,
    U;
  n[25] === H
    ? (U = n[26])
    : ((U = t(`pointer-events-none text-default`, H)),
      (n[25] = H),
      (n[26] = U));
  let W;
  n[27] === m
    ? (W = n[28])
    : ((W =
        m == null
          ? null
          : (0, S.jsx)(`div`, {
              className: `pointer-events-none absolute inset-0 flex items-center justify-center group-hover:opacity-0 group-has-[:focus-visible]:opacity-0 group-has-[[aria-expanded=true]]:opacity-0 pointer-coarse:opacity-0`,
              children: m,
            })),
      (n[27] = m),
      (n[28] = W));
  let G;
  n[29] === p
    ? (G = n[30])
    : ((G = (0, S.jsx)(`div`, {
        className: `pointer-events-auto opacity-0 group-hover:opacity-100 group-has-[:focus-visible]:opacity-100 has-[[aria-expanded=true]]:opacity-100 has-[[data-state=open]]:opacity-100 pointer-coarse:opacity-100`,
        children: p,
      })),
      (n[29] = p),
      (n[30] = G));
  let K;
  n[31] !== U || n[32] !== W || n[33] !== G
    ? ((K = (0, S.jsxs)(`div`, { className: U, children: [W, G] })),
      (n[31] = U),
      (n[32] = W),
      (n[33] = G),
      (n[34] = K))
    : (K = n[34]);
  let q =
      h != null && `group-hover:opacity-0 group-has-[:focus-visible]:opacity-0`,
    J = (ne || y) && `opacity-0`,
    Y;
  n[35] !== q || n[36] !== J
    ? ((Y = t(q, J)), (n[35] = q), (n[36] = J), (n[37] = Y))
    : (Y = n[37]);
  let X;
  n[38] !== a || n[39] !== Y
    ? ((X = (0, S.jsx)(`div`, { className: Y, children: a })),
      (n[38] = a),
      (n[39] = Y),
      (n[40] = X))
    : (X = n[40]);
  let Z;
  n[41] === h
    ? (Z = n[42])
    : ((Z = (0, S.jsx)(`div`, {
        className: `absolute end-4.5 bottom-4.5 flex items-center`,
        children: h,
      })),
      (n[41] = h),
      (n[42] = Z));
  let Q;
  n[43] !== F ||
  n[44] !== B ||
  n[45] !== V ||
  n[46] !== K ||
  n[47] !== X ||
  n[48] !== Z
    ? ((Q = (0, S.jsxs)(`div`, { className: F, children: [B, V, K, X, Z] })),
      (n[43] = F),
      (n[44] = B),
      (n[45] = V),
      (n[46] = K),
      (n[47] = X),
      (n[48] = Z),
      (n[49] = Q))
    : (Q = n[49]);
  let $;
  return (
    n[50] !== o || n[51] !== j || n[52] !== Q
      ? (($ = (0, S.jsxs)(`div`, { className: j, children: [Q, o] })),
        (n[50] = o),
        (n[51] = j),
        (n[52] = Q),
        (n[53] = $))
      : ($ = n[53]),
    $
  );
}
function y(e) {
  let t = (0, x.c)(2),
    { artwork: n } = e,
    r;
  return (
    t[0] === n
      ? (r = t[1])
      : ((r = (0, S.jsx)(`span`, {
          className: `absolute inset-0 flex items-center justify-center`,
          children: (0, S.jsx)(`span`, {
            className: `flex -translate-y-1.5 items-center justify-center`,
            children: n,
          }),
        })),
        (t[0] = n),
        (t[1] = r)),
    r
  );
}
function b(e) {
  let n = (0, x.c)(18),
    { heading: r, artwork: i, footer: a } = e,
    o = r != null && `min-h-10`,
    s;
  n[0] === o
    ? (s = n[1])
    : ((s = t(
        `line-clamp-2 min-w-0 leading-5 font-medium break-words wrap-anywhere`,
        o,
      )),
      (n[0] = o),
      (n[1] = s));
  let c;
  n[2] !== r || n[3] !== s
    ? ((c = (0, S.jsx)(`span`, {
        className: `shrink-0 px-5 py-3.5`,
        children: (0, S.jsx)(`span`, { className: s, children: r }),
      })),
      (n[2] = r),
      (n[3] = s),
      (n[4] = c))
    : (c = n[4]);
  let l = r != null && `min-h-10`,
    u;
  n[5] === l
    ? (u = n[6])
    : ((u = t(`relative flex flex-1 items-center justify-center`, l)),
      (n[5] = l),
      (n[6] = u));
  let d;
  n[7] === i
    ? (d = n[8])
    : ((d = (0, S.jsx)(y, { artwork: i })), (n[7] = i), (n[8] = d));
  let f;
  n[9] !== u || n[10] !== d
    ? ((f = (0, S.jsx)(`span`, { className: u, children: d })),
      (n[9] = u),
      (n[10] = d),
      (n[11] = f))
    : (f = n[11]);
  let p;
  n[12] === a
    ? (p = n[13])
    : ((p = (0, S.jsx)(`span`, {
        className: `flex shrink-0 items-center gap-1 px-5 py-3.5 text-xs text-secondary`,
        children: a,
      })),
      (n[12] = a),
      (n[13] = p));
  let m;
  return (
    n[14] !== c || n[15] !== f || n[16] !== p
      ? ((m = (0, S.jsxs)(`span`, {
          className: `flex h-full min-h-min w-full flex-1 flex-col`,
          children: [c, f, p],
        })),
        (n[14] = c),
        (n[15] = f),
        (n[16] = p),
        (n[17] = m))
      : (m = n[17]),
    m
  );
}
function ne(e) {
  let n = (0, x.c)(6),
    { children: r, selection: i } = e,
    a;
  n[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = t(
        `group relative flex h-10.5 items-center gap-4 text-sm leading-5 text-secondary select-none`,
        `px-[var(--padding-row-cell-x,var(--padding-row-x))]`,
        h.listHeader,
      )),
      (n[0] = a))
    : (a = n[0]);
  let o;
  n[1] === i
    ? (o = n[2])
    : ((o =
        i == null
          ? null
          : (0, S.jsx)(`div`, {
              role: `columnheader`,
              "data-library-column": `selection`,
              className: `absolute -start-6 top-1/2 flex w-4 -translate-y-1/2 items-center justify-center`,
              children: i,
            })),
      (n[1] = i),
      (n[2] = o));
  let s;
  return (
    n[3] !== r || n[4] !== o
      ? ((s = (0, S.jsx)(`div`, {
          className: `@container/library-row`,
          children: (0, S.jsxs)(`div`, {
            "data-selectable-list-row-group-header": ``,
            role: `row`,
            className: a,
            children: [o, r],
          }),
        })),
        (n[3] = r),
        (n[4] = o),
        (n[5] = s))
      : (s = n[5]),
    s
  );
}
function re(e) {
  let t = (0, x.c)(10),
    {
      name: r,
      href: i,
      onOpen: a,
      onSelect: o,
      className: c,
      tabIndex: l,
      children: u,
    } = e,
    d;
  t[0] !== u || t[1] !== c || t[2] !== r || t[3] !== l
    ? ((d = { className: c, tabIndex: l, "aria-label": r, children: u }),
      (t[0] = u),
      (t[1] = c),
      (t[2] = r),
      (t[3] = l),
      (t[4] = d))
    : (d = t[4]);
  let f = d,
    p;
  return (
    t[5] !== i || t[6] !== a || t[7] !== o || t[8] !== f
      ? ((p =
          i == null
            ? (0, S.jsx)(`button`, {
                ...f,
                type: `button`,
                disabled: a == null,
                onClick: (e) => {
                  o?.(e) || a?.(e);
                },
              })
            : (0, S.jsx)(n, {
                ...f,
                to: i,
                onClick: (e) => {
                  e.button === 0 &&
                  !e.metaKey &&
                  !e.ctrlKey &&
                  !e.altKey &&
                  o?.(e)
                    ? e.preventDefault()
                    : a != null && s(e) && (e.preventDefault(), a(e));
                },
              })),
        (t[5] = i),
        (t[6] = a),
        (t[7] = o),
        (t[8] = f),
        (t[9] = p))
      : (p = t[9]),
    p
  );
}
var x, S;
function C() {
  return (C = e(() => {
    ((x = o()), r(), i(), l(), g(), (S = a()));
  }))();
}
export {
  _ as a,
  g as c,
  ne as i,
  h as l,
  y as n,
  ee as o,
  b as r,
  C as s,
  te as t,
};
//# sourceMappingURL=library-item-layout-4b6fd15870ae.js.map
