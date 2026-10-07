const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./hosted-template-result-e63759a10ff6.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./entry-93c007d275b8.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  $un as n,
  Bvt as r,
  D$ as i,
  Ejt as a,
  F0 as o,
  FE as s,
  GG as c,
  Gdn as l,
  Gvt as u,
  Hdn as d,
  IE as f,
  KG as ee,
  Ldn as p,
  ME as te,
  N0 as m,
  Nin as h,
  Oin as g,
  P$ as _,
  P0 as ne,
  P7t as v,
  PE as y,
  QT as b,
  Qcn as x,
  Qun as S,
  Rdn as C,
  Rin as w,
  Sdn as T,
  T8 as re,
  TE as E,
  UPt as D,
  W7t as ie,
  X5t as ae,
  XT as oe,
  Y5t as O,
  YPt as se,
  ZRt as ce,
  Zjt as k,
  _7t as le,
  _Dt as ue,
  _Q as A,
  _T as de,
  cdn as fe,
  cfn as j,
  d_ as pe,
  dw as me,
  eln as M,
  f7t as N,
  fT as he,
  f_ as P,
  gDt as ge,
  gQ as _e,
  iT as F,
  k7t as I,
  kjt as ve,
  lT as ye,
  ldn as be,
  m7t as xe,
  mT as Se,
  nzt as Ce,
  pT as we,
  qjt as Te,
  sfn as Ee,
  uT as De,
  udn as Oe,
  uw as ke,
  vtt as L,
  w8 as R,
  wE as z,
} from "./app-shared-122c56612a72.js";
import {
  $_t as B,
  $xn as V,
  Akn as Ae,
  BSn as je,
  Bln as Me,
  Bwn as Ne,
  Ckn as Pe,
  Cs as Fe,
  Fwn as Ie,
  GPt as Le,
  Gbt as Re,
  Gh as ze,
  Hd as Be,
  ICn as H,
  Is as Ve,
  Iwn as He,
  JOn as Ue,
  JTn as U,
  JTt as We,
  KCn as W,
  Kd as Ge,
  Kh as Ke,
  Kwn as G,
  LCn as qe,
  Ls as K,
  Mln as Je,
  Mwn as Ye,
  Pwn as Xe,
  QSn as Ze,
  Ud as Qe,
  Vd as $e,
  WCn as et,
  Wbt as tt,
  Wd as nt,
  Wxn as q,
  XOn as rt,
  XTt as it,
  Xd as at,
  Xkn as ot,
  YTn as st,
  YTt as J,
  Yd as ct,
  Ywn as lt,
  avn as ut,
  cs as dt,
  cvn as ft,
  fo as pt,
  fun as Y,
  kNt as mt,
  lf as ht,
  mo as gt,
  nAn as _t,
  nc as vt,
  po as yt,
  pun as bt,
  skn as xt,
  tc as St,
  tvt as Ct,
  uf as wt,
  us as Tt,
  ws as Et,
  zln as Dt,
} from "./app-initial-69cd8dbddec5.js";
import {
  n as Ot,
  r as kt,
} from "./chatgpt-artifact-interaction-analytics-8bd4284ce7c7.js";
import { n as At, t as jt } from "./citation-pill-1ed11914aefb.js";
import { a as Mt, r as Nt, t as Pt } from "./fallback-2805016279aa.js";
import {
  n as Ft,
  t as It,
} from "./chatgpt-google-file-title-query-256299936538.js";
import {
  i as Lt,
  n as Rt,
  r as zt,
  t as Bt,
} from "./inline-link-8e4462d9874b.js";
function Vt(e, t) {
  let n = [],
    r = new Map(),
    i = new Map();
  for (let a of t ?? []) {
    let t = [];
    for (let i of Ut(e, a)) {
      let e = r.get(i.sourceKey);
      (e ??
        ((e = { ...i, number: n.length + 1 }),
        n.push(e),
        r.set(e.sourceKey, e)),
        t.includes(e) || t.push(e));
    }
    i.set(a, t);
  }
  return { sources: n, sourcesByReference: i };
}
function Ht(e, t, n, r, i) {
  let a = t?.[n];
  if (a == null || a.style === `hidden` || Ut(e, a).length === 0) return;
  let o = (e) => (r == null ? i : r[e]),
    s = o(n),
    c = t?.[n - 1];
  if (
    c != null &&
    c.style !== `hidden` &&
    s != null &&
    o(n - 1) === s &&
    Ut(e, c).length > 0 &&
    Xt(c, a)
  )
    return { isLeading: !1, sources: [] };
  let l = Vt(e, t),
    u = new Set(),
    d = a;
  for (let e = n; ; e += 1) {
    for (let e of l.sourcesByReference.get(d) ?? []) u.add(e);
    let n = t?.[e + 1];
    if (
      n == null ||
      n.style === `hidden` ||
      s == null ||
      o(e + 1) !== s ||
      !l.sourcesByReference.get(n)?.length ||
      !Xt(d, n)
    )
      break;
    d = n;
  }
  return { isLeading: !0, sources: [...u] };
}
function Ut(e, t) {
  if (t.type === `file`) {
    let n = Qt.safeParse(t);
    if (!n.success) return [];
    let r = n.data,
      i = r.medical_file_reference,
      a = r.drug_file_reference;
    if (i == null && a == null) return [];
    let o =
        r.cloud_doc_url ??
        r.extra?.cloud_doc_url ??
        i?.source_url ??
        i?.journal_homepage_url,
      s = Kt(o),
      c =
        a == null
          ? (i?.journal_name ?? i?.source_label)
          : `U.S. National Library of Medicine: DailyMed`,
      l = a == null ? (i?.source_label ?? c) : `DailyMed`,
      u = e.formatMessage({
        id: `clinicalCitation.sourceFallback`,
        defaultMessage: `Source`,
        description: `Fallback label for a clinical citation with no title, publisher, or URL`,
      }),
      d = r.title ?? r.name ?? a?.title ?? l ?? c ?? qt(o) ?? u,
      f = c ?? qt(o) ?? d;
    return [
      {
        sourceKey: `file:${r.id.toLowerCase()}`,
        title: d,
        displayLabel: l ?? f,
        sourceName: f,
        dateDisplay: a == null ? i?.publication_year : Yt(e, a.effective_time),
        authors: i?.authors_display,
        doi: i?.doi,
        url: s,
        iconUrl: Kt(
          i?.source_icon_url ?? i?.source_url ?? i?.journal_homepage_url ?? o,
        ),
        snippet: r.snippet,
      },
    ];
  }
  if (t.type === `webpage` || t.type === `webpage_extended`) {
    let n = Wt(e, t);
    return n == null ? [] : [n];
  }
  if (
    t.type !== `grouped_webpages` ||
    t.style === `hidden` ||
    t.status === `loading` ||
    t.status === `error`
  )
    return [];
  let n = en.safeParse(t);
  return n.success
    ? n.data.items.flatMap((t) =>
        [t, ...(t.supporting_websites ?? [])].flatMap((t) => {
          let n = Wt(e, t);
          return n == null ? [] : [n];
        }),
      )
    : [];
}
function Wt(e, t) {
  let n = $t.safeParse(t);
  if (!n.success) return;
  let r = n.data,
    i = Kt(r.url);
  if (i == null) return;
  let a = r.source_name ?? r.attribution ?? qt(i);
  return {
    sourceKey: `url:${i.toLowerCase()}`,
    title: r.title ?? i,
    displayLabel: r.attribution ?? a ?? r.title ?? i,
    sourceName: a,
    authors: Gt(r.authors),
    dateDisplay:
      r.pub_date == null ? void 0 : Jt(e, new Date(r.pub_date * 1e3)),
    url: i,
    iconUrl: i,
    snippet: r.snippet,
  };
}
function Gt(e) {
  let t = e?.map((e) => e.trim()).filter(Boolean);
  if (t?.length)
    return t.length === 1
      ? t[0]
      : t.length === 2
        ? `${t[0]} & ${t[1]}`
        : `${t[0]}, et al.`;
}
function Kt(e) {
  if (!(e == null || /^file:\/\//i.test(e))) {
    try {
      if (new URL(e).hostname === `localhost`) return;
    } catch {}
    return Ue(e);
  }
}
function qt(e) {
  if (e != null)
    try {
      return new URL(e).hostname.replace(`www.`, ``);
    } catch {
      return e;
    }
}
function Jt(e, t) {
  return Number.isNaN(t.getTime())
    ? void 0
    : new Intl.DateTimeFormat(e.locale, {
        year: `numeric`,
        month: `short`,
        day: `numeric`,
      }).format(t);
}
function Yt(e, t) {
  let n = t?.match(/^(\d{4})-?(\d{2})-?(\d{2})$/);
  if (n == null) return t;
  let r = Number(n[1]),
    i = Number(n[2]),
    a = Number(n[3]),
    o = new Date(r, i - 1, a);
  return o.getFullYear() === r && o.getMonth() === i - 1 && o.getDate() === a
    ? Jt(e, o)
    : t;
}
function Xt(e, t) {
  return (
    typeof e.start_idx == `number` &&
    typeof e.end_idx == `number` &&
    typeof t.start_idx == `number` &&
    typeof t.end_idx == `number` &&
    t.start_idx - e.end_idx <= 1
  );
}
var X, Zt, Qt, $t, en;
function tn() {
  return (tn = e(() => {
    (Oe(),
      rt(),
      (X = d()
        .trim()
        .nullish()
        .transform((e) => e || void 0)),
      (Zt = C({
        journal_name: X,
        source_label: X,
        authors_display: X,
        publication_year: X,
        source_url: X,
        journal_homepage_url: X,
        source_icon_url: X,
        doi: X,
      })),
      (Qt = C({
        id: d().trim().min(1),
        title: X,
        name: X,
        snippet: X,
        cloud_doc_url: X,
        extra: C({ cloud_doc_url: X }).nullish(),
        medical_file_reference: Zt.nullish(),
        drug_file_reference: C({ title: X, effective_time: X }).nullish(),
      })),
      ($t = C({
        url: d().trim().min(1),
        title: X,
        source_name: X,
        authors: T(d().catch(``)).nullish(),
        attribution: X,
        pub_date: p().nullish(),
        snippet: X,
      })),
      (en = C({
        items: T(C({ supporting_websites: T(l()).nullish() }).loose()),
      })));
  }))();
}
async function nn(e, t) {
  try {
    let { post: n } = await r.safeGet(`/share/post/resolve/{post_id}`, {
      parameters: { path: { post_id: encodeURIComponent(e) } },
      signal: t,
    });
    return { status: `ready`, post: n };
  } catch (e) {
    if ((t?.throwIfAborted(), !(e instanceof ve))) throw e;
    let n = e.diagnosticError;
    if (n instanceof Te) {
      let t = C({
        message: d().optional(),
        reason: d().optional(),
        code: d().optional(),
      }).safeParse(n.detail).data;
      if (
        n.jsonError === `no_permission` ||
        (e.status === 403 && t?.message === `no_permission`)
      )
        return { status: `unavailable`, reason: `workspace` };
      if (t?.reason === `deleted` || t?.code === `shared_post_deleted`)
        return { status: `unavailable`, reason: `deleted` };
    }
    if (e.status >= 500) throw e;
    return { status: `unavailable`, reason: `not_found` };
  }
}
function rn() {
  return (rn = e(() => {
    (Oe(), k(), a(), u());
  }))();
}
function an(e, t) {
  let n = e.attachments[0],
    r;
  if (n?.kind === `media_generation`) {
    if (
      e.attachments.length !== 1 ||
      n.output_blocked ||
      n.asset_pointer == null ||
      n.messages == null
    )
      return null;
    let t = n.messages;
    if (
      !t.some(
        (e, r) =>
          e.author.role === `assistant` &&
          typeof e.recipient == `string` &&
          t
            .slice(r + 1)
            .some(
              (t) =>
                t.author.role === `tool` &&
                t.author.name === e.recipient &&
                t.content.content_type === `multimodal_text` &&
                t.content.parts.some(
                  (e) =>
                    typeof e != `string` &&
                    `content_type` in e &&
                    e.content_type === `image_asset_pointer` &&
                    e.asset_pointer === n.asset_pointer,
                ),
            ),
      )
    )
      return null;
    r = t;
  } else if (
    e.attachments.length > 0 &&
    e.attachments.every(
      (e) =>
        (e.kind === `message_slice` || e.kind === `deep_research`) &&
        e.messages.length > 0,
    )
  )
    r = e.attachments.flatMap((e) =>
      e.kind === `message_slice` || e.kind === `deep_research`
        ? e.messages
        : [],
    );
  else return null;
  let i = { id: `y-root`, message: null, parent: null, children: [] },
    a = [i],
    o = new Set([i.id]);
  for (let e of r) {
    if (!e.id || o.has(e.id)) return null;
    (o.add(e.id), (i.children = [e.id]));
    let t = { id: e.id, message: e, parent: i.id, children: [] };
    (a.push(t), (i = t));
  }
  return {
    conversation_id: t,
    current_node: i.id,
    mapping: Object.fromEntries(a.map((e) => [e.id, e])),
    linear_conversation: a,
    title: null,
    moderation_results: [],
    moderation_state: {},
    has_user_editable_context: !1,
    is_public: !1,
    is_indexable: !1,
    continue_conversation_url: ``,
  };
}
function on() {
  return (on = e(() => {}))();
}
function sn(e, t, n) {
  let r = an(t, n);
  return r == null
    ? null
    : (V(e, { conversation: r, conversationId: n, post: t }), n);
}
function cn(e, n, r) {
  let i = n.attachments[0]?.kind,
    a = { post_id: n.id, is_authenticated: r };
  (i != null && (a.attachment_type = i),
    e.get(Ce).logEventWithStatsig?.(`chatgpt_share_post_download_clicked`, a),
    t(e, We, {
      actionType: J.CHATGPT_SHARED_POST_RECEIVER_ACTION_TYPE_DOWNLOAD_CLICKED,
      postId: n.id,
      attachmentKind: i,
      legacyStatsigEventName: `chatgpt_share_post_download_clicked`,
    }));
}
var ln, un, dn, fn;
function pn() {
  return (pn = e(() => {
    (it(),
      N(),
      O(),
      ce(),
      _(),
      st(),
      q(),
      rn(),
      (ln = I(i, (e, { scope: t }) => {
        let n = ae(`/s/:postId`, t.value.pathname)?.params.postId;
        return {
          enabled:
            n != null && !n.startsWith(`cx_`) && e != null && !e.isLoading,
          queryKey: [`chatgpt-shared-post`, n, e?.userId, e?.accountId],
          queryFn: ({ signal: e }) =>
            n == null ? Promise.resolve(null) : nn(n, e),
          gcTime: 0,
          staleTime: 0,
          retry: !1,
          refetchInterval: (e) => {
            let t = e.state.data;
            return t?.status === `ready` &&
              t.post.attachments.some(
                (e) =>
                  e.kind === `message_slice` &&
                  e.messages.some((e) =>
                    Object.values(U(e.metadata)?.widgets ?? {}).some(
                      (e) =>
                        typeof e?.poll_id == `string` &&
                        e.lifecycle === `published`,
                    ),
                  ),
              )
              ? 5e3
              : !1;
          },
        };
      })),
      (un = v(i, (e, { get: t, scope: n }) => {
        if (
          e == null ||
          e.isLoading ||
          ae(`/s/:postId`, n.value.pathname) == null
        )
          return null;
        let { data: r, isError: i } = t(ln, e);
        return r?.status === `ready` && !i ? r.post : null;
      })),
      (dn = ie(i, [])),
      (fn = ie(i, () => null)));
  }))();
}
function mn(e) {
  return G(e.name) ?? G(e.file_name) ?? xt(e);
}
function hn(e) {
  let t = G(e.id);
  return t == null
    ? null
    : `https://chatgpt.com/library/d/${encodeURIComponent(t)}`;
}
function gn(e) {
  return (
    e.type === `file` &&
    e.source === `my_files` &&
    e.api_tool_source === `files/list` &&
    e.library_file_id === null &&
    G(e.id) != null &&
    mn(e) != null
  );
}
function _n() {
  return (_n = e(() => {
    Pe();
  }))();
}
function vn(e) {
  let t = (0, xn.c)(34),
    { reference: n } = e,
    r = xe(i),
    a = gt(),
    s = (0, Sn.useContext)(Ve) === `restricted`,
    c;
  t[0] === n.name ? (c = t[1]) : ((c = G(n.name)), (t[0] = n.name), (t[1] = c));
  let l = c,
    u = hn(n),
    d = (0, Sn.useRef)(null),
    f = a?.savedContentResponse,
    ee = a?.shouldBlockExternalEgress === !0,
    p = f != null && u != null && !ee ? o(u) : null,
    te;
  t[2] !== p || t[3] !== f || t[4] !== r
    ? ((te = () => {
        Et(r, d, f, p);
      }),
      (t[2] = p),
      (t[3] = f),
      (t[4] = r),
      (t[5] = te))
    : (te = t[5]);
  let m = (0, Sn.useEffectEvent)(te),
    h;
  t[6] === m
    ? (h = t[7])
    : ((h = () => {
        m();
      }),
      (t[6] = m),
      (t[7] = h));
  let g = p?.id,
    _ = p?.kind,
    ne = f?.conversationId,
    v = f?.responseId,
    y = f?.savedContentBackend,
    b;
  if (
    (t[8] !== g || t[9] !== _ || t[10] !== ne || t[11] !== v || t[12] !== y
      ? ((b = [g, _, ne, v, y]),
        (t[8] = g),
        (t[9] = _),
        (t[10] = ne),
        (t[11] = v),
        (t[12] = y),
        (t[13] = b))
      : (b = t[13]),
    (0, Sn.useEffect)(h, b),
    l == null || u == null)
  ) {
    let e;
    return (
      t[14] === n
        ? (e = t[15])
        : ((e = (0, Z.jsx)(Pt, { reference: n })), (t[14] = n), (t[15] = e)),
      e
    );
  }
  let x;
  t[16] !== p ||
  t[17] !== u ||
  t[18] !== ee ||
  t[19] !== l ||
  t[20] !== s ||
  t[21] !== f ||
  t[22] !== r
    ? ((x = ee
        ? (0, Z.jsx)(jt, {
            ariaLabel: l,
            disabled: !0,
            icon: (0, Z.jsx)(R, {}),
            isTerminalInline: !0,
            label: l,
            testId: `chatgpt-library-folder-citation`,
            variant: `file`,
            onClick: yn,
          })
        : (0, Z.jsx)(jt, {
            ariaLabel: l,
            href: u,
            icon: (0, Z.jsx)(R, {}),
            isTerminalInline: !0,
            label: l,
            requiresConfirmation: s,
            testId: `chatgpt-library-folder-citation`,
            variant: `file`,
            onActivate: () => {
              Et(r, d, f, p, !0);
            },
          })),
      (t[16] = p),
      (t[17] = u),
      (t[18] = ee),
      (t[19] = l),
      (t[20] = s),
      (t[21] = f),
      (t[22] = r),
      (t[23] = x))
    : (x = t[23]);
  let S = x,
    C;
  t[24] !== l || t[25] !== n
    ? ((C = bn(n, l)), (t[24] = l), (t[25] = n), (t[26] = C))
    : (C = t[26]);
  let w = C;
  if (w == null) return S;
  let T;
  t[27] !== S || t[28] !== w.prefix || t[29] !== w.suffix
    ? ((T = (0, Z.jsxs)(Z.Fragment, { children: [w.prefix, S, w.suffix] })),
      (t[27] = S),
      (t[28] = w.prefix),
      (t[29] = w.suffix),
      (t[30] = T))
    : (T = t[30]);
  let re = T,
    E;
  return (
    t[31] !== re || t[32] !== w.isInlineCode
      ? ((E = w.isInlineCode ? (0, Z.jsx)(`code`, { children: re }) : re),
        (t[31] = re),
        (t[32] = w.isInlineCode),
        (t[33] = E))
      : (E = t[33]),
    E
  );
}
function yn() {}
function bn(e, t) {
  let n = G(e.matched_text),
    r = G(e.library_path);
  if (n == null || r == null) return null;
  let i = n.match(/^`+/)?.[0],
    a = i != null && n.endsWith(i),
    o = a ? n.slice(i.length, -i.length) : n,
    s = r.split(`/`).filter(Boolean);
  if (s.length < 2 || s.at(-1) !== t) return null;
  let c = s.join(`/`);
  if (
    !new Set([
      `/${c}`,
      c,
      `/${c}/`,
      `${c}/`,
      `Library/${c}`,
      ...[` / `, ` > `, ` → `, ` › `].map((e) => s.join(e)),
    ]).has(o)
  )
    return null;
  let l = o.lastIndexOf(t);
  return {
    isInlineCode: a,
    prefix: o.slice(0, l),
    suffix: o.slice(l + t.length),
  };
}
var xn, Sn, Z;
function Cn() {
  return (Cn = e(() => {
    ((xn = Ee()),
      m(),
      N(),
      (Sn = j()),
      L(),
      At(),
      K(),
      Fe(),
      _(),
      yt(),
      Mt(),
      _n(),
      (Z = M()));
  }))();
}
function wn(e) {
  let t = (0, In.c)(15),
    n = gt();
  if (e.reference.type === `library_folder` || gn(e.reference)) {
    let n;
    return (
      t[0] === e.reference
        ? (n = t[1])
        : ((n = (0, $.jsx)(vn, { reference: e.reference })),
          (t[0] = e.reference),
          (t[1] = n)),
      n
    );
  }
  if (e.reference.type === `file_navlist`) {
    let n;
    return (
      t[2] === e
        ? (n = t[3])
        : ((n = (0, $.jsx)(Pn, { ...e })), (t[2] = e), (t[3] = n)),
      n
    );
  }
  let r = e.presentation === `template` ? `auto` : e.presentation,
    i;
  t[4] !== e || t[5] !== r
    ? ((i = (0, $.jsx)(En, { ...e, presentation: r })),
      (t[4] = e),
      (t[5] = r),
      (t[6] = i))
    : (i = t[6]);
  let a = i;
  if (
    (e.presentation === `template` ||
      e.reference.codex_file_citation_authoritative !== !0) &&
    mn(e.reference)?.toLowerCase() === `skill.zip` &&
    (G(e.reference.sandbox_path) != null ||
      G(e.reference.matched_text)?.includes(`sandbox:`) === !0) &&
    n != null &&
    !n.isStreaming &&
    !n.shouldBlockExternalEgress
  ) {
    let n;
    t[7] !== a || t[8] !== e.reference
      ? ((n = (0, $.jsx)(Rn, { reference: e.reference, fallback: a })),
        (t[7] = a),
        (t[8] = e.reference),
        (t[9] = n))
      : (n = t[9]);
    let r;
    return (
      t[10] !== a || t[11] !== n
        ? ((r = (0, $.jsx)(Q.Suspense, { fallback: a, children: n })),
          (t[10] = a),
          (t[11] = n),
          (t[12] = r))
        : (r = t[12]),
      r
    );
  }
  if (
    e.reference.type === `file` &&
    (e.presentation == null || e.presentation === `auto`) &&
    G(e.reference.sandbox_path) == null &&
    !G(e.reference.link_markdown)?.includes(`sandbox:`)
  ) {
    let e;
    return (
      t[13] === a
        ? (e = t[14])
        : ((e = (0, $.jsx)(Tn, { children: a })), (t[13] = a), (t[14] = e)),
      e
    );
  }
  return a;
}
function Tn(e) {
  let { children: t } = e,
    n = gt(),
    r = le(ot, n?.conversationId ?? null);
  return r != null && !Ze(r) ? null : t;
}
function En(e) {
  let t = (0, In.c)(43),
    {
      children: n,
      contentReferenceIndex: r,
      fileNavigationIndex: a,
      presentation: l,
      reference: u,
      showSaveAs: d,
    } = e,
    f = l === void 0 ? `auto` : l,
    ee = d === void 0 || d,
    p = xe(i),
    m = w(),
    g = gt(),
    _ = pt(g, r)?.messageId ?? g?.messageId,
    v = (0, Q.useContext)(c),
    y = (0, Q.useContext)(Ve) === `restricted`,
    [b, x] = (0, Q.useState)(),
    S = (0, Q.useRef)(null),
    C = b != null,
    T = v?.accountId ?? null,
    E = v?.userId ?? null,
    D;
  t[0] !== u.cloud_doc_url ||
  t[1] !== u.codex_file_citation_authoritative ||
  t[2] !== y ||
  t[3] !== g?.shouldBlockExternalEgress
    ? ((D =
        g?.shouldBlockExternalEgress === !1 &&
        !y &&
        u.codex_file_citation_authoritative === !0
          ? G(u.cloud_doc_url)
          : null),
      (t[0] = u.cloud_doc_url),
      (t[1] = u.codex_file_citation_authoritative),
      (t[2] = y),
      (t[3] = g?.shouldBlockExternalEgress),
      (t[4] = D))
    : (D = t[4]);
  let ie;
  t[5] !== T || t[6] !== E || t[7] !== D
    ? ((ie = { accountId: T, userId: E, url: D }),
      (t[5] = T),
      (t[6] = E),
      (t[7] = D),
      (t[8] = ie))
    : (ie = t[8]);
  let { data: ae } = le(It, ie),
    O = ae ?? mn(u),
    ce = u.source_type === `library_folder`,
    k = Ye(u, { fileName: O ?? void 0, messageId: _ }),
    A = g?.conversationId,
    fe = ue(p.value.pathname)?.params.sharedConversationId,
    j = A == null ? null : p.get(_t, A);
  fe != null && fe === A && (j = fe);
  let me = p.get(un, v)?.id,
    M = He(u),
    N = k != null && g?.shouldBlockExternalEgress === !0,
    P =
      k != null &&
      O != null &&
      !N &&
      Ke({
        fileName: k.type === `mounted-library` ? (k.sourceFileName ?? O) : O,
        mimeType: k.type === `mounted-library` ? (k.mimeType ?? M) : M,
        mountedLibraryFileId:
          k.type === `mounted-library` ? k.mountedLibraryFileId : void 0,
      }),
    ge = k?.type === `mounted-library` || (O != null && qe(O, M)),
    F =
      k != null &&
      ((!P && k.type === `mounted-library` && j == null && me == null) ||
        $e({ browserPreview: ge })),
    I = !N && (P || F),
    ve = ee && P && nt(),
    Ce = zt(u),
    Te = {
      fileName: O ?? void 0,
      mimeType:
        Xe(u) ??
        (k?.type === `mounted-library` ? (k.mimeType ?? void 0) : void 0),
      mountedLibraryFileId:
        k?.type === `mounted-library` ? k.mountedLibraryFileId : void 0,
      sourceMimeType: Ie(u),
      sourceUrl: Ce ?? void 0,
    },
    Ee = u.source_type === `library_folder` ? hn(u) : Ce,
    De = Ee != null && g?.shouldBlockExternalEgress === !0,
    Oe = De ? null : Ee,
    L = k == null || O == null ? null : ct(k, O, M),
    R = L == null ? null : ht(L)?.sourceUrl,
    z = N || De ? null : (R ?? (P ? null : Oe)),
    B = g?.savedContentResponse,
    V = null;
  B != null &&
    O != null &&
    (I || z != null) &&
    k?.type !== `mounted-library` &&
    (u.source_type === `library_folder` && z != null
      ? (V = o(z))
      : k != null && `libraryFileId` in k && (V = ne(k.libraryFileId)));
  let je = (0, Q.useEffectEvent)(() => {
      Et(p, S, B, V);
    }),
    Me;
  t[9] === je
    ? (Me = t[10])
    : ((Me = () => {
        je();
      }),
      (t[9] = je),
      (t[10] = Me));
  let Ne = V?.id,
    Pe = V?.kind,
    Fe = B?.conversationId,
    Le = B?.responseId,
    Re = B?.savedContentBackend,
    ze;
  if (
    (t[11] !== Fe ||
    t[12] !== Le ||
    t[13] !== Re ||
    t[14] !== Ne ||
    t[15] !== Pe
      ? ((ze = [Ne, Pe, Fe, Le, Re]),
        (t[11] = Fe),
        (t[12] = Le),
        (t[13] = Re),
        (t[14] = Ne),
        (t[15] = Pe),
        (t[16] = ze))
      : (ze = t[16]),
    (0, Q.useEffect)(Me, ze),
    O == null)
  ) {
    let e;
    return (
      t[17] === u
        ? (e = t[18])
        : ((e = (0, $.jsx)(Pt, { reference: u })), (t[17] = u), (t[18] = e)),
      e
    );
  }
  let Be = () => {
      Et(p, S, B, V, !0);
    },
    H = (e, t, n) => {
      if (C || k == null) return;
      e === `opening` && Be();
      let i = et(O);
      (e === `saving` &&
        A != null &&
        i != null &&
        kt(p, {
          action: mt.CHATGPT_WEB_ARTIFACT_INTERACTION_ACTION_DOWNLOAD,
          importKind: i,
          isEditing: !1,
          source: {
            conversationId: A,
            byteSource: `chatgpt`,
            sharedConversationId: j,
            artifactInteractionExcluded: me != null,
            target: k,
          },
          originatingTurn:
            g?.turnId == null
              ? void 0
              : {
                  turnId: g.turnId,
                  inputMessageId: null,
                  messageId: _ ?? null,
                },
        }),
        x(e));
      let o = !0,
        s = () => {
          o && ((o = !1), x(void 0));
        },
        c = {
          conversationId: p.get(Ae, A ?? null) ?? A,
          fileName: O,
          gizmoId: A == null ? null : p.get(ot, A),
          sharedConversationId: j,
          mimeType: M,
          postId: me,
          target: k,
        };
      (e === `saving`
        ? Ge(p, c)
        : Qe(p, {
            ...c,
            connectedFileIntent: `open`,
            interaction: t,
            isAccessBlocked: (e) => ft(e, A),
            browserPreview: ge,
            onClose:
              n == null
                ? void 0
                : () => {
                    (s(), n());
                  },
            downloadFallback: P && !F,
            tabKey: `${g?.messageId ?? `message`}:${String(r)}:${O}${a == null ? `` : `:${String(a)}`}`,
          })
      )
        .catch((t) => {
          (e === `opening` && o && n != null && ((0, Ln.flushSync)(s), n()),
            be.warning(`ChatGPT content reference file action failed`, {
              safe: {},
              sensitive: { error: t },
            }),
            p.get(se).danger(
              (0, $.jsx)(h, {
                id: `file-tile.download-failed`,
                defaultMessage: `Failed to download file. Please try again later.`,
                description: `Error toast when opening or downloading a file from a ChatGPT message fails`,
              }),
              {
                errorAnalytics: {
                  toastId: e === `saving` ? `file_download_failed` : `unknown`,
                },
              },
            ));
        })
        .finally(s);
    },
    Ue = (e) => {
      I && (e.preventDefault(), H(`opening`, e));
    },
    U;
  if (f === `artifact-row` && P) {
    let e;
    (t[19] === m
      ? (e = t[20])
      : ((e = m.formatMessage({
          id: `chatgpt.artifacts.resource_row.download_file.label`,
          defaultMessage: `Download file`,
          description: `Tooltip and accessibility label for the icon-only download button in an artifact file card beneath a ChatGPT response. It appears when desktop users hover over or focus the row and remains visible on touch devices. Activating the button downloads the file. Short, space-limited action label for end users.`,
        })),
        (t[19] = m),
        (t[20] = e)),
      (U = e));
  } else
    ve &&
      (U = m.formatMessage(
        {
          id: `chatgpt.contentReferences.file.saveAs.ariaLabel`,
          defaultMessage: `Save {fileName} as…`,
          description: `Accessible label and tooltip for saving a generated ChatGPT file to a user-selected location. The fileName placeholder is the displayed file name.`,
        },
        { fileName: O },
      ));
  let We =
      U == null
        ? null
        : (0, $.jsx)(oe, {
            tooltipContent: U,
            children: (0, $.jsx)(te, {
              "aria-label": U,
              color: f === `artifact-row` ? `ghostActive` : `ghost`,
              disabled: C,
              loading: b === `saving`,
              radius: f === `artifact-row` ? `large` : `default`,
              size: f === `artifact-row` ? `imageToolbar` : `toolbar`,
              uniform: !0,
              onClick: (e) => {
                (e.stopPropagation(), H(`saving`));
              },
              children:
                b !== `saving` &&
                (0, $.jsx)(pe, {
                  "aria-hidden": !0,
                  className: f === `artifact-row` ? `icon-base` : `icon-sm`,
                }),
            }),
          }),
    W;
  if (
    (I && L != null
      ? (W = C
          ? m.formatMessage(
              {
                id: `chatgpt.contentReferences.file.openingConnectedFile.ariaLabel`,
                defaultMessage: `Opening {fileName}`,
                description: `Accessible label for a connected-provider file reference while it is opening in the preferred browser or the file preview. The fileName placeholder is the displayed file name.`,
              },
              { fileName: O },
            )
          : m.formatMessage(
              {
                id: `chatgpt.contentReferences.file.openConnectedFile.ariaLabel`,
                defaultMessage: `Open {fileName}`,
                description: `Accessible label for a connected-provider file reference. Activating it opens the file in the preferred browser on Desktop or the file preview on the web. The fileName placeholder is the displayed file name.`,
              },
              { fileName: O },
            ))
      : I
        ? (W =
            F && C
              ? m.formatMessage(
                  {
                    id: `chatgpt.contentReferences.file.openingPreview.ariaLabel`,
                    defaultMessage: `Opening preview of {fileName}`,
                    description: `Accessible label for a disabled ChatGPT file reference card while its file is being prepared for the right-side preview panel. The fileName placeholder is the displayed file name.`,
                  },
                  { fileName: O },
                )
              : F
                ? m.formatMessage(
                    {
                      id: `chatgpt.contentReferences.file.openPreview.ariaLabel`,
                      defaultMessage: `Open preview of {fileName}`,
                      description: `Accessible label for a ChatGPT file reference card that downloads the file and opens it in the right-side preview panel. The fileName placeholder is the displayed file name.`,
                    },
                    { fileName: O },
                  )
                : C
                  ? m.formatMessage(
                      {
                        id: `chatgpt.contentReferences.file.downloading.ariaLabel`,
                        defaultMessage: `Downloading {fileName}`,
                        description: `Accessible label for a disabled ChatGPT file reference card while its file download is pending. The fileName placeholder is the displayed file name.`,
                      },
                      { fileName: O },
                    )
                  : m.formatMessage(
                      {
                        id: `chatgpt.contentReferences.file.download.ariaLabel`,
                        defaultMessage: `Download {fileName}`,
                        description: `Accessible label for a ChatGPT file reference card that downloads a file attached to a response. The fileName placeholder is the displayed file name.`,
                      },
                      { fileName: O },
                    ))
        : N &&
          (W = F
            ? m.formatMessage(
                {
                  id: `chatgpt.contentReferences.file.previewBlocked.ariaLabel`,
                  defaultMessage: `Preview of {fileName} unavailable in lockdown mode`,
                  description: `Accessible label for a disabled ChatGPT file reference card when lockdown mode blocks downloading the file for the right-side preview panel. The fileName placeholder is the displayed file name.`,
                },
                { fileName: O },
              )
            : m.formatMessage(
                {
                  id: `chatgpt.contentReferences.file.downloadBlocked.ariaLabel`,
                  defaultMessage: `Download {fileName} unavailable in lockdown mode`,
                  description: `Accessible label for a disabled ChatGPT file reference card when lockdown mode blocks downloading the file. The fileName placeholder is the displayed file name.`,
                },
                { fileName: O },
              )),
    f !== `artifact-row` && f !== `file-tile`)
  ) {
    let e = u.codex_file_citation_authoritative !== !0 && An(u),
      r =
        u.codex_file_citation_authoritative !== !0 &&
        n == null &&
        !e &&
        (jn(u) ||
          L != null ||
          (g?.conversationOrigin === `tpp` && G(u.library_file_id) != null)),
      i =
        n == null
          ? (G(lt(u.codex_file_citation_attributes)?.label) ??
            G(lt(u.codex_file_citation_attributes)?.title) ??
            O)
          : tt(n);
    e ? (i = kn(u, O)) : r && (i = ye(Nn(O)));
    let a = (0, $.jsx)(`span`, {
      style: he,
      children: (0, $.jsx)(ke, {
        ...Te,
        "aria-hidden": !0,
        size: 16,
        style: we,
      }),
    });
    if (r) {
      let e = (e) => {
          if (!I) return;
          e.preventDefault();
          let t = e.currentTarget;
          H(P && bt(e) ? `saving` : `opening`, e, () => {
            requestAnimationFrame(() => {
              t.isConnected &&
                document.activeElement === document.body &&
                t.focus({ preventScroll: !0 });
            });
          });
        },
        n = {
          ref: (e) => {
            if (e != null)
              return vt(e, {
                text: [O, i, z, ...Vt(m, [u]).sources.flatMap(Dn)].join(` `),
                highlight: Ct() ? `block` : `auto`,
              });
          },
          ariaLabel: W ?? O,
          icon: a,
          isTerminalInline: !0,
          label: i,
          testId: `chatgpt-library-file-citation`,
        },
        r;
      r =
        z == null
          ? I
            ? (0, $.jsx)(jt, { ...n, disabled: C, variant: `file`, onClick: e })
            : (0, $.jsx)(jt, {
                ...n,
                disabled: !0,
                variant: `file`,
                onClick: () => H(`opening`),
              })
          : (0, $.jsx)(jt, {
              ...n,
              href: z,
              onActivate: Be,
              requiresConfirmation: y,
              showHoverActions: R != null,
              tooltipContent: O,
              variant: `file`,
              onUnmodifiedClick: e,
            });
      let o =
          z == null ? (0, $.jsx)(oe, { tooltipContent: O, children: r }) : r,
        s;
      return (
        t[21] === o
          ? (s = t[22])
          : ((s = (0, $.jsx)(`span`, {
              className: `inline-flex items-center gap-1`,
              children: o,
            })),
            (t[21] = o),
            (t[22] = s)),
        s
      );
    }
    if (
      u.codex_file_citation_authoritative === !0 ||
      n != null ||
      e ||
      g?.conversationOrigin === `tpp`
    ) {
      let e =
          z == null
            ? (0, $.jsxs)(dt, {
                className: `inline cursor-interaction px-1 text-start align-baseline text-inherit underline decoration-text-tertiary decoration-dotted decoration-[1px] underline-offset-[2px] hover:text-info hover:decoration-inherit`,
                reference: { path: O },
                ariaBusy: C,
                ariaLabel: W ?? O,
                cwd: null,
                disabled: C || !I,
                enableWorkspaceFileActions: !1,
                hostId: g?.hostId,
                label: i,
                tooltipText: O,
                onOpen: (e, t) => {
                  I && H(P && bt(t) ? `saving` : `opening`, t);
                },
                children: [a, n ?? i],
              })
            : (0, $.jsxs)(Bt, {
                className: `inline cursor-interaction px-1 text-start align-baseline text-inherit underline decoration-text-tertiary decoration-dotted decoration-[1px] underline-offset-[2px] hover:text-info hover:decoration-inherit`,
                href: z,
                onActivate: Be,
                "aria-busy": C,
                "aria-label": W ?? O,
                tooltipContent: O,
                showHoverActions: R != null,
                onUnmodifiedClick: Ue,
                children: [a, n ?? i],
              }),
        r;
      return (
        t[23] === e
          ? (r = t[24])
          : ((r = (0, $.jsx)(`span`, {
              className: `inline-flex items-center gap-1`,
              children: e,
            })),
            (t[23] = e),
            (t[24] = r)),
        r
      );
    }
  }
  let K = de({ fileName: O, mimeType: Mn(u), sourceUrl: Ce ?? void 0 }),
    Ze = _e(O)?.toUpperCase(),
    q = null;
  z == null
    ? I
      ? (q = (0, $.jsx)(`button`, {
          "aria-busy": C,
          "aria-label": W,
          className:
            f === `artifact-row`
              ? `absolute inset-0 cursor-interaction bg-transparent hover:bg-text/5 focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-none focus-visible:ring-inset disabled:cursor-wait`
              : `absolute inset-0 cursor-interaction bg-transparent hover:bg-background-primary-ghost-hover/30 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none focus-visible:ring-inset disabled:cursor-wait`,
          disabled: C,
          onClick: (e) => H(P && bt(e) ? `saving` : `opening`, e),
          type: `button`,
        }))
      : (N || De) &&
        (q = (0, $.jsx)(`button`, {
          "aria-disabled": !0,
          "aria-label": W ?? O,
          className: `absolute inset-0 bg-transparent`,
          disabled: !0,
          type: `button`,
        }))
    : (q = (0, $.jsx)(Bt, {
        "data-testid": ce ? `chatgpt-library-folder-navigation` : void 0,
        className:
          f === `artifact-row`
            ? `absolute inset-0 focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-none focus-visible:ring-inset`
            : `absolute inset-0 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none focus-visible:ring-inset`,
        href: z,
        onActivate: Be,
        "aria-busy": C,
        tooltipContent: O,
        showHoverActions: R != null,
        onUnmodifiedClick: Ue,
        children: (0, $.jsx)(`span`, { className: `sr-only`, children: O }),
      }));
  let rt;
  if (C) {
    let e;
    (t[25] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(s, {
          className: `icon-xs shrink-0 text-text/70`,
          "aria-hidden": !0,
        })),
        (t[25] = e))
      : (e = t[25]),
      (rt = e));
  } else if (We != null) {
    let e = `pointer-events-auto`;
    f === `artifact-row`
      ? (e = `pointer-events-none relative z-20 opacity-0 group-focus-within/resource-row:pointer-events-auto group-focus-within/resource-row:opacity-100 group-hover/resource-row:pointer-events-auto group-hover/resource-row:opacity-100 [@media(hover:none)]:pointer-events-auto [@media(hover:none)]:opacity-100`)
      : f === `file-tile` &&
        (e = `pointer-events-none absolute end-1.5 top-1.5 z-20 opacity-0 group-focus-within/resource-row:pointer-events-auto group-focus-within/resource-row:opacity-100 group-hover/resource-row:pointer-events-auto group-hover/resource-row:opacity-100 [@media(hover:none)]:pointer-events-auto [@media(hover:none)]:opacity-100`);
    let n;
    (t[26] !== We || t[27] !== e
      ? ((n = (0, $.jsx)(`span`, { className: e, children: We })),
        (t[26] = We),
        (t[27] = e),
        (t[28] = n))
      : (n = t[28]),
      (rt = n));
  }
  let it = Ze,
    at = `default`;
  if (f === `artifact-row`) {
    let e;
    (t[29] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(`span`, {
          className: `hidden group-focus-within/resource-row:inline group-hover/resource-row:inline`,
          children: (0, $.jsx)(h, {
            id: `chatgpt.artifacts.resource_row.open_file.label`,
            defaultMessage: `Open file`,
            description: `Hover and keyboard-focus subtitle in a file-card row under a ChatGPT response. It tells the end user that activating the row opens the file preview. This is a short, space-limited action label.`,
          }),
        })),
        (t[29] = e))
      : (e = t[29]),
      (it = (0, $.jsxs)($.Fragment, {
        children: [
          (0, $.jsx)(`span`, {
            className: `group-focus-within/resource-row:hidden group-hover/resource-row:hidden`,
            children: (0, $.jsx)(h, { ...Se(K.category, K.iconKey) }),
          }),
          e,
        ],
      })),
      (at = `artifact-list`));
  } else
    f === `file-tile` &&
      ((it = ce
        ? (0, $.jsx)(h, {
            id: `chatgpt.file_navigation.folder.label`,
            defaultMessage: `Folder`,
            description: `Type label shown under a Library folder in a navigation result card`,
          })
        : (On(u) ?? (0, $.jsx)(h, { ...Se(K.category, K.iconKey) }))),
      (at = `file-tile`));
  let st =
      f === `file-tile`
        ? (0, $.jsx)(`span`, {
            className: `flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-xl`,
            children: ce
              ? (0, $.jsx)(re, { "aria-hidden": !0 })
              : (0, $.jsx)(ke, { ...Te, "aria-hidden": !0, size: 24 }),
          })
        : (0, $.jsx)(ke, {
            ...Te,
            "aria-hidden": !0,
            className: `shrink-0`,
            size: 24,
          }),
    J;
  t[30] !== O || t[31] !== at || t[32] !== it || t[33] !== st || t[34] !== rt
    ? ((J = (0, $.jsx)(Dt, {
        className: `pointer-events-none relative z-10`,
        icon: st,
        subtitle: it,
        title: O,
        titleTooltip: O,
        trailing: rt,
        variant: at,
      })),
      (t[30] = O),
      (t[31] = at),
      (t[32] = it),
      (t[33] = st),
      (t[34] = rt),
      (t[35] = J))
    : (J = t[35]);
  let ut;
  t[36] !== q || t[37] !== J
    ? ((ut = (0, $.jsxs)(`span`, {
        className: `group/resource-row relative`,
        children: [q, J],
      })),
      (t[36] = q),
      (t[37] = J),
      (t[38] = ut))
    : (ut = t[38]);
  let Y = ut;
  if (f === `artifact-row`) return Y;
  if (f === `file-tile`) {
    let e;
    return (
      t[39] === Y
        ? (e = t[40])
        : ((e = (0, $.jsx)(Je, {
            as: `span`,
            variant: `file-tile`,
            children: Y,
          })),
          (t[39] = Y),
          (t[40] = e)),
      e
    );
  }
  let yt;
  return (
    t[41] === Y
      ? (yt = t[42])
      : ((yt = (0, $.jsx)(Je, { as: `span`, className: `mt-3`, children: Y })),
        (t[41] = Y),
        (t[42] = yt)),
    yt
  );
}
function Dn(e) {
  return [e.displayLabel, e.sourceName];
}
function On(e) {
  let t = e.source_type ?? e.source;
  if (t !== `my_files` && t !== `google_drive`) return null;
  let n = G(e.description) ?? G(e.snippet);
  return n?.startsWith(`/`) === !0 ? n : null;
}
function kn(e, t) {
  return De({ fileName: t, matchedText: G(e.matched_text) ?? void 0 });
}
function An(e) {
  return e.source === `my_files` && G(e.library_file_id) != null && !jn(e);
}
function jn(e) {
  if (G(lt(e.fff_metadata)?.file_reference_type) === `file_citation`) return !0;
  let t = G(e.matched_text)?.trim().toLowerCase();
  return (
    t?.startsWith(`filecite`) === !0 || t?.startsWith(`[citefilecite`) === !0
  );
}
function Mn(e) {
  return (
    G(e.source_mime_type) ??
    G(e.mounted_library_mime_type) ??
    G(e.mime_type) ??
    void 0
  );
}
function Nn(e) {
  try {
    return decodeURIComponent(e);
  } catch {
    return e;
  }
}
function Pn(e) {
  let t = (0, In.c)(12),
    { contentReferenceIndex: n, reference: r } = e,
    i,
    a,
    o;
  if (t[0] !== n || t[1] !== r) {
    o = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      let e = (Array.isArray(r.items) ? r.items : []).flatMap(Fn);
      if (e.length === 0) {
        let e;
        (t[5] === r
          ? (e = t[6])
          : ((e = (0, $.jsx)(Nt, { reference: r })), (t[5] = r), (t[6] = e)),
          (o = e));
        break bb0;
      }
      i = `not-prose m-0 mt-6 flex list-none flex-wrap gap-2 p-0`;
      let s;
      (t[7] === n
        ? (s = t[8])
        : ((s = (e, t) =>
            (0, $.jsx)(
              `li`,
              {
                className: `m-0 p-0`,
                children: (0, $.jsx)(wn, {
                  contentReferenceIndex: n,
                  fileNavigationIndex: t,
                  presentation: `file-tile`,
                  reference: e,
                }),
              },
              `${e.name}:${String(t)}`,
            )),
          (t[7] = n),
          (t[8] = s)),
        (a = e.map(s)));
    }
    ((t[0] = n), (t[1] = r), (t[2] = i), (t[3] = a), (t[4] = o));
  } else ((i = t[2]), (a = t[3]), (o = t[4]));
  if (o !== Symbol.for(`react.early_return_sentinel`)) return o;
  let s;
  return (
    t[9] !== i || t[10] !== a
      ? ((s = (0, $.jsx)(`ul`, { className: i, children: a })),
        (t[9] = i),
        (t[10] = a),
        (t[11] = s))
      : (s = t[11]),
    s
  );
}
function Fn(e) {
  let t = lt(e),
    n = t == null ? null : mn(t);
  return t == null || n == null ? [] : [{ ...t, name: n, type: `file` }];
}
var In, Q, Ln, $, Rn;
function zn() {
  return (zn = e(() => {
    ((In = Ee()),
      F(),
      m(),
      Le(),
      B(),
      N(),
      (Q = j()),
      (Ln = x()),
      g(),
      W(),
      ee(),
      St(),
      y(),
      L(),
      z(),
      Me(),
      f(),
      D(),
      b(),
      A(),
      me(),
      P(),
      ze(),
      wt(),
      At(),
      Re(),
      K(),
      Y(),
      Tt(),
      Fe(),
      tn(),
      _(),
      fe(),
      H(),
      Ne(),
      Ft(),
      je(),
      q(),
      yt(),
      ut(),
      Ot(),
      at(),
      Be(),
      ge(),
      pn(),
      Lt(),
      Mt(),
      _n(),
      Rt(),
      Cn(),
      ($ = M()),
      n(),
      (Rn = E(
        async () => {
          let [{ HostedTemplateResult: e }, { loadSkillData: t }] =
              await Promise.all([
                S(
                  () => import(`./hosted-template-result-e63759a10ff6.js`),
                  __vite__mapDeps([0, 1, 2, 3, 4, 5]),
                  import.meta.url,
                ),
                S(
                  () => import(`./entry-93c007d275b8.js`),
                  __vite__mapDeps([6, 4, 1, 2, 3, 5]),
                  import.meta.url,
                ),
              ]),
            n = await t();
          return (t) => (0, $.jsx)(e, { ...t, skillData: n });
        },
        { suspendToParent: !0, errorFallback: ({ fallback: e }) => e },
      )));
  }))();
}
export {
  sn as a,
  un as c,
  fn as d,
  an as f,
  tn as g,
  Ht as h,
  _n as i,
  dn as l,
  Vt as m,
  zn as n,
  pn as o,
  on as p,
  mn as r,
  cn as s,
  wn as t,
  ln as u,
};
//# sourceMappingURL=file-d8670f11d150.js.map
