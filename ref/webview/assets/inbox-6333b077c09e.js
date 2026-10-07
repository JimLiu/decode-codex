import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  APt as t,
  BPt as n,
  Bg as r,
  Bvt as i,
  FE as a,
  GJt as o,
  Gvt as s,
  Hcn as c,
  IE as l,
  J as u,
  KF as d,
  KJt as f,
  LE as ee,
  M7t as p,
  ME as m,
  NPt as h,
  Nin as g,
  Oin as _,
  PE as v,
  QT as y,
  R7t as b,
  RE as x,
  Rin as S,
  UPt as C,
  Ucn as w,
  W7t as T,
  WF as E,
  XT as te,
  XZ as D,
  Y5t as O,
  YPt as k,
  YZ as A,
  _E as j,
  aB as M,
  aS as ne,
  ajt as re,
  cC as ie,
  cfn as ae,
  cjt as oe,
  eln as N,
  f3 as se,
  f7t as ce,
  h3 as P,
  h6 as le,
  hE as ue,
  i7t as de,
  iS as fe,
  j7t as F,
  lkt as I,
  m3 as L,
  m7t as pe,
  mkt as R,
  n7t as me,
  oB as z,
  oC as he,
  oS as ge,
  p3 as B,
  pC as V,
  pz as _e,
  q as ve,
  rS as H,
  rz as U,
  sfn as ye,
  t8 as be,
  tS as W,
  vtt as G,
  y7t as K,
  zPt as q,
  zg as xe,
} from "./app-shared-122c56612a72.js";
import {
  D5t as J,
  G2t as Se,
  Jen as Y,
  Mqt as Ce,
  NGt as we,
  Q7 as Te,
  Yen as Ee,
  fX as De,
  fpn as Oe,
  jqt as ke,
  kGt as Ae,
  ppn as je,
  q2t as Me,
  t9 as Ne,
  uX as Pe,
} from "./app-initial-69cd8dbddec5.js";
import { n as Fe, t as Ie } from "./avatar-cb103a85d768.js";
import { n as Le, t as Re } from "./detail-section-state-29c2010a2f69.js";
import { n as ze, t as Be } from "./content-section-6431ee05f83b.js";
async function Ve(e) {
  let t = e.get(Y),
    r = e.get(I);
  if (t == null || e.get(Ue) != null) return;
  let i = { accountId: t, userId: r, readAt: new Date().toISOString() },
    a = Ee(e, t, r),
    o = new Set(),
    s = !1,
    c = () => {
      e.get(He) === i && e.set(He, null);
    };
  (a.signal.addEventListener(`abort`, c, { once: !0 }), e.set(He, i));
  try {
    let e = new Set(),
      t;
    do {
      let n = await re.safeGet(`/pages/mentions/inbox`, {
        parameters: { query: { cursor: t, limit: 50, unread_only: !0 } },
        signal: a.signal,
      });
      a.signal.throwIfAborted();
      for (let t of n.items) t.read_at ?? e.add(t.notification_id);
      t = n.next_cursor ?? void 0;
    } while (t != null);
    (await z(
      e,
      async (e) => {
        (a.signal.throwIfAborted(),
          await re.safePost(`/pages/mentions/inbox/{notification_id}/read`, {
            parameters: { path: { notification_id: e } },
            signal: a.signal,
          }),
          o.add(e));
      },
      { concurrency: 4, stopOnError: !1 },
    ),
      (s = !0));
  } catch {
    a.signal.aborted ||
      e.get(k).danger(
        e.get(n).formatMessage({
          id: `codex.pages.mentions.markAllReadError`,
          defaultMessage: `Could not mark all notifications as read. Try again.`,
          description: `Error after marking all Page notifications read fails or only partially succeeds`,
        }),
        {
          errorAnalytics: {
            toastId: `codex.pages.mentions.markAllReadError`,
          },
        },
      );
  } finally {
    (a.signal.aborted ||
      (s && e.query.setData(X, { hasUnread: !1, nextCursor: void 0 }),
      e.query.setData(Z, (e) =>
        e == null
          ? e
          : {
              ...e,
              pages: e.pages.map((e) => ({
                ...e,
                items: e.items.map((e) =>
                  o.has(e.notification_id)
                    ? { ...e, read_at: e.read_at ?? i.readAt }
                    : e,
                ),
              })),
            },
      )),
      a.stop(),
      a.signal.removeEventListener(`abort`, c),
      c(),
      a.signal.aborted || (e.query.invalidate(Z), e.query.invalidate(X)));
  }
}
var He, Ue, X, Z;
function We() {
  return (We = e(() => {
    (ce(),
      M(),
      je(),
      R(),
      s(),
      C(),
      q(),
      U(),
      J(),
      f(),
      oe(),
      (He = T(o, () => null)),
      (Ue = b(o, ({ get: e }) => {
        let t = e(He);
        return t?.accountId === e(Y) && t.userId === e(I) ? t.readAt : null;
      })),
      (X = F(o, ({ get: e, scope: t }) => {
        let n = e(Y),
          r = e(Ue),
          a = [`space`, `mentions-unread`, n, e(I)];
        return {
          enabled: e(_e) && n != null && e(Oe) !== !1,
          queryKey: a,
          select: (e) => r == null && e.hasUnread,
          queryFn: async ({ signal: e }) => {
            if (n == null) throw Error(`space_account_unavailable`);
            t.query.getData(Z) ??
              t.queryClient.prefetchInfiniteQuery({
                ...t.query.getOptions(Z),
                pages: 1,
                retry: !1,
              });
            let r = t.queryClient.getQueryData(a),
              o;
            for (let t = 0; t < 2; t += 1) {
              let a = await i.safeGet(`/pages/mentions/inbox`, {
                parameters: { query: { cursor: o, limit: 1, unread_only: !0 } },
                additionalHeaders: { "ChatGPT-Account-ID": n },
                signal: e,
              });
              if ((e.throwIfAborted(), a.items.length > 0))
                return { hasUnread: !0, nextCursor: void 0 };
              if (a.next_cursor == null)
                return { hasUnread: !1, nextCursor: void 0 };
              o = t === 0 ? (r?.nextCursor ?? a.next_cursor) : a.next_cursor;
            }
            return { hasUnread: r?.hasUnread ?? null, nextCursor: o };
          },
          refetchInterval: 3e4,
          refetchOnWindowFocus: `always`,
          staleTime: 3e4,
        };
      })),
      (Z = p(o, ({ get: e }) => {
        let t = e(Ue);
        return {
          enabled: e(_e) && e(Y) != null && e(Oe) !== !1,
          queryKey: [`space`, `mentions-inbox`, e(Y), e(I)],
          initialPageParam: ``,
          select: (e) =>
            t == null
              ? e
              : {
                  ...e,
                  pages: e.pages.map((e) => ({
                    ...e,
                    items: e.items.map((e) => ({
                      ...e,
                      read_at: e.read_at ?? t,
                    })),
                  })),
                },
          getNextPageParam: (e) => e.next_cursor ?? void 0,
          queryFn: ({ pageParam: e, signal: t }) =>
            re.safeGet(`/pages/mentions/inbox`, {
              parameters: { query: { cursor: e || void 0, limit: 20 } },
              signal: t,
            }),
          refetchInterval: 3e4,
          refetchOnMount: `always`,
          refetchOnWindowFocus: `always`,
          staleTime: 0,
        };
      })));
  }))();
}
function Ge(e) {
  let t = (0, Xe.c)(33),
    {
      defaultOpen: n,
      onOpenPage: r,
      isCurrent: i,
      captureNavigationGuard: a,
      sidebar: o,
    } = e,
    s = n !== void 0 && n,
    c = o !== void 0 && o,
    l = S(),
    u = (0, Q.useId)(),
    [f, ee] = (0, Q.useState)(s),
    { data: p } = K(X),
    h = K(d),
    _;
  t[0] !== p || t[1] !== l
    ? ((_ = p
        ? l.formatMessage({
            id: `codex.pages.mentions.activityUnread`,
            defaultMessage: `Activity, unread notifications`,
            description: `Accessible label for the Space activity bell when there are unread notifications`,
          })
        : l.formatMessage({
            id: `codex.pages.mentions.activity`,
            defaultMessage: `Activity`,
            description: `Accessible label for the Space activity bell`,
          })),
      (t[0] = p),
      (t[1] = l),
      (t[2] = _))
    : (_ = t[2]);
  let v = _,
    y = p ? P : B,
    b = p ? `[--blue-400:var(--color-background-info-solid)]` : void 0,
    x;
  t[3] !== y || t[4] !== p || t[5] !== b || t[6] !== c || t[7] !== h
    ? ((x =
        c || h
          ? (0, $.jsx)(ue, {
              className: b,
              icon: p ? { 16: L, 20: P } : { 16: se, 20: B },
            })
          : (0, $.jsx)(y, { className: b })),
      (t[3] = y),
      (t[4] = p),
      (t[5] = b),
      (t[6] = c),
      (t[7] = h),
      (t[8] = x))
    : (x = t[8]);
  let C = x,
    w;
  t[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((w = (0, $.jsx)(g, {
        id: `codex.pages.mentions.activity`,
        defaultMessage: `Activity`,
        description: `Accessible label for the Space activity bell`,
      })),
      (t[9] = w))
    : (w = t[9]);
  let T;
  t[10] !== C || t[11] !== v || t[12] !== c
    ? ((T = (0, $.jsx)(te, {
        cloneCustomTrigger: !0,
        tooltipContent: w,
        children: (0, $.jsx)(ne, {
          asChild: !0,
          children: c
            ? (0, $.jsx)(Ae, { "aria-label": v, uniform: !0, children: C })
            : (0, $.jsx)(m, {
                color: `ghost`,
                size: `inputIcon`,
                radius: `full`,
                "aria-label": v,
                children: C,
              }),
        }),
      })),
      (t[10] = C),
      (t[11] = v),
      (t[12] = c),
      (t[13] = T))
    : (T = t[13]);
  let E = c ? `start` : `end`,
    D;
  t[14] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((D = (0, $.jsx)(g, {
        id: `space.activity.title`,
        defaultMessage: `Activity`,
        description: `Heading for the activity feed on Space home`,
      })),
      (t[14] = D))
    : (D = t[14]);
  let O;
  t[15] === u
    ? (O = t[16])
    : ((O = (0, $.jsx)(fe, { id: u, className: `sr-only`, children: D })),
      (t[15] = u),
      (t[16] = O));
  let k;
  t[17] !== a || t[18] !== i || t[19] !== r || t[20] !== f
    ? ((k = f
        ? (0, $.jsx)(Ke, {
            onOpen: () => ee(!1),
            onOpenPage: r,
            isCurrent: i,
            captureNavigationGuard: a,
          })
        : null),
      (t[17] = a),
      (t[18] = i),
      (t[19] = r),
      (t[20] = f),
      (t[21] = k))
    : (k = t[21]);
  let A;
  t[22] !== k || t[23] !== O
    ? ((A = (0, $.jsxs)(`div`, {
        className: `flex flex-col`,
        children: [O, k],
      })),
      (t[22] = k),
      (t[23] = O),
      (t[24] = A))
    : (A = t[24]);
  let j;
  t[25] !== A || t[26] !== E || t[27] !== u
    ? ((j = (0, $.jsx)(H, {
        align: E,
        size: `large`,
        opaque: !0,
        disablePadding: !0,
        "aria-labelledby": u,
        children: A,
      })),
      (t[25] = A),
      (t[26] = E),
      (t[27] = u),
      (t[28] = j))
    : (j = t[28]);
  let M;
  return (
    t[29] !== f || t[30] !== j || t[31] !== T
      ? ((M = (0, $.jsxs)(W, { open: f, onOpenChange: ee, children: [T, j] })),
        (t[29] = f),
        (t[30] = j),
        (t[31] = T),
        (t[32] = M))
      : (M = t[32]),
    M
  );
}
function Ke(e) {
  let n = (0, Xe.c)(73),
    {
      searchQuery: i,
      onOpen: s,
      onOpenPage: l,
      isCurrent: u,
      captureNavigationGuard: d,
    } = e,
    f = pe(o),
    p = S(),
    h = de(),
    _ = me(),
    v = r(),
    y = K(Y),
    b = K(I),
    [x, C] = (0, Q.useState)(null),
    [w, T] = (0, Q.useState)(!1),
    [E, te] = (0, Q.useState)(!1),
    { data: D } = K(X),
    O = Me(),
    j = new Date(O).setHours(0, 0, 0, 0),
    M = new Date(j);
  M.setDate(M.getDate() - 1);
  let ne = (e) => {
      let t = Date.parse(e.created_at);
      return t >= j ? `today` : t >= M.getTime() ? `yesterday` : `earlier`;
    },
    {
      data: ae,
      fetchNextPage: oe,
      hasNextPage: N,
      isError: se,
      isFetchingNextPage: ce,
      isPending: P,
      refetch: ue,
    } = K(Z),
    fe = ae?.pages.flatMap(Je),
    F = (i ?? ``).trim().toLocaleLowerCase(),
    L = fe?.filter(
      (e) =>
        (!E || e.read_at == null) &&
        (!F ||
          e.page_title.toLocaleLowerCase().includes(F) ||
          e.actor_display_name?.toLocaleLowerCase().includes(F)),
    ),
    R = i !== void 0 && !w && !F ? L?.slice(0, 3) : L,
    z;
  n[0] !== y ||
  n[1] !== d ||
  n[2] !== p ||
  n[3] !== u ||
  n[4] !== v ||
  n[5] !== _ ||
  n[6] !== h ||
  n[7] !== s ||
  n[8] !== l ||
  n[9] !== x ||
  n[10] !== f ||
  n[11] !== b
    ? ((z = async (e) => {
        if (x != null || y == null) return;
        let n = d?.();
        C(e.notification_id);
        let r = () =>
          v() &&
          f.get(Y) === y &&
          f.get(I) === b &&
          f.get(_e) &&
          (u?.() ?? !0) &&
          (n?.() ?? !0) &&
          f.get(t)?.key === _.key;
        try {
          if (
            (await re.safePost(`/pages/mentions/inbox/{notification_id}/read`, {
              parameters: { path: { notification_id: e.notification_id } },
            }),
            r())
          ) {
            (f.query.invalidate(Z), f.query.invalidate(X), s?.());
            let t = {
              blockId: e.block_id,
              threadId: e.thread_id ?? void 0,
              messageId: e.message_id ?? void 0,
              requestId: e.notification_id,
            };
            l == null
              ? h(A(e.page_id, t))
              : l(e.page_id, { navigationTarget: t });
          }
        } catch {
          r() &&
            f.get(k).danger(
              p.formatMessage({
                id: `codex.pages.mentions.openError`,
                defaultMessage: `Could not open this mention. Try again.`,
                description: `Error when marking a Page mention notification read before navigating to its target`,
              }),
              {
                errorAnalytics: { toastId: `codex.pages.mentions.openError` },
              },
            );
        }
        v() && C(null);
      }),
      (n[0] = y),
      (n[1] = d),
      (n[2] = p),
      (n[3] = u),
      (n[4] = v),
      (n[5] = _),
      (n[6] = h),
      (n[7] = s),
      (n[8] = l),
      (n[9] = x),
      (n[10] = f),
      (n[11] = b),
      (n[12] = z))
    : (z = n[12]);
  let ge = z,
    B = F
      ? (0, $.jsx)(g, {
          id: `codex.pages.mentions.noMatches`,
          defaultMessage: `No matching mentions`,
          description: `Empty state when loaded Page mentions do not match the search`,
        })
      : (0, $.jsx)(g, {
          id: `codex.pages.mentions.noUnreadNotifications`,
          defaultMessage: `No unread notifications`,
          description: `Empty state when no notifications remain in the unread filter`,
        }),
    V = null;
  if (R?.length === 0 && !se && !P && !N) {
    let e;
    (n[13] === B
      ? (e = n[14])
      : ((e = (0, $.jsx)(Re, { children: B })), (n[13] = B), (n[14] = e)),
      (V = e));
  }
  let H;
  n[15] === P
    ? (H = n[16])
    : ((H = P
        ? (0, $.jsxs)(Re, {
            role: `status`,
            children: [
              (0, $.jsx)(a, { className: `icon-xs` }),
              (0, $.jsx)(g, {
                id: `codex.pages.mentions.inboxLoading`,
                defaultMessage: `Loading mentions…`,
                description: `Loading state while fetching the current workspace's Page mentions inbox`,
              }),
            ],
          })
        : null),
      (n[15] = P),
      (n[16] = H));
  let U;
  n[17] !== se || n[18] !== ue
    ? ((U = se
        ? (0, $.jsxs)(Re, {
            role: `alert`,
            tone: `danger`,
            children: [
              (0, $.jsx)(g, {
                id: `codex.pages.mentions.inboxError`,
                defaultMessage: `Could not load mentions`,
                description: `Error in the Page mentions inbox when notifications cannot be loaded`,
              }),
              (0, $.jsx)(m, {
                color: `secondary`,
                size: `compact`,
                onClick: () => {
                  ue();
                },
                children: (0, $.jsx)(g, {
                  id: `codex.pages.mentions.retry`,
                  defaultMessage: `Try again`,
                  description: `Button that retries loading Page mention notifications`,
                }),
              }),
            ],
          })
        : null),
      (n[17] = se),
      (n[18] = ue),
      (n[19] = U))
    : (U = n[19]);
  let ye;
  n[20] !== V || n[21] !== H || n[22] !== U
    ? ((ye = (0, $.jsxs)($.Fragment, { children: [H, U, V] })),
      (n[20] = V),
      (n[21] = H),
      (n[22] = U),
      (n[23] = ye))
    : (ye = n[23]);
  let W = ye,
    G =
      R != null && R.length > 0
        ? (0, $.jsx)(`ul`, {
            className: `flex shrink-0 flex-col select-none`,
            children: R.map((e, t) =>
              (0, $.jsxs)(
                `li`,
                {
                  children: [
                    i === void 0 && t > 0 && ne(e) !== ne(R[t - 1])
                      ? (0, $.jsx)(`div`, {
                          className: `px-4 py-3 text-sm text-secondary`,
                          children: Ye(ne(e)),
                        })
                      : null,
                    (0, $.jsx)(Te, {
                      density: `row`,
                      titleWrap: !0,
                      icon: (0, $.jsx)(Ie, {
                        size: `inline`,
                        accountUserId: e.actor_account_user_id,
                        name: e.actor_display_name ?? `?`,
                      }),
                      isDisabled: x != null,
                      isSelected: !1,
                      onSelect: () => {
                        ge(e);
                      },
                      secondLine: (0, $.jsx)(`span`, {
                        className: `text-sm text-secondary`,
                        children: (0, $.jsx)(Pe, {
                          dateString: e.created_at,
                          format: `relative`,
                        }),
                      }),
                      title: (0, $.jsx)(`span`, {
                        className: c(
                          `text-sm`,
                          e.read_at == null ? `text-default` : `text-tertiary`,
                        ),
                        children: (0, $.jsx)(g, {
                          id: `codex.pages.mentions.notificationSentence`,
                          defaultMessage: `{knownActor, select, true {{actor}} other {Someone}} mentioned you in {page}`,
                          description: `Notification sentence. actor is the person who mentioned the recipient; page is the full Page title.`,
                          values: {
                            knownActor: e.actor_display_name != null,
                            actor: e.actor_display_name,
                            page: e.page_title,
                          },
                        }),
                      }),
                      rightText:
                        e.read_at == null
                          ? (0, $.jsx)(`span`, {
                              className: `size-2 shrink-0 rounded-full bg-chart-blue`,
                              role: `img`,
                              "aria-label": p.formatMessage({
                                id: `codex.pages.mentions.unread`,
                                defaultMessage: `Unread`,
                                description: `Accessible indication that a Page mention notification has not been read`,
                              }),
                            })
                          : null,
                    }),
                  ],
                },
                e.notification_id,
              ),
            ),
          })
        : null,
    q =
      N && (i === void 0 || w || F)
        ? (0, $.jsx)(`div`, {
            className: `flex shrink-0 flex-col gap-2`,
            children: (0, $.jsx)(m, {
              color: `secondary`,
              loading: ce,
              size: `compact`,
              onClick: () => {
                oe();
              },
              children: (0, $.jsx)(g, {
                id: `codex.pages.mentions.more`,
                defaultMessage: `Show more`,
                description: `Loads the next page of mention notifications`,
              }),
            }),
          })
        : null;
  if (i === void 0) {
    if (fe?.length === 0 && V != null) {
      let e;
      n[24] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)(ee, { asset: ve })), (n[24] = e))
        : (e = n[24]);
      let t;
      return (
        n[25] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((t = (0, $.jsx)(ke, {
              className: `select-none`,
              layout: `popover`,
              illustration: e,
              illustrationSize: `tile`,
              spacing: `default`,
              title: (0, $.jsx)(`h2`, {
                children: (0, $.jsx)(g, {
                  id: `codex.pages.mentions.emptyTitle`,
                  defaultMessage: `No notifications yet`,
                  description: `Heading for a completely empty Space notification history`,
                }),
              }),
              description: (0, $.jsx)(g, {
                id: `codex.pages.mentions.emptyDescription`,
                defaultMessage: `You’ll get notified when someone shares something with you or mentions you.`,
                description: `Explanation below the empty Space notification history`,
              }),
            })),
            (n[25] = t))
          : (t = n[25]),
        t
      );
    }
    let e = R?.[0] == null ? `today` : ne(R[0]),
      t;
    n[26] === e ? (t = n[27]) : ((t = Ye(e)), (n[26] = e), (n[27] = t));
    let r;
    n[28] === p
      ? (r = n[29])
      : ((r = p.formatMessage({
          id: `codex.pages.mentions.filter`,
          defaultMessage: `Filter notifications`,
          description: `Open notification filter menu`,
        })),
        (n[28] = p),
        (n[29] = r));
    let i;
    n[30] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((i = (0, $.jsx)(be, {})), (n[30] = i))
      : (i = n[30]);
    let a;
    n[31] === r
      ? (a = n[32])
      : ((a = (0, $.jsx)(m, {
          color: `ghost`,
          size: `iconCircleSm`,
          "aria-label": r,
          children: i,
        })),
        (n[31] = r),
        (n[32] = a));
    let o = E ? `unread` : `all`,
      s;
    n[33] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((s = (e) => te(e === `unread`)), (n[33] = s))
      : (s = n[33]);
    let c;
    n[34] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((c = (0, $.jsx)(ie.RadioItem, {
          value: `all`,
          children: (0, $.jsx)(g, {
            id: `codex.pages.mentions.filterAll`,
            defaultMessage: `All notifications`,
            description: `Show both read and unread Page notifications`,
          }),
        })),
        (n[34] = c))
      : (c = n[34]);
    let l;
    n[35] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((l = (0, $.jsx)(ie.RadioItem, {
          value: `unread`,
          children: (0, $.jsx)(g, {
            id: `codex.pages.mentions.filterUnread`,
            defaultMessage: `Unread only`,
            description: `Show only unread Page notifications`,
          }),
        })),
        (n[35] = l))
      : (l = n[35]);
    let u;
    n[36] === o
      ? (u = n[37])
      : ((u = (0, $.jsxs)(ie.RadioGroup, {
          value: o,
          onValueChange: s,
          children: [c, l],
        })),
        (n[36] = o),
        (n[37] = u));
    let d;
    n[38] !== u || n[39] !== a
      ? ((d = (0, $.jsx)(he, { align: `end`, triggerButton: a, children: u })),
        (n[38] = u),
        (n[39] = a),
        (n[40] = d))
      : (d = n[40]);
    let h = x != null || (!D && !fe?.some(qe)),
      _;
    n[41] === f
      ? (_ = n[42])
      : ((_ = () => void Ve(f)), (n[41] = f), (n[42] = _));
    let v;
    n[43] === p
      ? (v = n[44])
      : ((v = p.formatMessage({
          id: `codex.pages.mentions.markAllRead`,
          defaultMessage: `Mark all as read`,
          description: `Mark every unread Page notification in this workspace as read`,
        })),
        (n[43] = p),
        (n[44] = v));
    let y;
    n[45] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((y = (0, $.jsx)(le, {})), (n[45] = y))
      : (y = n[45]);
    let b;
    n[46] !== h || n[47] !== _ || n[48] !== v
      ? ((b = (0, $.jsx)(m, {
          color: `ghost`,
          size: `iconCircleSm`,
          disabled: h,
          onClick: _,
          "aria-label": v,
          children: y,
        })),
        (n[46] = h),
        (n[47] = _),
        (n[48] = v),
        (n[49] = b))
      : (b = n[49]);
    let S;
    n[50] !== d || n[51] !== b
      ? ((S = (0, $.jsxs)(`div`, {
          className: `flex items-center gap-2`,
          children: [d, b],
        })),
        (n[50] = d),
        (n[51] = b),
        (n[52] = S))
      : (S = n[52]);
    let C;
    n[53] !== S || n[54] !== t
      ? ((C = (0, $.jsxs)(`div`, {
          className: `flex shrink-0 items-center justify-between border-b border-default px-4 py-3 text-sm select-none`,
          children: [t, S],
        })),
        (n[53] = S),
        (n[54] = t),
        (n[55] = C))
      : (C = n[55]);
    let w;
    n[56] !== G || n[57] !== q || n[58] !== W
      ? ((w = (0, $.jsxs)(`div`, {
          className: `flex min-h-0 flex-col gap-2 overflow-y-auto p-4`,
          children: [W, G, q],
        })),
        (n[56] = G),
        (n[57] = q),
        (n[58] = W),
        (n[59] = w))
      : (w = n[59]);
    let T;
    return (
      n[60] !== C || n[61] !== w
        ? ((T = (0, $.jsxs)(`div`, {
            className: `flex max-h-96 flex-col`,
            children: [C, w],
          })),
          (n[60] = C),
          (n[61] = w),
          (n[62] = T))
        : (T = n[62]),
      T
    );
  }
  let xe;
  n[63] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((xe = (0, $.jsx)(g, {
        id: `space.activity.title`,
        defaultMessage: `Activity`,
        description: `Heading for the activity feed on Space home`,
      })),
      (n[63] = xe))
    : (xe = n[63]);
  let J;
  n[64] !== w || n[65] !== N || n[66] !== L?.length
    ? ((J =
        (L?.length ?? 0) > 3 || N
          ? (0, $.jsx)(m, {
              color: `ghost`,
              size: `toolbar`,
              onClick: () => T(!w),
              children: w
                ? (0, $.jsx)(g, {
                    id: `codex.pages.mentions.showLess`,
                    defaultMessage: `Show less`,
                    description: `Collapse the mentions preview on Space home`,
                  })
                : (0, $.jsx)(g, {
                    id: `codex.pages.mentions.viewAll`,
                    defaultMessage: `View all`,
                    description: `Expand the mentions preview on Space home`,
                  }),
            })
          : null),
      (n[64] = w),
      (n[65] = N),
      (n[66] = L?.length),
      (n[67] = J))
    : (J = n[67]);
  let Se;
  return (
    n[68] !== G || n[69] !== q || n[70] !== W || n[71] !== J
      ? ((Se = (0, $.jsxs)(Be, {
          title: xe,
          compact: !0,
          actions: J,
          children: [W, G, q],
        })),
        (n[68] = G),
        (n[69] = q),
        (n[70] = W),
        (n[71] = J),
        (n[72] = Se))
      : (Se = n[72]),
    Se
  );
}
function qe(e) {
  return e.read_at == null;
}
function Je(e) {
  return e.items;
}
function Ye(e) {
  return (0, $.jsx)(g, {
    id: `codex.pages.mentions.dateGroup`,
    defaultMessage: `{group, select, today {Today} yesterday {Yesterday} other {Earlier}}`,
    description: `Heading grouping Page notifications by their date relative to today`,
    values: { group: e },
  });
}
var Xe, Q, $;
function Ze() {
  return (Ze = e(() => {
    ((Xe = ye()),
      u(),
      w(),
      ce(),
      D(),
      (Q = ae()),
      _(),
      O(),
      R(),
      v(),
      Le(),
      V(),
      De(),
      x(),
      G(),
      Ce(),
      ge(),
      Ne(),
      l(),
      j(),
      C(),
      y(),
      Se(),
      h(),
      U(),
      Fe(),
      J(),
      f(),
      E(),
      we(),
      oe(),
      xe(),
      ze(),
      We(),
      ($ = N()));
  }))();
}
Ze();
export { Ke as PageActivityFeed, Ge as PageActivityMenu };
//# sourceMappingURL=inbox-6333b077c09e.js.map
