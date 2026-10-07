import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  CEt as t,
  CTt as n,
  Ey as r,
  Fy as i,
  GJt as a,
  KJt as o,
  ME as s,
  Nin as c,
  Ny as l,
  Oin as u,
  PE as d,
  Ty as f,
  ZXt as p,
  _7t as m,
  cC as h,
  cfn as g,
  eln as _,
  f7t as v,
  jEt as y,
  m7t as b,
  oC as x,
  pC as S,
  sfn as C,
  vYt as w,
  yTt as T,
} from "./app-shared-122c56612a72.js";
import {
  Cgn as E,
  D3 as D,
  Dgn as O,
  GD as k,
  HD as ee,
  Mst as A,
  Nst as j,
  Pst as M,
  T3 as N,
  WD as P,
  aO as F,
  dBt as I,
  gS as L,
  hS as R,
  jst as z,
  ont as B,
  sO as V,
  snt as te,
  uBt as ne,
  ygn as re,
} from "./app-initial-69cd8dbddec5.js";
import { n as H, t as U } from "./settings-loading-row-6008cab4f8c4.js";
function W() {
  let e = (0, K.c)(1),
    t;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, q.jsx)(`span`, {
          className: `text-danger`,
          role: `alert`,
          children: (0, q.jsx)(c, {
            id: `settings.fileTypeHandlers.saveFailed`,
            defaultMessage: `Could not save your file handler preference`,
            description: `Error saving a file type preference`,
          }),
        })),
        (e[0] = t))
      : (t = e[0]),
    t
  );
}
function G(e) {
  let t = (0, K.c)(7),
    { failed: n, loading: r, isFetching: i, onRetry: a } = e;
  if (n) {
    let e;
    t[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, q.jsx)(`span`, {
          role: `alert`,
          children: (0, q.jsx)(c, {
            id: `settings.fileTypeHandlers.loadFailed`,
            defaultMessage: `Couldn’t load file handlers`,
            description: `Error discovering plugin file handlers; the adjacent Retry button reloads the handlers`,
          }),
        })),
        (t[0] = e))
      : (e = t[0]);
    let n;
    t[1] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((n = (0, q.jsx)(c, {
          id: `common.retry`,
          defaultMessage: `Retry`,
          description: `Button to retry an operation after an error`,
        })),
        (t[1] = n))
      : (n = t[1]);
    let r;
    return (
      t[2] !== i || t[3] !== a
        ? ((r = (0, q.jsx)(l, {
            label: e,
            control: (0, q.jsx)(s, {
              color: `secondary`,
              size: `toolbar`,
              type: `button`,
              loading: i,
              onClick: a,
              children: n,
            }),
          })),
          (t[2] = i),
          (t[3] = a),
          (t[4] = r))
        : (r = t[4]),
      r
    );
  }
  let o;
  return (
    t[5] === r
      ? (o = t[6])
      : ((o = r
          ? (0, q.jsx)(U, {
              children: (0, q.jsx)(c, {
                id: `settings.fileTypeHandlers.loading`,
                defaultMessage: `Loading file handlers`,
                description: `Loading state while discovering plugin file handlers`,
              }),
            })
          : null),
        (t[5] = r),
        (t[6] = o)),
    o
  );
}
var K, q;
function J() {
  return (J = e(() => {
    ((K = C()), u(), d(), H(), i(), (q = _()));
  }))();
}
function Y() {
  let e = (0, X.c)(32),
    { selectedHostId: t } = D(),
    r = m(E, t),
    { isPending: i, isError: a, isFetching: o, data: s, refetch: l } = m(n, t),
    u = m(O, t),
    d;
  e[0] !== s?.data || e[1] !== u?.isError || e[2] !== a
    ? ((d = a || !!u?.isError || !!s?.data.some(ce)),
      (e[0] = s?.data),
      (e[1] = u?.isError),
      (e[2] = a),
      (e[3] = d))
    : (d = e[3]);
  let p = d,
    h = i || !!u?.isLoading,
    g,
    _,
    v,
    y,
    b;
  e[4] !== r || e[5] !== t
    ? ((_ = [...new Set(r.flatMap(oe).filter(ae))].sort(ie)),
      (g = F),
      e[11] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((v = (0, Q.jsx)(P, { slug: `file-type-handlers` })),
          (y = (0, Q.jsx)(c, {
            id: `settings.fileTypeHandlers.subtitle`,
            defaultMessage: `Select which plugins should open specific types of files`,
            description: `Description of file type handler preferences`,
          })),
          (e[11] = v),
          (e[12] = y))
        : ((v = e[11]), (y = e[12])),
      (b =
        _.length > 0
          ? (0, Q.jsx)(f, {
              children: _.map((e) =>
                (0, Q.jsx)(le, { hostId: t, extension: e, catalog: r }, e),
              ),
            })
          : null),
      (e[4] = r),
      (e[5] = t),
      (e[6] = g),
      (e[7] = _),
      (e[8] = v),
      (e[9] = y),
      (e[10] = b))
    : ((g = e[6]), (_ = e[7]), (v = e[8]), (y = e[9]), (b = e[10]));
  let x = h && _.length === 0,
    S = o || !!u?.isFetching,
    C;
  e[13] !== u || e[14] !== l
    ? ((C = () => void Promise.all([l(), u?.isEnabled ? u.refetch() : void 0])),
      (e[13] = u),
      (e[14] = l),
      (e[15] = C))
    : (C = e[15]);
  let w;
  e[16] !== p || e[17] !== x || e[18] !== S || e[19] !== C
    ? ((w = (0, Q.jsx)(G, {
        failed: p,
        loading: x,
        isFetching: S,
        onRetry: C,
      })),
      (e[16] = p),
      (e[17] = x),
      (e[18] = S),
      (e[19] = C),
      (e[20] = w))
    : (w = e[20]);
  let T;
  e[21] !== _.length || e[22] !== p || e[23] !== h
    ? ((T =
        _.length === 0 && !h && !p
          ? (0, Q.jsx)(c, {
              id: `settings.fileTypeHandlers.empty`,
              defaultMessage: `No installed plugins support file types`,
              description: `Empty state when no plugin declares a file handler`,
            })
          : null),
      (e[21] = _.length),
      (e[22] = p),
      (e[23] = h),
      (e[24] = T))
    : (T = e[24]);
  let k;
  return (
    e[25] !== g ||
    e[26] !== v ||
    e[27] !== y ||
    e[28] !== b ||
    e[29] !== w ||
    e[30] !== T
      ? ((k = (0, Q.jsxs)(g, { title: v, subtitle: y, children: [b, w, T] })),
        (e[25] = g),
        (e[26] = v),
        (e[27] = y),
        (e[28] = b),
        (e[29] = w),
        (e[30] = T),
        (e[31] = k))
      : (k = e[31]),
    k
  );
}
function ie(e, t) {
  return e.localeCompare(t);
}
function ae(e) {
  return e.length > 0;
}
function oe(e) {
  return e.extensions.map(se);
}
function se(e) {
  return e.trim().replace(/^\.+/, ``).toLowerCase();
}
function ce(e) {
  return e.toolsError != null;
}
function le(e) {
  let t = (0, X.c)(31),
    { hostId: n, extension: r, catalog: i } = e,
    o = b(a),
    s = y(p.preferredViewers),
    u = (0, Z.useRef)(0),
    [d, f] = (0, Z.useState)(!1),
    [m, g] = (0, Z.useState)(),
    _ = `.${r}`,
    v = `file${_}`,
    S;
  t[0] !== i || t[1] !== n || t[2] !== v
    ? ((S = A(n, v, i)), (t[0] = i), (t[1] = n), (t[2] = v), (t[3] = S))
    : (S = t[3]);
  let C = S;
  if (C == null) return null;
  let w, T, E;
  if (
    t[4] !== i ||
    t[5] !== n ||
    t[6] !== C ||
    t[7] !== v ||
    t[8] !== m ||
    t[9] !== s ||
    t[10] !== o
  ) {
    E = ne(v, i).sort(ue);
    let e = m ?? s[C];
    ((w = j(
      o,
      n,
      v,
      i,
      e === "default" || E.some((t) => z(t) === e) ? e : void 0,
    )),
      (T = w == null ? `default` : z(w)),
      (t[4] = i),
      (t[5] = n),
      (t[6] = C),
      (t[7] = v),
      (t[8] = m),
      (t[9] = s),
      (t[10] = o),
      (t[11] = w),
      (t[12] = T),
      (t[13] = E));
  } else ((w = t[11]), (T = t[12]), (E = t[13]));
  let D = T,
    O;
  t[14] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((O = (0, Q.jsx)(c, {
        id: `settings.fileTypeHandlers.default`,
        defaultMessage: `Built-in`,
        description: `Use the built-in handler for this file type`,
      })),
      (t[14] = O))
    : (O = t[14]);
  let k = O,
    M;
  t[15] !== C || t[16] !== o
    ? ((M = (e) => {
        let t = (u.current += 1);
        (g(e),
          f(!1),
          L(o, C, e)
            .catch(() => {
              u.current === t && f(!0);
            })
            .finally(() => {
              u.current === t && g(void 0);
            }));
      }),
      (t[15] = C),
      (t[16] = o),
      (t[17] = M))
    : (M = t[17]);
  let N = M,
    P;
  t[18] === _
    ? (P = t[19])
    : ((P = (0, Q.jsx)(`span`, { className: `select-text`, children: _ })),
      (t[18] = _),
      (t[19] = P));
  let F;
  t[20] === d
    ? (F = t[21])
    : ((F = d ? (0, Q.jsx)(W, {}) : void 0), (t[20] = d), (t[21] = F));
  let I;
  t[22] !== N || t[23] !== w?.title || t[24] !== D || t[25] !== E
    ? ((I = (e) =>
        (0, Q.jsx)(x, {
          align: `end`,
          triggerButton: (0, Q.jsx)(ee, { ...e, children: w?.title ?? k }),
          children: (0, Q.jsxs)(h.RadioGroup, {
            value: D,
            children: [
              (0, Q.jsx)(h.RadioItem, {
                value: `default`,
                onSelect: () => N(`default`),
                children: k,
              }),
              E.map((e) =>
                (0, Q.jsx)(
                  h.RadioItem,
                  {
                    value: z(e),
                    onSelect: () => N(z(e)),
                    icon: (0, Q.jsx)(B, { icon: e.icon }),
                    children: e.title,
                  },
                  z(e),
                ),
              ),
            ],
          }),
        })),
      (t[22] = N),
      (t[23] = w?.title),
      (t[24] = D),
      (t[25] = E),
      (t[26] = I))
    : (I = t[26]);
  let R;
  return (
    t[27] !== P || t[28] !== F || t[29] !== I
      ? ((R = (0, Q.jsx)(l, { label: P, description: F, control: I })),
        (t[27] = P),
        (t[28] = F),
        (t[29] = I),
        (t[30] = R))
      : (R = t[30]),
    R
  );
}
function ue(e, t) {
  return e.title.localeCompare(t.title);
}
var X, Z, Q;
function $() {
  return ($ = e(() => {
    ((X = C()),
      v(),
      w(),
      (Z = g()),
      u(),
      S(),
      M(),
      R(),
      te(),
      I(),
      re(),
      T(),
      o(),
      t(),
      V(),
      N(),
      i(),
      k(),
      r(),
      J(),
      (Q = _()));
  }))();
}
$();
export { Y as FileTypeHandlersSettings };
//# sourceMappingURL=file-type-handlers-30d702ed430e.js.map
