import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as n,
  BPt as r,
  L7t as i,
  LE as a,
  ME as o,
  Oin as s,
  PE as c,
  QT as l,
  RE as u,
  Rin as d,
  UPt as f,
  XT as p,
  Y5t as m,
  YPt as h,
  ZG as g,
  ZRt as _,
  _7t as v,
  _g as y,
  b7t as b,
  bg as x,
  eln as S,
  f7t as C,
  i7t as w,
  ikt as T,
  k7t as E,
  lkt as D,
  m7t as ee,
  mkt as O,
  sfn as k,
  ukt as A,
  vg as te,
  y7t as j,
  yg as ne,
  zPt as re,
} from "./app-shared-122c56612a72.js";
import {
  Ch as ie,
  Sh as M,
  bh as ae,
  fot as N,
  gh as P,
  lot as F,
  tot as I,
  ust as L,
  xh as R,
  yh as z,
} from "./app-initial-69cd8dbddec5.js";
import { n as B, t as V } from "./favorite-folder-menu-fa34ac8b7c74.js";
import {
  a as H,
  i as U,
  r as W,
  t as G,
} from "./image-favorite-actions-ec1c3210c660.js";
function oe(e) {
  let t = e.searchResult;
  return t?.contentSrc == null || t.isProxied || !/^https?:/i.test(t.contentSrc)
    ? null
    : { content_url: t.contentSrc, original_content_url: t.originalSrc };
}
function K(e) {
  let t = e.original_content_url ?? e.content_url,
    n = URL.parse(t);
  return n == null ? t : ((n.hash = ``), n.href);
}
async function se(
  e,
  { source: t, previous: i, save: a, surface: o, showToast: s, onView: c },
) {
  let l = () => e.get(T) === e.value.accountId && e.get(D) === e.value.userId,
    u = K(t);
  if (!e.get(L)) return null;
  let d;
  if (a) {
    let i = {
      operationId: crypto.randomUUID(),
      action: `save`,
      entityKind: `image`,
      surface: o,
      source: `conversation`,
    };
    n(e, R, {
      ...i,
      eventType: M.CHATGPT_GLOBAL_FAVORITES_INTERACTION_EVENT_TYPE_SAVE_CLICKED,
    });
    try {
      if (
        ((d = await e
          .get(N)
          .safePost(`/files/library/image-favorites`, { requestBody: t })),
        d.favorite_id == null || d.library_file_id == null)
      )
        throw Error(
          `Image favorite response did not include its Library file.`,
        );
      l() &&
        (n(e, R, {
          ...i,
          result: `success`,
          eventType:
            M.CHATGPT_GLOBAL_FAVORITES_INTERACTION_EVENT_TYPE_SAVE_SUCCESS,
        }),
        s && ae(e, { isFavorited: !0, onView: c }));
    } catch {
      return (
        l() &&
          (n(e, R, {
            ...i,
            result: `error`,
            eventType:
              M.CHATGPT_GLOBAL_FAVORITES_INTERACTION_EVENT_TYPE_SAVE_ERROR,
          }),
          e.get(h).danger(
            e.get(r).formatMessage({
              id: `library.favorites.failed`,
              defaultMessage: `Could not update favorite`,
              description: `Error when saving or removing a Library favorite fails; the item remains available for retry`,
            }),
            {
              errorAnalytics: {
                toastId: `searchImageFavorites.setSearchImageFavorite.failed`,
              },
            },
          )),
        null
      );
    }
  } else {
    if (
      i.library_file_id == null ||
      i.favorite_id == null ||
      !(await z(e, {
        libraryFileId: i.library_file_id,
        favoriteId: i.favorite_id,
        isFavorited: !1,
        surface: o,
        entityKind: `image`,
        source: `conversation`,
        showToast: s,
      }))
    )
      return null;
    d = {};
  }
  let f = {
    queryKey: [
      `library-image-favorites-status`,
      e.value.accountId,
      e.value.userId,
    ],
    predicate: (e) => {
      let t = e.queryKey[3];
      return Array.isArray(t) && t.includes(u);
    },
  };
  (await e.queryClient.cancelQueries(f),
    e.queryClient.setQueriesData(f, (e) =>
      e == null || !(u in e) ? e : { ...e, [u]: d },
    ),
    e.queryClient.refetchQueries({
      ...f,
      predicate: (e) => f.predicate(e) && e.state.data === void 0,
    }));
  let p = d.library_file_id ?? i.library_file_id;
  if (p != null) {
    let t = {
      queryKey: [`library-favorites-status`, e.value.accountId, e.value.userId],
      predicate: (e) => {
        let t = e.queryKey[3];
        return Array.isArray(t) && t.includes(p);
      },
    };
    (await e.queryClient.cancelQueries(t),
      e.queryClient.setQueriesData(t, (e) =>
        e == null || !(p in e)
          ? e
          : {
              ...e,
              [p]: {
                favoriteId: d.favorite_id ?? null,
                isFavorited: d.favorite_id != null,
              },
            },
      ),
      e.queryClient.refetchQueries({
        ...t,
        predicate: (e) => t.predicate(e) && e.state.data === void 0,
      }));
  }
  return (
    e.queryClient.invalidateQueries({
      queryKey: [`library-api`, e.value.accountId],
    }),
    p ?? null
  );
}
var q, J, Y;
function X() {
  return (X = e(() => {
    (ie(),
      (q = t(g(), 1)),
      C(),
      O(),
      f(),
      re(),
      F(),
      P(),
      _(),
      (J = i(I, (e) => !1)),
      (Y = E(I, (e, { get: t, scope: n }) => {
        let r = [...new Map(e.map((e) => [K(e), e])).values()],
          i = t(N);
        return {
          queryKey: [
            `library-image-favorites-status`,
            n.value.accountId,
            n.value.userId,
            r.map(K).sort(),
          ],
          enabled: r.length > 0 && t(L),
          staleTime: 3e4,
          retry: 1,
          refetchOnMount: !0,
          queryFn: async ({ signal: e }) => {
            let t = await Promise.all(
              (0, q.default)(r, 50).map(async (t) => {
                let n = await i.safePost(
                  `/files/library/image-favorites/status`,
                  { requestBody: { sources: t }, signal: e },
                );
                if (n.length !== t.length)
                  throw Error(`Incomplete image favorite status response.`);
                return t.map((e, t) => [K(e), n[t]]);
              }),
            );
            return Object.fromEntries(t.flat());
          },
        };
      })));
  }))();
}
function ce(e) {
  let t = (0, Z.c)(11),
    n = j(L),
    r = j(A),
    i = j(T),
    a = j(D);
  if (!n || r.status !== `allowed` || i == null || a == null) return null;
  let o;
  t[0] !== i || t[1] !== a
    ? ((o = { accountId: i, userId: a }), (t[0] = i), (t[1] = a), (t[2] = o))
    : (o = t[2]);
  let s;
  t[3] === e.source
    ? (s = t[4])
    : ((s = K(e.source)), (t[3] = e.source), (t[4] = s));
  let c;
  t[5] !== e || t[6] !== s
    ? ((c = (0, Q.jsx)(le, { ...e }, s)), (t[5] = e), (t[6] = s), (t[7] = c))
    : (c = t[7]);
  let l;
  return (
    t[8] !== o || t[9] !== c
      ? ((l = (0, Q.jsx)(b, { scope: I, value: o, children: c })),
        (t[8] = o),
        (t[9] = c),
        (t[10] = l))
      : (l = t[10]),
    l
  );
}
function le(e) {
  let t = (0, Z.c)(48),
    {
      source: n,
      sources: r,
      conversationId: i,
      messageId: s,
      surface: c,
      presentation: l,
    } = e,
    u = ee(I),
    f = w(),
    m = d(),
    h;
  t[0] === n ? (h = t[1]) : ((h = K(n)), (t[0] = n), (t[1] = h));
  let g = h,
    { data: _, isError: b } = v(Y, r),
    x = v(J, g),
    S = _?.[g],
    C;
  t[2] !== i ||
  t[3] !== b ||
  t[4] !== g ||
  t[5] !== s ||
  t[6] !== f ||
  t[7] !== u ||
  t[8] !== n ||
  t[9] !== r ||
  t[10] !== S ||
  t[11] !== c
    ? ((C = async (e, t) => {
        let a = t !== void 0 && t;
        S == null ||
          b ||
          u.get(J, g) ||
          (u.set(J, g, !0),
          await W(u, {
            conversationId: i,
            messageId: s,
            libraryFileId: S.library_file_id,
            status: {
              favoriteId: S.favorite_id ?? null,
              isFavorited: S.favorite_id != null,
            },
            surface: c,
            folder: e,
            created: a,
            onView: (e) => {
              f(e);
            },
            updateFavorite: (e, t, r) =>
              se(u, {
                source: n,
                previous: S,
                save: e,
                surface: c,
                showToast: t,
                onView: r,
              }),
          })
            .then(async () => {
              e != null && (await u.query.invalidate(Y, r));
            })
            .finally(() => {
              u.set(J, g, !1);
            }));
      }),
      (t[2] = i),
      (t[3] = b),
      (t[4] = g),
      (t[5] = s),
      (t[6] = f),
      (t[7] = u),
      (t[8] = n),
      (t[9] = r),
      (t[10] = S),
      (t[11] = c),
      (t[12] = C))
    : (C = t[12]);
  let T = C;
  if (b) return null;
  if (l === `menuItem`) {
    let e = S?.favorite_id != null,
      n = x || S == null,
      r;
    t[13] === T
      ? (r = t[14])
      : ((r = () => void T()), (t[13] = T), (t[14] = r));
    let i;
    return (
      t[15] !== e || t[16] !== n || t[17] !== r
        ? ((i = (0, Q.jsx)(U, { isFavorited: e, disabled: n, onSelect: r })),
          (t[15] = e),
          (t[16] = n),
          (t[17] = r),
          (t[18] = i))
        : (i = t[18]),
      i
    );
  }
  if (l === `button`) {
    let e = S?.favorite_id != null,
      n;
    t[19] === m
      ? (n = t[20])
      : ((n = m.formatMessage({
          id: `library.favorites.add`,
          defaultMessage: `Add to Favorites`,
          description: `Action to save a Library file as a favorite`,
        })),
        (t[19] = m),
        (t[20] = n));
    let r = n;
    if (S == null) {
      let e;
      (t[21] === m
        ? (e = t[22])
        : ((e = m.formatMessage({
            id: `library.favoriteFolder.checking`,
            defaultMessage: `Checking Favorites status`,
            description: `Accessible status for a bookmark while checking whether the item is already saved`,
          })),
          (t[21] = m),
          (t[22] = e)),
        (r = e));
    } else if (e) {
      let e;
      (t[23] === m
        ? (e = t[24])
        : ((e = m.formatMessage({
            id: `library.favorites.remove`,
            defaultMessage: `Remove from Favorites`,
            description: `Action in a Library item menu or preview to remove the item from Favorites`,
          })),
          (t[23] = m),
          (t[24] = e)),
        (r = e));
    }
    let i = x || S == null || void 0,
      s = x || S == null,
      c;
    t[25] === T
      ? (c = t[26])
      : ((c = (e) => {
          (e.stopPropagation(), T());
        }),
        (t[25] = T),
        (t[26] = c));
    let l = e ? ne : y,
      u;
    t[27] === l
      ? (u = t[28])
      : ((u = (0, Q.jsx)(a, { asset: l })), (t[27] = l), (t[28] = u));
    let d;
    t[29] !== e ||
    t[30] !== r ||
    t[31] !== i ||
    t[32] !== s ||
    t[33] !== c ||
    t[34] !== u
      ? ((d = (0, Q.jsx)(o, {
          "aria-label": r,
          "aria-pressed": e,
          "aria-busy": i,
          color: `mediaOverlay`,
          radius: `full`,
          size: `inputIcon`,
          disabled: s,
          onClick: c,
          children: u,
        })),
        (t[29] = e),
        (t[30] = r),
        (t[31] = i),
        (t[32] = s),
        (t[33] = c),
        (t[34] = u),
        (t[35] = d))
      : (d = t[35]);
    let f;
    return (
      t[36] !== r || t[37] !== d
        ? ((f = (0, Q.jsx)(p, { tooltipContent: r, children: d })),
          (t[36] = r),
          (t[37] = d),
          (t[38] = f))
        : (f = t[38]),
      f
    );
  }
  let E = S?.favorite_id != null,
    D = S == null,
    O = S?.directory_id ?? null,
    k;
  t[39] === T ? (k = t[40]) : ((k = () => void T()), (t[39] = T), (t[40] = k));
  let A;
  return (
    t[41] !== x ||
    t[42] !== E ||
    t[43] !== D ||
    t[44] !== O ||
    t[45] !== k ||
    t[46] !== T
      ? ((A = (0, Q.jsx)(V, {
          isSaved: E,
          isBusy: x,
          isCheckingStatus: D,
          selectedFolderId: O,
          visibility: `hover`,
          onToggleFavorite: k,
          onSelectFolder: T,
        })),
        (t[41] = x),
        (t[42] = E),
        (t[43] = D),
        (t[44] = O),
        (t[45] = k),
        (t[46] = T),
        (t[47] = A))
      : (A = t[47]),
    A
  );
}
var Z, Q;
function $() {
  return ($ = e(() => {
    ((Z = k()),
      x(),
      te(),
      C(),
      s(),
      m(),
      O(),
      c(),
      u(),
      l(),
      B(),
      F(),
      H(),
      P(),
      G(),
      X(),
      (Q = S()));
  }))();
}
export { oe as i, $ as n, X as r, ce as t };
//# sourceMappingURL=action-c3423a76aecc.js.map
