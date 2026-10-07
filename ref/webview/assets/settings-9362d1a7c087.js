import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ay as t,
  Bvt as n,
  Ey as r,
  F as i,
  FE as a,
  FG as o,
  Fy as s,
  GS as c,
  Gvt as l,
  Hdn as u,
  I as d,
  IE as f,
  JJt as p,
  KS as m,
  Kdn as h,
  LE as ee,
  Ldn as g,
  ME as te,
  Ndn as _,
  Nin as v,
  Ny as y,
  Oin as b,
  PE as x,
  PG as S,
  QJt as C,
  RE as w,
  Rdn as T,
  Rin as E,
  Sdn as D,
  Sin as O,
  Ty as ne,
  US as k,
  WS as re,
  YS as A,
  ZJt as j,
  ZS as M,
  Zft as N,
  cfn as P,
  cft as F,
  d6 as ie,
  eC as I,
  eln as L,
  f7t as R,
  iYt as z,
  ntt as ae,
  qJt as B,
  sfn as V,
  tC as H,
  udn as U,
  vtt as W,
  y7t as G,
} from "./app-shared-122c56612a72.js";
import {
  XD as oe,
  XS as se,
  YD as K,
  ZS as q,
  aO as ce,
  d9 as le,
  f9 as J,
  nZt as Y,
  sO as X,
  tZt as ue,
} from "./app-initial-69cd8dbddec5.js";
import { n as Z, t as de } from "./delete-dialog-6cc33d65e5e7.js";
function fe(e) {
  let t = (0, me.c)(33),
    { password: n, onClose: r, onRemove: a } = e,
    o;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = { "aria-describedby": void 0 }), (t[0] = o))
    : (o = t[0]);
  let s;
  t[1] === r
    ? (s = t[2])
    : ((s = (e) => {
        e || r();
      }),
      (t[1] = r),
      (t[2] = s));
  let l;
  t[3] === n.origin
    ? (l = t[4])
    : ((l = new URL(n.origin)), (t[3] = n.origin), (t[4] = l));
  let u;
  t[5] === l.hostname
    ? (u = t[6])
    : ((u = (0, Q.jsx)(I, { children: l.hostname })),
      (t[5] = l.hostname),
      (t[6] = u));
  let d;
  t[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((d = (0, Q.jsx)(ee, { asset: i })), (t[7] = d))
    : (d = t[7]);
  let f;
  t[8] === u
    ? (f = t[9])
    : ((f = (0, Q.jsx)(m, { children: (0, Q.jsx)(c, { title: u, icon: d }) })),
      (t[8] = u),
      (t[9] = f));
  let p;
  t[10] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((p = (0, Q.jsx)(v, {
        id: `restricted.passwords.account`,
        defaultMessage: `Account`,
        description: `Label for the masked account identifier in a saved password's details`,
      })),
      (t[10] = p))
    : (p = t[10]);
  let h;
  t[11] === n.account_label
    ? (h = t[12])
    : ((h = (0, Q.jsx)(y, {
        label: p,
        control: (0, Q.jsx)(`span`, {
          className: `select-text`,
          children: n.account_label,
        }),
        controlSizing: `content`,
      })),
      (t[11] = n.account_label),
      (t[12] = h));
  let g;
  t[13] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((g = (0, Q.jsx)(v, {
        id: `restricted.passwords.website`,
        defaultMessage: `Website`,
        description: `Label for a saved password's website origin`,
      })),
      (t[13] = g))
    : (g = t[13]);
  let _;
  t[14] === n.origin
    ? (_ = t[15])
    : ((_ = (0, Q.jsx)(y, {
        label: g,
        control: (0, Q.jsx)(`span`, {
          className: `break-all select-text`,
          children: n.origin,
        }),
        controlSizing: `content`,
      })),
      (t[14] = n.origin),
      (t[15] = _));
  let b;
  t[16] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((b = (0, Q.jsx)(v, {
        id: `restricted.passwords.savedAt`,
        defaultMessage: `Saved`,
        description: `When this website password was first saved, not the time it was last used`,
      })),
      (t[16] = b))
    : (b = t[16]);
  let x = n.created_at * 1e3,
    S;
  t[17] === x
    ? (S = t[18])
    : ((S = (0, Q.jsx)(y, {
        label: b,
        control: (0, Q.jsx)(O, {
          value: x,
          year: `numeric`,
          month: `short`,
          day: `numeric`,
        }),
        controlSizing: `content`,
      })),
      (t[17] = x),
      (t[18] = S));
  let C;
  t[19] !== _ || t[20] !== S || t[21] !== h
    ? ((C = (0, Q.jsx)(m, {
        children: (0, Q.jsxs)(ne, { children: [h, _, S] }),
      })),
      (t[19] = _),
      (t[20] = S),
      (t[21] = h),
      (t[22] = C))
    : (C = t[22]);
  let w;
  t[23] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((w = (0, Q.jsx)(v, {
        id: `restricted.passwords.delete`,
        defaultMessage: `Delete password`,
        description: `Opens confirmation before deleting a saved website password`,
      })),
      (t[23] = w))
    : (w = t[23]);
  let T;
  t[24] === a
    ? (T = t[25])
    : ((T = (0, Q.jsx)(m, {
        children: (0, Q.jsx)(re, {
          children: (0, Q.jsx)(te, {
            color: `danger`,
            size: `toolbar`,
            onClick: a,
            children: w,
          }),
        }),
      })),
      (t[24] = a),
      (t[25] = T));
  let E;
  t[26] !== C || t[27] !== T || t[28] !== f
    ? ((E = (0, Q.jsxs)(k, { "data-dd-privacy": `mask`, children: [f, C, T] })),
      (t[26] = C),
      (t[27] = T),
      (t[28] = f),
      (t[29] = E))
    : (E = t[29]);
  let D;
  return (
    t[30] !== E || t[31] !== s
      ? ((D = (0, Q.jsx)(M, {
          open: !0,
          size: `compact`,
          contentProps: o,
          onOpenChange: s,
          children: E,
        })),
        (t[30] = E),
        (t[31] = s),
        (t[32] = D))
      : (D = t[32]),
    D
  );
}
function pe(e) {
  let t = (0, me.c)(12),
    { password: n, isPending: r, onClose: i, onConfirm: a } = e,
    o;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = (0, Q.jsx)(v, {
        id: `restricted.passwords.confirmTitle`,
        defaultMessage: `Delete this password?`,
        description: `Confirmation title before permanently deleting a saved website password`,
      })),
      (t[0] = o))
    : (o = t[0]);
  let s;
  t[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = (0, Q.jsx)(`br`, {})), (t[1] = s))
    : (s = t[1]);
  let c, l;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = (0, Q.jsx)(`br`, {})),
      (l = (0, Q.jsx)(v, {
        id: `restricted.passwords.confirmDescription`,
        defaultMessage: `This won’t sign you out of the website`,
        description: `Deleting a saved password does not end an existing website session`,
      })),
      (t[2] = c),
      (t[3] = l))
    : ((c = t[2]), (l = t[3]));
  let u;
  t[4] !== n.account_label || t[5] !== n.origin
    ? ((u = (0, Q.jsxs)(`span`, {
        className: `break-all`,
        "data-dd-privacy": `mask`,
        children: [n.origin, s, n.account_label, c, l],
      })),
      (t[4] = n.account_label),
      (t[5] = n.origin),
      (t[6] = u))
    : (u = t[6]);
  let d;
  return (
    t[7] !== r || t[8] !== i || t[9] !== a || t[10] !== u
      ? ((d = (0, Q.jsx)(de, {
          title: o,
          description: u,
          pending: r,
          onClose: i,
          onConfirm: a,
        })),
        (t[7] = r),
        (t[8] = i),
        (t[9] = a),
        (t[10] = u),
        (t[11] = d))
      : (d = t[11]),
    d
  );
}
var me, Q;
function he() {
  return (he = e(() => {
    ((me = V()), d(), b(), x(), H(), A(), w(), Z(), s(), r(), (Q = L()));
  }))();
}
function ge(e, t) {
  return z({
    queryKey: [`saved-credentials`, t, e],
    queryFn: async ({ pageParam: r, signal: i }) =>
      ve.parse(
        await n.safeGet(`/saved-credentials`, {
          additionalHeaders: { "ChatGPT-Account-ID": e },
          expectedErrorStatuses: [403, 404],
          expectedIdentity: { accountId: e, userId: t },
          parameters: { query: { cursor: r } },
          retry: !1,
          signal: i,
        }),
      ),
    initialPageParam: void 0,
    getNextPageParam: (e) => e.next_cursor ?? void 0,
    staleTime: 0,
    gcTime: 0,
    retry: !1,
  });
}
async function _e(e, t, r) {
  T({ status: _(`deleted`) }).parse(
    await n.safeDelete(`/saved-credentials/{credential_id}`, {
      additionalHeaders: { "ChatGPT-Account-ID": e },
      expectedIdentity: { accountId: e, userId: t },
      parameters: { path: { credential_id: r } },
      retry: !1,
    }),
  );
}
var ve;
function ye() {
  return (ye = e(() => {
    (U(),
      l(),
      (ve = T({
        items: D(
          T({
            credential_id: u(),
            origin: h(),
            account_label: u(),
            created_at: g(),
          }),
        ),
        next_cursor: u().nullish(),
      })));
  }))();
}
function be(e) {
  let t = (0, Ce.c)(3),
    n = G(N),
    r = o(),
    i;
  return (
    t[0] !== n || t[1] !== r
      ? ((i =
          n == null || r.isLoading || r.userId == null
            ? (0, $.jsx)(a, {})
            : (0, $.jsx)(
                xe,
                { accountId: n, userId: r.userId },
                JSON.stringify([n, r.userId]),
              )),
        (t[0] = n),
        (t[1] = r),
        (t[2] = i))
      : (i = t[2]),
    i
  );
}
function xe(e) {
  let n = (0, Ce.c)(94),
    { accountId: r, userId: o } = e,
    s = E(),
    [c, l] = (0, we.useState)(``),
    [u, d] = (0, we.useState)(),
    [f, m] = (0, we.useState)(),
    h;
  n[0] !== r || n[1] !== o
    ? ((h = ge(r, o)), (n[0] = r), (n[1] = o), (n[2] = h))
    : (h = n[2]);
  let {
      data: g,
      isPending: _,
      isFetching: y,
      isError: b,
      hasNextPage: x,
      fetchNextPage: S,
      refetch: w,
    } = p(h),
    T;
  n[3] !== r || n[4] !== o
    ? ((T = (e) => _e(r, o, e)), (n[3] = r), (n[4] = o), (n[5] = T))
    : (T = n[5]);
  let D;
  n[6] === w
    ? (D = n[7])
    : ((D = async () => {
        (m(void 0), d(void 0), await w());
      }),
      (n[6] = w),
      (n[7] = D));
  let O;
  n[8] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((O = () => {
        (m(void 0), d(void 0));
      }),
      (n[8] = O))
    : (O = n[8]);
  let k;
  n[9] !== T || n[10] !== D
    ? ((k = { mutationFn: T, retry: !1, onSuccess: D, onError: O }),
      (n[9] = T),
      (n[10] = D),
      (n[11] = k))
    : (k = n[11]);
  let { mutate: re, isPending: A, isError: j, reset: M } = C(k),
    N,
    P,
    F,
    I,
    L,
    R,
    z,
    B,
    V,
    H,
    U,
    W,
    G;
  if (
    n[12] !== g?.pages ||
    n[13] !== x ||
    n[14] !== s ||
    n[15] !== b ||
    n[16] !== y ||
    n[17] !== _ ||
    n[18] !== A ||
    n[19] !== w ||
    n[20] !== j ||
    n[21] !== M ||
    n[22] !== c
  ) {
    let e = g?.pages.flatMap(Se);
    I = c.trim().toLocaleLowerCase();
    let r = e?.filter((e) =>
      `${e.origin} ${e.account_label}`.toLocaleLowerCase().includes(I),
    );
    ((F = ce),
      (R = `select-none`),
      n[36] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((z = (0, $.jsx)(v, { ...oe.title })),
          (B = (0, $.jsx)(v, { ...oe.description })),
          (n[36] = z),
          (n[37] = B))
        : ((z = n[36]), (B = n[37])));
    let o;
    n[38] === s
      ? (o = n[39])
      : ((o = s.formatMessage(oe.search)), (n[38] = s), (n[39] = o));
    let u;
    (n[40] === s
      ? (u = n[41])
      : ((u = s.formatMessage(oe.search)), (n[40] = s), (n[41] = u)),
      n[42] !== c || n[43] !== o || n[44] !== u
        ? ((V = (0, $.jsx)(le, {
            id: `saved-password-search`,
            autoFocus: !1,
            inputRole: `searchbox`,
            label: o,
            placeholder: u,
            searchQuery: c,
            onSearchQueryChange: l,
          })),
          (n[42] = c),
          (n[43] = o),
          (n[44] = u),
          (n[45] = V))
        : (V = n[45]),
      (P = se));
    let f =
        e != null && !x
          ? (0, $.jsx)(v, {
              id: `restricted.passwords.count`,
              defaultMessage: `Saved passwords ({count})`,
              description: `Heading showing the total number of saved website passwords after all pages have loaded`,
              values: { count: e.length },
            })
          : (0, $.jsx)(v, {
              id: `restricted.passwords.saved`,
              defaultMessage: `Saved passwords`,
              description: `Heading above the list of saved website passwords`,
            }),
      p = y || A,
      h;
    n[46] !== w || n[47] !== M
      ? ((h = () => {
          (M(), w());
        }),
        (n[46] = w),
        (n[47] = M),
        (n[48] = h))
      : (h = n[48]);
    let S;
    n[49] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((S = (0, $.jsx)(v, {
          id: `restricted.passwords.refresh`,
          defaultMessage: `Refresh`,
          description: `Reload the saved password list without using or saving a password`,
        })),
        (n[49] = S))
      : (S = n[49]);
    let C;
    (n[50] !== p || n[51] !== h
      ? ((C = (0, $.jsx)(te, {
          color: `secondary`,
          size: `toolbar`,
          disabled: p,
          onClick: h,
          children: S,
        })),
        (n[50] = p),
        (n[51] = h),
        (n[52] = C))
      : (C = n[52]),
      n[53] !== f || n[54] !== C
        ? ((L = (0, $.jsx)(se.Header, { title: f, actions: C })),
          (n[53] = f),
          (n[54] = C),
          (n[55] = L))
        : (L = n[55]),
      (N = se.Content),
      n[56] !== b || n[57] !== j
        ? ((H =
            b || j
              ? (0, $.jsx)(ue, {
                  type: `error`,
                  variant: `callout`,
                  role: `alert`,
                  content: (0, $.jsx)(v, {
                    id: `restricted.passwords.error`,
                    defaultMessage: `We couldn’t confirm the latest saved passwords. Refresh to check.`,
                    description: `An uncertain list or deletion result; refresh reconciles server state without retrying the deletion`,
                  }),
                })
              : null),
          (n[56] = b),
          (n[57] = j),
          (n[58] = H))
        : (H = n[58]),
      n[59] === y
        ? (U = n[60])
        : ((U = y
            ? (0, $.jsxs)(`div`, {
                role: `status`,
                className: `flex items-center gap-2 text-sm text-secondary`,
                children: [
                  (0, $.jsx)(a, {}),
                  (0, $.jsx)(v, {
                    id: `restricted.passwords.loading`,
                    defaultMessage: `Loading saved passwords…`,
                    description: `Status while loading or refreshing saved passwords`,
                  }),
                ],
              })
            : null),
          (n[59] = y),
          (n[60] = U)),
      (W =
        !_ && !b && r?.length === 0
          ? (0, $.jsx)(`p`, {
              className: `text-sm text-secondary`,
              children: I
                ? (0, $.jsx)(v, {
                    id: `restricted.passwords.noMatches`,
                    defaultMessage: `No matching passwords`,
                    description: `No loaded saved passwords match the search`,
                  })
                : (0, $.jsx)(v, {
                    id: `restricted.passwords.empty`,
                    defaultMessage: `No saved passwords`,
                    description: `The user has not saved any website passwords`,
                  }),
            })
          : null),
      (G =
        r != null && r.length > 0
          ? (0, $.jsx)(`div`, {
              "data-dd-privacy": `mask`,
              children: (0, $.jsx)(ne, {
                children: r.map((e) =>
                  (0, $.jsx)(
                    t,
                    {
                      edgeRounding: `surface`,
                      icon: (0, $.jsx)(ee, { asset: i }),
                      label: new URL(e.origin).hostname,
                      description: e.account_label,
                      onClick: () => d(e),
                      trailing: (0, $.jsx)(ie, {}),
                      actions: (0, $.jsx)(te, {
                        "aria-label": s.formatMessage(
                          {
                            id: `restricted.passwords.remove`,
                            defaultMessage: `Remove password for {site}, {account}`,
                            description: `Accessible label for removing one saved password, identified by website and masked account`,
                          },
                          { site: e.origin, account: e.account_label },
                        ),
                        color: `ghost`,
                        size: `toolbar`,
                        disabled: A,
                        onClick: () => m(e),
                        children: (0, $.jsx)(ae, {}),
                      }),
                    },
                    e.credential_id,
                  ),
                ),
              }),
            })
          : null),
      (n[12] = g?.pages),
      (n[13] = x),
      (n[14] = s),
      (n[15] = b),
      (n[16] = y),
      (n[17] = _),
      (n[18] = A),
      (n[19] = w),
      (n[20] = j),
      (n[21] = M),
      (n[22] = c),
      (n[23] = N),
      (n[24] = P),
      (n[25] = F),
      (n[26] = I),
      (n[27] = L),
      (n[28] = R),
      (n[29] = z),
      (n[30] = B),
      (n[31] = V),
      (n[32] = H),
      (n[33] = U),
      (n[34] = W),
      (n[35] = G));
  } else
    ((N = n[23]),
      (P = n[24]),
      (F = n[25]),
      (I = n[26]),
      (L = n[27]),
      (R = n[28]),
      (z = n[29]),
      (B = n[30]),
      (V = n[31]),
      (H = n[32]),
      (U = n[33]),
      (W = n[34]),
      (G = n[35]));
  let K;
  n[61] !== N || n[62] !== H || n[63] !== U || n[64] !== W || n[65] !== G
    ? ((K = (0, $.jsxs)(N, { children: [H, U, W, G] })),
      (n[61] = N),
      (n[62] = H),
      (n[63] = U),
      (n[64] = W),
      (n[65] = G),
      (n[66] = K))
    : (K = n[66]);
  let q;
  n[67] !== S || n[68] !== x || n[69] !== y || n[70] !== A || n[71] !== I
    ? ((q = x
        ? (0, $.jsxs)(se.Footer, {
            children: [
              I
                ? (0, $.jsx)(v, {
                    id: `restricted.passwords.searchMore`,
                    defaultMessage: `Load more passwords to search the rest`,
                    description: `Explains that search applies to loaded passwords while more pages are available`,
                  })
                : null,
              (0, $.jsx)(te, {
                color: `secondary`,
                size: `toolbar`,
                disabled: y || A,
                onClick: () => void S(),
                children: (0, $.jsx)(v, {
                  id: `restricted.passwords.more`,
                  defaultMessage: `Load more`,
                  description: `Load the next page of saved passwords`,
                }),
              }),
            ],
          })
        : null),
      (n[67] = S),
      (n[68] = x),
      (n[69] = y),
      (n[70] = A),
      (n[71] = I),
      (n[72] = q))
    : (q = n[72]);
  let J;
  n[73] !== P || n[74] !== L || n[75] !== K || n[76] !== q
    ? ((J = (0, $.jsxs)(P, { children: [L, K, q] })),
      (n[73] = P),
      (n[74] = L),
      (n[75] = K),
      (n[76] = q),
      (n[77] = J))
    : (J = n[77]);
  let Y;
  n[78] !== f || n[79] !== u
    ? ((Y =
        u != null && f == null
          ? (0, $.jsx)(fe, {
              password: u,
              onClose: () => d(void 0),
              onRemove: () => m(u),
            })
          : null),
      (n[78] = f),
      (n[79] = u),
      (n[80] = Y))
    : (Y = n[80]);
  let X;
  n[81] !== A || n[82] !== re || n[83] !== f
    ? ((X =
        f == null
          ? null
          : (0, $.jsx)(pe, {
              password: f,
              isPending: A,
              onClose: () => m(void 0),
              onConfirm: () => {
                A || re(f.credential_id);
              },
            })),
      (n[81] = A),
      (n[82] = re),
      (n[83] = f),
      (n[84] = X))
    : (X = n[84]);
  let Z;
  return (
    n[85] !== F ||
    n[86] !== R ||
    n[87] !== z ||
    n[88] !== B ||
    n[89] !== V ||
    n[90] !== J ||
    n[91] !== Y ||
    n[92] !== X
      ? ((Z = (0, $.jsxs)(F, {
          className: R,
          title: z,
          subtitle: B,
          stickyControls: V,
          children: [J, Y, X],
        })),
        (n[85] = F),
        (n[86] = R),
        (n[87] = z),
        (n[88] = B),
        (n[89] = V),
        (n[90] = J),
        (n[91] = Y),
        (n[92] = X),
        (n[93] = Z))
      : (Z = n[93]),
    Z
  );
}
function Se(e) {
  return e.items;
}
var Ce, we, $;
function Te() {
  return (Te = e(() => {
    ((Ce = V()),
      d(),
      B(),
      j(),
      R(),
      (we = P()),
      b(),
      S(),
      F(),
      Y(),
      x(),
      w(),
      W(),
      J(),
      f(),
      X(),
      q(),
      s(),
      r(),
      he(),
      K(),
      ye(),
      ($ = L()));
  }))();
}
Te();
export { be as PasswordsSettings };
//# sourceMappingURL=settings-9362d1a7c087.js.map
