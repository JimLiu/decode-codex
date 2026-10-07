import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  ME as t,
  Nin as n,
  Oin as r,
  PE as i,
  Rin as a,
  cfn as o,
  eln as s,
  i6 as c,
  set as l,
  sfn as u,
  vtt as d,
} from "./app-shared-122c56612a72.js";
import {
  GFn as f,
  d9 as p,
  f9 as m,
  l9 as h,
  qFn as g,
  u9 as _,
} from "./app-initial-69cd8dbddec5.js";
import {
  n as v,
  t as y,
} from "./chatgpt-project-appearance-button-eee5cdc8a41c.js";
import { r as b, t as x } from "./library-masonry-994352c5ca28.js";
import { n as S, r as C } from "./library-list-skeleton-74266bb64ed2.js";
import {
  a as w,
  i as T,
  t as E,
} from "./library-browse-layout-44c7ded66565.js";
import { r as D, t as O } from "./share-button-6ee7eb92b65a.js";
function k(e) {
  let r = (0, N.c)(28),
    { name: i, appearance: o, viewMode: s } = e,
    u = s === void 0 ? `list` : s,
    d = a(),
    m = (0, P.useId)(),
    g;
  r[0] === d
    ? (g = r[1])
    : ((g = d.formatMessage({
        id: `space.list.searchPlaceholder`,
        defaultMessage: `Search`,
        description: `Placeholder for the search field on Space home`,
      })),
      (r[0] = d),
      (r[1] = g));
  let _ = g,
    v;
  r[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((v = (0, F.jsx)(l, {})), (r[2] = v))
    : (v = r[2]);
  let b = o?.emoji ?? null,
    C = i ?? ``,
    w = o?.theme ?? null,
    D;
  r[3] !== b || r[4] !== C || r[5] !== w
    ? ((D = (0, F.jsx)(y, {
        canEditProject: !1,
        defaultIcon: v,
        emoji: b,
        isSaving: !1,
        onEmojiChange: M,
        onThemeChange: j,
        projectName: C,
        theme: w,
        variant: `card`,
      })),
      (r[3] = b),
      (r[4] = C),
      (r[5] = w),
      (r[6] = D))
    : (D = r[6]);
  let k;
  r[7] === i
    ? (k = r[8])
    : ((k =
        i == null
          ? (0, F.jsx)(f, {
              as: `span`,
              className: `w-64 max-w-full`,
              size: `lg`,
              variant: `chatgpt-project`,
            })
          : (0, F.jsx)(`span`, { className: `truncate`, children: i })),
      (r[7] = i),
      (r[8] = k));
  let I;
  r[9] !== D || r[10] !== k
    ? ((I = (0, F.jsxs)(`span`, {
        className: `flex min-w-0 items-center gap-3`,
        children: [D, k],
      })),
      (r[9] = D),
      (r[10] = k),
      (r[11] = I))
    : (I = r[11]);
  let L;
  r[12] === u
    ? (L = r[13])
    : ((L = (0, F.jsx)(T, { value: u, disabled: !0 })),
      (r[12] = u),
      (r[13] = L));
  let R;
  r[14] !== m || r[15] !== _
    ? ((R = (0, F.jsx)(p, {
        id: m,
        variant: `toolbar-compact`,
        disabled: !0,
        label: _,
        placeholder: _,
        searchQuery: ``,
        onSearchQueryChange: A,
      })),
      (r[14] = m),
      (r[15] = _),
      (r[16] = R))
    : (R = r[16]);
  let z;
  r[17] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((z = (0, F.jsx)(O, { disabled: !0 })), (r[17] = z))
    : (z = r[17]);
  let B;
  r[18] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((B = (0, F.jsxs)(F.Fragment, {
        children: [
          z,
          (0, F.jsxs)(t, {
            color: `primary`,
            size: `pageAction`,
            radius: `full`,
            disabled: !0,
            children: [
              (0, F.jsx)(n, {
                id: `space.home.create.new`,
                defaultMessage: `New`,
                description: `Button that opens the menu to create a page, spreadsheet, or presentation in the current Space`,
              }),
              (0, F.jsx)(c, {}),
            ],
          }),
        ],
      })),
      (r[18] = B))
    : (B = r[18]);
  let V;
  r[19] !== L || r[20] !== R
    ? ((V = (0, F.jsx)(h, { controls: L, search: R, actions: B })),
      (r[19] = L),
      (r[20] = R),
      (r[21] = V))
    : (V = r[21]);
  let H;
  r[22] === u
    ? (H = r[23])
    : ((H = (0, F.jsx)(`div`, {
        className: `pt-2`,
        children:
          u === `grid`
            ? (0, F.jsx)(x, { square: !0 })
            : (0, F.jsx)(`div`, {
                className: `pt-4`,
                children: (0, F.jsx)(S, {}),
              }),
      })),
      (r[22] = u),
      (r[23] = H));
  let U;
  return (
    r[24] !== V || r[25] !== H || r[26] !== I
      ? ((U = (0, F.jsx)(E, {
          stickyNavigation: !1,
          title: I,
          controls: V,
          children: H,
        })),
        (r[24] = V),
        (r[25] = H),
        (r[26] = I),
        (r[27] = U))
      : (U = r[27]),
    U
  );
}
function A() {}
function j() {}
function M() {}
var N, P, F;
function I() {
  return (I = e(() => {
    ((N = u()),
      (P = o()),
      r(),
      v(),
      i(),
      d(),
      m(),
      _(),
      g(),
      b(),
      C(),
      w(),
      D(),
      (F = s()));
  }))();
}
export { I as n, k as t };
//# sourceMappingURL=loading-7b932bf0fc21.js.map
