const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./menu-928d1ec601e8.js",
      "./app-shared-122c56612a72.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-6fb15e58cd7f.css",
      "./menu-53d05aae99a4.js",
      "./scope-57fe71b1fe81.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as t,
  GJt as n,
  Gat as r,
  Hat as i,
  KJt as a,
  Nin as o,
  Oin as s,
  Qun as c,
  TE as l,
  Uat as u,
  Wat as d,
  _E as f,
  btt as p,
  cC as m,
  cYt as h,
  eln as g,
  f7t as _,
  fct as v,
  hE as y,
  hct as b,
  iFt as ee,
  ikt as x,
  lYt as S,
  lkt as te,
  m7t as C,
  mct as w,
  mkt as T,
  pC as E,
  pct as D,
  rFt as O,
  sfn as k,
  tFt as A,
  wE as ne,
  xtt as re,
  y7t as j,
  ytt as ie,
} from "./app-shared-122c56612a72.js";
import {
  fmn as ae,
  mln as M,
  mmn as N,
  vln as P,
  yln as F,
} from "./app-initial-69cd8dbddec5.js";
import { c as I, d as L, u as R } from "./panel-state-1e9acefa7a03.js";
import { n as z, t as B } from "./query-873cf1824f28.js";
function V(e) {
  let t = (0, U.c)(12),
    { ownerId: r, source: a } = e,
    s = C(n),
    c;
  t[0] === a
    ? (c = t[1])
    : ((c = (0, W.jsx)(H, { source: a })), (t[0] = a), (t[1] = c));
  let l;
  t[2] !== r || t[3] !== s
    ? ((l = () => {
        L(s, r, `file-info`);
      }),
      (t[2] = r),
      (t[3] = s),
      (t[4] = l))
    : (l = t[4]);
  let u, f;
  t[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = (0, W.jsx)(m.ItemIcon, {
        children: (0, W.jsx)(y, { icon: { assets: { 16: d, 20: i } } }),
      })),
      (f = (0, W.jsx)(o, {
        id: `chatgptFilePreview.fileInfo.menuItem`,
        defaultMessage: `File info`,
        description: `Short action label in a file preview title menu. Selecting it opens a panel with metadata for the current file.`,
      })),
      (t[5] = u),
      (t[6] = f))
    : ((u = t[5]), (f = t[6]));
  let p;
  t[7] === l
    ? (p = t[8])
    : ((p = (0, W.jsxs)(m.Item, { onSelect: l, children: [u, f] })),
      (t[7] = l),
      (t[8] = p));
  let h;
  return (
    t[9] !== c || t[10] !== p
      ? ((h = (0, W.jsxs)(W.Fragment, { children: [c, p] })),
        (t[9] = c),
        (t[10] = p),
        (t[11] = h))
      : (h = t[11]),
    h
  );
}
function H(e) {
  let t = (0, U.c)(4),
    { source: r } = e,
    i = C(n),
    a = j(x),
    o = j(te),
    s;
  return (
    t[0] !== a || t[1] !== r || t[2] !== o
      ? ((s = B({ accountId: a, source: r, userId: o })),
        (t[0] = a),
        (t[1] = r),
        (t[2] = o),
        (t[3] = s))
      : (s = t[3]),
    S(s, i.queryClient),
    null
  );
}
var U, W;
function G() {
  return (G = e(() => {
    ((U = k()),
      r(),
      u(),
      h(),
      _(),
      s(),
      T(),
      E(),
      f(),
      a(),
      R(),
      z(),
      (W = g()));
  }))();
}
function K(e) {
  let t = (0, q.c)(16),
    { libraryFileId: r, disabled: i, onSelect: a } = e,
    s = C(n),
    { pathname: c } = j(A),
    l = P(),
    u = F();
  if (!j(N) || c === `/library` || c?.startsWith(`/library/`)) return null;
  let d;
  t[0] === u
    ? (d = t[1])
    : ((d = u({ 16: w, 20: v }, { 16: p, 20: re })), (t[0] = u), (t[1] = d));
  let f;
  t[2] === d
    ? (f = t[3])
    : ((f = (0, J.jsx)(y, { icon: { assets: d } })), (t[2] = d), (t[3] = f));
  let h;
  t[4] !== r || t[5] !== u || t[6] !== a || t[7] !== s
    ? ((h = () => {
        (a?.(),
          ee(
            s,
            u(
              `/library/file/${encodeURIComponent(r)}`,
              `/space/file/${encodeURIComponent(r)}`,
            ),
          ));
      }),
      (t[4] = r),
      (t[5] = u),
      (t[6] = a),
      (t[7] = s),
      (t[8] = h))
    : (h = t[8]);
  let g;
  t[9] === l
    ? (g = t[10])
    : ((g = l
        ? (0, J.jsx)(o, {
            id: `artifactViewer.openInLibrary.space`,
            defaultMessage: `Open in Space`,
            description: `Artifact title menu action for opening the saved artifact in Space. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
          })
        : (0, J.jsx)(o, {
            id: `artifactViewer.openInLibrary`,
            defaultMessage: `Open in Library`,
            description: `Artifact title menu action for opening the saved artifact in Library`,
          })),
      (t[9] = l),
      (t[10] = g));
  let _;
  return (
    t[11] !== i || t[12] !== f || t[13] !== h || t[14] !== g
      ? ((_ = (0, J.jsx)(m.Item, {
          disabled: i,
          leftIcon: f,
          onSelect: h,
          children: g,
        })),
        (t[11] = i),
        (t[12] = f),
        (t[13] = h),
        (t[14] = g),
        (t[15] = _))
      : (_ = t[15]),
    _
  );
}
var q, J;
function Y() {
  return (Y = e(() => {
    ((q = k()),
      b(),
      D(),
      _(),
      s(),
      O(),
      E(),
      ie(),
      f(),
      M(),
      ae(),
      a(),
      (J = g()));
  }))();
}
function oe(e) {
  let t = (0, X.c)(23),
    {
      children: n,
      favoriteAction: r,
      file: i,
      fileInfoOwnerId: a,
      fileInfoSource: o,
      libraryFileId: s,
      openInLibraryDisabled: c,
      onOpenLibrary: l,
      versionHistoryAction: u,
    } = e,
    d = s ?? i?.libraryFileId,
    f;
  t[0] !== a || t[1] !== o
    ? ((f = o == null ? void 0 : (a ?? I(o))),
      (t[0] = a),
      (t[1] = o),
      (t[2] = f))
    : (f = t[2]);
  let p = f,
    h = p != null || d != null || r != null || u != null || i != null;
  if (!h && n == null) return null;
  let g;
  t[3] !== p || t[4] !== o
    ? ((g =
        p == null || o == null
          ? null
          : (0, Z.jsx)(V, { ownerId: p, source: o })),
      (t[3] = p),
      (t[4] = o),
      (t[5] = g))
    : (g = t[5]);
  let _;
  t[6] !== d || t[7] !== l || t[8] !== c
    ? ((_ =
        d == null
          ? null
          : (0, Z.jsx)(K, { disabled: c, libraryFileId: d, onSelect: l })),
      (t[6] = d),
      (t[7] = l),
      (t[8] = c),
      (t[9] = _))
    : (_ = t[9]);
  let v;
  t[10] !== i || t[11] !== u
    ? ((v = u ?? (i == null ? null : (0, Z.jsx)(Q, { file: i }))),
      (t[10] = i),
      (t[11] = u),
      (t[12] = v))
    : (v = t[12]);
  let y;
  t[13] !== n || t[14] !== h
    ? ((y =
        h && n != null
          ? (0, Z.jsx)(m.Separator, { className: `last:hidden` })
          : null),
      (t[13] = n),
      (t[14] = h),
      (t[15] = y))
    : (y = t[15]);
  let b;
  return (
    t[16] !== n ||
    t[17] !== r ||
    t[18] !== g ||
    t[19] !== _ ||
    t[20] !== v ||
    t[21] !== y
      ? ((b = (0, Z.jsxs)(Z.Fragment, { children: [g, _, r, v, y, n] })),
        (t[16] = n),
        (t[17] = r),
        (t[18] = g),
        (t[19] = _),
        (t[20] = v),
        (t[21] = y),
        (t[22] = b))
      : (b = t[22]),
    b
  );
}
var X, Z, Q;
function $() {
  return ($ = e(() => {
    ((X = k()),
      E(),
      ne(),
      G(),
      Y(),
      R(),
      (Z = g()),
      t(),
      (Q = l(
        async () =>
          (
            await c(
              async () => {
                let { LibraryFilePreviewVersionHistory: e } = await import(
                  `./menu-928d1ec601e8.js`
                );
                return { LibraryFilePreviewVersionHistory: e };
              },
              __vite__mapDeps([0, 1, 2, 3, 4, 5]),
              import.meta.url,
            )
          ).LibraryFilePreviewVersionHistory,
      )));
  }))();
}
export { $ as n, oe as t };
//# sourceMappingURL=menu-items-e6f6a863c5c9.js.map
