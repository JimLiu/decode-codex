const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./library-empty-trash-d60100591996.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./reset-image-library-state-acd4cb23c6bc.js",
      "./library-trash-analytics-6e28c0d49116.js",
      "./library-item-dialogs-1315219e5e7a.js",
      "./library-delete-analytics-a140048572e2.js",
      "./library-item-actions-85eeb0428dd7.js",
      "./chatgpt_engagement-c4bdc2e975a1.js",
      "./library-file-download-16ba4737cabb.js",
      "./library-page-actions-7277082babd0.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as t,
  Ci as n,
  Hcn as r,
  ME as i,
  Nin as a,
  Oin as o,
  PE as s,
  Qun as c,
  Rin as ee,
  Ry as l,
  Si as te,
  Sin as ne,
  TE as u,
  UPt as d,
  US as re,
  Ucn as f,
  YPt as ie,
  YS as p,
  ZS as ae,
  _E as oe,
  _i as m,
  aB as h,
  ajt as se,
  bi as ce,
  cC as le,
  cfn as ue,
  cjt as de,
  eln as fe,
  f7t as pe,
  hE as me,
  jjt as he,
  kjt as ge,
  lA as _e,
  lkt as ve,
  m7t as ye,
  mkt as be,
  oB as xe,
  oC as Se,
  pC as Ce,
  sA as we,
  sfn as g,
  t8 as Te,
  tC as _,
  vi as Ee,
  vtt as v,
  wE as De,
  wi as Oe,
  xi as y,
  y7t as b,
  yi as ke,
  zy as x,
} from "./app-shared-122c56612a72.js";
import {
  CJ as Ae,
  D5t as S,
  I$t as je,
  Iot as Me,
  Jen as Ne,
  L$t as Pe,
  Mqt as C,
  O5t as Fe,
  Oat as Ie,
  R5t as Le,
  Yen as Re,
  dot as ze,
  eot as Be,
  etn as w,
  got as Ve,
  ien as T,
  jqt as He,
  kat as Ue,
  lot as E,
  ren as We,
  s7t as Ge,
  ttn as Ke,
  wJ as D,
} from "./app-initial-69cd8dbddec5.js";
import { n as O, t as qe } from "./space-empty-state-72c16b262f78.js";
import {
  C as Je,
  S as Ye,
  T as Xe,
  a as k,
  b as Ze,
  m as Qe,
  n as $e,
  r as et,
  t as tt,
  w as nt,
  x as rt,
  y as it,
} from "./library-selection-toolbar-cd3ccf0ac5d6.js";
import {
  a as at,
  r as ot,
  s as st,
  t as ct,
} from "./library-item-layout-4b6fd15870ae.js";
import { a as lt, i as A, r as ut } from "./state-4691ce89a42b.js";
import { n as dt, r as j } from "./library-masonry-994352c5ca28.js";
import { a as ft, o as M } from "./library-item-a930294c6ea0.js";
function N(e) {
  let t = (0, St.c)(7),
    { kind: n, scrollContainerRef: r, onSelectionToolbarMount: i } = e,
    a = b(Ne),
    o = b(ve),
    s = `${o}:${a}:${n}`,
    c;
  return (
    t[0] !== a ||
    t[1] !== n ||
    t[2] !== i ||
    t[3] !== r ||
    t[4] !== s ||
    t[5] !== o
      ? ((c = (0, I.jsx)(
          P,
          {
            accountId: a,
            userId: o,
            kind: n,
            scrollContainerRef: r,
            onSelectionToolbarMount: i,
          },
          s,
        )),
        (t[0] = a),
        (t[1] = n),
        (t[2] = i),
        (t[3] = r),
        (t[4] = s),
        (t[5] = o),
        (t[6] = c))
      : (c = t[6]),
    c
  );
}
function P(e) {
  let t = (0, St.c)(77),
    {
      accountId: n,
      userId: o,
      kind: s,
      scrollContainerRef: c,
      onSelectionToolbarMount: u,
    } = e,
    d = ye(Be),
    f = ee(),
    p = b(Ve),
    oe = b(Me),
    m = b(ze),
    [h, ue] = (0, F.useState)(null),
    [de, fe] = (0, F.useState)(!1),
    pe;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((pe = new Set()), (t[0] = pe))
    : (pe = t[0]);
  let [he, be] = (0, F.useState)(pe),
    Ce;
  t[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ce = { selectedIds: new Set(), anchor: null }), (t[1] = Ce))
    : (Ce = t[1]);
  let [we, g] = (0, F.useState)(Ce),
    [_, v] = (0, F.useState)(null),
    De = s === `page`,
    y;
  t[2] === De ? (y = t[3]) : ((y = { enabled: De }), (t[2] = De), (t[3] = y));
  let ke = b(Je, y),
    x,
    S;
  t[4] === ke
    ? ((x = t[5]), (S = t[6]))
    : (({ data: x, ...S } = ke), (t[4] = ke), (t[5] = x), (t[6] = S));
  let Pe = s === `space`,
    C;
  t[7] === Pe ? (C = t[8]) : ((C = { enabled: Pe }), (t[7] = Pe), (t[8] = C));
  let Ie = b(nt, C),
    w,
    T;
  t[9] === Ie
    ? ((w = t[10]), (T = t[11]))
    : (({ data: w, ...T } = Ie), (t[9] = Ie), (t[10] = w), (t[11] = T));
  let {
      fetchNextPage: E,
      hasNextPage: D,
      isError: O,
      isFetching: Xe,
      isFetchingNextPage: k,
      isFetchNextPageError: Ze,
      isLoading: $e,
      refetch: rt,
    } = s === `page` ? S : T,
    st = s === `page` ? x : w,
    A = x?.pages.flatMap(xt).filter((e) => !he.has(e.page_id)),
    j = w?.pages.flatMap(bt),
    M = st?.pages[0]?.archive_retention_days,
    N =
      $e ||
      (Xe &&
        (st == null || (s === `page` ? A?.length === 0 : j?.length === 0))),
    P = b(Ye),
    L =
      (s === `page` || (P && d.value.basePath === `/space`)) &&
      d.value.search.trim() === `` &&
      d.value.categories.length === 0 &&
      d.value.sources.length === 0 &&
      !N &&
      !O &&
      !D &&
      (s === `page` ? A?.length === 0 : j?.length === 0),
    R = h != null || $e || k,
    z = A?.filter((e) =>
      (e.title || e.page_id)
        .toLocaleLowerCase(f.locale)
        .includes(d.value.search.trim().toLocaleLowerCase(f.locale)),
    );
  m != null &&
    z?.sort((e, t) => {
      let n = (e.title || e.page_id).localeCompare(
          t.title || t.page_id,
          f.locale,
          { numeric: !0, sensitivity: `base` },
        ),
        r = n;
      if (m.key !== `name`) {
        let n = m.key === `size` ? e.size_bytes : Date.parse(e.archived_at),
          i = m.key === `size` ? t.size_bytes : Date.parse(t.archived_at),
          a = n == null || !Number.isFinite(n) || (m.key === `size` && n < 0),
          o = i == null || !Number.isFinite(i) || (m.key === `size` && i < 0);
        if (a !== o) return a ? 1 : -1;
        r = a || o ? 0 : n - i;
      }
      return (m.direction === `asc` ? r : -r) || n;
    });
  let B = A?.filter((e) => we.selectedIds.has(e.page_id)),
    V = (B?.length ?? 0) > 0,
    Tt = (e, t, n) => {
      let r = n !== void 0 && n;
      R ||
        g((n) =>
          Qe({
            ...n,
            orderedIds: z?.map(yt),
            id: e,
            selected: t,
            extendRange: r,
          }),
        );
    },
    Et;
  t[12] !== n ||
  t[13] !== he ||
  t[14] !== f ||
  t[15] !== s ||
  t[16] !== d ||
  t[17] !== o
    ? ((Et = async (e, t) => {
        if (
          n == null ||
          d.get(Ne) !== n ||
          d.get(ve) !== o ||
          (s === `space` && e !== `restore`)
        )
          return !1;
        let r = Re(d, n, o),
          i = new Map(
            e === `restore` && s === `page`
              ? t.map((e) => [
                  e,
                  We(_e(d), {
                    action: `restore_page`,
                    documentType: `unknown`,
                    completionMilestone: `content_usable`,
                  }),
                ])
              : [],
          ),
          a = d.get(Ke, { accountId: n, userId: o });
        return (
          ue(t[0] ?? `empty`),
          (async () => {
            let c = t;
            if (e === `empty`) {
              let e = new Set(),
                t;
              do {
                let n = await se.safeGet(`/pages/archived`, {
                  parameters: { query: { cursor: t, limit: 50 } },
                  signal: r.signal,
                });
                for (let t of n.items) he.has(t.page_id) || e.add(t.page_id);
                t = n.next_cursor ?? void 0;
              } while (t != null);
              c = [...e];
            }
            let ee = await xe(
              c,
              async (t) => {
                for (let n = 0; !r.signal.aborted; n += 1) {
                  try {
                    return (
                      s === `space`
                        ? await se.safePost(`/spaces/{space_id}/restore`, {
                            parameters: { path: { space_id: t } },
                            signal: r.signal,
                            expectedErrorStatuses: [409],
                          })
                        : await se.safePost(
                            e === `restore`
                              ? `/pages/{page_id}/restore`
                              : `/pages/{page_id}/delete-forever`,
                            {
                              parameters: { path: { page_id: t } },
                              signal: r.signal,
                              expectedErrorStatuses:
                                e === `restore` ? [409] : void 0,
                            },
                          ),
                      i.get(t)?.milestone(`operation_accepted`),
                      t
                    );
                  } catch (a) {
                    let o = a;
                    if (
                      e !== `restore` ||
                      n >= 2 ||
                      r.signal.aborted ||
                      !(o instanceof ge) ||
                      o.status !== 409 ||
                      o.retryable !== !0
                    )
                      return (
                        i
                          .get(t)
                          ?.finish(r.signal.aborted ? `unobserved` : `failure`),
                        null
                      );
                  }
                  await new Promise((e) => {
                    let t = () => {
                        (clearTimeout(i),
                          r.signal.removeEventListener(`abort`, t),
                          e());
                      },
                      i = setTimeout(t, 500 * 2 ** n);
                    r.signal.addEventListener(`abort`, t, { once: !0 });
                  });
                }
                return null;
              },
              { concurrency: e === `restore` ? 1 : 4, signal: r.signal },
            );
            if (r.signal.aborted) return !1;
            let l = new Set(ee.filter(vt));
            e !== `restore` && be((e) => new Set([...e, ...l]));
            let te = a.filter(
              (e) =>
                (e.spaceId == null ? `page` : `space`) === s && l.has(e.id),
            );
            (d.set(Ke, { accountId: n, userId: o }, (e) =>
              e.filter((e) => !te.includes(e)),
            ),
              g((e) => ({
                ...e,
                selectedIds: new Set(
                  [...e.selectedIds].filter((e) => !l.has(e)),
                ),
              })),
              v((e) => {
                let t = e?.pages.filter((e) => !l.has(e.page_id));
                return e != null && t?.length ? { ...e, pages: t } : null;
              }));
            let ne = [
              d.query.invalidate(Je),
              d.query.invalidate(nt),
              d.query.invalidate(Ge),
              Fe(d),
            ];
            if (e === `restore` && l.size > 0) {
              ne.push(
                d.queryClient.invalidateQueries({
                  queryKey: [`library-api`, n, o, `browse`],
                }),
              );
              for (let { queryKey: e, state: t } of d.queryClient
                .getQueryCache()
                .findAll({ queryKey: [`space`, `page`, n] })) {
                if (
                  e[4] !== `ancestry` ||
                  e[5] !== o ||
                  typeof e[3] != `string`
                )
                  continue;
                let n = e[3],
                  r = d.queryClient.getQueryData(e)?.metadata;
                ((s === `page` && l.has(n)) ||
                  te.some((e) => e.pageIds.has(n)) ||
                  r?.access.can_read === !1 ||
                  r?.deleted_at != null ||
                  (t.error instanceof ge &&
                    [403, 404, 410].includes(t.error.status))) &&
                  (d.query.invalidate(Le, n, { refetchType: `none` }),
                  ne.push(d.query.fetch(Le, n).then(_t)));
              }
            }
            return (
              await Promise.allSettled(ne),
              !r.signal.aborted && l.size === c.length
            );
          })()
            .catch(gt)
            .then(
              (t) => (
                !t &&
                  !r.signal.aborted &&
                  d.get(ie).danger(
                    e === `restore`
                      ? f.formatMessage({
                          id: `codex.space.sidebar.restoreError`,
                          defaultMessage: `Could not restore item`,
                          description: `Notification when restoring a deleted Page or Space from Trash fails`,
                        })
                      : f.formatMessage({
                          id: `codex.space.trash.deleteError`,
                          defaultMessage: `Some pages couldn't be deleted. Try again.`,
                          description: `Pages Trash failure toast when loading all trashed Pages or permanently deleting one or more Pages fails. Failed Pages remain available for retry.`,
                        }),
                    {
                      errorAnalytics: {
                        toastId:
                          e === `restore`
                            ? `codex.space.sidebar.restoreError`
                            : `codex.space.trash.deleteError`,
                      },
                    },
                  ),
                t
              ),
            )
            .finally(() => {
              for (let e of i.values()) e.dispose();
              (r.stop(), r.signal.aborted || ue(null));
            })
        );
      }),
      (t[12] = n),
      (t[13] = he),
      (t[14] = f),
      (t[15] = s),
      (t[16] = d),
      (t[17] = o),
      (t[18] = Et))
    : (Et = t[18]);
  let H = Et,
    Dt;
  t[19] !== f || t[20] !== s
    ? ((Dt = f.formatMessage(
        {
          id: `codex.space.trash.items.label`,
          defaultMessage: `{kind, select, page {Pages in Trash} other {Spaces in Trash}}`,
          description: `Accessible label for the selected Page or Space recovery list in Library Trash. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
        },
        { kind: s },
      )),
      (t[19] = f),
      (t[20] = s),
      (t[21] = Dt))
    : (Dt = t[21]);
  let Ot = Dt,
    U = z?.map((e) => ({
      id: e.page_id,
      content: (0, I.jsx)(je, {
        title: e.title || e.page_id,
        iconSize: p === `list` ? 20 : 32,
        children: (t) => {
          let { icon: n, title: o } = t,
            s = we.selectedIds.has(e.page_id),
            c = (t) => Tt(e.page_id, t?.shiftKey || !s, t?.shiftKey),
            ee = (0, I.jsx)(`span`, {
              className: r(
                `relative flex items-center`,
                (p === `grid` ? !s : !V) &&
                  `opacity-0 group-hover:opacity-100 group-has-[:focus-visible]:opacity-100`,
              ),
              onClickCapture: (t) => {
                t.shiftKey && (t.preventDefault(), Tt(e.page_id, !s, !0));
              },
              children: (0, I.jsx)(l, {
                checked: s,
                disabled: R,
                variant: p === `grid` ? `overlay` : `default`,
                onCheckedChange: (t) => Tt(e.page_id, t),
                "aria-label": f.formatMessage(
                  {
                    id: `codex.space.trash.selectPage`,
                    defaultMessage: `Select {name}`,
                    description: `Select a deleted Page in Trash; name is its title`,
                  },
                  { name: o },
                ),
              }),
            }),
            u = V
              ? null
              : (0, I.jsxs)(Se, {
                  align: `end`,
                  contentWidth: `menu`,
                  disabled: R,
                  triggerButton: (0, I.jsx)(i, {
                    color: p === `list` ? `ghost` : `cardAction`,
                    size: `inputIcon`,
                    radius: `full`,
                    disabled: R,
                    loading: h === e.page_id,
                    "aria-label": f.formatMessage(
                      {
                        id: `libraryNext.actions.menu`,
                        defaultMessage: `Open actions menu for {name}`,
                        description: `Accessible label for a Library item's overflow menu; name is the file or folder title`,
                      },
                      { name: o },
                    ),
                    children: (0, I.jsx)(Te, {}),
                  }),
                  children: [
                    (0, I.jsx)(le.Item, {
                      leftIcon: (0, I.jsx)(me, {
                        icon: { assets: { 16: Oe, 20: te } },
                      }),
                      onSelect: () => v({ type: `restore`, pages: [e] }),
                      children: (0, I.jsx)(a, {
                        id: `codex.space.trash.restore`,
                        defaultMessage: `Restore`,
                        description: `Action in a deleted Page's overflow menu in Library Trash that restores the Page and its nested Pages`,
                      }),
                    }),
                    (0, I.jsx)(le.Item, {
                      tone: `danger`,
                      leftIcon: (0, I.jsx)(me, {
                        icon: { assets: { 16: ce, 20: Ee } },
                      }),
                      onSelect: () => v({ type: `deleteForever`, pages: [e] }),
                      children: (0, I.jsx)(a, {
                        id: `library.trash.actions.permanentlyDelete`,
                        defaultMessage: `Permanently delete`,
                        description: `Overflow menu action that asks for confirmation before permanently deleting one Library file from Trash`,
                      }),
                    }),
                  ],
                }),
            re = (0, I.jsx)(ne, {
              value: e.archived_at,
              month: `short`,
              day: `numeric`,
            });
          return p === `grid`
            ? (0, I.jsx)(ct, {
                name: o,
                square: !0,
                actions: u,
                onOpen: c,
                selected: s,
                selection: ee,
                selectionActive: V,
                children: (0, I.jsx)(ot, {
                  heading: o,
                  artwork: n,
                  footer: re,
                }),
              })
            : (0, I.jsx)(at, {
                name: o,
                onOpen: c,
                selected: s,
                selection: ee,
                artwork: n,
                activity: re,
                source: d.value.basePath === `/space` ? `—` : void 0,
                sizeBeforeDate: !0,
                detail: oe ? (0, I.jsx)(ft, { bytes: e.size_bytes }) : void 0,
                actions: u,
              });
        },
      }),
    })),
    W;
  if (s === `page`) {
    let e;
    (t[22] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, I.jsx)(a, {
          id: `codex.space.trash.pagesDescription`,
          defaultMessage: `Restore pages you've recently deleted. Pages are deleted forever after 30 days.`,
          description: `Banner above Pages Trash explaining restoration and the 30 day retention period`,
        })),
        (t[22] = e))
      : (e = t[22]),
      (W = e));
  } else if (M != null) {
    let e;
    (t[23] === M
      ? (e = t[24])
      : ((e = (0, I.jsx)(a, {
          id: `codex.space.sidebar.archivedDescriptionWithRetention`,
          defaultMessage: `Newly deleted items are permanently deleted after {days, plural, one {# day} other {# days}}. Restore items to see them in Spaces again.`,
          description: `Explanation for the Page and Space lists in Library Trash when automatic deletion is enabled. Older items may have been deleted before this policy applied. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
          values: { days: M },
        })),
        (t[23] = M),
        (t[24] = e)),
      (W = e));
  } else {
    let e;
    (t[25] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, I.jsx)(a, {
          id: `codex.space.sidebar.archivedDescription`,
          defaultMessage: `Restore deleted items to see them in Spaces again`,
          description: `Explanation for the Page and Space recovery lists in Library Trash. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
        })),
        (t[25] = e))
      : (e = t[25]),
      (W = e));
  }
  let kt = V && z?.every((e) => we.selectedIds.has(e.page_id)),
    At = V;
  V && !kt && (At = `indeterminate`);
  let jt = L
      ? null
      : (0, I.jsx)(it, {
          showEmptyFileTrash: !1,
          emptyTrashAction:
            s === `page`
              ? {
                  label:
                    d.value.basePath === `/space`
                      ? (0, I.jsx)(a, {
                          id: `library.emptyTrash.shortAction`,
                          defaultMessage: `Empty trash`,
                          description: `Trash banner action that opens a confirmation before permanently deleting items of the selected type`,
                        })
                      : (0, I.jsx)(a, {
                          id: `codex.space.trash.emptyPages`,
                          defaultMessage: `Empty pages trash`,
                          description: `Trash banner button to open the confirmation for permanently deleting all trashed Pages`,
                        }),
                  disabled: R || !A?.length,
                  onClick: () => fe(!0),
                }
              : void 0,
          content: W,
        }),
    Mt = ut,
    Nt = st != null,
    G;
  t[26] === O
    ? (G = t[27])
    : ((G = O
        ? (0, I.jsx)(a, {
            id: `codex.space.sidebar.archivedLoadError`,
            defaultMessage: `Some deleted items could not be loaded`,
            description: `Partial loading error for the Page and Space recovery lists in Library Trash`,
          })
        : null),
      (t[26] = O),
      (t[27] = G));
  let K;
  t[28] !== E || t[29] !== Ze || t[30] !== rt
    ? ((K = () => {
        Ze ? E({ cancelRefetch: !1 }) : rt();
      }),
      (t[28] = E),
      (t[29] = Ze),
      (t[30] = rt),
      (t[31] = K))
    : (K = t[31]);
  let q;
  t[32] === E
    ? (q = t[33])
    : ((q = () => void E({ cancelRefetch: !1 })), (t[32] = E), (t[33] = q));
  let J;
  t[34] !== D || t[35] !== k || t[36] !== q
    ? ((J = (0, I.jsx)(Ae, {
        hasNextPage: D,
        isFetchingNextPage: k,
        onLoadNextPage: q,
      })),
      (t[34] = D),
      (t[35] = k),
      (t[36] = q),
      (t[37] = J))
    : (J = t[37]);
  let Y;
  t[38] !== W || t[39] !== s || t[40] !== L || t[41] !== P
    ? ((Y = L
        ? (0, I.jsx)(qe, {
            view: P ? `trash` : `trash-pages`,
            description: s === `space` ? W : void 0,
          })
        : null),
      (t[38] = W),
      (t[39] = s),
      (t[40] = L),
      (t[41] = P),
      (t[42] = Y))
    : (Y = t[42]);
  let Pt =
      s === `space`
        ? (0, I.jsxs)(I.Fragment, {
            children: [
              j
                ?.filter((e) =>
                  e.name
                    .toLocaleLowerCase(f.locale)
                    .includes(
                      d.value.search.trim().toLocaleLowerCase(f.locale),
                    ),
                )
                .map((e) =>
                  (0, I.jsxs)(
                    `div`,
                    {
                      className: `flex items-center justify-between gap-2 rounded-lg border border-default p-3`,
                      children: [
                        (0, I.jsx)(`span`, {
                          className: `min-w-0 truncate`,
                          children: e.name,
                        }),
                        (0, I.jsx)(i, {
                          color: `secondary`,
                          size: `compact`,
                          loading: h === e.id,
                          disabled: R,
                          onClick: () => void H(`restore`, [e.id]),
                          children: (0, I.jsx)(a, {
                            id: `codex.space.sidebar.restoreSpace`,
                            defaultMessage: `Restore Space`,
                            description: `Restore a deleted Space and its Pages from Trash. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
                          }),
                        }),
                      ],
                    },
                    e.id,
                  ),
                ),
              j?.length === 0 && !D && !O && !L
                ? (0, I.jsx)(He, {
                    layout: `browse`,
                    title: (0, I.jsx)(a, {
                      id: `codex.space.trash.items.empty`,
                      defaultMessage: `{kind, select, page {No pages in Trash} other {No spaces in Trash}}`,
                      description: `Empty state for the selected Page or Space recovery list in Library Trash. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
                      values: { kind: s },
                    }),
                  })
                : null,
            ],
          })
        : null,
    Ft =
      s === `page` && U?.length === 0 && !D && !O && !L
        ? (0, I.jsx)(He, {
            layout: `browse`,
            title: (0, I.jsx)(a, {
              id: `codex.space.trash.pages.empty`,
              defaultMessage: `No pages found`,
              description: `Empty state for Pages in Library Trash when there are no deleted Pages or none match the search`,
            }),
          })
        : null,
    It =
      s === `page` &&
      U != null &&
      (U.length > 0 || D) &&
      (p === `grid`
        ? (0, I.jsx)(`div`, {
            className: `pt-4`,
            children: (0, I.jsx)(dt, { items: U }),
          })
        : (0, I.jsxs)(`div`, {
            className: `-mx-[var(--padding-row-cell-x,var(--padding-row-x))]`,
            role: `grid`,
            tabIndex: -1,
            "aria-label": Ot,
            onKeyDown: lt,
            children: [
              (0, I.jsx)(et, {
                showSource: d.value.basePath === `/space`,
                selection: (0, I.jsx)(`span`, {
                  className: r(
                    `relative flex items-center`,
                    !V &&
                      `opacity-0 group-hover:opacity-100 group-has-[:focus-visible]:opacity-100`,
                  ),
                  children: (0, I.jsx)(l, {
                    disabled: R,
                    checked: At,
                    onCheckedChange: () =>
                      g({
                        anchor: null,
                        selectedIds: new Set(V ? [] : z?.map(ht)),
                      }),
                    "aria-label": f.formatMessage(
                      {
                        id: `codex.space.trash.selectAll`,
                        defaultMessage: `{selected, select, true {Clear selection} other {Select all}}`,
                        description: `Pages Trash header checkbox, clears an existing selection or selects all loaded Pages`,
                      },
                      { selected: V },
                    ),
                  }),
                }),
              }),
              U.map(mt),
            ],
          })),
    X;
  t[43] !== Mt ||
  t[44] !== N ||
  t[45] !== Nt ||
  t[46] !== G ||
  t[47] !== K ||
  t[48] !== J ||
  t[49] !== Y ||
  t[50] !== Pt ||
  t[51] !== Ft ||
  t[52] !== It ||
  t[53] !== p
    ? ((X = (0, I.jsxs)(Mt, {
        loading: N,
        hasData: Nt,
        viewMode: p,
        squareLoading: !0,
        error: G,
        onRetry: K,
        pagination: J,
        children: [Y, Pt, Ft, It],
      })),
      (t[43] = Mt),
      (t[44] = N),
      (t[45] = Nt),
      (t[46] = G),
      (t[47] = K),
      (t[48] = J),
      (t[49] = Y),
      (t[50] = Pt),
      (t[51] = Ft),
      (t[52] = It),
      (t[53] = p),
      (t[54] = X))
    : (X = t[54]);
  let Z;
  t[55] !== R || t[56] !== s || t[57] !== u || t[58] !== c || t[59] !== B
    ? ((Z =
        s === `page`
          ? (0, I.jsx)(tt, {
              scrollContainerRef: c,
              onMount: u,
              trashSelection: {
                count: B?.length ?? 0,
                pending: R,
                onClear: () => g({ selectedIds: new Set(), anchor: null }),
                onRestore: () => {
                  B?.length && v({ type: `restore`, pages: B });
                },
                onDelete: () => {
                  B?.length && v({ type: `deleteForever`, pages: B });
                },
              },
            })
          : null),
      (t[55] = R),
      (t[56] = s),
      (t[57] = u),
      (t[58] = c),
      (t[59] = B),
      (t[60] = Z))
    : (Z = t[60]);
  let Q;
  t[61] !== de || t[62] !== H || t[63] !== d
    ? ((Q = de
        ? (0, I.jsx)(Ct, {
            accountId: d.value.accountId,
            userId: d.value.userId,
            sessionId: d.get(Ue).sessionId,
            action: {
              description: (0, I.jsx)(a, {
                id: `codex.space.trash.emptyDescription`,
                defaultMessage: `Pages in Trash will be deleted forever. This can't be undone.`,
                description: `Warning in the Empty pages trash confirmation. Confirming permanently deletes all trashed Pages, including those not loaded or matching the current search.`,
              }),
              onConfirm: () => H(`empty`, []),
            },
            onClose: () => fe(!1),
          })
        : null),
      (t[61] = de),
      (t[62] = H),
      (t[63] = d),
      (t[64] = Q))
    : (Q = t[64]);
  let $;
  t[65] !== _ || t[66] !== R || t[67] !== h || t[68] !== H
    ? (($ =
        _ == null
          ? null
          : (0, I.jsx)(ae, {
              open: !0,
              showDialogClose: !1,
              contentProps: { "aria-describedby": void 0 },
              onOpenChange: (e) => {
                !e && !R && v(null);
              },
              children: (0, I.jsx)(re, {
                as: `form`,
                onSubmit: (e) => {
                  (e.preventDefault(), R || H(_.type, _.pages.map(pt)));
                },
                children: (0, I.jsx)(wt, {
                  title:
                    _.type === `restore`
                      ? (0, I.jsx)(a, {
                          id: `codex.space.trash.restoreTitle`,
                          defaultMessage: `{count, plural, one {Restore page} other {Restore selected pages}}`,
                          description: `Title of the Pages Trash restore confirmation, count is the number of selected Pages`,
                          values: { count: _.pages.length },
                        })
                      : (0, I.jsx)(a, {
                          id: `libraryNext.delete.foreverTitle`,
                          defaultMessage: `Delete forever`,
                          description: `Title of the irreversible deletion confirmation for Library Trash files`,
                        }),
                  description: (0, I.jsx)(`p`, {
                    children:
                      _.type === `restore`
                        ? (0, I.jsx)(a, {
                            id: `codex.space.trash.restoreToSpace`,
                            defaultMessage: `{count, plural, one {"{name}" will be restored to your Space} other {These # selected pages will be restored to your Space}}`,
                            description: `Restoration confirmation for deleted Pages. count is the number of Pages; name is the title of the single selected Page. Space is the product destination. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
                            values: {
                              count: _.pages.length,
                              name: _.pages[0].title || _.pages[0].page_id,
                            },
                          })
                        : (0, I.jsx)(a, {
                            id: `codex.space.trash.deleteDescription`,
                            defaultMessage: `{count, plural, one {"{name}" will be deleted forever. This can't be undone.} other {These # selected pages will be deleted forever. This can't be undone.}}`,
                            description: `Irreversible deletion confirmation for Pages Trash. count is the number of selected Pages; name is the title of the single selected Page.`,
                            values: {
                              count: _.pages.length,
                              name: _.pages[0].title || _.pages[0].page_id,
                            },
                          }),
                  }),
                  pending: h != null,
                  restore: _.type === `restore`,
                  confirmLabel: (0, I.jsx)(a, {
                    id: `libraryNext.trash.confirmAction`,
                    defaultMessage: `{action, select, restore {Restore} other {Delete forever}}`,
                    description: `Confirmation button for a Library Trash action. action is restore for a reversible restoration or deleteForever for irreversible deletion.`,
                    values: { action: _.type },
                  }),
                  onClose: () => v(null),
                }),
              }),
            })),
      (t[65] = _),
      (t[66] = R),
      (t[67] = h),
      (t[68] = H),
      (t[69] = $))
    : ($ = t[69]);
  let Lt;
  return (
    t[70] !== Ot ||
    t[71] !== jt ||
    t[72] !== X ||
    t[73] !== Z ||
    t[74] !== Q ||
    t[75] !== $
      ? ((Lt = (0, I.jsxs)(`section`, {
          className: `flex min-h-0 flex-1 flex-col`,
          "aria-label": Ot,
          children: [jt, X, Z, Q, $],
        })),
        (t[70] = Ot),
        (t[71] = jt),
        (t[72] = X),
        (t[73] = Z),
        (t[74] = Q),
        (t[75] = $),
        (t[76] = Lt))
      : (Lt = t[76]),
    Lt
  );
}
function pt(e) {
  return e.page_id;
}
function mt(e) {
  let { id: t, content: n } = e;
  return (0, I.jsx)(
    `div`,
    { role: `presentation`, "data-library-item": !0, children: n },
    t,
  );
}
function ht(e) {
  return e.page_id;
}
function gt() {
  return !1;
}
function _t() {}
function vt(e) {
  return e != null;
}
function yt(e) {
  return e.page_id;
}
function bt(e) {
  return e.items;
}
function xt(e) {
  return e.items;
}
var St, F, I, Ct, wt;
function L() {
  return (L = e(() => {
    ((St = g()),
      n(),
      y(),
      ke(),
      m(),
      f(),
      pe(),
      h(),
      (F = ue()),
      o(),
      we(),
      be(),
      s(),
      x(),
      _(),
      p(),
      Ce(),
      v(),
      D(),
      C(),
      De(),
      oe(),
      d(),
      Ze(),
      Ie(),
      E(),
      M(),
      st(),
      j(),
      k(),
      A(),
      $e(),
      w(),
      Xe(),
      S(),
      Pe(),
      de(),
      he(),
      O(),
      T(),
      rt(),
      (I = fe()),
      t(),
      (Ct = u(
        async () =>
          (
            await c(
              async () => {
                let { EmptyLibraryTrashDialog: e } = await import(
                  `./library-empty-trash-d60100591996.js`
                );
                return { EmptyLibraryTrashDialog: e };
              },
              __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7]),
              import.meta.url,
            )
          ).EmptyLibraryTrashDialog,
      )),
      (wt = u(
        async () =>
          (
            await c(
              async () => {
                let { LibraryItemConfirmationContent: e } = await import(
                  `./library-item-dialogs-1315219e5e7a.js`
                );
                return { LibraryItemConfirmationContent: e };
              },
              __vite__mapDeps([8, 1, 2, 3, 4, 5, 9, 10, 11, 6, 12, 7, 13]),
              import.meta.url,
            )
          ).LibraryItemConfirmationContent,
      )));
  }))();
}
L();
export { N as SpaceTrashItems };
//# sourceMappingURL=space-trash-items-d042dddc5f72.js.map
