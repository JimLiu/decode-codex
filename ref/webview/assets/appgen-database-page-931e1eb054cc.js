import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Adt as t,
  Cdt as n,
  Ey as r,
  FE as i,
  GMt as a,
  HMt as o,
  Hcn as s,
  IE as c,
  LE as l,
  Lbt as u,
  ME as d,
  Mst as f,
  Nin as p,
  Nst as m,
  Odt as h,
  Oin as g,
  PE as _,
  Pbt as v,
  RE as y,
  Rin as b,
  Ty as x,
  Ucn as S,
  WMt as C,
  Y5t as w,
  cC as T,
  cfn as E,
  eln as D,
  hlt as O,
  kdt as ee,
  mlt as k,
  oC as A,
  pC as j,
  s7t as M,
  sfn as N,
  wdt as P,
} from "./app-shared-122c56612a72.js";
import {
  GD as te,
  HD as F,
  XS as ne,
  ZS as I,
} from "./app-initial-69cd8dbddec5.js";
import {
  a as L,
  c as R,
  l as z,
  n as B,
  o as re,
  r as ie,
  t as V,
  u as H,
} from "./appgen-site-detail-layout-6fb37ad74e4a.js";
function U(e) {
  let n = (0, J.c)(59),
    { initialPageOffset: r, projectId: i } = e,
    a = r === void 0 ? 0 : r,
    [o, s] = (0, Y.useState)(null),
    [c, l] = (0, Y.useState)(null),
    u;
  n[0] === a
    ? (u = n[1])
    : ((u = () => ({ key: null, offsets: a === 0 ? [0] : [0, a] })),
      (n[0] = a),
      (n[1] = u));
  let [d, f] = (0, Y.useState)(u),
    {
      data: p,
      isError: m,
      isFetching: g,
      isLoading: _,
      isRefetching: v,
    } = h(i, o),
    y = ee(i),
    b = p?.selected_binding_name ?? null,
    S,
    C;
  n[2] !== p?.tables || n[3] !== i || n[4] !== b || n[5] !== c
    ? ((S = p?.tables.find((e) => e === c) ?? p?.tables[0] ?? null),
      (C = b == null || S == null ? null : JSON.stringify([i, b, S])),
      (n[2] = p?.tables),
      (n[3] = i),
      (n[4] = b),
      (n[5] = c),
      (n[6] = S),
      (n[7] = C))
    : ((S = n[6]), (C = n[7]));
  let w = C;
  if (d.key !== w) {
    let e;
    (n[8] !== d.key || n[9] !== d.offsets
      ? ((e = d.key == null ? d.offsets : [0]),
        (n[8] = d.key),
        (n[9] = d.offsets),
        (n[10] = e))
      : (e = n[10]),
      f({ key: w, offsets: e }));
  }
  let T;
  n[11] !== d.key || n[12] !== d.offsets || n[13] !== w
    ? ((T = d.key === w || d.key == null ? d.offsets : [0]),
      (n[11] = d.key),
      (n[12] = d.offsets),
      (n[13] = w),
      (n[14] = T))
    : (T = n[14]);
  let E = T,
    D;
  n[15] === E ? (D = n[16]) : ((D = E.at(-1) ?? 0), (n[15] = E), (n[16] = D));
  let O = D,
    k;
  n[17] !== O || n[18] !== i || n[19] !== b || n[20] !== S
    ? ((k = { bindingName: b, offset: O, projectId: i, tableName: S }),
      (n[17] = O),
      (n[18] = i),
      (n[19] = b),
      (n[20] = S),
      (n[21] = k))
    : (k = n[21]);
  let {
      data: A,
      isError: j,
      isFetching: M,
      isLoading: N,
      isPlaceholderData: P,
      isRefetching: te,
      refetch: F,
    } = t(k),
    I = g || M,
    L = v || (te && !P),
    R;
  n[22] !== o || n[23] !== y
    ? ((R = () => {
        y(o);
      }),
      (n[22] = o),
      (n[23] = y),
      (n[24] = R))
    : (R = n[24]);
  let z = R,
    B;
  n[25] === y
    ? (B = n[26])
    : ((B = () => {
        (s(null), l(null), f({ key: null, offsets: [0] }), y(null));
      }),
      (n[25] = y),
      (n[26] = B));
  let ie = B,
    V;
  n[27] === w
    ? (V = n[28])
    : ((V = () => {
        f((e) => {
          let t = e.key === w ? e.offsets : [0];
          return { key: w, offsets: t.length > 1 ? t.slice(0, -1) : t };
        });
      }),
      (n[27] = w),
      (n[28] = V));
  let H = V,
    U;
  n[29] === w
    ? (U = n[30])
    : ((U = (e) => {
        f((t) => {
          let n = t.key === w ? t.offsets : [0];
          return { key: w, offsets: [...n, e] };
        });
      }),
      (n[29] = w),
      (n[30] = U));
  let W = U,
    G;
  n[31] !== I || n[32] !== L || n[33] !== z
    ? ((G = (0, X.jsx)(re, { disabled: I, isRefreshing: L, onRefresh: z })),
      (n[31] = I),
      (n[32] = L),
      (n[33] = z),
      (n[34] = G))
    : (G = n[34]);
  let K = o == null ? void 0 : ie,
    q;
  n[35] !== W ||
  n[36] !== H ||
  n[37] !== j ||
  n[38] !== M ||
  n[39] !== N ||
  n[40] !== P ||
  n[41] !== p ||
  n[42] !== E.length ||
  n[43] !== F ||
  n[44] !== A ||
  n[45] !== b ||
  n[46] !== S
    ? ((q =
        p == null
          ? null
          : (0, X.jsx)(oe, {
              overview: p,
              selectedBindingName: b,
              selectedTable: S,
              onBindingChange: (e) => {
                (s(e), l(null), f({ key: null, offsets: [0] }));
              },
              onTableChange: (e) => {
                (l(e), f({ key: null, offsets: [0] }));
              },
              children: (0, X.jsx)(se, {
                canGoPrevious: E.length > 1,
                isError: j,
                isFetching: M,
                isLoading: N,
                isPlaceholderData: P,
                rows: A,
                selectedTable: S,
                onNext: W,
                onPrevious: H,
                onRetry: () => void F(),
              }),
            })),
      (n[35] = W),
      (n[36] = H),
      (n[37] = j),
      (n[38] = M),
      (n[39] = N),
      (n[40] = P),
      (n[41] = p),
      (n[42] = E.length),
      (n[43] = F),
      (n[44] = A),
      (n[45] = b),
      (n[46] = S),
      (n[47] = q))
    : (q = n[47]);
  let Z;
  n[48] !== m ||
  n[49] !== g ||
  n[50] !== _ ||
  n[51] !== p ||
  n[52] !== z ||
  n[53] !== K ||
  n[54] !== q
    ? ((Z = (0, X.jsx)(ne.Content, {
        children: (0, X.jsx)(x, {
          children: (0, X.jsx)(ae, {
            isError: m,
            isFetching: g,
            isLoading: _,
            overview: p,
            onRetry: z,
            onUseDefaultBinding: K,
            children: q,
          }),
        }),
      })),
      (n[48] = m),
      (n[49] = g),
      (n[50] = _),
      (n[51] = p),
      (n[52] = z),
      (n[53] = K),
      (n[54] = q),
      (n[55] = Z))
    : (Z = n[55]);
  let Q;
  return (
    n[56] !== G || n[57] !== Z
      ? ((Q = (0, X.jsxs)(ne, { children: [G, Z] })),
        (n[56] = G),
        (n[57] = Z),
        (n[58] = Q))
      : (Q = n[58]),
    Q
  );
}
function ae(e) {
  let t = (0, J.c)(16),
    {
      children: n,
      isError: r,
      isFetching: i,
      isLoading: a,
      overview: o,
      onRetry: s,
      onUseDefaultBinding: c,
    } = e;
  if (a) {
    let e;
    return (
      t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, X.jsx)(ie, {})), (t[0] = e))
        : (e = t[0]),
      e
    );
  }
  if (r || o == null) {
    let e;
    t[1] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, X.jsx)(`div`, {
          className: `text-sm font-medium text-default`,
          children: (0, X.jsx)(p, {
            id: `appgenSettings.database.error.title`,
            defaultMessage: `Unable to load database`,
            description: `Error title when Site database metadata cannot be loaded`,
          }),
        })),
        (t[1] = e))
      : (e = t[1]);
    let n;
    t[2] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((n = (0, X.jsx)(`div`, {
          className: `max-w-sm text-xs text-tertiary`,
          children: (0, X.jsx)(p, {
            id: `appgenSettings.database.error.description`,
            defaultMessage: `Try refreshing to load the latest data`,
            description: `Error description when Site database metadata cannot be loaded`,
          }),
        })),
        (t[2] = n))
      : (n = t[2]);
    let r;
    t[3] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((r = (0, X.jsx)(p, {
          id: `appgenSettings.database.retry`,
          defaultMessage: `Try again`,
          description: `Button label for retrying a Site database request`,
        })),
        (t[3] = r))
      : (r = t[3]);
    let a;
    t[4] !== i || t[5] !== s
      ? ((a = (0, X.jsx)(d, {
          color: `outline`,
          loading: i,
          size: `toolbar`,
          type: `button`,
          onClick: s,
          children: r,
        })),
        (t[4] = i),
        (t[5] = s),
        (t[6] = a))
      : (a = t[6]);
    let o;
    t[7] === c
      ? (o = t[8])
      : ((o =
          c == null
            ? null
            : (0, X.jsx)(d, {
                color: `outline`,
                size: `toolbar`,
                type: `button`,
                onClick: c,
                children: (0, X.jsx)(p, {
                  id: `appgenSettings.database.useDefaultBinding`,
                  defaultMessage: `Use default database`,
                  description: `Button label for returning to the default Site database`,
                }),
              })),
        (t[7] = c),
        (t[8] = o));
    let l;
    return (
      t[9] !== a || t[10] !== o
        ? ((l = (0, X.jsx)(K, {
            children: (0, X.jsxs)(`div`, {
              className: `flex flex-col items-center gap-3 text-center`,
              children: [
                e,
                n,
                (0, X.jsxs)(`div`, {
                  className: `flex items-center gap-2`,
                  children: [a, o],
                }),
              ],
            }),
          })),
          (t[9] = a),
          (t[10] = o),
          (t[11] = l))
        : (l = t[11]),
      l
    );
  }
  if (o.bindings.length === 0) {
    let e;
    t[12] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, X.jsx)(`div`, {
          className: `text-sm font-medium text-default`,
          children: (0, X.jsx)(p, {
            id: `appgenSettings.database.noBinding.title`,
            defaultMessage: `No database connected`,
            description: `Empty state title when the live Site has no database`,
          }),
        })),
        (t[12] = e))
      : (e = t[12]);
    let n;
    return (
      t[13] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((n = (0, X.jsx)(K, {
            children: (0, X.jsxs)(`div`, {
              className: `flex max-w-md flex-col items-center gap-1.5 text-center`,
              children: [
                e,
                (0, X.jsx)(`div`, {
                  className: `text-xs text-tertiary`,
                  children: (0, X.jsx)(p, {
                    id: `appgenSettings.database.noBinding.description`,
                    defaultMessage: `This site doesn't have a database yet`,
                    description: `Empty state description when the live Site has no database`,
                  }),
                }),
              ],
            }),
          })),
          (t[13] = n))
        : (n = t[13]),
      n
    );
  }
  let l;
  return (
    t[14] === n
      ? (l = t[15])
      : ((l = (0, X.jsx)(X.Fragment, { children: n })),
        (t[14] = n),
        (t[15] = l)),
    l
  );
}
function oe(e) {
  let t = (0, J.c)(16),
    {
      children: n,
      overview: r,
      selectedBindingName: i,
      selectedTable: a,
      onBindingChange: o,
      onTableChange: c,
    } = e,
    l = b(),
    u;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = (0, X.jsx)(`span`, {
        className: `text-xs font-medium text-default`,
        children: (0, X.jsx)(p, {
          id: `appgenSettings.database.connected`,
          defaultMessage: `Connected`,
          description: `Status label for a connected Site database`,
        }),
      })),
      (t[0] = u))
    : (u = t[0]);
  let d;
  t[1] !== l || t[2] !== o || t[3] !== r.bindings || t[4] !== i
    ? ((d =
        r.bindings.length > 1
          ? (0, X.jsxs)(`div`, {
              className: `flex max-w-full min-w-0 items-center gap-2 text-xs text-tertiary`,
              children: [
                (0, X.jsx)(`span`, {
                  className: `shrink-0`,
                  children: (0, X.jsx)(p, {
                    id: `appgenSettings.database.binding`,
                    defaultMessage: `Database`,
                    description: `Label for selecting a Site database`,
                  }),
                }),
                (0, X.jsx)(A, {
                  align: `end`,
                  contentWidth: `menuBounded`,
                  triggerButton: (0, X.jsx)(F, {
                    "aria-label": l.formatMessage({
                      id: `appgenSettings.database.binding.ariaLabel`,
                      defaultMessage: `Select database`,
                      description: `Accessible label for selecting a Site database`,
                    }),
                    className: `min-w-0`,
                    contentClassName: `truncate`,
                    children: (0, X.jsx)(`span`, {
                      className: `truncate font-mono`,
                      children: i,
                    }),
                  }),
                  children: r.bindings.map((e) =>
                    (0, X.jsx)(
                      T.Item,
                      {
                        rightIconAsset: e === i ? f : void 0,
                        onSelect: () => o(e),
                        children: e,
                      },
                      e,
                    ),
                  ),
                }),
              ],
            })
          : null),
      (t[1] = l),
      (t[2] = o),
      (t[3] = r.bindings),
      (t[4] = i),
      (t[5] = d))
    : (d = t[5]);
  let m;
  t[6] === d
    ? (m = t[7])
    : ((m = (0, X.jsxs)(`div`, {
        className: `flex min-h-11 flex-wrap items-center justify-between gap-2 border-b border-default px-3 py-2`,
        children: [u, d],
      })),
      (t[6] = d),
      (t[7] = m));
  let h;
  t[8] !== n || t[9] !== c || t[10] !== r.tables || t[11] !== a
    ? ((h =
        r.tables.length === 0
          ? (0, X.jsx)(K, {
              children: (0, X.jsxs)(`div`, {
                className: `flex flex-col items-center gap-1.5 text-center`,
                children: [
                  (0, X.jsx)(`div`, {
                    className: `text-sm font-medium text-default`,
                    children: (0, X.jsx)(p, {
                      id: `appgenSettings.database.noTables.title`,
                      defaultMessage: `Database connected`,
                      description: `Empty state title when a Site database has no data`,
                    }),
                  }),
                  (0, X.jsx)(`div`, {
                    className: `text-xs text-tertiary`,
                    children: (0, X.jsx)(p, {
                      id: `appgenSettings.database.noTables.description`,
                      defaultMessage: `No data is available yet`,
                      description: `Empty state description when a Site database has no data`,
                    }),
                  }),
                ],
              }),
            })
          : (0, X.jsxs)(`div`, {
              className: `flex min-h-72 min-w-0 max-sm:flex-col`,
              children: [
                (0, X.jsxs)(`div`, {
                  className: `flex w-44 min-w-0 shrink-0 flex-col border-r border-default max-sm:max-h-40 max-sm:w-full max-sm:border-r-0 max-sm:border-b`,
                  children: [
                    (0, X.jsx)(`div`, {
                      className: `px-3 pt-3 pb-1 text-xs font-medium tracking-wide text-tertiary uppercase`,
                      children: (0, X.jsx)(p, {
                        id: `appgenSettings.database.tables`,
                        defaultMessage: `Tables`,
                        description: `Heading above the list of Site database tables`,
                      }),
                    }),
                    (0, X.jsx)(`div`, {
                      className: `flex min-h-0 flex-1 flex-col gap-0.5 overflow-y-auto p-1.5`,
                      children: r.tables.map((e) => {
                        let t = e === a;
                        return (0, X.jsx)(
                          `button`,
                          {
                            "aria-pressed": t,
                            className: s(
                              `cursor-interaction flex min-w-0 items-center justify-between gap-2 rounded-md px-2 py-1.5 text-start text-xs hover:bg-primary-ghost-hover`,
                              t
                                ? `bg-primary-ghost-hover text-default`
                                : `text-secondary`,
                            ),
                            type: `button`,
                            onClick: () => c(e),
                            children: (0, X.jsx)(`span`, {
                              className: `truncate font-mono`,
                              children: e,
                            }),
                          },
                          e,
                        );
                      }),
                    }),
                  ],
                }),
                (0, X.jsx)(`div`, {
                  className: `flex min-w-0 flex-1 flex-col`,
                  children: n,
                }),
              ],
            })),
      (t[8] = n),
      (t[9] = c),
      (t[10] = r.tables),
      (t[11] = a),
      (t[12] = h))
    : (h = t[12]);
  let g;
  return (
    t[13] !== m || t[14] !== h
      ? ((g = (0, X.jsxs)(`div`, {
          className: `flex min-w-0 flex-col`,
          children: [m, h],
        })),
        (t[13] = m),
        (t[14] = h),
        (t[15] = g))
      : (g = t[15]),
    g
  );
}
function se(e) {
  let t = (0, J.c)(22),
    {
      canGoPrevious: r,
      isError: a,
      isFetching: o,
      isLoading: s,
      isPlaceholderData: c,
      rows: u,
      selectedTable: f,
      onNext: m,
      onPrevious: h,
      onRetry: g,
    } = e,
    _;
  t[0] === f
    ? (_ = t[1])
    : ((_ = (0, X.jsx)(`span`, {
        className: `truncate font-mono text-xs font-medium text-default`,
        children: f,
      })),
      (t[0] = f),
      (t[1] = _));
  let v;
  t[2] !== o || t[3] !== c || t[4] !== u
    ? ((v =
        o && u != null
          ? (0, X.jsxs)(`span`, {
              "aria-live": `polite`,
              className: `flex shrink-0 items-center gap-1.5 text-xs text-tertiary`,
              role: `status`,
              children: [
                (0, X.jsx)(i, { className: `icon-2xs` }),
                c
                  ? (0, X.jsx)(p, {
                      id: `appgenSettings.database.rows.pageLoading`,
                      defaultMessage: `Loading page…`,
                      description: `Loading status while the next Site database table page is being fetched`,
                    })
                  : (0, X.jsx)(p, {
                      id: `appgenSettings.database.rows.refreshing`,
                      defaultMessage: `Refreshing data…`,
                      description: `Loading status while Site database data is being refreshed`,
                    }),
              ],
            })
          : null),
      (t[2] = o),
      (t[3] = c),
      (t[4] = u),
      (t[5] = v))
    : (v = t[5]);
  let y;
  t[6] !== _ || t[7] !== v
    ? ((y = (0, X.jsxs)(`div`, {
        className: `flex min-h-11 items-center justify-between gap-2 border-b border-default px-3 py-2`,
        children: [_, v],
      })),
      (t[6] = _),
      (t[7] = v),
      (t[8] = y))
    : (y = t[8]);
  let b;
  t[9] !== r ||
  t[10] !== a ||
  t[11] !== o ||
  t[12] !== s ||
  t[13] !== c ||
  t[14] !== m ||
  t[15] !== h ||
  t[16] !== g ||
  t[17] !== u
    ? ((b = s
        ? (0, X.jsx)(ie, {
            children: (0, X.jsx)(p, {
              id: `appgenSettings.database.rows.loading`,
              defaultMessage: `Loading data…`,
              description: `Loading status while Site database data is being loaded`,
            }),
          })
        : a || u == null
          ? (0, X.jsx)(K, {
              children: (0, X.jsxs)(`div`, {
                className: `flex flex-col items-center gap-3 text-center`,
                children: [
                  (0, X.jsx)(`div`, {
                    className: `text-sm text-secondary`,
                    children: (0, X.jsx)(p, {
                      id: `appgenSettings.database.rows.error`,
                      defaultMessage: `Unable to load data`,
                      description: `Error message when Site database data cannot be loaded`,
                    }),
                  }),
                  (0, X.jsxs)(`div`, {
                    className: `flex items-center gap-2`,
                    children: [
                      r
                        ? (0, X.jsxs)(d, {
                            color: `outline`,
                            size: `toolbar`,
                            type: `button`,
                            onClick: h,
                            children: [
                              (0, X.jsx)(l, { asset: k }),
                              (0, X.jsx)(p, {
                                id: `appgenSettings.database.pagination.previous`,
                                defaultMessage: `Previous page`,
                                description: `Label for the previous Site database rows page`,
                              }),
                            ],
                          })
                        : null,
                      (0, X.jsx)(d, {
                        color: `outline`,
                        loading: o,
                        size: `toolbar`,
                        type: `button`,
                        onClick: g,
                        children: (0, X.jsx)(p, {
                          id: `appgenSettings.database.retry`,
                          defaultMessage: `Try again`,
                          description: `Button label for retrying a Site database request`,
                        }),
                      }),
                    ],
                  }),
                ],
              }),
            })
          : (0, X.jsxs)(X.Fragment, {
              children: [
                u.rows.length === 0
                  ? (0, X.jsx)(K, {
                      children: (0, X.jsx)(`div`, {
                        className: `text-sm text-tertiary`,
                        children:
                          u.offset === 0
                            ? (0, X.jsx)(p, {
                                id: `appgenSettings.database.rows.empty`,
                                defaultMessage: `This table is empty`,
                                description: `Empty state for a Site database table`,
                              })
                            : (0, X.jsx)(p, {
                                id: `appgenSettings.database.rows.emptyPage`,
                                defaultMessage: `This page is empty`,
                                description: `Empty state for a stale Site database page`,
                              }),
                      }),
                    })
                  : (0, X.jsx)(`div`, {
                      className: `min-h-0 flex-1 overflow-auto`,
                      children: (0, X.jsxs)(`table`, {
                        className: `w-full min-w-max border-collapse text-start text-xs`,
                        children: [
                          (0, X.jsx)(`thead`, {
                            className: `sticky top-0 z-10 bg-primary-soft-alpha`,
                            children: (0, X.jsx)(`tr`, {
                              children: u.columns.map(W),
                            }),
                          }),
                          (0, X.jsx)(`tbody`, {
                            children: u.rows.map((e, t) =>
                              (0, X.jsx)(
                                `tr`,
                                {
                                  className: `border-b border-border/70 last:border-b-0`,
                                  children: u.columns.map((t) =>
                                    (0, X.jsx)(
                                      `td`,
                                      {
                                        className: `max-w-80 px-3 py-2 align-top font-mono break-all whitespace-pre-wrap text-secondary`,
                                        children: (0, X.jsx)(q, {
                                          value: e[t],
                                        }),
                                      },
                                      t,
                                    ),
                                  ),
                                },
                                u.offset + t,
                              ),
                            ),
                          }),
                        ],
                      }),
                    }),
                u.rows.length > 0 || u.offset > 0
                  ? (0, X.jsx)(G, {
                      canGoPrevious: r,
                      isPlaceholderData: c,
                      rows: u,
                      onNext: () => m(n(u)),
                      onPrevious: h,
                    })
                  : null,
              ],
            })),
      (t[9] = r),
      (t[10] = a),
      (t[11] = o),
      (t[12] = s),
      (t[13] = c),
      (t[14] = m),
      (t[15] = h),
      (t[16] = g),
      (t[17] = u),
      (t[18] = b))
    : (b = t[18]);
  let x;
  return (
    t[19] !== y || t[20] !== b
      ? ((x = (0, X.jsxs)(X.Fragment, { children: [y, b] })),
        (t[19] = y),
        (t[20] = b),
        (t[21] = x))
      : (x = t[21]),
    x
  );
}
function W(e) {
  return (0, X.jsx)(
    `th`,
    {
      className: `border-b border-default px-3 py-2 text-start font-mono font-medium text-secondary`,
      scope: `col`,
      children: e,
    },
    e,
  );
}
function G(e) {
  let t = (0, J.c)(23),
    {
      canGoPrevious: n,
      isPlaceholderData: r,
      rows: i,
      onNext: a,
      onPrevious: o,
    } = e,
    s = b(),
    c;
  t[0] !== i.offset || t[1] !== i.rows.length
    ? ((c =
        i.rows.length > 0
          ? (0, X.jsx)(`span`, {
              className: `text-xs text-tertiary tabular-nums`,
              children: (0, X.jsx)(p, {
                id: `appgenSettings.database.pagination.summary`,
                defaultMessage: `Showing {start}–{end}`,
                description: `Pagination summary for Site database data`,
                values: { start: i.offset + 1, end: i.offset + i.rows.length },
              }),
            })
          : null),
      (t[0] = i.offset),
      (t[1] = i.rows.length),
      (t[2] = c))
    : (c = t[2]);
  let u;
  t[3] === s
    ? (u = t[4])
    : ((u = s.formatMessage({
        id: `appgenSettings.database.pagination.previous`,
        defaultMessage: `Previous page`,
        description: `Label for the previous Site database rows page`,
      })),
      (t[3] = s),
      (t[4] = u));
  let f = !n || r,
    m;
  t[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((m = (0, X.jsx)(l, { asset: k })), (t[5] = m))
    : (m = t[5]);
  let h;
  t[6] !== o || t[7] !== u || t[8] !== f
    ? ((h = (0, X.jsx)(d, {
        "aria-label": u,
        color: `ghost`,
        disabled: f,
        size: `icon`,
        type: `button`,
        uniform: !0,
        onClick: o,
        children: m,
      })),
      (t[6] = o),
      (t[7] = u),
      (t[8] = f),
      (t[9] = h))
    : (h = t[9]);
  let g;
  t[10] === s
    ? (g = t[11])
    : ((g = s.formatMessage({
        id: `appgenSettings.database.pagination.next`,
        defaultMessage: `Next page`,
        description: `Accessible label for the next Site database rows page`,
      })),
      (t[10] = s),
      (t[11] = g));
  let _ = r || !i.has_more || i.rows.length === 0,
    v;
  t[12] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((v = (0, X.jsx)(l, { className: `rotate-180`, asset: k })), (t[12] = v))
    : (v = t[12]);
  let y;
  t[13] !== a || t[14] !== g || t[15] !== _
    ? ((y = (0, X.jsx)(d, {
        "aria-label": g,
        color: `ghost`,
        disabled: _,
        size: `icon`,
        type: `button`,
        uniform: !0,
        onClick: a,
        children: v,
      })),
      (t[13] = a),
      (t[14] = g),
      (t[15] = _),
      (t[16] = y))
    : (y = t[16]);
  let x;
  t[17] !== h || t[18] !== y
    ? ((x = (0, X.jsxs)(`div`, {
        className: `ms-auto flex items-center gap-1`,
        children: [h, y],
      })),
      (t[17] = h),
      (t[18] = y),
      (t[19] = x))
    : (x = t[19]);
  let S;
  return (
    t[20] !== c || t[21] !== x
      ? ((S = (0, X.jsxs)(`div`, {
          className: `flex min-h-11 flex-wrap items-center justify-between gap-2 border-t border-default px-3 py-2`,
          children: [c, x],
        })),
        (t[20] = c),
        (t[21] = x),
        (t[22] = S))
      : (S = t[22]),
    S
  );
}
function K(e) {
  let t = (0, J.c)(2),
    { children: n } = e,
    r;
  return (
    t[0] === n
      ? (r = t[1])
      : ((r = (0, X.jsx)(`div`, {
          className: `flex min-h-40 flex-1 items-center justify-center px-4 py-8`,
          children: n,
        })),
        (t[0] = n),
        (t[1] = r)),
    r
  );
}
function q(e) {
  let t = (0, J.c)(9),
    { value: n } = e;
  if (n == null) {
    let e;
    return (
      t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, X.jsx)(`span`, {
            className: `text-tertiary italic`,
            children: (0, X.jsx)(p, {
              id: `appgenSettings.database.cell.null`,
              defaultMessage: `No value`,
              description: `Displayed value for a null Site database cell`,
            }),
          })),
          (t[0] = e))
        : (e = t[0]),
      e
    );
  }
  if (typeof n == `string`) {
    let e;
    return (
      t[1] === n
        ? (e = t[2])
        : ((e = (0, X.jsx)(X.Fragment, { children: n })),
          (t[1] = n),
          (t[2] = e)),
      e
    );
  }
  if (typeof n == `number` || typeof n == `boolean`) {
    let e = String(n),
      r;
    return (
      t[3] === e
        ? (r = t[4])
        : ((r = (0, X.jsx)(X.Fragment, { children: e })),
          (t[3] = e),
          (t[4] = r)),
      r
    );
  }
  let r;
  t[5] === n
    ? (r = t[6])
    : ((r = JSON.stringify(n) ?? ``), (t[5] = n), (t[6] = r));
  let i;
  return (
    t[7] === r
      ? (i = t[8])
      : ((i = (0, X.jsx)(X.Fragment, { children: r })), (t[7] = r), (t[8] = i)),
    i
  );
}
var J, Y, X;
function Z() {
  return (Z = e(() => {
    ((J = N()),
      O(),
      m(),
      S(),
      (Y = E()),
      g(),
      _(),
      j(),
      y(),
      c(),
      I(),
      te(),
      r(),
      P(),
      R(),
      L(),
      (X = D()));
  }))();
}
function Q(e) {
  let t = (0, ce.c)(13),
    { navigation: n } = e,
    r = M(),
    i = n?.projectId ?? r.projectId,
    o = C(`1912312436`),
    s = a(`1912312436`);
  if (i == null) {
    let e;
    return (
      t[0] === n
        ? (e = t[1])
        : ((e = (0, $.jsx)(z, { navigation: n, to: `/sites` })),
          (t[0] = n),
          (t[1] = e)),
      e
    );
  }
  if (!s && !o) {
    let e;
    t[2] === i ? (e = t[3]) : ((e = v(i)), (t[2] = i), (t[3] = e));
    let r;
    return (
      t[4] !== n || t[5] !== e
        ? ((r = (0, $.jsx)(z, { navigation: n, to: e })),
          (t[4] = n),
          (t[5] = e),
          (t[6] = r))
        : (r = t[6]),
      r
    );
  }
  let c;
  t[7] === i
    ? (c = t[8])
    : ((c = () => (0, $.jsx)(U, { projectId: i })), (t[7] = i), (t[8] = c));
  let l;
  return (
    t[9] !== n || t[10] !== i || t[11] !== c
      ? ((l = (0, $.jsx)(V, {
          navigation: n,
          projectId: i,
          selectedTab: `database`,
          children: c,
        })),
        (t[9] = n),
        (t[10] = i),
        (t[11] = c),
        (t[12] = l))
      : (l = t[12]),
    l
  );
}
var ce, $;
function le() {
  return (le = e(() => {
    ((ce = N()), w(), o(), Z(), u(), B(), H(), ($ = D()));
  }))();
}
le();
export { Q as AppgenDatabasePage };
//# sourceMappingURL=appgen-database-page-931e1eb054cc.js.map
