import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Mt as n,
  Bdn as r,
  Bvt as i,
  DCt as a,
  Din as o,
  GJt as s,
  Gdn as c,
  Gjt as l,
  Gvt as u,
  HE as d,
  Hdn as f,
  JJt as ee,
  KJt as p,
  Kw as te,
  LLt as ne,
  Ldn as re,
  Ndn as m,
  OCt as h,
  Oin as g,
  QMt as _,
  R7t as v,
  Rdn as y,
  Tdn as b,
  VE as ie,
  W7t as ae,
  Wdn as oe,
  Wjt as se,
  Yw as x,
  Zft as ce,
  _7t as le,
  _B as ue,
  _dn as de,
  aqt as S,
  bz as fe,
  cdn as pe,
  cft as C,
  f7t as w,
  fqt as T,
  i9t as E,
  ikt as me,
  kAt as D,
  kCt as O,
  ldn as k,
  lkt as he,
  m7t as ge,
  mkt as A,
  pkt as j,
  qJt as _e,
  r9t as ve,
  r_t as M,
  rqt as N,
  rz as P,
  sfn as ye,
  tNt as F,
  t_t as be,
  udn as I,
  vB as L,
  y7t as R,
} from "./app-shared-122c56612a72.js";
import {
  AEn as xe,
  Amn as Se,
  Dmn as Ce,
  EAn as z,
  GTn as we,
  HTn as B,
  UDn as Te,
  WDn as V,
  Wxn as H,
  a2t as Ee,
  eEt as De,
  fmn as Oe,
  kEn as U,
  m4t as ke,
  mmn as Ae,
  o2t as je,
  o4t as W,
  v4t as Me,
} from "./app-initial-69cd8dbddec5.js";
import { t as Ne } from "./content-reference-markers-ec5ac6f13567.js";
function G(e) {
  let t =
    e.library_provider ??
    B(`library_item_id` in e ? e.library_item_id : e.directory_id) ??
    (`file_id` in e ? B(e.file_id) : null) ??
    e.provider;
  return t != null && t !== `native`
    ? t
    : e.access_kind === `shared` ||
        (`directory_id` in e && e.directory_id.startsWith(`library:shared-`))
      ? `native_shared`
      : `native`;
}
function Pe({ payload: e }) {
  if (!(`library_item_id` in e) && !(`directory_id` in e)) return null;
  let t = `library_item_id` in e ? e.library_item_id : e.directory_id,
    n = G(e);
  return {
    provider: n,
    accountKey: e.external_account?.key ?? (n === B(t) ? te(t) : null),
  };
}
function K() {
  return (K = e(() => {
    (x(), we());
  }))();
}
function Fe({ items: e, search: t, searchFilter: n }) {
  let r = [];
  if (!t || e == null) return r;
  let i = t.toLowerCase(),
    a = new Set();
  for (let { item: t, conversationMessages: o } of e) {
    if (n !== `all` && t.source_key !== Ve[n]) continue;
    let e = t.title.toLowerCase().includes(i),
      s =
        (!(`conversation_id` in t.payload) || t.match_kind !== `title`) &&
        t.snippet?.toLowerCase().includes(i),
      c = o?.findLast(({ text: e }) => e.toLowerCase().includes(i));
    if (!e && !s && c == null) continue;
    let l = q(t);
    if (!a.has(l)) {
      if ((a.add(l), `conversation_id` in t.payload)) {
        let { conversation_id: n } = t.payload,
          i = c?.id ?? t.payload.message_id,
          a = c == null && e;
        r.push({
          ...t,
          id:
            a || i == null
              ? `conversation:${n}:title`
              : `conversation:${n}:message:${i}`,
          match_kind: a ? `title` : `content`,
          snippet: a ? null : (c?.text ?? t.snippet),
          payload: { ...t.payload, message_id: a ? null : i },
        });
      } else r.push({ ...t, match_kind: e ? `title` : `content` });
      if (r.length === 2) break;
    }
  }
  return r;
}
function Ie(e, t, n, r, i = !1) {
  let a = e.get(F);
  if (
    n == null ||
    r == null ||
    e.get(ce) !== n ||
    e.get(he) !== r ||
    a == null ||
    a.getDynamicConfig(`383746455`).get(`disable_local_indexing`, !1)
  )
    return;
  let o = N(J, void 0),
    s = Date.now();
  (i &&
    e.set(
      Be,
      t
        .filter(
          (e) => e.source_type === `space` && e.payload.kind === `space_page`,
        )
        .slice(0, ze)
        .map((e) => ({ accountId: n, userId: r, cachedAt: s, item: e })),
    ),
    T(J, {
      entries: Object.fromEntries(
        t.map((e) => {
          let t = JSON.stringify([
            n,
            r,
            e.source_type === `library` ? q(e) : `${e.source_key}:${e.id}`,
          ]);
          return [
            t,
            Re(e)
              ? {
                  value: {
                    ...o?.[t],
                    accountId: n,
                    userId: r,
                    cachedAt: s,
                    item: e,
                  },
                }
              : null,
          ];
        }),
      ),
      maxEntries: ze,
    }),
    e.set(Y, N(J, void 0)));
}
function q(e) {
  let t = `library_file` in e.payload ? e.payload.library_file : e.payload;
  if (`conversation_id` in t) return `conversation:${t.conversation_id}`;
  let n =
      `library_item_id` in t
        ? `library:${t.library_item_id}`
        : `${e.source_key}:${`project_id` in t ? t.project_id : e.id}`,
    r = Pe({ ...e, payload: t });
  return r == null ||
    ((r.provider === `native` || r.provider === `native_shared`) &&
      r.accountKey == null)
    ? n
    : JSON.stringify([r.provider, r.accountKey, n]);
}
function Le(e, t, n, r) {
  if (n == null || r == null || e.get(ce) !== n || e.get(he) !== r) return;
  let i = N(J, void 0);
  (T(J, {
    entries: Object.fromEntries(
      Object.entries(i ?? {})
        .filter(
          ([, e]) =>
            e.accountId === n && e.userId === r && q(e.item) === `library:${t}`,
        )
        .map(([e]) => [e, null]),
    ),
  }),
    e.set(Y, N(J, void 0)));
}
function Re(e) {
  let t = e.payload;
  return e.source_type === `dot_messages` ||
    e.source_type === `space` ||
    t.kind === `space_page`
    ? !1
    : e.source_type !== `library` ||
        (`library_item_id` in t &&
          t.library_artifact_type !== `site` &&
          t.external_account == null &&
          G(t) === `native` &&
          (t.provider == null || t.provider === `native`) &&
          B(t.library_item_id) == null &&
          B(t.file_id) == null);
}
var J, ze, Y, Be, Ve;
function X() {
  return (X = e(() => {
    (w(),
      A(),
      we(),
      p(),
      _(),
      S(),
      a(),
      De(),
      H(),
      C(),
      K(),
      (J = `chatgpt-search-results-v1`),
      (ze = 500),
      (Y = h(J, void 0)),
      (Be = ae(s, [])),
      (Ve = {
        chats: `conversation`,
        images: `library:image`,
        documents: `library:document`,
        pages: `space`,
        projects: `project`,
      }));
  }))();
}
var He, Z, Q, Ue, $;
function We() {
  return (We = e(() => {
    ((He = t(D(), 1)),
      w(),
      A(),
      p(),
      ue(),
      S(),
      C(),
      Me(),
      X(),
      (Z = 4),
      (Q = v(s, ({ get: e }) => {
        let t = e(ce),
          n = e(he);
        if (t == null || n == null) return [];
        let r = e(Y) ?? N(`chatgpt-search-results-v1`, void 0),
          i = e(W, !0, { enabled: !1 }).data,
          a = new Set(i?.pages.flatMap((e) => e.items.map((e) => e.id)));
        return [
          ...Object.values(r ?? {}).filter(({ item: e }) => Re(e)),
          ...e(Be),
        ].filter(
          ({ accountId: e, userId: r, item: i }) =>
            e === t &&
            r === n &&
            (!(`conversation_id` in i.payload) ||
              a.has(i.payload.conversation_id)),
        );
      })),
      (Ue = v(s, ({ get: e }) =>
        e(Q).toSorted(
          (e, t) =>
            (t.item.update_time ?? 0) - (e.item.update_time ?? 0) ||
            t.item.id.localeCompare(e.item.id),
        ),
      )),
      ($ = v(s, ({ get: e }) =>
        !e(j) || (e(L, `383746455`)?.get(`disable_recent_files`, !0) ?? !0)
          ? []
          : (0, He.default)(
              e(Q)
                .filter(({ item: e }) => e.source_type === `library`)
                .sort(
                  (e, t) =>
                    (t.item.update_time ?? 0) - (e.item.update_time ?? 0) ||
                    (t.cachedAt ?? 0) - (e.cachedAt ?? 0),
                ),
              ({ item: e }) => q(e),
            )
              .slice(0, Z)
              .map(({ item: e }) => e),
      )));
  }))();
}
function Ge(e) {
  let t = ne(e).replace(/\uE200(?:filecite|cite)\uE202[^\uE200\uE201]*$/, ``),
    n = ``,
    r = 0,
    i = [];
  for (let e = 0; e < t.length; e++) {
    let a = t[e];
    if (a === `\\`) {
      e++;
      continue;
    }
    if (
      a ===
        `
` ||
      a === `\r`
    ) {
      i.length = 0;
      continue;
    }
    if (a === `[`) {
      i.push(e);
      continue;
    }
    if (a !== `]`) continue;
    let o = i.pop();
    if (o == null) continue;
    let s = t.startsWith(`(<sandbox:`, e + 1),
      c = s ? `(<sandbox:` : `(sandbox:`;
    if (!t.startsWith(c, e + 1)) continue;
    let l = e + 1 + c.length,
      u;
    if (s) {
      let e = t.slice(l).search(/[>\r\n]/);
      ((u = e < 0 ? t.length : l + e), t[u] === `>` && u++);
    } else u = xe(t, l).endIndex;
    t[u] === `)` && u++;
    let d = t[o - 1] === `!` ? o - 1 : o;
    ((n += t.slice(r, d) + t.slice(o + 1, e)),
      (r = u),
      (i.length = 0),
      (e = u - 1));
  }
  return (n + t.slice(r)).replace(/[ \t]{2,}/g, ` `).trim();
}
function Ke() {
  return (Ke = e(() => {
    (U(), Ne());
  }))();
}
function qe({ searchItems: e }) {
  return e.flatMap((e) => {
    if (!(`conversation_id` in e.payload)) return [];
    let t = e.title.trim() || null,
      n = e.snippet == null ? e.snippet : Ge(e.snippet);
    return [
      {
        kind: `chatgpt`,
        conversationId: e.payload.conversation_id,
        isArchived: e.payload.is_archived,
        thumbnailUrl: e.payload.thumbnail_url,
        snippet: n,
        title: t,
        searchTitle: t ?? e.payload.conversation_id,
        updatedAt: (e.update_time ?? 0) * 1e3,
        searchPreview:
          e.match_kind === `content` && n != null
            ? { kind: `contentMatch`, snippet: n }
            : null,
      },
    ];
  });
}
function Je() {
  return (Je = e(() => {
    Ke();
  }))();
}
function Ye(e) {
  let t = (0, ut.c)(97),
    {
      connectionScopeKey: r,
      enabled: i,
      eventLogger: a,
      externalAccountKeys: o,
      includeFolders: c,
      includeSpace: l,
      libraryProviders: u,
      limit: d,
      search: f,
      searchFilter: p,
      searchScope: te,
    } = e,
    ne = c !== void 0 && c,
    re = l !== void 0 && l,
    m = u === void 0 ? [`native`] : u,
    h = p === void 0 ? `all` : p,
    g = te === void 0 ? `conversation` : te,
    _ = ge(s),
    v = R(ce),
    y = R(me),
    b = R(he),
    ae;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ae = { name: `chatgpt` }), (t[0] = ae))
    : (ae = t[0]);
  let oe = le(ie, ae).isCapable,
    x = R(Ae),
    ue = le(n, `703400933`),
    de = R(be),
    S =
      ue &&
      de &&
      g === `all` &&
      m.includes(`native`) &&
      (h === `all` || h === `chats`),
    pe;
  t[1] === f ? (pe = t[2]) : ((pe = f.trim()), (t[1] = f), (t[2] = pe));
  let C = pe,
    w = je(C, dt),
    T = i && oe,
    E = w === C,
    D = a?.searchSessionId ?? null,
    O = g === `space` ? `all` : g,
    k =
      re &&
      (g === `space` ||
        (g === `all` &&
          (h === `all` || h === `pages`) &&
          m.includes(`native`))),
    A = ct({
      externalAccountKeys: o,
      includeFolders: ne,
      includeDotMessages: S,
      includeLibrary: x,
      includeSpace: k,
      libraryProviders: m,
      limit: d,
      query: C,
      searchFilter: h,
      searchScope: g,
    }),
    j = JSON.stringify([v, y, b, r, g, h, A]),
    _e;
  t[3] !== o || t[4] !== x || t[5] !== m || t[6] !== g
    ? ((_e = (e) => {
        if (g !== `all`) return !0;
        let t = Pe(e);
        if (t != null) {
          if (!x) return !1;
          let { provider: e, accountKey: n } = t,
            r = o?.[e];
          return (
            e !== `unknown` &&
            m.includes(e) &&
            (e === `onedrive` || r == null || (n != null && r.includes(n)))
          );
        }
        return m.includes(`native`);
      }),
      (t[3] = o),
      (t[4] = x),
      (t[5] = m),
      (t[6] = g),
      (t[7] = _e))
    : (_e = t[7]);
  let M = _e,
    N;
  t[8] !== S || t[9] !== k || t[10] !== x || t[11] !== h || t[12] !== g
    ? ((N = (e) =>
        (e.source_type !== `dot_messages` || S) &&
        ((g !== `space` && h !== `pages`) ||
          (e.source_type === `space` && e.payload.kind === `space_page`)) &&
        (e.source_type !== `space` ||
          (k &&
            (e.payload.kind === `space_page` ||
              (e.payload.kind === `space_file` && x)))) &&
        (g !== `all` ||
          h === `all` ||
          (h === `chats` && e.source_type === `dot_messages`) ||
          e.source_key === Ve[h])),
      (t[8] = S),
      (t[9] = k),
      (t[10] = x),
      (t[11] = h),
      (t[12] = g),
      (t[13] = N))
    : (N = t[13]);
  let P = N,
    ye = T && E && (g !== `all` || D != null) && w.length > 0,
    F;
  t[14] === g
    ? (F = t[15])
    : ((F = (e) => (g === `conversation` ? e : void 0)),
      (t[14] = g),
      (t[15] = F));
  let I;
  t[16] !== v ||
  t[17] !== y ||
  t[18] !== w ||
  t[19] !== a ||
  t[20] !== O ||
  t[21] !== S ||
  t[22] !== k ||
  t[23] !== x ||
  t[24] !== M ||
  t[25] !== P ||
  t[26] !== j ||
  t[27] !== A ||
  t[28] !== _ ||
  t[29] !== h ||
  t[30] !== g ||
  t[31] !== D ||
  t[32] !== b
    ? ((I = async (e) => {
        let { client: t, pageParam: r, queryKey: i, signal: o } = e,
          s = () =>
            g === `conversation` ||
            ((g !== `all` || _.get(Ae) === x) &&
              _.get(ce) === v &&
              _.get(me) === y &&
              _.get(he) === b &&
              (g !== `all` || a?.searchSessionId === D) &&
              (!k || _.get(fe)) &&
              (!S || (_.get(n, `703400933`) && _.get(be))));
        if (o.aborted || !s()) throw new ve();
        let c = g === `conversation` || A.source_requests?.length !== 0,
          l = performance.now(),
          u =
            a?.issueQuery(
              w,
              j,
              O,
              h,
              c && t.getQueryData(i) == null ? l : void 0,
            ) ?? null;
        if (g === `all` && u == null) throw new ve();
        let d = [],
          f = new Set(r == null ? [] : [r]),
          ee = r;
        for (let e = 0; e < ft; e++) {
          let e;
          try {
            e = await lt({
              cursor: ee,
              request: A,
              queryId: u?.searchQueryId,
              searchScope: g,
              signal: o,
            });
          } catch (e) {
            let t = e;
            throw (
              !o.aborted &&
                !(t instanceof ve) &&
                !(t instanceof Error && t.name === `AbortError`) &&
                s() &&
                _.get(ie, { name: `chatgpt` }).isCapable &&
                a?.logQueryError(u, t),
              t
            );
          }
          if (o.aborted || !s()) throw new ve();
          if (
            (g === `all` &&
              _.get(ie, { name: `chatgpt` }).isCapable &&
              Ie(_, e.items, v, b, k),
            d.push(e),
            g === `conversation` ||
              e.items.some((e) => P(e) && M(e)) ||
              !e.cursor ||
              e.partial_results ||
              f.has(e.cursor))
          )
            break;
          ((ee = e.cursor), f.add(ee));
        }
        if (_.get(ie, { name: `chatgpt` }).isCapable) {
          let e = d.at(-1);
          a?.logResultsReceived(
            u,
            {
              items: d.flatMap(at),
              source_statuses: d.flatMap(it),
              partial_results: d.some(rt),
              cursor:
                e?.cursor === r ||
                d.slice(0, -1).some((t) => t.cursor === e?.cursor)
                  ? null
                  : e?.cursor,
            },
            performance.now() - l,
            c && r == null,
          );
        }
        return { responses: d, search: w };
      }),
      (t[16] = v),
      (t[17] = y),
      (t[18] = w),
      (t[19] = a),
      (t[20] = O),
      (t[21] = S),
      (t[22] = k),
      (t[23] = x),
      (t[24] = M),
      (t[25] = P),
      (t[26] = j),
      (t[27] = A),
      (t[28] = _),
      (t[29] = h),
      (t[30] = g),
      (t[31] = D),
      (t[32] = b),
      (t[33] = I))
    : (I = t[33]);
  let L;
  t[34] !== v ||
  t[35] !== y ||
  t[36] !== r ||
  t[37] !== w ||
  t[38] !== o ||
  t[39] !== S ||
  t[40] !== ne ||
  t[41] !== k ||
  t[42] !== x ||
  t[43] !== m ||
  t[44] !== d ||
  t[45] !== h ||
  t[46] !== g ||
  t[47] !== D ||
  t[48] !== C ||
  t[49] !== b
    ? ((L =
        g === `conversation`
          ? [`command-menu-chatgpt-global-search`, w, d]
          : [
              `chatgpt-global-search`,
              g,
              v,
              b,
              D,
              w,
              C,
              d,
              ne,
              m.join(`,`),
              h,
              y,
              k,
              S,
              JSON.stringify(o) ?? null,
              r ?? null,
              x,
            ]),
      (t[34] = v),
      (t[35] = y),
      (t[36] = r),
      (t[37] = w),
      (t[38] = o),
      (t[39] = S),
      (t[40] = ne),
      (t[41] = k),
      (t[42] = x),
      (t[43] = m),
      (t[44] = d),
      (t[45] = h),
      (t[46] = g),
      (t[47] = D),
      (t[48] = C),
      (t[49] = b),
      (t[50] = L))
    : (L = t[50]);
  let xe = S || k || r != null || o != null ? 0 : void 0,
    Se = g === `conversation` ? se.THIRTY_SECONDS : 0,
    Ce;
  t[51] !== ye ||
  t[52] !== F ||
  t[53] !== I ||
  t[54] !== L ||
  t[55] !== xe ||
  t[56] !== Se
    ? ((Ce = {
        enabled: ye,
        getNextPageParam: ot,
        initialPageParam: null,
        placeholderData: F,
        queryFn: I,
        queryKey: L,
        gcTime: xe,
        staleTime: Se,
      }),
      (t[51] = ye),
      (t[52] = F),
      (t[53] = I),
      (t[54] = L),
      (t[55] = xe),
      (t[56] = Se),
      (t[57] = Ce))
    : (Ce = t[57]);
  let {
      data: z,
      isError: we,
      isPending: B,
      isFetching: Te,
      isFetchingNextPage: V,
      isFetchNextPageError: H,
      fetchNextPage: Ee,
      hasNextPage: De,
      refetch: Oe,
    } = ee(Ce),
    U = z?.pages[0]?.search === C,
    ke = Fe({
      items:
        R(g === `all` && T && C.length > 0 ? Ue : null)?.filter((e) => {
          let { item: t } = e;
          return (!U || t.source_type !== `space`) && P(t) && M(t);
        }) ?? null,
      search: C,
      searchFilter: h,
    }),
    W;
  t[58] === z?.pages
    ? (W = t[59])
    : ((W = z?.pages.flatMap(nt).flatMap(tt).findLast(et)),
      (t[58] = z?.pages),
      (t[59] = W));
  let Me = W,
    Ne = z?.pages.at(-1)?.responses.at(-1),
    G =
      T && z != null && U && C.length > 0
        ? z.pages.flatMap(Qe).filter(P).filter(M)
        : [],
    K = G,
    Le;
  t[60] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Le = []), (t[60] = Le))
    : (Le = t[60]);
  let Re = Le;
  if (g !== `conversation`) {
    let e = new Map();
    for (let t of G) {
      let n = q(t);
      e.has(n) || e.set(n, t);
    }
    Re = ke.filter((t) => !e.has(q(t)));
    let t = new Set();
    K = [...ke.map((t) => e.get(q(t)) ?? t), ...G].filter((e) => {
      let n = q(e);
      return !t.has(n) && (t.add(n), !0);
    });
  }
  let J =
      k &&
      U &&
      (Me?.status !== `ok` || (Me.incomplete_reasons?.length ?? 0) > 0),
    ze = T && C.length > 0 && ke.length === 0 && (!E || B || (Te && !V && !U)),
    Y = T && C.length > 0 && E && we && !Te,
    Be = T && U && !H && De,
    X = T && U && V,
    He =
      g !== `conversation` && Ne != null && !Ne.items.some((e) => P(e) && M(e)),
    Z;
  t[61] !== T ||
  t[62] !== Ee ||
  t[63] !== De ||
  t[64] !== H ||
  t[65] !== V ||
  t[66] !== E ||
  t[67] !== C
    ? ((Z = () => {
        T && E && C.length > 0 && De && !H && !V && Ee();
      }),
      (t[61] = T),
      (t[62] = Ee),
      (t[63] = De),
      (t[64] = H),
      (t[65] = V),
      (t[66] = E),
      (t[67] = C),
      (t[68] = Z))
    : (Z = t[68]);
  let Q;
  t[69] !== T || t[70] !== Oe || t[71] !== E || t[72] !== C
    ? ((Q = () => {
        T && E && C.length > 0 && Oe();
      }),
      (t[69] = T),
      (t[70] = Oe),
      (t[71] = E),
      (t[72] = C),
      (t[73] = Q))
    : (Q = t[73]);
  let $;
  t[74] !== T ||
  t[75] !== z ||
  t[76] !== a ||
  t[77] !== O ||
  t[78] !== U ||
  t[79] !== j ||
  t[80] !== h ||
  t[81] !== C
    ? (($ = (e, t, n, r) => {
        if (!T || z == null || !U) return;
        let i = z.pages
          .flatMap(Xe)
          .find(
            (t) =>
              `conversation_id` in t.payload && t.payload.conversation_id === e,
          );
        i != null &&
          a?.logResultOpen({
            globalIndex: t,
            item: i,
            openInNewTab: r,
            openInQuickChat: n,
            search: C,
            searchFilter: h,
            searchScope: O,
            queryIdentity: j,
          });
      }),
      (t[74] = T),
      (t[75] = z),
      (t[76] = a),
      (t[77] = O),
      (t[78] = U),
      (t[79] = j),
      (t[80] = h),
      (t[81] = C),
      (t[82] = $))
    : ($ = t[82]);
  let We = qe({ searchItems: K }),
    Ge;
  return (
    t[83] !== Re ||
    t[84] !== j ||
    t[85] !== K ||
    t[86] !== J ||
    t[87] !== ze ||
    t[88] !== Y ||
    t[89] !== Be ||
    t[90] !== X ||
    t[91] !== He ||
    t[92] !== Z ||
    t[93] !== Q ||
    t[94] !== $ ||
    t[95] !== We
      ? ((Ge = {
          queryIdentity: j,
          spaceSearchIncomplete: J,
          contentSearchPending: ze,
          contentSearchError: Y,
          hasNextPage: Be,
          isFetchingNextPage: X,
          shouldLoadMoreManually: He,
          loadNextPage: Z,
          retryContentSearch: Q,
          logResultOpen: $,
          searchResults: We,
          searchItems: K,
          localSearchItems: Re,
        }),
        (t[83] = Re),
        (t[84] = j),
        (t[85] = K),
        (t[86] = J),
        (t[87] = ze),
        (t[88] = Y),
        (t[89] = Be),
        (t[90] = X),
        (t[91] = He),
        (t[92] = Z),
        (t[93] = Q),
        (t[94] = $),
        (t[95] = We),
        (t[96] = Ge))
      : (Ge = t[96]),
    Ge
  );
}
function Xe(e) {
  return e.responses.flatMap(Ze);
}
function Ze(e) {
  return e.items;
}
function Qe(e) {
  return e.responses.flatMap($e);
}
function $e(e) {
  return e.items;
}
function et(e) {
  return e.source_key === `space`;
}
function tt(e) {
  return e.source_statuses ?? [];
}
function nt(e) {
  return e.responses;
}
function rt(e) {
  return e.partial_results;
}
function it(e) {
  return e.source_statuses ?? [];
}
function at(e) {
  return e.items;
}
function ot(e, t, n, r) {
  let i = e.responses.at(-1)?.cursor,
    a = t.flatMap(st).slice(0, -1);
  return i != null && !r.includes(i) && !a.some((e) => e.cursor === i)
    ? i
    : void 0;
}
function st(e) {
  return e.responses;
}
function ct({
  includeDotMessages: e,
  externalAccountKeys: t,
  includeFolders: n,
  includeLibrary: r,
  includeSpace: i,
  libraryProviders: a,
  limit: o,
  query: s,
  searchFilter: c,
  searchScope: l,
}) {
  let u = [];
  if (l === `all`) {
    let i = a.filter(
        (e) =>
          e === `native` ||
          e === `native_shared` ||
          e === `onedrive` ||
          t?.[e]?.length !== 0,
      ),
      o = Object.fromEntries(
        [`google_drive`, `box`, `dropbox`, `sharepoint`].flatMap((e) => {
          let n = t?.[e];
          return i.includes(e) && n?.length ? [[e, n]] : [];
        }),
      );
    if (
      (a.includes(`native`) &&
        (c === `all` || c === `chats`) &&
        (u.push({ type: `conversation` }),
        e && u.push({ type: `dot_messages` })),
      a.includes(`native`) &&
        (c === `all` || c === `projects`) &&
        u.push({ type: `project` }),
      r && i.length > 0 && (c === `all` || c === `images` || c === `documents`))
    ) {
      let e = n ? [`image`, `document`, `folder`] : [`image`, `document`];
      (c === `images`
        ? (e = [`image`])
        : c === `documents` && (e = [`document`]),
        u.push({
          type: `library`,
          filters: {
            lanes: e,
            library_providers: i,
            external_account_keys: Object.keys(o).length > 0 ? o : void 0,
          },
        }));
    }
  }
  return (
    l === `conversation` && u.push({ type: `conversation` }),
    i &&
      u.push({
        type: `space`,
        filters: {},
        include_files: c !== `pages` && void 0,
      }),
    { entrypoint: `global_search`, limit: o, query: s, source_requests: u }
  );
}
async function lt({
  cursor: e,
  request: t,
  queryId: n,
  searchScope: r,
  signal: a,
}) {
  let o = Te();
  try {
    if (r !== `conversation` && t.source_requests?.length === 0)
      return {
        items: [],
        cursor: null,
        partial_results: !1,
        source_statuses: [],
      };
    let s = await (r === `conversation`
      ? i.safeGet(`/global/search`, {
          parameters: {
            query: {
              cursor: e,
              limit: t.limit,
              query: t.query,
              query_id: n,
              sources: [`conversation`],
            },
          },
          signal: a,
        })
      : i.safePost(`/global/search`, {
          requestBody: { ...t, cursor: e, query_id: n },
          signal: a,
        }));
    return (
      k.debug(`chatgpt_global_search_resolved`, {
        safe: {
          durationMs: Math.max(0, Math.round(Te() - o)),
          itemCount: s.items.length,
          limit: t.limit,
          source: r,
        },
      }),
      s
    );
  } catch (e) {
    throw (
      a?.aborted !== !0 &&
        k.warning(`chatgpt_global_search_failed`, {
          safe: {
            durationMs: Math.max(0, Math.round(Te() - o)),
            limit: t.limit,
            source: r,
          },
          sensitive: { error: e },
        }),
      e
    );
  }
}
var ut, dt, ft;
function pt() {
  return (pt = e(() => {
    ((ut = ye()),
      E(),
      _e(),
      w(),
      d(),
      A(),
      V(),
      u(),
      Oe(),
      M(),
      P(),
      p(),
      _(),
      pe(),
      l(),
      Ee(),
      Je(),
      C(),
      X(),
      We(),
      K(),
      (dt = 250),
      (ft = 5));
  }))();
}
var mt;
function ht() {
  return (ht = e(() => {
    (g(),
      (mt = o({
        pageOpenFailed: {
          id: `codex.chatGptSearch.pageOpenFailed`,
          defaultMessage: `Unable to open this page`,
          description: `Toast when a Page selected from global search cannot be opened in its Space`,
        },
        dialogDescriptionWithSpaces: {
          id: `codex.chatGptSearch.dialogDescriptionWithSpaces`,
          defaultMessage: `Search your chats, projects, images, documents, and spaces`,
          description: `Visually hidden description for global search when Pages and files in Spaces are included. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
        },
        spaceFile: {
          id: `codex.chatGptSearch.spaceFile`,
          defaultMessage: `File in Space`,
          description: `Result-type label beside a file found in a Space in global search. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
        },
      })));
  }))();
}
function gt(e, t, n, r) {
  let i = e.get(Ot);
  if (i == null || (!n && t.source_key === `library:folder`)) return;
  let a = wt.safeParse({ ...t, match_kind: `title` });
  if (!a.success) return;
  let o = a.data;
  T(`${vt}:${i}`, {
    entries: {
      [JSON.stringify([o.source_key, o.id])]: {
        value: { item: o, isLocalResult: r },
      },
    },
    maxEntries: yt,
  });
}
var _t, vt, yt, bt, xt, St, Ct, wt, Tt, Et, Dt, Ot, kt, At;
function jt() {
  return (jt = e(() => {
    ((_t = t(D(), 1)),
      w(),
      I(),
      A(),
      H(),
      C(),
      Me(),
      Oe(),
      we(),
      p(),
      Se(),
      _(),
      S(),
      a(),
      (vt = `chatgpt-search-recent-items-v1`),
      (yt = 10),
      (bt = 3),
      (xt = f()
        .min(1)
        .refine((e) => B(e) == null)),
      (St = y({
        id: f().min(1),
        title: f(),
        update_time: re().nullish(),
        match_kind: m(`title`),
      })),
      (Ct = y({
        access_kind: m(`owned`).nullish(),
        parent_directory_id: f().nullish(),
        is_shared: b().nullish(),
        provider: m(`native`).nullish(),
      }).refine((e) => e.access_kind === `owned` || e.is_shared !== !0)),
      (wt = oe([
        St.extend({
          source_type: m(`conversation`),
          source_key: m(`conversation`),
          payload: y({
            kind: m(`conversation`).default(`conversation`),
            conversation_id: f().min(1),
            message_id: f().nullish(),
            is_archived: b().optional(),
          }),
        }),
        St.extend({
          source_type: m(`project`),
          source_key: m(`project`),
          payload: y({
            kind: m(`project`).default(`project`),
            project_id: f().min(1),
            emoji: f().nullish(),
            theme: f().nullish(),
            is_shared: b(),
          }),
        }),
        St.extend({
          source_type: m(`library`),
          source_key: de([`library:image`, `library:document`]),
          payload: Ct.safeExtend({
            kind: m(`library_file`).default(`library_file`),
            library_item_id: xt,
            file_id: xt,
            file_name: f(),
            gizmo_id: f().nullish(),
            mime_type: f().nullish(),
            file_extension: f().nullish(),
            file_size_bytes: re().nullish(),
            cloud_doc_url: f().nullish(),
            library_artifact_type: f()
              .nullish()
              .refine((e) => e !== `site`),
            library_file_category: de([
              `image`,
              `video`,
              `audio`,
              `pdf`,
              `text`,
              `other`,
            ]),
            state: de([`created`, `indexing`, `ready`, `failed`]),
            thumbnail_url: f().nullish(),
          }),
        }),
        St.extend({
          source_type: m(`library`),
          source_key: m(`library:folder`),
          payload: Ct.safeExtend({
            kind: m(`library_folder`).default(`library_folder`),
            directory_id: xt,
          }),
        }),
      ]).transform((e) => {
        switch (e.payload.kind) {
          case `conversation`:
            e.id = e.payload.conversation_id;
            break;
          case `project`:
            e.id = e.payload.project_id;
            break;
          case `library_file`:
            e.id = e.payload.library_item_id;
            break;
          case `library_folder`:
            e.id = e.payload.directory_id;
        }
        return e;
      })),
      (Tt = y({ item: wt, isLocalResult: b() })),
      (Et = r(f(), c()).transform((e) =>
        Object.values(e)
          .reverse()
          .flatMap((e) => {
            let t = Tt.safeParse(e);
            return t.success ? [t.data] : [];
          })
          .slice(0, yt),
      )),
      (Dt = O((e) => `${vt}:${e}`, void 0)),
      (Ot = v(s, ({ get: e }) => {
        let t = e(me),
          n = e(he);
        return !e(j) || !t || !n ? null : JSON.stringify([n, t, e(ce)]);
      })),
      (kt = v(s, ({ get: e }) => {
        let { data: t } = e(W, !0, { enabled: !1 }),
          { data: n } = e(ke, !0, { enabled: !1 });
        if (t != null || n != null)
          return (0, _t.default)(
            [
              ...(t?.pages.flatMap((e) => e.items) ?? []),
              ...(n?.pages.flatMap((e) => e.items) ?? []),
            ]
              .map((t) => ({
                conversation: t,
                recencyAt: Ce({
                  clientRecencyAt: e(z, t.id),
                  createTime: t.create_time,
                  updateTime: t.update_time,
                }),
              }))
              .sort((e, t) => t.recencyAt - e.recencyAt),
            ({ conversation: e }) => e.id,
          );
      })),
      (At = v(s, ({ get: e }) => {
        let t = e(Ot);
        if (t == null) return null;
        let r = e(Ae) && e(n, `1453178174`);
        return (Et.safeParse(e(Dt, t)).data ?? [])
          .filter(({ item: e }) => r || e.source_key !== `library:folder`)
          .slice(0, bt);
      })));
  }))();
}
export {
  ht as a,
  Ye as c,
  $ as d,
  We as f,
  K as g,
  G as h,
  gt as i,
  Ge as l,
  Le as m,
  At as n,
  mt as o,
  X as p,
  jt as r,
  pt as s,
  kt as t,
  Ke as u,
};
//# sourceMappingURL=recents-b8c20e287c0f.js.map
