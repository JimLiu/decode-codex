import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $ft as t,
  Bct as n,
  GJt as r,
  KJt as i,
  LE as a,
  ME as o,
  Nin as s,
  Oin as c,
  PE as l,
  RE as u,
  Vct as d,
  Y5t as f,
  _7t as p,
  cfn as m,
  eln as h,
  ept as g,
  f7t as _,
  i7t as v,
  lkt as y,
  m7t as b,
  mkt as x,
  sfn as S,
} from "./app-shared-122c56612a72.js";
import { n as C, t as w } from "./chat-choice-view-8ab8444dfcc1.js";
import {
  a as T,
  i as E,
  r as D,
} from "./permission-explanation-26db71b03c08.js";
function O(e) {
  let t = (0, N.c)(13),
    { pluginId: n, onClose: i, gptName: a, presentation: o } = e,
    s = o === void 0 ? `notice` : o,
    c = b(r),
    l = v(),
    [u, d] = (0, P.useState)(!1);
  if (a != null) {
    let e;
    return (
      t[0] !== a || t[1] !== i || t[2] !== n
        ? ((e = (0, F.jsx)(A, { pluginId: n, gptName: a, onClose: i })),
          (t[0] = a),
          (t[1] = i),
          (t[2] = n),
          (t[3] = e))
        : (e = t[3]),
      e
    );
  }
  let f;
  t[4] !== l || t[5] !== i || t[6] !== n || t[7] !== c
    ? ((f = () => {
        let e = c.get(g),
          t = c.get(y);
        (d(!0),
          c.query
            .fetch(E, n)
            .catch(k)
            .then((r) => {
              c.get(g) === e &&
                c.get(y) === t &&
                (i?.(), T(n, r ?? { type: `plugin` }, l));
            })
            .finally(() => {
              d(!1);
            }));
      }),
      (t[4] = l),
      (t[5] = i),
      (t[6] = n),
      (t[7] = c),
      (t[8] = f))
    : (f = t[8]);
  let p;
  return (
    t[9] !== u || t[10] !== s || t[11] !== f
      ? ((p = (0, F.jsx)(M, { loading: u, presentation: s, onOpen: f })),
        (t[9] = u),
        (t[10] = s),
        (t[11] = f),
        (t[12] = p))
      : (p = t[12]),
    p
  );
}
function k() {
  return null;
}
function A(e) {
  let t = (0, N.c)(16),
    { pluginId: n, gptName: r, onClose: i } = e,
    a = v(),
    { data: o, isPending: s, isFetching: c, isError: l, refetch: u } = p(E, n),
    d = `denied`;
  s || c
    ? (d = `pending`)
    : l
      ? (d = `error`)
      : o?.type === `admin`
        ? (d = `admin`)
        : o != null && (d = `allowed`);
  let f;
  t[0] !== o || t[1] !== a || t[2] !== i || t[3] !== n
    ? ((f = () => {
        o != null && (i?.(), T(n, o, a));
      }),
      (t[0] = o),
      (t[1] = a),
      (t[2] = i),
      (t[3] = n),
      (t[4] = f))
    : (f = t[4]);
  let m;
  t[5] === u ? (m = t[6]) : ((m = () => void u()), (t[5] = u), (t[6] = m));
  let h;
  t[7] !== a || t[8] !== i
    ? ((h = () => {
        (i?.(), a(`/plugins`));
      }),
      (t[7] = a),
      (t[8] = i),
      (t[9] = h))
    : (h = t[9]);
  let g;
  return (
    t[10] !== d || t[11] !== r || t[12] !== f || t[13] !== m || t[14] !== h
      ? ((g = (0, F.jsx)(j, {
          accessState: d,
          gptName: r,
          onOpen: f,
          onRetry: m,
          onExplore: h,
        })),
        (t[10] = d),
        (t[11] = r),
        (t[12] = f),
        (t[13] = m),
        (t[14] = h),
        (t[15] = g))
      : (g = t[15]),
    g
  );
}
function j(e) {
  let t = (0, N.c)(8),
    {
      accessState: n,
      gptName: r,
      presentation: i,
      onOpen: a,
      onRetry: o,
      onExplore: s,
    } = e,
    c = i === void 0 ? `notice` : i;
  if (r != null) {
    let e = n === `allowed` || n === `admin` ? a : s,
      i;
    return (
      t[0] !== n || t[1] !== r || t[2] !== o || t[3] !== e
        ? ((i = (0, F.jsx)(w, {
            accessState: n,
            gptName: r,
            onRetry: o,
            onUsePlugin: e,
          })),
          (t[0] = n),
          (t[1] = r),
          (t[2] = o),
          (t[3] = e),
          (t[4] = i))
        : (i = t[4]),
      i
    );
  }
  let l;
  return (
    t[5] !== a || t[6] !== c
      ? ((l = (0, F.jsx)(M, { onOpen: a, presentation: c })),
        (t[5] = a),
        (t[6] = c),
        (t[7] = l))
      : (l = t[7]),
    l
  );
}
function M(e) {
  let t = (0, N.c)(7),
    { onOpen: r, presentation: i, loading: c } = e,
    l = i === void 0 ? `notice` : i,
    u = c !== void 0 && c,
    d = l === `row` ? `outlineGhost` : `primary`,
    f = l === `row` ? `entityRowAction` : `beaconAction`,
    p,
    m;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((p = (0, F.jsx)(s, {
        id: `chatgptConversations.gpts.migration.openPlugin`,
        defaultMessage: `Open plugin`,
        description: `Button in a migrated GPT notice or migration success dialog that opens the destination plugin's detail page; it does not install or run the plugin`,
      })),
      (m = (0, F.jsx)(a, { asset: n, className: `shrink-0` })),
      (t[0] = p),
      (t[1] = m))
    : ((p = t[0]), (m = t[1]));
  let h;
  return (
    t[2] !== u || t[3] !== r || t[4] !== d || t[5] !== f
      ? ((h = (0, F.jsxs)(o, {
          className: `w-full`,
          color: d,
          loading: u,
          size: f,
          type: `button`,
          onClick: r,
          children: [p, m],
        })),
        (t[2] = u),
        (t[3] = r),
        (t[4] = d),
        (t[5] = f),
        (t[6] = h))
      : (h = t[6]),
    h
  );
}
var N, P, F;
function I() {
  return (I = e(() => {
    ((N = S()),
      d(),
      _(),
      (P = m()),
      c(),
      f(),
      t(),
      x(),
      l(),
      u(),
      i(),
      C(),
      D(),
      (F = h()));
  }))();
}
export { M as n, I as r, O as t };
//# sourceMappingURL=migrated-plugin-59f547c210e5.js.map
