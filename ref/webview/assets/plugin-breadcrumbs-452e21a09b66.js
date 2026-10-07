import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $ft as n,
  Nin as r,
  Oin as i,
  Xft as a,
  Y5t as o,
  _7t as s,
  e8t as c,
  eln as l,
  f7t as u,
  kqt as d,
  n7t as f,
  sfn as p,
  vYt as m,
  y7t as h,
} from "./app-shared-122c56612a72.js";
import {
  NMn as g,
  bZ as _,
  nZ as v,
  pZ as y,
  tZ as b,
} from "./app-initial-69cd8dbddec5.js";
import { n as x, t as S } from "./toolbar-breadcrumb-fa1d5e0274d8.js";
import { n as C, r as w } from "./category-plugins-query-e6bf8ef1f4b8.js";
function T(e) {
  let t = (0, O.c)(17),
    { categorySlug: n, hostId: i } = e,
    o = h(a),
    c;
  t[0] !== o || t[1] !== n || t[2] !== i
    ? ((c = { accountId: o, categorySlug: n, hostId: i }),
      (t[0] = o),
      (t[1] = n),
      (t[2] = i),
      (t[3] = c))
    : (c = t[3]);
  let { data: l } = s(w, c);
  if (n === `plugins-created-by-you`) {
    let e;
    return (
      t[4] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, A.jsx)(r, {
            id: `skills.appsPage.section.createdByYou`,
            defaultMessage: `Created by you`,
            description: `Heading for plugins created by the current user`,
          })),
          (t[4] = e))
        : (e = t[4]),
      e
    );
  }
  if (n === `plugins-shared-with-you`) {
    let e;
    return (
      t[5] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, A.jsx)(r, {
            id: `skills.appsPage.section.sharedWithYou`,
            defaultMessage: `Shared with you`,
            description: `Heading for plugins shared with the current user`,
          })),
          (t[5] = e))
        : (e = t[5]),
      e
    );
  }
  if (n.startsWith(`plugins-marketplace-`)) {
    let e;
    return (
      t[6] !== n || t[7] !== i
        ? ((e = (0, A.jsx)(E, { categorySlug: n, hostId: i })),
          (t[6] = n),
          (t[7] = i),
          (t[8] = e))
        : (e = t[8]),
      e
    );
  }
  if (l != null) {
    let e;
    return (
      t[9] === l.title
        ? (e = t[10])
        : ((e = (0, A.jsx)(A.Fragment, { children: l.title })),
          (t[9] = l.title),
          (t[10] = e)),
      e
    );
  }
  if (n === `featured`) {
    let e;
    return (
      t[11] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, A.jsx)(r, {
            id: `plugins.category.popular`,
            defaultMessage: `Popular`,
            description: `Title of the popular plugins category, whose URL slug is featured`,
          })),
          (t[11] = e))
        : (e = t[11]),
      e
    );
  }
  if (n === `education-and-research`) {
    let e;
    return (
      t[12] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, A.jsx)(r, {
            id: `plugins.category.education`,
            defaultMessage: `Education`,
            description: `Short heading for the Education category in the plugin directory, containing plugins for learning and teaching. Shown when category metadata is unavailable. Scientific Research is a separate category. Keep this heading short.`,
          })),
          (t[12] = e))
        : (e = t[12]),
      e
    );
  }
  let u;
  t[13] === n
    ? (u = t[14])
    : ((u = (0, k.default)(n)), (t[13] = n), (t[14] = u));
  let d;
  return (
    t[15] === u
      ? (d = t[16])
      : ((d = (0, A.jsx)(A.Fragment, { children: u })),
        (t[15] = u),
        (t[16] = d)),
    d
  );
}
function E(e) {
  let t = (0, O.c)(7),
    { categorySlug: n, hostId: i } = e,
    a;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = { enabled: !1 }), (t[0] = a))
    : (a = t[0]);
  let { data: o } = s(v, i, a),
    c;
  t[1] !== n || t[2] !== o
    ? ((c =
        o == null
          ? void 0
          : _(o.plugins).find((e) => {
              let { value: t } = e;
              return n === `plugins-marketplace-${encodeURIComponent(t)}`;
            })),
      (t[1] = n),
      (t[2] = o),
      (t[3] = c))
    : (c = t[3]);
  let l = c;
  if (l == null) {
    let e;
    return (
      t[4] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, A.jsx)(r, {
            id: `plugins.category.marketplace`,
            defaultMessage: `Marketplace`,
            description: `Fallback breadcrumb label for a plugin marketplace whose name is not loaded`,
          })),
          (t[4] = e))
        : (e = t[4]),
      e
    );
  }
  let u = l.subLabel == null ? l.label : `${l.label} · ${l.subLabel}`,
    d;
  return (
    t[5] === u
      ? (d = t[6])
      : ((d = (0, A.jsx)(A.Fragment, { children: u })), (t[5] = u), (t[6] = d)),
    d
  );
}
function D(e) {
  let t = (0, O.c)(6),
    { categorySlug: n, hostId: r } = e,
    i = h(a),
    o;
  t[0] !== i || t[1] !== n || t[2] !== r
    ? ((o = { accountId: i, categorySlug: n, hostId: r }),
      (t[0] = i),
      (t[1] = n),
      (t[2] = r),
      (t[3] = o))
    : (o = t[3]);
  let { data: c } = s(w, o),
    l = c?.description,
    u;
  return (
    t[4] === l
      ? (u = t[5])
      : ((u = (0, A.jsx)(A.Fragment, { children: l })), (t[4] = l), (t[5] = u)),
    u
  );
}
var O, k, A;
function j() {
  return (j = e(() => {
    ((O = p()), (k = t(g(), 1)), u(), i(), n(), y(), C(), b(), (A = l()));
  }))();
}
function M(e) {
  let t = (0, N.c)(30),
    { hostId: n, pluginTitle: i } = e,
    { search: a } = f(),
    o;
  t[0] !== i || t[1] !== a
    ? ((o =
        i != null && new URLSearchParams(a).get(`breadcrumb`) === `settings`),
      (t[0] = i),
      (t[1] = a),
      (t[2] = o))
    : (o = t[2]);
  let s = o,
    l,
    u,
    d,
    p,
    m,
    h,
    g;
  if (t[3] !== n || t[4] !== s || t[5] !== a) {
    let e = c(a);
    (n !== `local` && e.set(`hostId`, n),
      (u = s ? null : e.get(`category`)),
      (d = u == null ? null : (0, P.jsx)(T, { categorySlug: u, hostId: n })),
      (p = { pathname: `/plugins`, search: e.toString() }),
      e.delete(`category`));
    let i = new URLSearchParams();
    (e.has(`hostId`) && i.set(`hostId`, n), (l = S), (g = !0));
    let o;
    t[13] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((o = (0, P.jsx)(r, {
          id: `plugins.detail.breadcrumb.root`,
          defaultMessage: `Plugins`,
          description: `Breadcrumb link to the plugins directory`,
        })),
        (t[13] = o))
      : (o = t[13]);
    let f = e.toString();
    (t[14] === f
      ? (m = t[15])
      : ((m = {
          id: `plugins`,
          label: o,
          to: { pathname: `/plugins`, search: f },
        }),
        (t[14] = f),
        (t[15] = m)),
      (h = s
        ? [
            {
              id: `plugin-settings`,
              label: (0, P.jsx)(r, {
                id: `plugins.detail.breadcrumb.settings`,
                defaultMessage: `Settings`,
                description: `Breadcrumb link to plugin settings from the plugin detail page`,
              }),
              to: {
                pathname: `/settings/plugins-settings`,
                search: i.toString(),
              },
            },
          ]
        : []),
      (t[3] = n),
      (t[4] = s),
      (t[5] = a),
      (t[6] = l),
      (t[7] = u),
      (t[8] = d),
      (t[9] = p),
      (t[10] = m),
      (t[11] = h),
      (t[12] = g));
  } else
    ((l = t[6]),
      (u = t[7]),
      (d = t[8]),
      (p = t[9]),
      (m = t[10]),
      (h = t[11]),
      (g = t[12]));
  let _;
  t[16] !== u || t[17] !== d || t[18] !== p || t[19] !== i
    ? ((_ =
        u == null || i == null
          ? []
          : [{ id: `plugin-category`, label: d, to: p }]),
      (t[16] = u),
      (t[17] = d),
      (t[18] = p),
      (t[19] = i),
      (t[20] = _))
    : (_ = t[20]);
  let v;
  t[21] !== m || t[22] !== h || t[23] !== _
    ? ((v = [m, ...h, ..._]),
      (t[21] = m),
      (t[22] = h),
      (t[23] = _),
      (t[24] = v))
    : (v = t[24]);
  let y = i ?? d,
    b;
  return (
    t[25] !== l || t[26] !== g || t[27] !== v || t[28] !== y
      ? ((b = (0, P.jsx)(l, { textSm: g, ancestors: v, current: y })),
        (t[25] = l),
        (t[26] = g),
        (t[27] = v),
        (t[28] = y),
        (t[29] = b))
      : (b = t[29]),
    b
  );
}
var N, P;
function F() {
  return (F = e(() => {
    ((N = p()), m(), i(), o(), x(), d(), j(), (P = l()));
  }))();
}
export { j as a, T as i, F as n, D as r, M as t };
//# sourceMappingURL=plugin-breadcrumbs-452e21a09b66.js.map
