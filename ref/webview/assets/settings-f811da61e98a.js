const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./secret-dialog-f352810f69a4.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./targets-222c5a7fe1bd.js",
      "./entry-type-c1423ee879ed.js",
      "./settings-configs-de5c2f55e472.js",
      "./validation-message-dabbd316d1ac.js",
      "./import-dialog-42ce6019304a.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $k as t,
  $un as n,
  Ey as r,
  Fy as i,
  GJt as a,
  Gjt as o,
  JJt as s,
  KJt as c,
  ME as l,
  Nin as u,
  Ny as d,
  Oin as f,
  PE as p,
  Qun as m,
  TE as h,
  Ty as ee,
  UPt as g,
  Wjt as te,
  Y5t as _,
  YPt as ne,
  cfn as re,
  dkt as v,
  eA as ie,
  eln as y,
  f7t as b,
  i7t as ae,
  ikt as oe,
  lkt as se,
  m7t as ce,
  mkt as x,
  n7t as le,
  qJt as S,
  qKt as C,
  sfn as w,
  wE as ue,
  y7t as T,
} from "./app-shared-122c56612a72.js";
import {
  $d as de,
  dK as E,
  ef as fe,
  fK as D,
  pK as pe,
} from "./app-initial-69cd8dbddec5.js";
import { n as O, t as me } from "./settings-loading-row-6008cab4f8c4.js";
import { n as k, t as he } from "./entry-type-c1423ee879ed.js";
import { n as A, t as j } from "./settings-configs-de5c2f55e472.js";
import {
  a as ge,
  c as M,
  n as _e,
  o as N,
  s as ve,
  t as ye,
} from "./toolbar-ac2378802a7c.js";
function be(e) {
  let t = (0, F.c)(4),
    { target: n } = e;
  if (n == null) {
    let e;
    return (
      t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, I.jsx)(u, {
            id: `personalVault.legacy`,
            defaultMessage: `Recreate this legacy secret to choose its key and environments`,
            description: `Legacy personal secrets have no binding and must be deleted and recreated`,
          })),
          (t[0] = e))
        : (e = t[0]),
      e
    );
  }
  if (n.type === `all_environment_configs`) {
    let e;
    return (
      t[1] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, I.jsx)(u, {
            id: `personalVault.allTargets`,
            defaultMessage: `All environment configurations`,
            description: `A personal secret applies to all cloud environment configurations`,
          })),
          (t[1] = e))
        : (e = t[1]),
      e
    );
  }
  let r;
  return (
    t[2] === n.ids
      ? (r = t[3])
      : ((r = (0, I.jsx)(P, { ids: n.ids })), (t[2] = n.ids), (t[3] = r)),
    r
  );
}
function P(e) {
  let t = (0, F.c)(12),
    { ids: n } = e,
    { data: r, isPending: i, isFetching: a, isError: o } = T(A),
    s = a || (i && !o),
    c;
  if (t[0] !== r || t[1] !== n || t[2] !== s) {
    let e;
    (t[4] !== r || t[5] !== s
      ? ((e = (e) => ({
          id: e,
          name:
            r?.find((t) => t.id === e)?.name ??
            (s
              ? (0, I.jsx)(u, {
                  id: `personalVault.targetLoading`,
                  defaultMessage: `Loading environment…`,
                  description: `Placeholder for a personal secret's assigned environment while the environment catalog is loading`,
                })
              : (0, I.jsx)(u, {
                  id: `personalVault.targetUnavailable`,
                  defaultMessage: `Unavailable environment`,
                  description: `Placeholder when a personal secret's assigned environment cannot be found or loaded; it may be inaccessible or deleted`,
                })),
        })),
        (t[4] = r),
        (t[5] = s),
        (t[6] = e))
      : (e = t[6]),
      (c = n.map(e)),
      (t[0] = r),
      (t[1] = n),
      (t[2] = s),
      (t[3] = c));
  } else c = t[3];
  let l = n.length - 1,
    d;
  t[7] === l
    ? (d = t[8])
    : ((d = (0, I.jsx)(u, {
        id: `personalVault.moreEnvironments`,
        defaultMessage: `+{count, plural, one {# more environment} other {# more environments}}`,
        description: `Number of additional environments assigned to a personal secret; hover or focus to see the full list`,
        values: { count: l },
      })),
      (t[7] = l),
      (t[8] = d));
  let f;
  return (
    t[9] !== c || t[10] !== d
      ? ((f = (0, I.jsx)(ge, { items: c, moreLabel: d })),
        (t[9] = c),
        (t[10] = d),
        (t[11] = f))
      : (f = t[11]),
    f
  );
}
var F, I;
function L() {
  return (L = e(() => {
    ((F = w()), b(), f(), N(), j(), (I = y()));
  }))();
}
function R() {
  let e = (0, U.c)(4),
    t = T(oe),
    n = T(se),
    { authLoading: r } = T(v),
    i = `${t}:${n}:${r}`,
    a = r ? null : t,
    o = r ? null : n,
    s;
  return (
    e[0] !== i || e[1] !== a || e[2] !== o
      ? ((s = (0, G.jsx)(z, { accountId: a, userId: o }, i)),
        (e[0] = i),
        (e[1] = a),
        (e[2] = o),
        (e[3] = s))
      : (s = e[3]),
    s
  );
}
function z(e) {
  let t = (0, U.c)(6),
    { accountId: n, userId: r } = e,
    i = le(),
    a;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = []), (t[0] = a))
    : (a = t[0]);
  let [o, s] = (0, W.useState)(a),
    c;
  return (
    t[1] !== n || t[2] !== i.key || t[3] !== o || t[4] !== r
      ? ((c = (0, G.jsx)(
          B,
          {
            accountId: n,
            userId: r,
            recentEntries: o,
            onRecentEntriesChange: s,
          },
          i.key,
        )),
        (t[1] = n),
        (t[2] = i.key),
        (t[3] = o),
        (t[4] = r),
        (t[5] = c))
      : (c = t[5]),
    c
  );
}
function B(e) {
  let n = (0, U.c)(74),
    { accountId: r, userId: i, recentEntries: o, onRecentEntriesChange: c } = e,
    f = ce(a),
    p = le(),
    m = ae(),
    h = t?.environmentConfigs,
    [g, te] = (0, W.useState)(`all`),
    [_, re] = (0, W.useState)(!1),
    [v, ie] = (0, W.useState)(``),
    y;
  n[0] === p.search
    ? (y = n[1])
    : ((y = () => {
        let e = new URLSearchParams(p.search),
          t = pe.safeParse({ type: e.get(`type`), name: e.get(`name`) });
        return h != null && t.success
          ? {
              secret: null,
              namespace:
                t.data.type === `env-var` ? `not_sensitive` : `sensitive`,
              deleting: !1,
              initialName: t.data.name,
            }
          : null;
      }),
      (n[0] = p.search),
      (n[1] = y));
  let [b, x] = (0, W.useState)(y),
    S;
  n[2] !== r || n[3] !== f || n[4] !== i
    ? ((S = async function (e, t) {
        let n = {
          secret: e,
          namespace: t,
          deleting: !1,
          loadingValue: t === `not_sensitive`,
        };
        if (
          (x(n), t !== `not_sensitive` || h == null || r == null || i == null)
        )
          return;
        let a = await h
          .readPersonalEnvironmentVariable({
            accountId: r,
            userId: i,
            id: e.id,
          })
          .catch(we);
        f.get(oe) === r &&
          f.get(se) === i &&
          x((e) =>
            e === n
              ? {
                  ...n,
                  loadingValue: !1,
                  savedValue: a?.ok ? a.data.value : void 0,
                  valueReadFailed: !a?.ok,
                }
              : e,
          );
      }),
      (n[2] = r),
      (n[3] = f),
      (n[4] = i),
      (n[5] = S))
    : (S = n[5]);
  let C = S,
    w;
  n[6] !== r || n[7] !== i
    ? ((w = Te(r, i, `not_sensitive`)), (n[6] = r), (n[7] = i), (n[8] = w))
    : (w = n[8]);
  let {
      data: ue,
      isPending: T,
      isError: E,
      isFetching: fe,
      hasNextPage: D,
      fetchNextPage: O,
      refetch: k,
    } = s(w),
    A;
  n[9] !== r || n[10] !== i
    ? ((A = Te(r, i, `sensitive`)), (n[9] = r), (n[10] = i), (n[11] = A))
    : (A = n[11]);
  let {
      data: j,
      isPending: ge,
      isError: M,
      isFetching: _e,
      hasNextPage: N,
      fetchNextPage: P,
      refetch: F,
    } = s(A),
    I = g !== `sensitive`,
    L = g !== `not_sensitive`,
    R = (I && T) || (L && ge),
    z = (I && E) || (L && M),
    B = (I && fe) || (L && _e),
    V = (I && D) || (L && N),
    H;
  if (
    n[12] !== o ||
    n[13] !== v ||
    n[14] !== j?.pages ||
    n[15] !== L ||
    n[16] !== I ||
    n[17] !== ue?.pages
  ) {
    let e = [
      ...(I ? (ue?.pages.flatMap(Ce) ?? []) : []),
      ...(L ? (j?.pages.flatMap(Se) ?? []) : []),
    ];
    ((H = [
      ...o
        .filter((e) => {
          let { namespace: t } = e;
          return t === `sensitive` ? L : I;
        })
        .map(
          (t) =>
            e.find(
              (e) => e.namespace === t.namespace && e.secret.id === t.secret.id,
            ) ?? t,
        ),
      ...e
        .filter((e) => {
          let { secret: t, namespace: n } = e;
          return !o.some((e) => e.namespace === n && e.secret.id === t.id);
        })
        .sort(xe),
    ].filter((e) => {
      let { secret: t } = e;
      return (t.env_var ?? t.name)
        .toLowerCase()
        .includes(v.trim().toLowerCase());
    })),
      (n[12] = o),
      (n[13] = v),
      (n[14] = j?.pages),
      (n[15] = L),
      (n[16] = I),
      (n[17] = ue?.pages),
      (n[18] = H));
  } else H = n[18];
  let K = H,
    Oe = o[0] == null ? void 0 : `${o[0].namespace}:${o[0].secret.id}`,
    ke = r != null && i != null,
    Ae = h == null || R || z,
    q,
    J;
  n[19] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((J = (e) => {
        (x(null), te(e));
      }),
      (q = () => {
        (x(null), re(!0));
      }),
      (n[19] = q),
      (n[20] = J))
    : ((q = n[19]), (J = n[20]));
  let Y;
  n[21] === g
    ? (Y = n[22])
    : ((Y =
        h == null
          ? void 0
          : () =>
              x({
                secret: null,
                namespace: g === `sensitive` ? `sensitive` : `not_sensitive`,
                deleting: !1,
              })),
      (n[21] = g),
      (n[22] = Y));
  let X;
  n[23] !== g || n[24] !== v || n[25] !== Y || n[26] !== ke || n[27] !== Ae
    ? ((X = (0, G.jsx)(ye, {
        signedIn: ke,
        filter: g,
        searchQuery: v,
        importDisabled: Ae,
        onSearchQueryChange: ie,
        onFilterChange: J,
        onImport: q,
        onAdd: Y,
      })),
      (n[23] = g),
      (n[24] = v),
      (n[25] = Y),
      (n[26] = ke),
      (n[27] = Ae),
      (n[28] = X))
    : (X = n[28]);
  let Z;
  n[29] !== r ||
  n[30] !== C ||
  n[31] !== K ||
  n[32] !== P ||
  n[33] !== O ||
  n[34] !== V ||
  n[35] !== z ||
  n[36] !== B ||
  n[37] !== R ||
  n[38] !== N ||
  n[39] !== D ||
  n[40] !== F ||
  n[41] !== k ||
  n[42] !== v ||
  n[43] !== M ||
  n[44] !== b ||
  n[45] !== L ||
  n[46] !== I ||
  n[47] !== i ||
  n[48] !== E
    ? ((Z =
        r == null || i == null
          ? (0, G.jsx)(de, {
              layout: `settings-row`,
              children: (0, G.jsx)(u, {
                id: `personalVault.signIn`,
                defaultMessage: `Sign in to manage your personal vault`,
                description: `Prompt shown when the current user identity is unavailable`,
              }),
            })
          : (0, G.jsxs)(ee, {
              children: [
                h != null && R
                  ? (0, G.jsx)(me, {
                      children: (0, G.jsx)(u, {
                        id: `personalVault.loading`,
                        defaultMessage: `Loading personal vault…`,
                        description: `Loading state for personal vault metadata`,
                      }),
                    })
                  : null,
                h == null || z
                  ? (0, G.jsx)(d, {
                      label: (0, G.jsx)(u, {
                        id: `personalVault.loadError`,
                        defaultMessage: `Couldn’t load all personal vault entries`,
                        description: `Some or all personal vault entries failed to load`,
                      }),
                      control: (0, G.jsx)(l, {
                        color: `secondary`,
                        size: `compact`,
                        disabled: h == null || B,
                        onClick: () => void Promise.all([k(), F()]),
                        children: (0, G.jsx)(u, {
                          id: `personalVault.retry`,
                          defaultMessage: `Retry`,
                          description: `Retry loading personal vault metadata`,
                        }),
                      }),
                    })
                  : null,
                K.length === 0 && !R && !z && !V
                  ? (0, G.jsx)(de, {
                      layout: `settings-row`,
                      children:
                        v.trim() === ``
                          ? (0, G.jsx)(u, {
                              id: `personalVault.emptyEntries`,
                              defaultMessage: `No entries yet`,
                              description: `There are no personal vault entries for the selected type filter`,
                            })
                          : (0, G.jsx)(u, {
                              id: `personalVault.noMatches`,
                              defaultMessage: `No matching entries`,
                              description: `No personal vault keys match the search and type filter`,
                            }),
                    })
                  : null,
                K.map((e) => {
                  let { secret: t, namespace: n } = e;
                  return (0, G.jsx)(
                    d,
                    {
                      label: (0, G.jsx)(`span`, {
                        className: `font-mono select-text`,
                        children: t.env_var ?? t.name,
                      }),
                      description: (0, G.jsxs)(`div`, {
                        className: `flex flex-col gap-0.5`,
                        children: [
                          (0, G.jsx)(`span`, {
                            children: (0, G.jsx)(he, { namespace: n }),
                          }),
                          (0, G.jsx)(be, { target: t.target }),
                        ],
                      }),
                      control: (0, G.jsxs)(`div`, {
                        className: `flex min-w-0 flex-wrap items-center gap-2`,
                        children: [
                          (0, G.jsx)(l, {
                            color: `secondary`,
                            size: `compact`,
                            disabled:
                              (n === `sensitive` ? M : E) ||
                              t.env_var == null ||
                              t.target == null,
                            loading: b?.secret === t && b.loadingValue,
                            onClick: () => void C(t, n),
                            children: (0, G.jsx)(u, {
                              id: `personalVault.edit`,
                              defaultMessage: `Edit`,
                              description: `Edit a personal secret key, value, or configuration targets`,
                            }),
                          }),
                          (0, G.jsx)(l, {
                            color: `danger`,
                            size: `compact`,
                            disabled: n === `sensitive` ? M : E,
                            onClick: () =>
                              x({ secret: t, namespace: n, deleting: !0 }),
                            children: (0, G.jsx)(u, {
                              id: `personalVault.delete`,
                              defaultMessage: `Delete`,
                              description: `Delete a personal secret`,
                            }),
                          }),
                        ],
                      }),
                    },
                    `${n}:${t.id}`,
                  );
                }),
                V
                  ? (0, G.jsx)(de, {
                      layout: `settings-row`,
                      children: (0, G.jsx)(l, {
                        color: `secondary`,
                        size: `compact`,
                        loading: B,
                        onClick: () =>
                          void Promise.all([
                            ...(I && D ? [O()] : []),
                            ...(L && N ? [P()] : []),
                          ]),
                        children: (0, G.jsx)(u, {
                          id: `personalVault.loadMoreEntries`,
                          defaultMessage: `Load more`,
                          description: `Load more personal vault entries matching the selected type filter`,
                        }),
                      }),
                    })
                  : null,
              ],
            })),
      (n[29] = r),
      (n[30] = C),
      (n[31] = K),
      (n[32] = P),
      (n[33] = O),
      (n[34] = V),
      (n[35] = z),
      (n[36] = B),
      (n[37] = R),
      (n[38] = N),
      (n[39] = D),
      (n[40] = F),
      (n[41] = k),
      (n[42] = v),
      (n[43] = M),
      (n[44] = b),
      (n[45] = L),
      (n[46] = I),
      (n[47] = i),
      (n[48] = E),
      (n[49] = Z))
    : (Z = n[49]);
  let Q;
  n[50] !== r ||
  n[51] !== p ||
  n[52] !== m ||
  n[53] !== c ||
  n[54] !== o ||
  n[55] !== F ||
  n[56] !== k ||
  n[57] !== f ||
  n[58] !== b ||
  n[59] !== i
    ? ((Q =
        b != null && !b.loadingValue && r != null && i != null
          ? (0, G.jsx)(
              Ee,
              {
                initialValue: b.savedValue,
                valueReadFailed: b.valueReadFailed,
                accountId: r,
                userId: i,
                initialNamespace: b.namespace,
                initialName: b.initialName,
                secret: b.secret,
                deleting: b.deleting,
                onClose: (e, t) => {
                  if (t != null) {
                    let n = o.filter(
                      (n) => n.namespace !== e || n.secret.id !== t.id,
                    );
                    b.deleting
                      ? c(n)
                      : b.secret == null
                        ? (c([{ secret: t, namespace: e }, ...n]),
                          ie(``),
                          te(`all`),
                          f.get(ne).success(
                            (0, G.jsx)(u, {
                              id: `personalVault.entryAdded`,
                              defaultMessage: `Added to personal vault`,
                              description: `Confirmation after successfully adding an environment variable or network secret to the personal vault`,
                            }),
                          ))
                        : c(
                            o.map((n) =>
                              n.namespace === e && n.secret.id === t.id
                                ? { secret: t, namespace: e }
                                : n,
                            ),
                          );
                  }
                  x(null);
                  let n = new URLSearchParams(p.search);
                  ((n.has(`type`) || n.has(`name`)) &&
                    (n.delete(`type`),
                    n.delete(`name`),
                    m(
                      { ...p, search: n.toString() },
                      { replace: !0, state: p.state },
                    )),
                    e === `sensitive` ? F() : k());
                },
              },
              `${b.secret?.id}:${b.namespace}:${b.deleting}`,
            )
          : null),
      (n[50] = r),
      (n[51] = p),
      (n[52] = m),
      (n[53] = c),
      (n[54] = o),
      (n[55] = F),
      (n[56] = k),
      (n[57] = f),
      (n[58] = b),
      (n[59] = i),
      (n[60] = Q))
    : (Q = n[60]);
  let $;
  n[61] !== r ||
  n[62] !== g ||
  n[63] !== _ ||
  n[64] !== F ||
  n[65] !== k ||
  n[66] !== i
    ? (($ =
        _ && r != null && i != null
          ? (0, G.jsx)(De, {
              accountId: r,
              userId: i,
              initialNamespace:
                g === `sensitive` ? `sensitive` : `not_sensitive`,
              onClose: (e) => {
                (re(!1), e === `sensitive` ? F() : k());
              },
            })
          : null),
      (n[61] = r),
      (n[62] = g),
      (n[63] = _),
      (n[64] = F),
      (n[65] = k),
      (n[66] = i),
      (n[67] = $))
    : ($ = n[67]);
  let je;
  return (
    n[68] !== X || n[69] !== Z || n[70] !== Q || n[71] !== $ || n[72] !== Oe
      ? ((je = (0, G.jsxs)(ve, {
          selectedTab: `personal-vault`,
          scrollResetKey: Oe,
          stickyControls: X,
          children: [Z, Q, $],
        })),
        (n[68] = X),
        (n[69] = Z),
        (n[70] = Q),
        (n[71] = $),
        (n[72] = Oe),
        (n[73] = je))
      : (je = n[73]),
    je
  );
}
function xe(e, t) {
  return (e.secret.env_var ?? e.secret.name).localeCompare(
    t.secret.env_var ?? t.secret.name,
  );
}
function Se(e) {
  return e.secrets.map(V);
}
function V(e) {
  return { secret: e, namespace: `sensitive` };
}
function Ce(e) {
  return e.secrets.map(H);
}
function H(e) {
  return { secret: e, namespace: `not_sensitive` };
}
function we() {
  return null;
}
function Te(e, n, r) {
  let i = t?.environmentConfigs;
  return {
    queryKey: [`personal-vault`, e, n, r],
    enabled: i != null && e != null && n != null,
    staleTime: te.FIVE_SECONDS,
    retry: !1,
    initialPageParam: void 0,
    getNextPageParam: (e) => e.next_cursor ?? void 0,
    queryFn: async ({ pageParam: t }) => {
      try {
        var a = C();
        if (i == null || e == null || n == null)
          throw Error(`Personal vault is unavailable`);
        let o = a.u(
          await i.requestPersonalSecrets({
            accountId: e,
            userId: n,
            method: `GET`,
            namespace: r,
            cursor: t,
          }),
        );
        if (!o.ok) throw Error(`Personal vault could not be loaded`);
        return D.parse(o.data);
      } catch (e) {
        a.e = e;
      } finally {
        a.d();
      }
    },
  };
}
var U, W, G, Ee, De;
function K() {
  return (K = e(() => {
    ((U = w()),
      S(),
      b(),
      E(),
      (W = re()),
      f(),
      _(),
      x(),
      p(),
      fe(),
      ue(),
      g(),
      ie(),
      c(),
      O(),
      i(),
      r(),
      o(),
      M(),
      k(),
      L(),
      _e(),
      (G = y()),
      n(),
      (Ee = h(
        async () =>
          (
            await m(
              async () => {
                let { PersonalSecretDialog: e } = await import(
                  `./secret-dialog-f352810f69a4.js`
                );
                return { PersonalSecretDialog: e };
              },
              __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]),
              import.meta.url,
            )
          ).PersonalSecretDialog,
      )),
      (De = h(
        async () =>
          (
            await m(
              async () => {
                let { PersonalSecretImportDialog: e } = await import(
                  `./import-dialog-42ce6019304a.js`
                );
                return { PersonalSecretImportDialog: e };
              },
              __vite__mapDeps([10, 1, 2, 3, 4, 5, 6, 7, 8]),
              import.meta.url,
            )
          ).PersonalSecretImportDialog,
      )));
  }))();
}
K();
export { R as PersonalVaultSettings };
//# sourceMappingURL=settings-f811da61e98a.js.map
