import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  E5 as t,
  KF as n,
  Nin as r,
  Oin as i,
  QT as a,
  Rin as o,
  T5 as s,
  WF as c,
  XT as l,
  cfn as u,
  eet as d,
  eln as f,
  f7t as p,
  m7t as m,
  sfn as h,
  tet as g,
  vtt as _,
  y7t as v,
} from "./app-shared-122c56612a72.js";
import {
  Xot as y,
  a9 as b,
  d9 as x,
  f9 as S,
  l9 as C,
  lot as w,
  s9 as T,
  tot as E,
  u9 as D,
  zot as O,
} from "./app-initial-69cd8dbddec5.js";
import { n as k, t as A } from "./page-header-button-8eeebfda4589.js";
function j(e) {
  let t = (0, F.c)(15),
    {
      title: r,
      subtitle: i,
      banner: a,
      controls: o,
      navigation: s,
      children: c,
      scrollContainerRef: l,
      contentInset: u,
      reserveSelectionGutter: d,
      stickyNavigation: f,
    } = e,
    p = u === void 0 || u,
    m = d !== void 0 && d,
    h = f === void 0 || f,
    g = v(n),
    _ = g && m,
    y = h ? s : void 0,
    x;
  t[0] !== s || t[1] !== h
    ? ((x =
        !h && s != null
          ? (0, L.jsx)(`div`, {
              className: `flex min-h-15 items-center`,
              children: s,
            })
          : void 0),
      (t[0] = s),
      (t[1] = h),
      (t[2] = x))
    : (x = t[2]);
  let S;
  return (
    t[3] !== a ||
    t[4] !== c ||
    t[5] !== p ||
    t[6] !== o ||
    t[7] !== g ||
    t[8] !== l ||
    t[9] !== i ||
    t[10] !== _ ||
    t[11] !== y ||
    t[12] !== x ||
    t[13] !== r
      ? ((S = (0, L.jsx)(b, {
          scrollContainerRef: l,
          contentWidth: `extraWide`,
          horizontalPaddingClassName: `px-12`,
          reserveSelectionGutter: _,
          contentInset: p,
          headerVariant: `compact`,
          headerPlacement: `sticky`,
          collapseHeaderOnScroll: !0,
          expandSearchWhenWrapped: g,
          animateContentLayout: !1,
          title: r,
          subtitle: i,
          banner: a,
          bannerPlacement: `edge`,
          headerAction: o,
          stickyControls: y,
          controls: x,
          children: c,
        })),
        (t[3] = a),
        (t[4] = c),
        (t[5] = p),
        (t[6] = o),
        (t[7] = g),
        (t[8] = l),
        (t[9] = i),
        (t[10] = _),
        (t[11] = y),
        (t[12] = x),
        (t[13] = r),
        (t[14] = S))
      : (S = t[14]),
    S
  );
}
function M(e) {
  let t = (0, F.c)(28),
    {
      searchQuery: n,
      onSearchQueryChange: r,
      onSearchFocus: i,
      onViewModeChange: a,
      viewModeControl: s,
      actions: c,
      filters: l,
      filterTags: u,
      settings: d,
      showViewToggle: f,
      showSearch: p,
      searchLabel: m,
      searchPlaceholder: h,
      searchMaxLength: g,
      fixedSearchWidth: _,
    } = e,
    v = f === void 0 || f,
    y = p === void 0 || p,
    b = o(),
    S = (0, I.useId)(),
    w;
  t[0] === b
    ? (w = t[1])
    : ((w = b.formatMessage({
        id: `libraryNext.search.label`,
        defaultMessage: `Search library`,
        description: `Label and placeholder for the Library search input`,
      })),
      (t[0] = b),
      (t[1] = w));
  let T = w,
    E;
  t[2] !== a || t[3] !== v || t[4] !== s
    ? ((E = v
        ? (0, L.jsx)(N, { onViewModeChange: a, viewModeControl: s })
        : null),
      (t[2] = a),
      (t[3] = v),
      (t[4] = s),
      (t[5] = E))
    : (E = t[5]);
  let D;
  t[6] !== l || t[7] !== E
    ? ((D = (0, L.jsxs)(L.Fragment, { children: [l, E] })),
      (t[6] = l),
      (t[7] = E),
      (t[8] = D))
    : (D = t[8]);
  let O;
  t[9] !== T ||
  t[10] !== i ||
  t[11] !== r ||
  t[12] !== S ||
  t[13] !== m ||
  t[14] !== g ||
  t[15] !== h ||
  t[16] !== n ||
  t[17] !== y
    ? ((O = y
        ? (0, L.jsx)(x, {
            id: `library-search-${S}`,
            variant: `toolbar-compact`,
            label: m ?? T,
            placeholder: h ?? m ?? T,
            searchQuery: n,
            maxLength: g,
            onFocus: i,
            onSearchQueryChange: r,
          })
        : void 0),
      (t[9] = T),
      (t[10] = i),
      (t[11] = r),
      (t[12] = S),
      (t[13] = m),
      (t[14] = g),
      (t[15] = h),
      (t[16] = n),
      (t[17] = y),
      (t[18] = O))
    : (O = t[18]);
  let k;
  t[19] !== c || t[20] !== d
    ? ((k = (0, L.jsxs)(L.Fragment, { children: [c, d] })),
      (t[19] = c),
      (t[20] = d),
      (t[21] = k))
    : (k = t[21]);
  let A;
  return (
    t[22] !== u || t[23] !== _ || t[24] !== D || t[25] !== O || t[26] !== k
      ? ((A = (0, L.jsx)(C, {
          fixedSearchWidth: _,
          filterTags: u,
          controls: D,
          search: O,
          actions: k,
        })),
        (t[22] = u),
        (t[23] = _),
        (t[24] = D),
        (t[25] = O),
        (t[26] = k),
        (t[27] = A))
      : (A = t[27]),
    A
  );
}
function N(e) {
  let t = (0, F.c)(7),
    { onViewModeChange: n, viewModeControl: r } = e,
    i = m(E),
    a = v(O),
    o = r?.value ?? a,
    s;
  t[0] !== n || t[1] !== i || t[2] !== r
    ? ((s = (e) => {
        (n?.(e), r ? r.onChange(e) : y(i, { viewMode: e }));
      }),
      (t[0] = n),
      (t[1] = i),
      (t[2] = r),
      (t[3] = s))
    : (s = t[3]);
  let c;
  return (
    t[4] !== o || t[5] !== s
      ? ((c = (0, L.jsx)(P, { value: o, onChange: s })),
        (t[4] = o),
        (t[5] = s),
        (t[6] = c))
      : (c = t[6]),
    c
  );
}
function P(e) {
  let n = (0, F.c)(29),
    { value: i, onChange: a, disabled: c } = e,
    u = c !== void 0 && c,
    f = o(),
    p;
  n[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((p = (0, L.jsx)(r, {
        id: `libraryNext.view.gridTooltip`,
        defaultMessage: `Grid`,
        description: `Tooltip on the Library grid layout button. Grid is the name of the layout, not a verb.`,
      })),
      (n[0] = p))
    : (p = n[0]);
  let m = i === `grid`,
    h;
  n[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((h = { 16: d, 20: g }), (n[1] = h))
    : (h = n[1]);
  let _ = i === `grid`,
    v;
  n[2] === f
    ? (v = n[3])
    : ((v = f.formatMessage({
        id: `libraryNext.view.grid`,
        defaultMessage: `Grid view`,
        description: `Switch the Library from a list to a grid`,
      })),
      (n[2] = f),
      (n[3] = v));
  let y;
  n[4] !== a || n[5] !== i
    ? ((y = () => {
        i !== `grid` && a?.(`grid`);
      }),
      (n[4] = a),
      (n[5] = i),
      (n[6] = y))
    : (y = n[6]);
  let b;
  n[7] !== u || n[8] !== m || n[9] !== _ || n[10] !== v || n[11] !== y
    ? ((b = (0, L.jsx)(l, {
        cloneCustomTrigger: !0,
        tooltipContent: p,
        children: (0, L.jsx)(A, {
          color: `secondary`,
          variant: `ghost`,
          uniform: !0,
          disabled: u,
          selected: m,
          icon: h,
          "aria-pressed": _,
          "aria-label": v,
          onClick: y,
        }),
      })),
      (n[7] = u),
      (n[8] = m),
      (n[9] = _),
      (n[10] = v),
      (n[11] = y),
      (n[12] = b))
    : (b = n[12]);
  let x;
  n[13] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((x = (0, L.jsx)(r, {
        id: `libraryNext.view.listTooltip`,
        defaultMessage: `List`,
        description: `Tooltip on the Library list layout button. List is the name of the layout, not a verb.`,
      })),
      (n[13] = x))
    : (x = n[13]);
  let S = i === `list`,
    C;
  n[14] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((C = { 16: s, 20: t }), (n[14] = C))
    : (C = n[14]);
  let w = i === `list`,
    T;
  n[15] === f
    ? (T = n[16])
    : ((T = f.formatMessage({
        id: `libraryNext.view.list`,
        defaultMessage: `List view`,
        description: `Switch the Library from a grid to a list`,
      })),
      (n[15] = f),
      (n[16] = T));
  let E;
  n[17] !== a || n[18] !== i
    ? ((E = () => {
        i !== `list` && a?.(`list`);
      }),
      (n[17] = a),
      (n[18] = i),
      (n[19] = E))
    : (E = n[19]);
  let D;
  n[20] !== u || n[21] !== S || n[22] !== w || n[23] !== T || n[24] !== E
    ? ((D = (0, L.jsx)(l, {
        cloneCustomTrigger: !0,
        tooltipContent: x,
        children: (0, L.jsx)(A, {
          color: `secondary`,
          variant: `ghost`,
          uniform: !0,
          disabled: u,
          selected: S,
          icon: C,
          "aria-pressed": w,
          "aria-label": T,
          onClick: E,
        }),
      })),
      (n[20] = u),
      (n[21] = S),
      (n[22] = w),
      (n[23] = T),
      (n[24] = E),
      (n[25] = D))
    : (D = n[25]);
  let O;
  return (
    n[26] !== D || n[27] !== b
      ? ((O = (0, L.jsxs)(`div`, {
          className: `flex shrink-0 items-center gap-0.5`,
          children: [b, D],
        })),
        (n[26] = D),
        (n[27] = b),
        (n[28] = O))
      : (O = n[28]),
    O
  );
}
var F, I, L;
function R() {
  return (R = e(() => {
    ((F = h()),
      p(),
      (I = u()),
      i(),
      _(),
      k(),
      S(),
      T(),
      D(),
      a(),
      c(),
      w(),
      (L = f()));
  }))();
}
export { R as a, P as i, M as n, N as r, j as t };
//# sourceMappingURL=library-browse-layout-44c7ded66565.js.map
