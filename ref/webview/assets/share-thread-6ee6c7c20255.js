import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $7t as t,
  $ht as n,
  $k as r,
  A5 as i,
  AJt as a,
  DM as o,
  Dqt as s,
  EJt as c,
  Ejt as l,
  FG as u,
  GJt as d,
  Hut as f,
  IKt as p,
  Jmt as m,
  KJt as h,
  KNt as g,
  KS as ee,
  N3 as _,
  Nin as v,
  Oin as y,
  PG as b,
  QJt as te,
  Qht as x,
  RKt as ne,
  Rin as re,
  UJt as S,
  UPt as C,
  U_t as ie,
  Uut as w,
  WJt as ae,
  W_t as T,
  YPt as oe,
  YS as E,
  Ymt as se,
  ZA as ce,
  ZJt as D,
  Zht as O,
  aB as k,
  ajt as A,
  cRt as le,
  cdn as ue,
  cfn as de,
  cjt as j,
  e9t as M,
  eA as N,
  eln as fe,
  f7t as P,
  gW as pe,
  hFt as F,
  hW as I,
  kjt as L,
  ldn as R,
  m7t as me,
  oB as z,
  oPt as he,
  pFt as B,
  sPt as V,
  sfn as H,
  vA as U,
  vtt as W,
  wjt as G,
} from "./app-shared-122c56612a72.js";
import {
  $x as K,
  B0t as q,
  GR as ge,
  Iw as J,
  Pw as Y,
  Qx as _e,
  Rw as ve,
  Uln as ye,
  Vln as be,
  WR as xe,
  XOn as Se,
  ZOn as Ce,
  gc as we,
  nz as Te,
  q0t as Ee,
  rz as De,
  vc as Oe,
} from "./app-initial-69cd8dbddec5.js";
import {
  Ih as ke,
  Lh as Ae,
  gf as je,
  hf as Me,
} from "./app-primary-1a9a7a89414a.js";
import { n as Ne, t as Pe } from "./team-9c213a298e41.js";
import {
  a as Fe,
  i as Ie,
  r as Le,
} from "./use-workspace-users-ee9dc4da333e.js";
import { n as Re, t as ze } from "./dialog-utils-21c4d759328d.js";
import { n as Be, t as Ve } from "./link-copied-toast-6adfe4dfed19.js";
import { n as He, t as Ue } from "./thread-dialog-79eabe65f2ab.js";
import { n as We, t as Ge } from "./thread-preview-cc2592482f88.js";
import {
  i as Ke,
  n as qe,
  r as Je,
  t as Ye,
} from "./access-section-8b19511c5199.js";
import {
  i as Xe,
  n as Ze,
  t as Qe,
} from "./shared-snapshot-asset-reference-33214426cc96.js";
import { n as $e, t as et } from "./static-thread-transcript-cda7dc1b4c3f.js";
import {
  a as tt,
  i as nt,
  n as rt,
  r as it,
  t as at,
} from "./shared-codex-snapshot-de55c7fcb357.js";
async function ot({ hostId: e, signal: n, thread: r }) {
  n.throwIfAborted();
  let i = it(r),
    a = i.slice(-64),
    o = 0,
    s = new AbortController(),
    c = AbortSignal.any([n, s.signal]),
    l = new t(),
    u = () => {
      l.cancelQueries();
    };
  c.addEventListener(`abort`, u, { once: !0 });
  try {
    let t = await z(
      a,
      async ({ kind: t, source: n }) => {
        c.throwIfAborted();
        let i =
          t === `image`
            ? await lt({
                conversationId: r.id,
                cwd: r.cwd,
                hostId: e,
                onSizeLimitExceeded: () => {
                  o += 1;
                },
                queryClient: l,
                signal: c,
                source: n,
              })
            : await ct({
                hostId: e,
                onSizeLimitExceeded: () => {
                  o += 1;
                },
                signal: c,
                source: n,
                threadId: r.id,
              });
        return (c.throwIfAborted(), { asset: i, source: n });
      },
      { concurrency: mt, signal: c },
    );
    c.throwIfAborted();
    let n = t.filter(({ asset: e }) => e == null).length - o,
      s = 0,
      u = 0,
      d = t.filter((e) => e?.asset != null);
    for (let e = d.length - 1; e >= 0; --e) {
      let t = d[e];
      t?.asset == null
        ? d.splice(e, 1)
        : t.asset.size > X
          ? ((o += 1), d.splice(e, 1))
          : s + t.asset.size > pt
            ? ((u += 1), d.splice(e, 1))
            : (s += t.asset.size);
    }
    let f = [],
      p = new Map();
    for (let e of d) {
      if (e?.asset == null) continue;
      let t = `asset-${f.length + 1}`;
      (f.push({ asset_id: t, ...e.asset }), p.set(e.source, Ze(t)));
    }
    return (
      st(f),
      await z(
        f.filter((e) => Z.test(e.mime_type)),
        async (e) => {
          try {
            let t = await we(`data:${e.mime_type};base64,${e.base64}`);
            ((e.width = t.width), (e.height = t.height));
          } catch {
            c.throwIfAborted();
          }
        },
        { concurrency: mt, signal: c },
      ),
      c.throwIfAborted(),
      {
        assets: f,
        metrics: {
          asset_candidate_count: i.length,
          asset_collection_failed_count: n,
          asset_count_limit_excluded_count: i.length - a.length,
          asset_individual_size_limit_excluded_count: o,
          asset_total_size_limit_excluded_count: u,
        },
        referencesBySource: p,
      }
    );
  } catch (e) {
    throw (s.abort(e), e);
  } finally {
    (c.removeEventListener(`abort`, u), l.clear());
  }
}
function st(e) {
  if (e.length > ft) throw Error(`Shared thread exceeds the 64 image limit`);
  let t = new Set(),
    n = 0;
  for (let r of e) {
    if (
      (r.mime_type !== `application/octet-stream` && !Z.test(r.mime_type)) ||
      Qe(Ze(r.asset_id)) !== r.asset_id ||
      t.has(r.asset_id)
    )
      throw Error(`Invalid shared thread image asset`);
    if (r.size > X)
      throw Error(`Shared thread image exceeds the 25 MiB size limit`);
    if ((t.add(r.asset_id), (n += r.size), n > pt))
      throw Error(`Shared thread images exceed the 100 MiB size limit`);
  }
}
async function ct({
  hostId: e,
  onSizeLimitExceeded: t,
  signal: i,
  source: a,
  threadId: o,
}) {
  let s = r?.visualizations;
  if (s == null) return null;
  try {
    let r = await s.read({ hostId: e, path: a, threadId: o });
    if ((i.throwIfAborted(), r == null)) return null;
    let c = new TextEncoder().encode(r.contents);
    return c.byteLength > X
      ? (t(), null)
      : {
          base64: n(c),
          mime_type: `application/octet-stream`,
          size: c.byteLength,
        };
  } catch {
    return (i.throwIfAborted(), null);
  }
}
async function lt({
  conversationId: e,
  cwd: t,
  hostId: r,
  onSizeLimitExceeded: i,
  queryClient: o,
  signal: s,
  source: c,
}) {
  if ((s.throwIfAborted(), Ce(c))) return ut(c);
  if (/^https?:\/\//i.test(c))
    try {
      if (!(await K(c))) return null;
      let e = await fetch(c, {
        credentials: `omit`,
        redirect: `error`,
        signal: s,
      });
      if (!e.ok) return null;
      if (Number(e.headers.get(`content-length`)) > X)
        return (i(), await e.body?.cancel(), null);
      let t = e.body?.getReader();
      if (t == null) return null;
      let r = [],
        a = 0;
      for (;;) {
        let { done: e, value: n } = await t.read();
        if (e) break;
        if (((a += n.byteLength), a > X)) return (i(), await t.cancel(), null);
        r.push(n);
      }
      s.throwIfAborted();
      let o = new Uint8Array(a),
        l = 0;
      for (let e of r) (o.set(e, l), (l += e.byteLength));
      return dt({
        base64: n(o),
        mimeType: e.headers.get(`content-type`)?.split(`;`, 1)[0] ?? ``,
      });
    } catch {
      return (s.throwIfAborted(), null);
    }
  let l =
    m(c) ?? (/^[a-z][a-z0-9+.-]*:/i.test(c) || t == null ? null : a(t, c));
  if (l == null) return null;
  let u = await pe(l, r, o, s, e);
  return (s.throwIfAborted(), u == null ? null : dt(u));
}
function ut(e) {
  if (!Ce(e)) return null;
  let t = e.indexOf(`,`),
    n = e.slice(5, e.indexOf(`;`));
  return dt({ base64: e.slice(t + 1), mimeType: n });
}
function dt({ base64: e, mimeType: t }) {
  if (!Z.test(t)) return null;
  try {
    return { base64: e, mime_type: t, size: atob(e).length };
  } catch {
    return null;
  }
}
var ft, X, pt, mt, Z;
function ht() {
  return (ht = e(() => {
    (M(),
      k(),
      se(),
      Se(),
      I(),
      N(),
      Oe(),
      O(),
      c(),
      _e(),
      tt(),
      Xe(),
      (ft = 64),
      (X = 26214400),
      (pt = 104857600),
      (mt = 4),
      (Z = /^image\/(?:png|jpeg|jpg|webp|gif|avif)$/i));
  }))();
}
async function gt({
  assets: e,
  onAssetProgress: t,
  onAssetUploadAttempt: n,
  onSnapshotSerialized: r,
  onUploadStageChange: i,
  signal: a,
  snapshot: o,
}) {
  (a?.throwIfAborted(), e != null && st(e));
  let s = JSON.stringify(o),
    c = new TextEncoder().encode(s);
  if (c.byteLength > yt)
    throw (
      r?.(c.byteLength),
      Error(`Shared thread snapshot exceeds the 10 MiB size limit`)
    );
  let { redactedSnapshot: l } = Ae(o);
  a?.throwIfAborted();
  let u = JSON.stringify(l),
    d = new TextEncoder().encode(u);
  if ((r?.(d.byteLength), d.byteLength > yt))
    throw Error(`Shared thread snapshot exceeds the 10 MiB size limit`);
  i?.(`uploading_snapshot`);
  let { assets: f, snapshot: p } = await A.safePost(
    `/wham/shared_threads/upload_urls`,
    {
      requestBody: {
        snapshot: { size: d.byteLength, version: o.version },
        ...(e == null || e.length === 0
          ? {}
          : {
              assets: e.map(({ asset_id: e, mime_type: t, size: n }) => ({
                asset_id: e,
                mime_type: t,
                size: n,
              })),
            }),
      },
      signal: a,
    },
  );
  if ((a?.throwIfAborted(), p == null))
    throw Error(`Missing shared thread snapshot upload target`);
  let m = new Headers(p.headers);
  (m.has(`Content-Type`) || m.set(`Content-Type`, `application/json`),
    await (
      await G.getInstance().fetch(p.upload_url, {
        method: `PUT`,
        body: u,
        headers: Object.fromEntries(m.entries()),
        signal: a,
      })
    ).body?.cancel(),
    a?.throwIfAborted());
  let h;
  return (
    e != null &&
      e.length > 0 &&
      (i?.(`uploading_assets`), (h = await vt(e, f, a, t, n))),
    a?.throwIfAborted(),
    {
      ...(h == null ? {} : { assets: h }),
      snapshot: { etag: p.etag, file_id: p.file_id },
    }
  );
}
async function _t({
  access: e,
  principals: t,
  signal: n,
  uploadedSnapshot: r,
}) {
  let i = {
    ...r,
    ...(e == null ? {} : { access: e }),
    ...(t == null ? {} : { principals: t }),
  };
  return await A.safePost(`/wham/shared_threads`, {
    requestBody: i,
    signal: n,
  });
}
async function vt(e, t, n, r, i) {
  if (t == null) throw Error(`Missing shared thread asset upload targets`);
  let a = new Map(t.map((e) => [e.asset_id, e]));
  if (a.size !== t.length || a.size !== e.length)
    throw Error(`Unexpected shared thread asset upload targets`);
  let o = new AbortController(),
    s = n == null ? o.signal : AbortSignal.any([n, o.signal]),
    c = 0,
    l = e;
  try {
    for (let t = 0; t < xt && l.length > 0; t += 1) {
      let n = new Set();
      if (
        (await z(
          l,
          async (o) => {
            s.throwIfAborted();
            let l = a.get(o.asset_id);
            if (l == null)
              throw Error(`Missing shared thread asset upload target`);
            let u = new Headers(l.headers);
            u.set(`Content-Type`, o.mime_type);
            let d = performance.now();
            try {
              (await (
                await G.getInstance().fetch(l.upload_url, {
                  method: `PUT`,
                  body: x(o.base64),
                  headers: Object.fromEntries(u),
                  signal: s,
                })
              ).body?.cancel(),
                (c += 1),
                i?.({
                  attempt: t + 1,
                  durationMs: Math.round(performance.now() - d),
                  outcome: `succeeded`,
                }),
                r?.(c, e.length));
            } catch (e) {
              if (
                (s.throwIfAborted(),
                i?.({
                  attempt: t + 1,
                  durationMs: Math.round(performance.now() - d),
                  outcome: `failed`,
                  ...(e instanceof L ? { status: e.status } : {}),
                }),
                t + 1 === xt ||
                  (e instanceof L &&
                    e.status < 500 &&
                    ![403, 408, 410, 429].includes(e.status)))
              )
                throw e;
              n.add(o.asset_id);
            }
          },
          { concurrency: bt, signal: s },
        ),
        n.size === 0)
      )
        break;
      l = l.filter(({ asset_id: e }) => n.has(e));
      let { assets: o } = await A.safePost(`/wham/shared_threads/upload_urls`, {
          requestBody: {
            assets: l.map(({ asset_id: e, mime_type: t, size: n }) => ({
              asset_id: e,
              mime_type: t,
              size: n,
            })),
          },
          signal: s,
        }),
        u = new Map(o?.map((e) => [e.asset_id, e]));
      if (u.size !== l.length)
        throw Error(`Missing shared thread asset retry upload targets`);
      for (let e of l) {
        let t = u.get(e.asset_id);
        if (t == null)
          throw Error(`Missing shared thread asset retry upload target`);
        a.set(e.asset_id, t);
      }
    }
  } catch (e) {
    throw (o.abort(e), e);
  }
  return e.map(({ asset_id: e }) => {
    let t = a.get(e);
    if (t == null) throw Error(`Missing uploaded shared thread asset`);
    return { asset_id: e, etag: t.etag, file_id: t.file_id };
  });
}
var yt, bt, xt;
function St() {
  return (St = e(() => {
    (k(), O(), j(), l(), ht(), ke(), (yt = 10485760), (bt = 4), (xt = 3));
  }))();
}
function Ct(e) {
  let t = (0, At.c)(63),
    {
      isWorkspaceAccount: n,
      onClose: r,
      onCopyLink: a,
      onRetry: o,
      session: s,
    } = e,
    c = me(d),
    l = re(),
    { email: f, userId: p } = u(),
    { data: m } = Ee(),
    h = (0, Q.useSyncExternalStore)(s.subscribe, s.getSnapshot, s.getSnapshot),
    [g, y] = (0, Q.useState)(n ? `workspace` : `public`),
    b;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((b = []), (t[0] = b))
    : (b = t[0]);
  let [x, ne] = (0, Q.useState)(b),
    S = (0, Q.useRef)(!1),
    [C, ie] = (0, Q.useState)(``),
    [w, ae] = (0, Q.useState)(null),
    { data: T, isError: E } = Fe(C),
    { data: se, isError: ce } = Ie(C),
    D;
  if (
    t[1] !== m?.account_user_id ||
    t[2] !== l ||
    t[3] !== x ||
    t[4] !== se ||
    t[5] !== T
  ) {
    let e = ze({
        currentAccountUserId: m?.account_user_id,
        existingAccountUserIds: [],
        selectedAccountUserIds: x.flatMap(Et),
        workspaceUsers: T,
      }),
      n;
    t[7] === x
      ? (n = t[8])
      : ((n = new Set(x.flatMap(Tt))), (t[7] = x), (t[8] = n));
    let r = n,
      i = se?.filter((e) => !r.has(e.id));
    ((D =
      e == null && i == null
        ? void 0
        : [
            {
              id: `groups`,
              label: (0, $.jsx)(v, {
                id: `codex.sharedSnapshot.shareDialog.groups`,
                defaultMessage: `Groups`,
                description: `Heading above matching workspace groups in the shared Codex thread recipient picker`,
              }),
              options: i?.map((e) => Ot({ kind: `group`, group: e }, l)) ?? [],
            },
            {
              id: `people`,
              label: (0, $.jsx)(v, {
                id: `codex.sharedSnapshot.shareDialog.people`,
                defaultMessage: `People`,
                description: `Heading above matching workspace members in the shared Codex thread recipient picker`,
              }),
              options: e?.map((e) => Ot({ kind: `user`, user: e }, l)) ?? [],
            },
          ]),
      (t[1] = m?.account_user_id),
      (t[2] = l),
      (t[3] = x),
      (t[4] = se),
      (t[5] = T),
      (t[6] = D));
  } else D = t[6];
  let O = D,
    k;
  t[9] !== g || t[10] !== a || t[11] !== x
    ? ((k = () => a(g, x.map(kt))),
      (t[9] = g),
      (t[10] = a),
      (t[11] = x),
      (t[12] = k))
    : (k = t[12]);
  let {
      mutate: A,
      isPending: le,
      isSuccess: ue,
      isError: de,
    } = te({
      mutationFn: k,
      retry: !1,
      onSuccess: r,
      onError: () => {
        c.get(oe).danger(pe(), {
          errorAnalytics: { toastId: `sharedSnapshotShareDialog.onError` },
        });
      },
    }),
    j = le || ue,
    M = h.status === `ready`,
    N = h.status === `creating`,
    fe = h.status === `loading` || N || j,
    P = !M && !N && !j && h.status !== `error`;
  function pe() {
    return s.getSnapshot().shareUrl == null
      ? l.formatMessage({
          id: `codex.sharedSnapshot.shareDialog.publishFailed`,
          defaultMessage: `Couldn’t create shared link. Check who has access and try again`,
          description: `Error shown when creating a shared Codex thread fails, advising the owner to check the selected audience, workspace members, and workspace groups before retrying`,
        })
      : l.formatMessage({
          id: `codex.sharedSnapshot.shareDialog.copyFailed`,
          defaultMessage: `Couldn’t copy shared chat link`,
          description: `Error shown when the copy-link action in the shared Codex thread dialog cannot write to the clipboard`,
        });
  }
  let F;
  t[13] !== g ||
  t[14] !== A ||
  t[15] !== M ||
  t[16] !== j ||
  t[17] !== C ||
  t[18] !== x.length ||
  t[19] !== h.status
    ? ((F = function () {
        j ||
          (h.status !== `prepared` && !M) ||
          (g === `invited` && x.length === 0) ||
          C.trim().length > 0 ||
          A();
      }),
      (t[13] = g),
      (t[14] = A),
      (t[15] = M),
      (t[16] = j),
      (t[17] = C),
      (t[18] = x.length),
      (t[19] = h.status),
      (t[20] = F))
    : (F = t[20]);
  let I = F,
    L = Ue,
    R;
  t[21] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((R = (0, $.jsx)(v, {
        id: `codex.sharedSnapshot.shareDialog.copyLink`,
        defaultMessage: `Copy link`,
        description: `Button that copies the link to a read-only shared Codex thread snapshot`,
      })),
      (t[21] = R))
    : (R = t[21]);
  let z;
  t[22] !== g ||
  t[23] !== M ||
  t[24] !== C ||
  t[25] !== x.length ||
  t[26] !== h.status
    ? ((z =
        (h.status !== `prepared` && !M) ||
        (g === `invited` && x.length === 0) ||
        C.trim().length > 0),
      (t[22] = g),
      (t[23] = M),
      (t[24] = C),
      (t[25] = x.length),
      (t[26] = h.status),
      (t[27] = z))
    : (z = t[27]);
  let he = N || j,
    B;
  t[28] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((B = (0, $.jsx)(v, {
        id: `codex.sharedSnapshot.shareDialog.publicPreviewAccess`,
        defaultMessage: `Anyone with the link can view this chat`,
        description: `Visibility description in the public shared Codex thread preview card explaining that anyone with the link can view the shared snapshot`,
      })),
      (t[28] = B))
    : (B = t[28]);
  let V = h.previewSnapshot == null,
    H;
  t[29] !== h.previewAssetSources || t[30] !== h.previewSnapshot
    ? ((H =
        h.previewSnapshot == null
          ? null
          : (0, $.jsx)(et, {
              snapshot: h.previewSnapshot,
              previewAssetSources: h.previewAssetSources,
            })),
      (t[29] = h.previewAssetSources),
      (t[30] = h.previewSnapshot),
      (t[31] = H))
    : (H = t[31]);
  let U;
  t[32] !== H || t[33] !== V
    ? ((U = (0, $.jsx)(Ge, { isLoading: V, children: H })),
      (t[32] = H),
      (t[33] = V),
      (t[34] = U))
    : (U = t[34]);
  let W =
      h.status === `error` || de
        ? {
            content:
              h.status === `error`
                ? (0, $.jsx)(v, {
                    id: `codex.sharedSnapshot.shareDialog.prepareFailedRetryable`,
                    defaultMessage: `Couldn’t prepare this chat for sharing`,
                    description: `Error replacing the form in the Codex thread sharing dialog when preparing or uploading the snapshot fails. The Try again button restarts preparation without publishing the chat.`,
                  })
                : pe(),
            copyUrl: h.shareUrl,
            preventsSharing: h.status === `error`,
            onRetry: () => {
              (r(), o());
            },
          }
        : void 0,
    G;
  t[35] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((G = (0, $.jsx)(v, {
        id: `codex.sharedSnapshot.shareDialog.sharedContentNotice`,
        defaultMessage: `Your name and any messages you add after sharing won’t appear in the shared chat. <learnMore>Learn more</learnMore>`,
        description: `Notice below the shared Codex thread dialog title explaining what recipients will see, without making claims about OpenAI’s access to content. The learnMore tag links to the shared-links help article`,
        values: { learnMore: wt },
      })),
      (t[35] = G))
    : (G = t[35]);
  let K;
  t[36] !== g ||
  t[37] !== P ||
  t[38] !== m?.name ||
  t[39] !== f ||
  t[40] !== ce ||
  t[41] !== l ||
  t[42] !== n ||
  t[43] !== O ||
  t[44] !== w ||
  t[45] !== C ||
  t[46] !== x ||
  t[47] !== p ||
  t[48] !== E
    ? ((K = n
        ? (0, $.jsxs)($.Fragment, {
            children: [
              (0, $.jsx)(ee, {
                children: (0, $.jsx)(xe, {
                  ariaLabel: l.formatMessage({
                    id: `codex.sharedSnapshot.shareDialog.recipientSearch`,
                    defaultMessage: `Add people by email or add groups`,
                    description: `Accessible label for the workspace member email and group search field in the shared Codex thread dialog`,
                  }),
                  disabled: !P,
                  emptyMessage: (0, $.jsx)(v, {
                    id: `codex.sharedSnapshot.shareDialog.noRecipients`,
                    defaultMessage: `No matching workspace members or groups`,
                    description: `Empty state when searching for existing workspace members by email or workspace groups in the shared Codex thread dialog`,
                  }),
                  optionSections: O,
                  searchFailed: E || ce,
                  placeholder: l.formatMessage({
                    id: `codex.sharedSnapshot.shareDialog.recipientPlaceholder`,
                    defaultMessage: `Add people or groups`,
                    description: `Placeholder inviting the user to search for workspace members by email or workspace groups in the shared Codex thread dialog`,
                  }),
                  portalContainer: w,
                  query: C,
                  selectedOptions: x.map((e) => Ot(e, l)),
                  getRemoveLabel: (e) =>
                    l.formatMessage(
                      {
                        id: `codex.sharedSnapshot.shareDialog.removeSelectedRecipient`,
                        defaultMessage: `Remove {name}`,
                        description: `Accessible label for removing a selected workspace member or group before saving shared Codex thread access; name is the member email or group name`,
                      },
                      { name: e.chipLabel ?? e.label },
                    ),
                  onQueryChange: ie,
                  onRemoveOption: (e) => {
                    (S.current &&
                      x.length === 1 &&
                      ((S.current = !1), y(`workspace`)),
                      ne((t) => t.filter((t) => Ot(t, l).id !== e.id)));
                  },
                  onSelectOption: (e) => {
                    (g === `workspace` && ((S.current = !0), y(`invited`)),
                      ne((t) => [...t, e.target]));
                  },
                }),
              }),
              (0, $.jsxs)(Ye, {
                children: [
                  (0, $.jsx)(Je, {
                    disabled: !P,
                    options: [
                      { icon: (0, $.jsx)(_, {}), value: `workspace` },
                      { icon: (0, $.jsx)(i, {}), value: `invited` },
                    ],
                    value: g,
                    renderLabel: (e) =>
                      (0, $.jsx)(Dt, {
                        access: e,
                        workspaceName: m?.name ?? null,
                      }),
                    onChange: (e) => {
                      P &&
                        e !== g &&
                        ((S.current = !1),
                        y(e),
                        ie(``),
                        e !== `invited` && ne([]));
                    },
                  }),
                  f == null
                    ? null
                    : (0, $.jsx)(Te, {
                        colorKey: p ?? void 0,
                        label: f,
                        trailingContent: (0, $.jsx)(`span`, {
                          className: `text-sm text-codex-description select-none`,
                          children: (0, $.jsx)(v, {
                            id: `codex.sharedSnapshot.shareDialog.owner`,
                            defaultMessage: `Owner`,
                            description: `Permission label identifying the owner of a shared Codex thread in the access list`,
                          }),
                        }),
                      }),
                ],
              }),
            ],
          })
        : void 0),
      (t[36] = g),
      (t[37] = P),
      (t[38] = m?.name),
      (t[39] = f),
      (t[40] = ce),
      (t[41] = l),
      (t[42] = n),
      (t[43] = O),
      (t[44] = w),
      (t[45] = C),
      (t[46] = x),
      (t[47] = p),
      (t[48] = E),
      (t[49] = K))
    : (K = t[49]);
  let q;
  return (
    t[50] !== L ||
    t[51] !== I ||
    t[52] !== fe ||
    t[53] !== r ||
    t[54] !== h.threadTitle ||
    t[55] !== U ||
    t[56] !== W ||
    t[57] !== K ||
    t[58] !== R ||
    t[59] !== z ||
    t[60] !== he ||
    t[61] !== B
      ? ((q = (0, $.jsx)(L, {
          threadTitle: h.threadTitle,
          actionLabel: R,
          actionDisabled: z,
          isBusy: fe,
          isDismissalDisabled: he,
          audience: B,
          preview: U,
          error: W,
          subtitle: G,
          onClose: r,
          onPortalContainerChange: ae,
          onSubmit: I,
          accessControls: K,
        })),
        (t[50] = L),
        (t[51] = I),
        (t[52] = fe),
        (t[53] = r),
        (t[54] = h.threadTitle),
        (t[55] = U),
        (t[56] = W),
        (t[57] = K),
        (t[58] = R),
        (t[59] = z),
        (t[60] = he),
        (t[61] = B),
        (t[62] = q))
      : (q = t[62]),
    q
  );
}
function wt(e) {
  return (0, $.jsx)(
    be,
    {
      className: `cursor-interaction text-info underline underline-offset-2 hover:no-underline`,
      href: `https://help.openai.com/en/articles/7925741-chatgpt-shared-links-faq#what-information-about-me-is-included-in-the-shared-link-i-generate`,
      initiator: `open_in_browser_bridge`,
      openTarget: `external-browser`,
      children: e,
    },
    `learn-more`,
  );
}
function Tt(e) {
  return e.kind === `group` ? [e.group.id] : [];
}
function Et(e) {
  return e.kind === `user` ? [e.user.account_user_id] : [];
}
function Dt(e) {
  let t = (0, At.c)(4),
    { access: n, workspaceName: r } = e;
  if (n === `invited`) {
    let e;
    return (
      t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)(v, {
            id: `codex.sharedSnapshot.shareDialog.invitedAccess`,
            defaultMessage: `Only people and groups invited`,
            description: `Audience option restricting a shared Codex thread to its owner and specifically invited workspace members or groups`,
          })),
          (t[0] = e))
        : (e = t[0]),
      e
    );
  }
  if (n === `public`) {
    let e;
    return (
      t[1] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)(v, {
            id: `codex.sharedSnapshot.shareDialog.publicAccess`,
            defaultMessage: `Anyone with the link`,
            description: `Audience label for a public shared Codex thread created from a personal ChatGPT account`,
          })),
          (t[1] = e))
        : (e = t[1]),
      e
    );
  }
  let i;
  return (
    t[2] === r
      ? (i = t[3])
      : ((i =
          r == null
            ? (0, $.jsx)(v, {
                id: `codex.sharedSnapshot.shareDialog.workspaceAccess`,
                defaultMessage: `Everyone in this workspace`,
                description: `Audience option allowing all members of the current workspace to view a shared Codex thread`,
              })
            : (0, $.jsx)(v, {
                id: `codex.sharedSnapshot.shareDialog.namedWorkspaceAccess`,
                defaultMessage: `Everyone at {workspaceName}`,
                description: `Audience option allowing all members of the named workspace to view a shared Codex thread; workspaceName is the workspace display name`,
                values: { workspaceName: r },
              })),
        (t[2] = r),
        (t[3] = i)),
    i
  );
}
function Ot(e, t) {
  return e.kind === `user`
    ? { ...Re(e.user), target: e }
    : {
        chipLabel: e.group.name,
        Icon: Pe,
        id: `group:${e.group.id}`,
        label: e.group.name,
        secondaryLabel: t.formatMessage(
          {
            id: `codex.sharedSnapshot.shareDialog.groupMemberCount`,
            defaultMessage: `{count, plural, one {# member} other {# members}}`,
            description: `Number of members shown beneath a workspace group result in the shared Codex thread recipient picker; count is the group member count`,
          },
          { count: e.group.num_members },
        ),
        target: e,
      };
}
function kt(e) {
  return e.kind === `user`
    ? { principal_id: e.user.account_user_id, principal_type: `user` }
    : { principal_id: e.group.id, principal_type: `group` };
}
var At, Q, $;
function jt() {
  return (jt = e(() => {
    ((At = H()),
      D(),
      P(),
      (Q = de()),
      y(),
      b(),
      q(),
      E(),
      ye(),
      W(),
      C(),
      Ne(),
      Le(),
      h(),
      Ke(),
      qe(),
      ge(),
      De(),
      He(),
      We(),
      $e(),
      ($ = fe()));
  }))();
}
async function Mt(e, t, n, r) {
  let i = { callId: t.callId, isRemoteHost: t.hostId !== s };
  (R.info(`dynamic_app_tool_share_stage_started`, {
    safe: { ...i, stage: `reading_thread` },
    sensitive: {},
  }),
    r?.(`reading_thread`));
  let a = await It(e, t, n);
  (R.info(`dynamic_app_tool_share_stage_started`, {
    safe: { ...i, stage: `collecting_assets` },
    sensitive: {},
  }),
    r?.(`collecting_assets`));
  let { assets: o, referencesBySource: c } = await ot({
    hostId: t.hostId,
    signal: n,
    thread: a,
  });
  r?.(`preparing_snapshot`);
  let l = await gt({
    assets: o,
    onUploadStageChange: (e) => {
      (r?.(e),
        R.info(`dynamic_app_tool_share_stage_started`, {
          safe: { ...i, stage: e },
          sensitive: {},
        }));
    },
    signal: n,
    snapshot: rt(a, c, o),
  });
  r?.(`publishing_share`);
  let { share_id: u, share_url: d } = await _t({
    signal: n,
    uploadedSnapshot: l,
  });
  return (n.throwIfAborted(), { shareId: u, shareUrl: d });
}
async function Nt(e, t, n, r) {
  let i = performance.now(),
    a = e.queryClient.getQueryData([`accounts`, `check`]),
    s = a?.accounts?.find(({ id: e }) => e === a.account_ordering?.[0]),
    c = s?.structure === `workspace`,
    l = Me(e, n, s, () => d),
    u = new AbortController(),
    d = `reading_thread`,
    f,
    p = {
      shareId: null,
      shareUrl: null,
      status: `loading`,
      previewSnapshot: null,
      threadTitle: e.get(o, { hostId: t.hostId, threadId: t.conversationId }),
    },
    m = new Map(),
    h = null,
    g = new Set(),
    ee = {
      getSnapshot: () => p,
      subscribe: (e) => (
        g.add(e),
        () => {
          g.delete(e);
        }
      ),
    },
    _ = (e) => {
      p = { ...p, ...e };
      for (let e of g) e();
    };
  (l(J.CODEX_SHARED_THREAD_CREATION_OUTCOME_ATTEMPTED),
    ne(e, Ct, {
      isWorkspaceAccount: c,
      onRetry: r,
      onClose: () => {
        for (let e of m.values()) URL.revokeObjectURL(e);
        (p.status === `prepared` &&
          d !== `publishing_share` &&
          !u.signal.aborted &&
          l(
            J.CODEX_SHARED_THREAD_CREATION_OUTCOME_DISMISSED,
            f,
            Math.round(performance.now() - i),
          ),
          p.status !== `ready` && u.abort());
      },
      onCopyLink: async (t, r) => {
        let a = crypto.randomUUID();
        if (p.shareUrl != null) {
          (await Ft(p.shareUrl).catch((e) => {
            throw (
              l(
                Y.CODEX_SHARED_THREAD_CREATION_DIAGNOSTIC_TYPE_LINK_COPY_FAILED,
                {
                  share_id: p.shareId ?? void 0,
                  attempt_id: a,
                  stage: `copying_link`,
                },
                Math.round(performance.now() - i),
              ),
              u.signal.aborted ||
                V(
                  e instanceof Error
                    ? e
                    : Error(`Failed to copy shared thread link`),
                  {
                    tags: {
                      feature: `shared_thread`,
                      entry_point: n,
                      stage: `copying_link`,
                    },
                  },
                ),
              e
            );
          }),
            l(
              Y.CODEX_SHARED_THREAD_CREATION_DIAGNOSTIC_TYPE_LINK_COPIED,
              {
                share_id: p.shareId ?? void 0,
                attempt_id: a,
                stage: `copying_link`,
              },
              Math.round(performance.now() - i),
            ),
            Be(e));
          return;
        }
        if (h == null || p.status !== `prepared`) return;
        (_({ status: `creating` }),
          (d = `publishing_share`),
          l(
            J.CODEX_SHARED_THREAD_CREATION_OUTCOME_PUBLISH_ATTEMPTED,
            f,
            Math.round(performance.now() - i),
          ));
        let o = _t({
          access: t,
          principals: r,
          signal: u.signal,
          uploadedSnapshot: h,
        }).then(
          ({ share_id: e, share_url: t }) => (
            u.signal.throwIfAborted(),
            _({ shareId: e, shareUrl: t, status: `ready` }),
            l(
              J.CODEX_SHARED_THREAD_CREATION_OUTCOME_SUCCEEDED,
              { ...f, share_id: e },
              Math.round(performance.now() - i),
            ),
            (d = `copying_link`),
            t
          ),
        );
        try {
          {
            let e = await o;
            (u.signal.throwIfAborted(), await Ft(e, u.signal));
          }
          (u.signal.throwIfAborted(),
            l(
              Y.CODEX_SHARED_THREAD_CREATION_DIAGNOSTIC_TYPE_LINK_COPIED,
              { share_id: p.shareId ?? void 0, attempt_id: a },
              Math.round(performance.now() - i),
            ),
            Be(e));
        } catch (e) {
          throw (
            u.signal.aborted ||
              V(
                e instanceof Error
                  ? e
                  : Error(`Failed to share thread snapshot`),
                {
                  tags: { feature: `shared_thread`, entry_point: n, stage: d },
                },
              ),
            ee.getSnapshot().status === `creating`
              ? (_({ status: `prepared` }),
                l(
                  u.signal.aborted
                    ? J.CODEX_SHARED_THREAD_CREATION_OUTCOME_CANCELLED
                    : J.CODEX_SHARED_THREAD_CREATION_OUTCOME_FAILED,
                  { ...f, stage: d },
                  Math.round(performance.now() - i),
                ))
              : u.signal.aborted ||
                l(
                  Y.CODEX_SHARED_THREAD_CREATION_DIAGNOSTIC_TYPE_LINK_COPY_FAILED,
                  { stage: d, share_id: p.shareId ?? void 0, attempt_id: a },
                  Math.round(performance.now() - i),
                ),
            e
          );
        }
      },
      session: ee,
    }));
  try {
    let n = await It(e, t, u.signal);
    (p.threadTitle?.trim() || _({ threadTitle: n.name }),
      (d = `collecting_assets`));
    let r = performance.now(),
      {
        assets: a,
        metrics: o,
        referencesBySource: s,
      } = await ot({ hostId: t.hostId, signal: u.signal, thread: n });
    l(
      Y.CODEX_SHARED_THREAD_CREATION_DIAGNOSTIC_TYPE_ASSET_COLLECTION,
      {
        asset_candidate_count: o.asset_candidate_count,
        uploaded_asset_count: a.length,
      },
      Math.round(performance.now() - r),
    );
    for (let [e, t] of [
      [`collection_failed`, o.asset_collection_failed_count],
      [`count_limit`, o.asset_count_limit_excluded_count],
      [`individual_size_limit`, o.asset_individual_size_limit_excluded_count],
      [`total_size_limit`, o.asset_total_size_limit_excluded_count],
    ])
      t > 0 &&
        l(
          Y.CODEX_SHARED_THREAD_CREATION_DIAGNOSTIC_TYPE_ASSET_EXCLUDED,
          { reason: e },
          t,
        );
    for (let e of a)
      l(Y.CODEX_SHARED_THREAD_CREATION_DIAGNOSTIC_TYPE_ASSET_SIZE, {}, e.size);
    d = `preparing_snapshot`;
    let c = rt(n, s, a),
      g = {
        ...c,
        turns: c.turns
          .map((e) => ({
            ...e,
            items: e.items.filter(
              (e) =>
                e.type === `userMessage` ||
                (e.type === `agentMessage` && e.phase !== `commentary`) ||
                e.type === `imageView` ||
                e.type === `imageGeneration`,
            ),
          }))
          .filter((e) => e.items.length > 0)
          .slice(0, 4),
      },
      ee = new Set(Pt(g));
    for (let e of a) {
      let t = Ze(e.asset_id);
      e.mime_type.startsWith(`image/`) &&
        ee.has(t) &&
        m.set(
          t,
          URL.createObjectURL(new Blob([x(e.base64)], { type: e.mime_type })),
        );
    }
    _({ previewSnapshot: g, previewAssetSources: m });
    let v = c.turns.flatMap((e) => e.items),
      y = Pt(c);
    ((f = {
      item_count: v.length,
      turn_count: c.turns.length,
      unavailable_asset_count: y.filter((e) => e === at).length,
      uploaded_asset_count: a.length,
    }),
      (h = await gt({
        assets: a,
        onAssetUploadAttempt: (e) => {
          l(
            Y.CODEX_SHARED_THREAD_CREATION_DIAGNOSTIC_TYPE_ASSET_UPLOAD,
            {
              attempt: e.attempt,
              outcome: e.outcome,
              ...(e.status == null ? {} : { http_status: e.status }),
            },
            e.durationMs,
          );
        },
        onSnapshotSerialized: (e) => {
          f = { ...f, snapshot_size_bytes: e };
        },
        onUploadStageChange: (e) => {
          d = e;
        },
        signal: u.signal,
        snapshot: c,
      })),
      u.signal.throwIfAborted(),
      _({ status: `prepared` }),
      l(
        J.CODEX_SHARED_THREAD_CREATION_OUTCOME_PREPARED,
        f,
        Math.round(performance.now() - i),
      ));
  } catch (e) {
    if (
      (l(
        u.signal.aborted
          ? J.CODEX_SHARED_THREAD_CREATION_OUTCOME_CANCELLED
          : J.CODEX_SHARED_THREAD_CREATION_OUTCOME_FAILED,
        { ...f, stage: d },
        Math.round(performance.now() - i),
      ),
      !u.signal.aborted)
    )
      throw (
        V(e instanceof Error ? e : Error(`Failed to share thread snapshot`), {
          tags: { feature: `shared_thread`, entry_point: n, stage: d },
        }),
        p.status === `loading` && _({ status: `error` }),
        e
      );
  }
}
function Pt(e) {
  return e.turns
    .flatMap((e) => e.items)
    .flatMap((e) =>
      e.type === `userMessage`
        ? e.content.flatMap((e) => (e.type === `image` ? [e.url] : nt(e.text)))
        : e.type === `agentMessage` || e.type === `reasoning`
          ? nt(e.type === `reasoning` ? e.summary : e.text)
          : e.type === `imageView`
            ? [e.url]
            : e.type === `imageGeneration`
              ? [e.result]
              : [],
    );
}
async function Ft(e, t) {
  await r.clipboard
    .writeText(e)
    .catch(() => (t?.throwIfAborted(), navigator.clipboard.writeText(e)));
}
async function It(e, t, n) {
  let r = e.get(U, t.hostId)?.getConversation(t.conversationId);
  if (r?.ephemeral === !0 && r.sideConversation)
    return {
      cwd: r.cwd ?? null,
      id: t.conversationId,
      name: r.title,
      turns: f(r).flatMap((e) =>
        e.turnId == null
          ? []
          : [
              {
                id: e.turnId,
                items: e.items.flatMap((e) =>
                  e.type === `steeringUserMessage`
                    ? e.status === `accepted`
                      ? [
                          {
                            type: `userMessage`,
                            id: e.serverUserMessageId ?? e.id,
                            clientId: e.clientUserMessageId,
                            content: e.input,
                          },
                        ]
                      : []
                    : e.type === `plan` || !F(e)
                      ? [e]
                      : [],
                ),
                itemsView: `full`,
                status: e.status,
                error: e.error,
                startedAt:
                  e.turnStartedAtMs == null ? null : e.turnStartedAtMs / 1e3,
                completedAt:
                  e.finalAssistantStartedAtMs == null
                    ? null
                    : e.finalAssistantStartedAtMs / 1e3,
                durationMs: e.durationMs ?? null,
              },
            ],
      ),
    };
  let i = S(e, t.hostId),
    a = {
      async sendRequest(e, t, r) {
        n.throwIfAborted();
        let a = await i.sendRequest(e, t, r);
        return (n.throwIfAborted(), a);
      },
    },
    o = async (e) => {
      (n.throwIfAborted(),
        t.callId != null &&
          R.info(`dynamic_app_tool_share_thread_read_started`, {
            safe: {
              callId: t.callId,
              includeTurns: e,
              isRemoteHost: t.hostId !== s,
            },
            sensitive: {},
          }));
      let r = await i.readThread(t.conversationId, { includeTurns: e });
      return (n.throwIfAborted(), r.thread);
    },
    c = await o(!1),
    l = T(t.hostId);
  if (!l && c.historyMode !== `paginated`) return o(!0);
  let u = [],
    d = null;
  do {
    n.throwIfAborted();
    let e;
    try {
      e = await a.sendRequest(`thread/turns/list`, {
        threadId: t.conversationId,
        cursor: d,
        limit: 5,
        sortDirection: `asc`,
        itemsView: `full`,
      });
    } catch (n) {
      if (
        l ||
        !(n instanceof Error) ||
        !n.message.includes(`decoded message length too large`)
      )
        throw n;
      e = await le(
        a.sendRequest.bind(a),
        t.conversationId,
        d,
        5,
        void 0,
        `asc`,
      );
    }
    (n.throwIfAborted(), u.push(...e.data), (d = e.nextCursor));
  } while (d != null);
  return { ...c, turns: u };
}
function Lt() {
  return (Lt = e(() => {
    (ve(),
      B(),
      ae(),
      ce(),
      w(),
      ie(),
      p(),
      N(),
      he(),
      g(),
      Ve(),
      O(),
      ue(),
      tt(),
      St(),
      Xe(),
      ht(),
      je(),
      jt());
  }))();
}
Lt();
export { Mt as publishSharedSnapshot, Nt as shareThreadSnapshot };
//# sourceMappingURL=share-thread-6ee6c7c20255.js.map
