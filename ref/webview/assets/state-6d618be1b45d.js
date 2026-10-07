const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./presentation-crdt-proto-e9ad40361fa3.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-initial-69cd8dbddec5.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-341eb5dd9ad5.css",
      "./presentation-b15e27d58b86.js",
      "./presentation-image-assets-5c37f32aaac7.js",
      "./presentation-51f73de314c9.js",
      "./workbook-804662d33673.js",
      "./workbook-6948ac8b06bb.js",
      "./linear-679e303fb101.js",
      "./string-963febbec52f.js",
      "./defaultLocale-1a6eeada7f42.js",
      "./init-cd6c1f803e47.js",
      "./ordinal-654830f58ee1.js",
      "./pow-8b9b02ff1564.js",
      "./nice-2b3cc20611af.js",
      "./band-7f9eb19564f9.js",
      "./treemap-4d58692b5de2.js",
      "./Tableau10-232fa539940a.js",
      "./arc-a62fdff23ebe.js",
      "./path-3b8129ebc7ff.js",
      "./constant-363a14bf6d8f.js",
      "./math-de3a0e0db4e2.js",
      "./linear-51abf1a86c3b.js",
      "./line-5171f1d885cc.js",
      "./array-15adaa1bc228.js",
      "./area-76377dfd01aa.js",
      "./pie-f34043ff89c8.js",
      "./catmullRom-b244076d0269.js",
      "./monotone-68fb4f84bd88.js",
      "./expand-f3906952405c.js",
      "./address-utils-9482ac1b51ec.js",
      "./spreadsheet-d74081890a07.js",
      "./font-metrics-1f28ced166ed.js",
      "./merged-range-index-40f5524b9dda.js",
      "./three.core-cb39b1271a0d.js",
      "./three.module-b65ff644899d.js",
      "./artifact-session-image-references-bd448f94ed2c.js",
      "./core-51383d4e7880.js",
      "./union-2f12e2dfc01f.js",
      "./zipObject-b39425e8947b.js",
      "./map-3ea4bc6d7205.js",
    ]),
) => i.map((i) => d[i]);
import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as n,
  $k as r,
  $un as i,
  Az as a,
  B7t as o,
  Ejt as s,
  GJt as c,
  Hdn as l,
  JZt as u,
  KJt as d,
  Ldn as f,
  Lun as p,
  Ndn as m,
  P7t as h,
  Qht as g,
  Qun as _,
  Rdn as v,
  Rz as ee,
  Sdn as te,
  Tdn as ne,
  Wdn as y,
  ZRt as re,
  ZZt as b,
  Zht as x,
  _dn as S,
  _z as ie,
  ajt as C,
  cdn as w,
  cjt as T,
  dkt as E,
  eA as ae,
  eQt as oe,
  f7t as D,
  hz as se,
  kjt as ce,
  ldn as O,
  lkt as k,
  mkt as A,
  mz as le,
  okt as ue,
  pz as j,
  qAt as M,
  rz as N,
  tQt as de,
  tjt as fe,
  udn as P,
  vYt as F,
} from "./app-shared-122c56612a72.js";
import {
  A5t as I,
  B5t as pe,
  BAn as L,
  Btn as me,
  CKn as he,
  D5t as R,
  DKn as z,
  E$ as ge,
  EKn as _e,
  FGn as ve,
  G5t as ye,
  JGn as be,
  Jen as B,
  Ltn as V,
  OAn as xe,
  P9t as H,
  Ren as U,
  Rtn as W,
  T$ as Se,
  W5t as Ce,
  XGn as we,
  YGn as Te,
  Yen as Ee,
  ZGn as De,
  _$ as G,
  _7t as Oe,
  aKn as ke,
  c9t as Ae,
  ctn as K,
  dnn as q,
  e7t as je,
  eTn as J,
  enn as Me,
  f7t as Y,
  fnn as X,
  g$ as Ne,
  gKn as Pe,
  hKn as Fe,
  itn as Z,
  j9t as Ie,
  jAn as Q,
  k9t as Le,
  l9t as Re,
  lKn as ze,
  nKn as Be,
  nTn as $,
  nnn as Ve,
  oKn as He,
  pKn as Ue,
  qen as We,
  rnn as Ge,
  rtn as Ke,
  v$ as qe,
  v7t as Je,
  w5t as Ye,
  wKn as Xe,
  wnn as Ze,
  y$ as Qe,
  yKn as $e,
  zen as et,
} from "./app-initial-69cd8dbddec5.js";
import { t as tt } from "./artifact-session-image-references-bd448f94ed2c.js";
import { a as nt, l as rt, r as it } from "./api-7f99260b4d9e.js";
import {
  a as at,
  i as ot,
  o as st,
} from "./worker-preparation-5784a9255e7d.js";
import { n as ct, r as lt } from "./controller-worker-77f235fd16a2.js";
import { n as ut, r as dt } from "./worker-8049d2169a90.js";
import { n as ft, t as pt } from "./collaboration-schemas-7880e8ddc7f2.js";
import { n as mt, t as ht } from "./snapshot-300cc4129e5d.js";
import { n as gt, r as _t } from "./editor-startup-4c7fdeeb8293.js";
function vt(e, t, n, r) {
  let i = new URL(e, r);
  return (
    i.protocol === `http:` && (i.protocol = `ws:`),
    i.protocol === `https:` && (i.protocol = `wss:`),
    i.searchParams.set(`token`, t),
    typeof n == `string` &&
      n.length > 0 &&
      i.searchParams.set(`authorization_grant`, n),
    i.toString()
  );
}
function yt(e) {
  let t = ``,
    n = 32768;
  for (let r = 0; r < e.length; r += n)
    t += String.fromCharCode(...e.subarray(r, r + n));
  return btoa(t);
}
function bt(e) {
  let t = atob(e),
    n = new Uint8Array(t.length);
  for (let e = 0; e < t.length; e += 1) n[e] = t.charCodeAt(e);
  return n;
}
function xt(e) {
  if (!/^[A-Za-z0-9._~-]{1,200}$/u.test(e))
    throw TypeError(`invalid Page ID for realtime routing`);
  return St + e;
}
var St;
function Ct() {
  return (Ct = e(() => {
    St = `pages-realtime-room.`;
  }))();
}
function wt(e, t, n, r, i = {}) {
  let a = i.isolated
    ? void 0
    : [...e.entries()].reverse().find(([, e]) => e.sentGeneration === null);
  if (
    a &&
    !i.isolated &&
    !a[1].isolated &&
    JSON.stringify(a[1].clientManifest) === JSON.stringify(i.clientManifest)
  ) {
    let [e, t] = a,
      i = r(t.update, n);
    if (i !== null) return ((t.update = i), e);
  }
  return (
    e.set(t, {
      update: n,
      clientManifest: i.clientManifest
        ? structuredClone(i.clientManifest)
        : void 0,
      sentGeneration: null,
      acceptedGeneration: null,
      acceptedAt: null,
      ...(i.isolated ? { isolated: !0 } : {}),
    }),
    t
  );
}
function Tt(e, t) {
  for (let n of e.values())
    if (
      n.sentGeneration === t &&
      n.acceptedGeneration !== t &&
      n.retryable !== !0
    )
      return null;
  for (let n of e.entries())
    if (n[1].retryable === !0 || n[1].sentGeneration !== t) return n;
  return null;
}
function Et() {
  return (Et = e(() => {}))();
}
function Dt(e) {
  if (
    !Ot(e) ||
    (e.stream_kind !== void 0 &&
      e.stream_kind !== `content` &&
      e.stream_kind !== `scratch`) ||
    !kt(e.endpoint) ||
    !kt(e.token) ||
    !Ot(e.client_config)
  )
    return null;
  let t = e.authorization_grant;
  if (t != null && !kt(t)) return null;
  let n = e.granted_scope;
  return n != null && n !== `read` && n !== `comment` && n !== `write`
    ? null
    : e;
}
function Ot(e) {
  return typeof e == `object` && !!e && !Array.isArray(e);
}
function kt(e) {
  return typeof e == `string` && e.length > 0;
}
function At(e) {
  return e === Rt;
}
function jt(e, { isolated: t = !1 } = {}) {
  return At(e) || (e === `comment` && t);
}
function Mt(e, t) {
  let n = [It, Lt, Rt],
    r = n.indexOf(e);
  if (r < 0) return null;
  if (t == null) return n[r];
  let i = n.indexOf(t);
  return i >= 0 && i <= r ? n[i] : null;
}
function Nt(e, t = zt) {
  return Math.min([2e3, 5e3, 1e4, 3e4].find((t) => t > e) ?? t, t);
}
function Pt({
  lastVerifiedAt: e,
  now: t,
  probeSentAt: n = null,
  probeTimeoutMs: r = Vt,
  staleAfterMs: i = Bt,
}) {
  return !Number.isFinite(e) || e <= 0 || !Number.isFinite(t) || t - e < i
    ? `fresh`
    : n === null || !Number.isFinite(n)
      ? `probe`
      : t - n >= r
        ? `reconnect`
        : `waiting`;
}
function Ft(e, t) {
  return t?.code !== `page_write_forbidden` || t.retryable !== !1
    ? null
    : e === `write`
      ? Lt
      : e === `comment`
        ? It
        : null;
}
var It, Lt, Rt, zt, Bt, Vt;
function Ht() {
  return (Ht = e(() => {
    ((It = `read`),
      (Lt = `comment`),
      (Rt = `write`),
      (zt = 3e4),
      (Bt = 15e3),
      (Vt = 5e3));
  }))();
}
async function Ut({
  pageId: e,
  streamKind: t = `content`,
  requestedScope: n,
  refreshAuthorization: r,
  includePageMetadata: i = !1,
  request: a,
  isCurrent: o,
  onScopeFallback: s,
  onFailure: c,
}) {
  for (let l = 0; l < 3; l += 1)
    try {
      let o = await a(
        `/api/pages/${encodeURIComponent(e)}/realtime-token${i ? `?include_page_metadata=true` : ``}`,
        {
          method: `POST`,
          ...(r ? { headers: { "Cache-Control": `no-cache` } } : {}),
          body: JSON.stringify({
            requested_scope: n,
            ...(t === `scratch` ? { stream_kind: t } : {}),
            allow_read_fallback: !1,
          }),
        },
      );
      if ((o.stream_kind ?? `content`) !== t)
        throw Error(`page_stream_mismatch`);
      return { bootstrap: o, requestedScope: n };
    } catch (e) {
      if (!o()) return null;
      let r = Ft(n, typeof e == `object` && e ? e : void 0),
        i = t === `scratch` && r === `comment` ? `read` : r;
      if (i && l < 2) {
        ((n = i), s(i));
        continue;
      }
      return (c(e, n), null);
    }
  return null;
}
function Wt() {
  return (Wt = e(() => {
    Ht();
  }))();
}
function Gt(e) {
  let t = !1,
    n = !1,
    r = null,
    i = () => {
      (r !== null && clearTimeout(r), (r = null));
    },
    a = () => {
      (i(), n && ((n = !1), e()));
    },
    o = (e) =>
      !t || typeof e != `number` || !Number.isSafeInteger(e) || e < 1 || e > 6e4
        ? !1
        : ((n = !0), i(), (r = setTimeout(a, e)), !0);
  return {
    get paused() {
      return n;
    },
    get supported() {
      return t;
    },
    discover(e) {
      return t || !Array.isArray(e) || !e.includes(`write_backpressure_v1`)
        ? !1
        : ((t = !0), !0);
    },
    syncFields() {
      return t ? { capabilities: [Kt] } : {};
    },
    pause: o,
    pauseForRejectedUpdate(e, t, n) {
      return !e || e.sentGeneration !== t || e.acceptedGeneration === t || !o(n)
        ? !1
        : ((e.retryable = !0), !0);
    },
    resume: a,
    reset() {
      (i(), (n = !1), (t = !1));
    },
  };
}
var Kt;
function qt() {
  return (qt = e(() => {
    Kt = `write_backpressure_v1`;
  }))();
}
function Jt(e) {
  if (!e || typeof e != `object` || Array.isArray(e))
    throw Error(`invalid_page_schema`);
  return e;
}
function Yt(e) {
  if (!Number.isSafeInteger(e) || Number(e) < 0)
    throw Error(`invalid_page_schema`);
  return Number(e);
}
function Xt(e) {
  let t = e.expectedDocumentType,
    n = e.allowComments === !0 && e.intent !== `read`,
    r = new Map(),
    i = new Map(),
    a = {
      pageId: e.pageId,
      title: ``,
      documentRevoked: !1,
      phase: `connecting`,
      scope: `none`,
      canEdit: !1,
      canComment: !1,
      schemaCompatibility: `unknown`,
      viewer: null,
      pendingCount: 0,
      accepted: !1,
      saved: !1,
      canonicalSequence: 0,
      error: null,
      unsavedChangesLost: 0,
    },
    o,
    s = 0,
    c = null,
    l = !1,
    u = !1,
    d = !1,
    f = !1,
    p = !1,
    m = new Map(),
    h = null,
    g = !1,
    _ = !1,
    v = !1,
    ee = !1,
    te = !1,
    ne = !1,
    y = !1,
    re = !1,
    b = 1e3,
    x = !1,
    S = !1,
    ie = null,
    C = e.initialBootstrap;
  C?.catch(() => {});
  let w,
    T,
    E = null,
    ae,
    D,
    se = 0,
    ce = null,
    O = 0,
    k = Gt(_e);
  function A(t) {
    e.onRealtimeEvent?.({ ...t, generation: s });
  }
  function le() {
    return (
      a.schemaCompatibility === `compatible` ||
      a.schemaCompatibility === `unknown`
    );
  }
  function ue(e) {
    return le() || (a.schemaCompatibility === `read-only` && e !== void 0);
  }
  function j(n) {
    let r = e.schemaCapabilities;
    if (!r || !o || o.sequence !== n) return `unknown`;
    let { read: i, write: a } = oe({
      artifactType: t,
      schemaVersion: o.version,
      manifest: { [t]: r },
    });
    return i.status === `supported`
      ? a.status === `supported`
        ? `compatible`
        : a.status === `unsupported`
          ? `read-only`
          : `unknown`
      : i.status === `unsupported`
        ? `unreadable`
        : `unknown`;
  }
  function M(t = {}) {
    ((a = { ...a, ...t, pendingCount: r.size + i.size }),
      (a.canEdit = a.phase === `ready` && a.scope === `write` && le()),
      (a.canComment = a.phase === `ready` && v && le()),
      a.phase === `ready` && a.scope === `comment` && !v && a.pendingCount > 0
        ? (a.error = `native_comments_unavailable`)
        : a.error === `native_comments_unavailable` && (a.error = null));
    for (let e of m.keys()) !r.has(e) && !i.has(e) && m.delete(e);
    ((a.accepted =
      a.phase === `ready` &&
      [...r.values()].every((e) => e.acceptedGeneration === s) &&
      a.unsavedChangesLost === 0 &&
      h === null),
      (a.saved =
        a.phase === `ready` &&
        a.pendingCount === 0 &&
        a.unsavedChangesLost === 0 &&
        h === null),
      e.onStatus({ ...a }),
      A({
        direction: `connection`,
        type: `status`,
        data: {
          phase: a.phase,
          scope: a.scope,
          pendingCount: a.pendingCount,
          canonicalSequence: a.canonicalSequence,
          error: a.error,
          errorRequestId: a.errorRequestId,
        },
      }));
  }
  function N() {
    ((s += 1),
      (a.viewer = null),
      clearTimeout(w),
      clearTimeout(T),
      E?.dispose(),
      (E = null),
      clearTimeout(ae),
      clearInterval(D),
      (ce = null),
      (O = 0),
      k.reset(),
      (p = !1),
      (v = !1),
      (ee = !1),
      (te = !1),
      (ne = !1),
      (y = !1),
      (re = !1));
    let e = c;
    ((c = null), e?.close());
  }
  function de() {
    ((g = !1),
      (f = !1),
      (_ = !1),
      (a.unsavedChangesLost += r.size + i.size),
      r.clear(),
      i.clear());
  }
  function fe(t) {
    if (t !== `write`) {
      if (
        n &&
        t === `comment` &&
        !g &&
        [...r.values(), ...i.values()].every((e) => e.commentsOnly)
      ) {
        _ || e.adapter.clear();
        return;
      }
      (de(), e.adapter.clear());
    }
  }
  function P(t, n = !1, r) {
    ((u = !0),
      (g = !1),
      (_ = !1),
      N(),
      n && (de(), e.adapter.clear()),
      M({
        phase: `error`,
        scope: `none`,
        error: t,
        errorRequestId: r,
        ...(n ? { title: ``, documentRevoked: !0 } : {}),
      }));
  }
  function F() {
    return ie && !ie.isCurrent()
      ? (P(`authentication_context_changed`, !0), !1)
      : !0;
  }
  function I(e, t) {
    l ||
      u ||
      d ||
      (N(),
      (e === `page_write_forbidden` || e === `page_comment_forbidden`) &&
        ((g = !1), (_ = !1), (x = !0)),
      e === `page_freshness_unavailable` && (x = !0),
      M({ phase: `reconnecting`, scope: `none`, error: e, errorRequestId: t }),
      (w = setTimeout(() => void B(), b)),
      (b = Nt(b)));
  }
  function pe(e) {
    let t = e && typeof e == `object` ? e : {},
      n = t.code ?? t.message ?? `realtime_unavailable`,
      i =
        typeof t.request_id == `string` &&
        /^pages-realtime-[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/iu.test(
          t.request_id,
        )
          ? t.request_id
          : void 0;
    if (t.retryable === !1 && Qt.has(n) && r.size > 0) {
      ((a.schemaCompatibility = `write-rejected`), P(n, !1, i));
      return;
    }
    $t.has(n)
      ? P(n, !0, i)
      : t.retryable === !1 ||
          n === `invalid_page_schema` ||
          n === `native_comment_conflict`
        ? P(n, !1, i)
        : I(n, i);
  }
  function L(e) {
    if (d || !F()) return !1;
    let t = e.type === `refresh_auth`;
    if ((!t && E?.check() === !1) || c?.readyState !== 1) return !1;
    try {
      let n = JSON.stringify(e);
      return (
        c.send(n),
        A({
          direction: `outgoing`,
          type: String(e.type),
          ...(t
            ? { data: { client_refresh_id: e.client_refresh_id } }
            : { rawFrame: n }),
        }),
        !0
      );
    } catch {
      return (I(`websocket_connection_failed`), !1);
    }
  }
  function me() {
    L({ type: `sync_step_1`, state_vector: `AA==`, ...k.syncFields() });
  }
  function R() {
    (clearTimeout(ae),
      (i.size > 0 ||
        ([...r.values()].some((e) => ue(e.clientManifest)) &&
          (a.scope !== `comment` || v))) &&
        (ae = setTimeout(() => I(`durable_ack_timeout`), 3e4)));
  }
  function ge() {
    (clearInterval(D),
      (se = Date.now()),
      (ce = null),
      (D = setInterval(() => {
        if (!p || !F()) return;
        let e = Pt({ lastVerifiedAt: se, now: Date.now(), probeSentAt: ce });
        if (e === `probe`) {
          if (c?.readyState !== 1) {
            I(`websocket_connection_failed`);
            return;
          }
          ((O += 1), L({ type: `ping`, iteration: O }) && (ce = Date.now()));
        } else e === `reconnect` && I(`websocket_connection_failed`);
      }, 1e3)));
  }
  function _e() {
    if (d || !p || k.paused) return;
    let e = Tt(r, s);
    if (!e) return;
    let [t, n] = e;
    ue(n.clientManifest) &&
      (a.scope !== `comment` || v) &&
      jt(a.scope, { isolated: r.get(t)?.commentsOnly }) &&
      L({
        type: `document_update`,
        client_update_id: t,
        update: yt(n.update),
        client_manifest: n.clientManifest,
      }) &&
      ((n.sentGeneration = s), (n.retryable = !1), R());
  }
  function ve() {
    for (let [e, t] of i) t.sequence <= a.canonicalSequence && i.delete(e);
    R();
  }
  function ye(e) {
    (Array.isArray(e) &&
      e.includes(`auth_refresh_v1`) &&
      (clearTimeout(T), E?.enable()),
      Array.isArray(e) && e.includes(`accepted_update_v1`) && (ee = !0),
      Array.isArray(e) && e.includes(`identity_presence_v1`) && (te = !0),
      Array.isArray(e) &&
        e.includes(`native_document_presence_v1`) &&
        (ne = !0),
      Array.isArray(e) &&
        e.includes(`native_document_click_presence_v1`) &&
        (y = !0),
      Array.isArray(e) && e.includes(`canvas_cursor_activity_v1`) && (re = !0),
      k.discover(e) && me());
  }
  function be(o, c) {
    if (F())
      switch (o.type) {
        case `server_capabilities`:
          ye(o.capabilities);
          break;
        case `auth_refreshed`:
          E?.acknowledge(String(o.client_refresh_id));
          break;
        case `auth_refresh_error`:
          E?.reject(
            String(o.client_refresh_id),
            String(o.code),
            o.retryable === !0,
          );
          break;
        case `sync_step_2`: {
          if (o.document_type !== t) {
            P(`expected_${t}`, !0);
            return;
          }
          let s = Yt(o.committed_sequence);
          if (s < a.canonicalSequence) {
            I(`resync_required`);
            return;
          }
          if (
            ((a.schemaCompatibility = j(s)),
            a.schemaCompatibility === `unreadable`)
          ) {
            P(`client_schema_not_readable`);
            return;
          }
          if (typeof o.update != `string`) throw Error(`invalid_page_schema`);
          let l = bt(o.update),
            u = o.capabilities;
          if (
            ((v =
              n &&
              (a.scope === `write` ||
                (a.scope === `comment` &&
                  Array.isArray(u) &&
                  u.includes(`native_comments_v1`)))),
            (_ = le() && (v || (a.scope === `comment` && _))),
            a.scope === `comment` && !v)
          )
            for (let e of r.values()) e.retryable = !0;
          let d = null;
          if (
            (p
              ? e.adapter.applyRemoteUpdateV1(l)
              : (c && (d = e.adapter.reconcileFromCanonicalV1?.(l) ?? null),
                (d ??= e.adapter.resetFromCanonicalV1(l) ?? null)),
            (a.canonicalSequence = s),
            r.size > 0)
          ) {
            d ??= Be(He(l).ds, ke(Pe(l)));
            for (let [e, t] of r) z(d, t.update) && r.delete(e);
          }
          ve();
          for (let t of i.values()) e.adapter.applyRemoteUpdateV1(t.update);
          for (let t of r.values())
            ue(t.clientManifest) &&
              jt(a.scope, { isolated: n && t.commentsOnly }) &&
              e.adapter.applyRemoteUpdateV1(t.update);
          ((p = !0),
            ge(),
            (g = a.scope === `write` && le()),
            (f = !1),
            (b = 1e3),
            (x = !1));
          let m = o.viewer;
          (M({
            phase: `ready`,
            viewer:
              m == null
                ? null
                : {
                    accountUserId: m.account_user_id,
                    displayName: m.display_name,
                  },
            error: h ?? (a.unsavedChangesLost ? `unsaved_changes_lost` : null),
            errorRequestId: void 0,
          }),
            ye(o.capabilities),
            _e());
          break;
        }
        case `committed_update`: {
          if (!p) return;
          let t = Yt(o.sequence);
          if (t <= a.canonicalSequence) return;
          if (t !== a.canonicalSequence + 1) {
            I(`resync_required`);
            return;
          }
          if (typeof o.update != `string`) throw Error(`invalid_page_schema`);
          (e.adapter.applyRemoteUpdateV1(bt(o.update)),
            (a.canonicalSequence = t),
            ve(),
            M());
          break;
        }
        case `accepted`: {
          let e = r.get(String(o.client_update_id));
          if (!ee || e?.sentGeneration !== s) return;
          ((e.acceptedGeneration = s),
            (e.acceptedAt = Date.now()),
            (e.retryable = !1),
            M(),
            _e());
          break;
        }
        case `pong`:
          ce !== null && o.iteration === O && ((se = Date.now()), (ce = null));
          break;
        case `ack`: {
          let e = String(o.client_update_id),
            t = r.get(e);
          if (t?.sentGeneration !== s) return;
          (i.set(e, {
            update: t.update,
            sequence: Yt(o.sequence),
            commentsOnly: t.commentsOnly,
          }),
            r.delete(e),
            ve(),
            M(),
            _e());
          break;
        }
        case `write_backpressure`:
          k.pauseForRejectedUpdate(
            r.get(String(o.client_update_id)),
            s,
            o.retry_after_ms,
          ) || I(`write_backpressure`);
          break;
        case `write_capacity`:
          k.resume();
          break;
        case `resync_required`:
          I(`resync_required`);
          break;
        case `access_changed`:
          if (o.read !== !0) P(`page_read_forbidden`, !0);
          else if (
            o.write !== !0 &&
            !(n && a.scope === `comment` && o.comment === !0)
          ) {
            if (f) {
              V();
              return;
            }
            ((a.viewer = null),
              de(),
              e.adapter.clear(),
              I(`page_write_forbidden`));
          }
          break;
        case `error`:
          if (
            o.retryable === !1 &&
            typeof o.code == `string` &&
            Qt.has(o.code) &&
            typeof o.client_update_id == `string`
          ) {
            let e = r.get(o.client_update_id);
            if (e?.sentGeneration === s) {
              let t = e.rejectionCallbacks;
              e.rejectionCallbacks = void 0;
              for (let e of t ?? []) e(o.code);
            }
          }
          if (
            o.code === `page_limit_exceeded` &&
            o.retryable === !1 &&
            typeof o.client_update_id == `string`
          ) {
            let t = o.client_update_id;
            if (r.get(t)?.sentGeneration !== s) return;
            let n = !1,
              i = [];
            for (let e of r.keys())
              (e === t && (n = !0),
                n && (i.push(...(m.get(e) ?? [])), m.delete(e), r.delete(e)));
            ((h = `page_limit_exceeded`),
              (g = !1),
              (_ = !1),
              e.onUpdatesRejected?.(i),
              I(h),
              e.adapter.clear());
          } else
            o.code === `realtime_token_expired`
              ? I(`realtime_token_expired`)
              : pe(o);
      }
  }
  async function B(r = `connect`) {
    if (l || u || d) return;
    let i = r === `token_renewal` && p,
      a = C;
    ((C = void 0), N());
    let m = s;
    o = void 0;
    let h = () => m === s && !l && !d && F();
    M({ phase: `connecting`, scope: `none` });
    try {
      if (e.authorizationIdentity) {
        let t = await e.authorizationIdentity();
        if (!h()) return;
        if (!t || !t.isCurrent() || (ie && t.stamp !== ie.stamp)) {
          P(`authentication_context_changed`, !0);
          return;
        }
        ie = t;
      }
      let r = a ? await a : null;
      if (!h()) return;
      let s = r ? Dt(r.bootstrap) : null;
      if (r && !s) throw Error(`invalid_page_schema`);
      let l = r ? Jt(r.bootstrap) : {},
        u = r?.requestedAt ?? Date.now(),
        d = performance.now() - (Date.now() - u),
        p = l.document_type;
      if (p != null && p !== t) {
        P(`expected_${t}`, !0);
        return;
      }
      let m =
        p === t &&
        (e.intent !== `read` || s?.granted_scope === `read`) &&
        !(n && s?.granted_scope === `read`)
          ? (s?.granted_scope ?? null)
          : null;
      if (!m || e.schemaCapabilities || s?.page_metadata != null) {
        let r = Jt(
          s?.page_metadata ??
            Jt(
              await e.request(
                `/api/pages/${encodeURIComponent(e.pageId)}?include_content=false`,
              ),
            ).metadata,
        );
        if (!h()) return;
        if (r.page_id !== e.pageId || r.document_type !== t) {
          P(`expected_${t}`, !0);
          return;
        }
        if (e.schemaCapabilities && r.artifact_schema_version != null) {
          let e = r.artifact_schema_version;
          if (typeof e != `number` || !Number.isSafeInteger(e) || e <= 0) {
            P(`invalid_artifact_schema_metadata`);
            return;
          }
          o = { version: e, sequence: Yt(r.current_sequence) };
        }
        let i = Jt(r.access);
        if (i.can_read !== !0) {
          P(`page_read_forbidden`, !0);
          return;
        }
        if (i.can_write !== !0 && f) {
          V();
          return;
        }
        ((m =
          e.intent !== `read` && i.can_write === !0
            ? `write`
            : n && i.can_comment === !0
              ? `comment`
              : `read`),
          fe(m),
          M({
            title: typeof r.title == `string` ? r.title : ``,
            documentRevoked: !1,
          }));
      }
      s &&
        (!s.granted_scope ||
          !Mt(m, s.granted_scope) ||
          (m === `comment` && s.granted_scope === `read`)) &&
        (s = null);
      let g = s
        ? { bootstrap: s, requestedScope: m }
        : await Ut({
            pageId: e.pageId,
            requestedScope: m,
            refreshAuthorization: x,
            request: async (t, n) => {
              ((u = Date.now()), (d = performance.now()));
              let r = await e.request(t, n),
                i = Dt(r);
              if (!i) throw Error(`invalid_page_schema`);
              return ((l = Jt(r)), i);
            },
            isCurrent: h,
            onScopeFallback: (e) => {
              f || fe(e);
            },
            onFailure: (e) => pe(e),
          });
      if (!g || !h()) return;
      let _ = Mt(g.requestedScope, g.bootstrap.granted_scope);
      if (!_) throw Error(`invalid_page_schema`);
      if (_ !== `write` && f) {
        V();
        return;
      }
      if ((fe(_), M({ scope: _, phase: `syncing` }), !h())) return;
      let v = (e.socketFactory ?? ((e, t) => new WebSocket(e, t)))(
        vt(
          g.bootstrap.endpoint,
          g.bootstrap.token,
          g.bootstrap.authorization_grant,
          e.baseUrl ?? location.href,
        ),
        xt(e.pageId),
      );
      c = v;
      let ee = (t) => {
        if (t === `invalid_token` && !S) {
          ((S = !0), (x = !0), I(t));
          return;
        }
        if (t === `page_write_forbidden` || t === `page_comment_forbidden`) {
          if (f) {
            V();
            return;
          }
          (de(), e.adapter.clear());
        }
        pe({
          code: t,
          retryable:
            t === `page_write_forbidden` ||
            t === `page_comment_forbidden` ||
            t === `realtime_token_expired`,
        });
      };
      if (
        ((E = new qe({
          bootstrap: g.bootstrap,
          requestedAt: { wallMs: u, monotonicMs: d },
          pageId: e.pageId,
          scope: _,
          isCurrent: h,
          requestToken: async (n, r, i, a) => {
            let o = await e.request(
                `/api/pages/${encodeURIComponent(n)}/realtime-token`,
                {
                  method: `POST`,
                  body: JSON.stringify({
                    requested_scope: r,
                    allow_read_fallback: !1,
                  }),
                  signal: i,
                  headers: a,
                },
              ),
              s = Dt(o),
              c = Jt(o).document_type;
            if (!s || (c != null && c !== t))
              throw Error(`invalid_page_schema`);
            return s;
          },
          getRequestErrorCode: (e) => {
            let t = e && typeof e == `object` ? e : {},
              n = t.code ?? t.message;
            return n && $t.has(n)
              ? n
              : t.status === 403
                ? _ === `read`
                  ? `page_read_forbidden`
                  : `page_write_forbidden`
                : t.status === 404
                  ? `page_not_found`
                  : n &&
                      (n === `page_write_forbidden` ||
                        n === `page_comment_forbidden` ||
                        n === `invalid_page_schema` ||
                        t.retryable === !1)
                    ? n
                    : null;
          },
          send: (e) => {
            if (!L(e)) throw Error(`websocket_connection_failed`);
          },
          onScopeChanged: () => ee(`page_write_forbidden`),
          onError: ee,
          onRefreshed: () => {
            ((S = !1), _e());
          },
        })),
        (ae = setTimeout(() => I(`realtime_sync_timeout`), 15e3)),
        v.addEventListener(`open`, () => {
          h() &&
            (A({ direction: `connection`, type: `socket_connected` }), me());
        }),
        v.addEventListener(`close`, () => {
          h() && I(`websocket_connection_failed`);
        }),
        v.addEventListener(`error`, () => {
          h() && I(`websocket_connection_failed`);
        }),
        v.addEventListener(`message`, (e) => {
          if (!h()) return;
          let t = null;
          try {
            ((t = Jt(JSON.parse(String(e.data)))), be(t, i));
          } catch {
            P(`invalid_page_schema`);
          }
          A({
            direction: `incoming`,
            type: typeof t?.type == `string` ? t.type : `invalid_frame`,
            data: t,
            rawFrame: String(e.data),
          });
        }),
        typeof l.issued_at == `string` && typeof l.expires_at == `string`)
      ) {
        let e = Date.parse(l.expires_at) - Date.parse(l.issued_at),
          t = u + e * 0.8 - Date.now();
        Number.isFinite(t) &&
          t > 1e3 &&
          t <= 2147483647 &&
          (T = setTimeout(() => void B(`token_renewal`), t));
      }
    } catch (e) {
      h() && pe(e);
    }
  }
  function V() {
    l ||
      d ||
      (u &&
        (a.schemaCompatibility === `write-rejected` ||
          (r.size === 0 && i.size === 0))) ||
      !F() ||
      ((d = !0),
      (f = e.intent !== `read`),
      (C = void 0),
      N(),
      M({ phase: u ? `error` : `reconnecting`, scope: `none` }));
  }
  async function xe({ discardPendingComments: t = !1 } = {}) {
    if (!l && F() && a.schemaCompatibility !== `write-rejected`) {
      if (t) {
        if (
          !u ||
          a.error !== `native_comment_conflict` ||
          !n ||
          ![...r.values(), ...i.values()].every((e) => e.commentsOnly)
        )
          throw Error(`comment_conflict_recovery_unavailable`);
        (r.clear(), e.adapter.clear());
      } else if (u && a.error === `native_comment_conflict`)
        throw Error(`native_comment_conflict`);
      ((u = !1),
        (S = !1),
        (d || a.error === `invalid_token`) && (x = !0),
        (d = !1),
        (C = void 0),
        await B());
    }
  }
  return {
    get status() {
      return { ...a };
    },
    connect: B,
    suspend: V,
    reconnect: xe,
    getArtifactSchemaVersion() {
      return p && F() && o?.sequence === a.canonicalSequence
        ? o.version
        : void 0;
    },
    getPendingUpdatesV1() {
      if (!F()) throw Error(`authentication_context_changed`);
      if (l || a.documentRevoked) throw Error(`document_not_available`);
      return [...i.values(), ...r.values()].map(({ update: e }) => e.slice());
    },
    revokeReadAccess(e) {
      l || P(e, !0);
    },
    sendPresence(e, n) {
      if (te && a.canEdit) {
        let r = ne && e?.document_type === t ? e : null;
        if (!y && r?.cursor) {
          let { surface_id: e, x: t, y: n } = r.cursor;
          r = { ...r, cursor: { surface_id: e, x: t, y: n } };
        }
        L({
          type: `awareness_update`,
          client_awareness_id: crypto.randomUUID(),
          selection: r,
          ...(re && t === `granola_whiteboard`
            ? { cursor_activity: n ?? null }
            : {}),
        });
      }
    },
    canCompleteEdit() {
      return !l && !u && !d && g && F();
    },
    canCompleteComment() {
      return !l && !u && !d && _ && F();
    },
    enqueueUpdateV1(
      e,
      t,
      { commentsOnly: n = !1, retainedUpdateId: i, onRejected: o } = {},
    ) {
      if (!F()) throw Error(`authentication_context_changed`);
      if (l || u) throw Error(`document_not_editable`);
      if (!g && !(n && _) && !(p && a.scope === `write` && ue(t)))
        throw (
          (a.unsavedChangesLost += 1),
          M(),
          Error(`document_not_editable`)
        );
      if (e.length > Zt) {
        P(`page_limit_exceeded`);
        return;
      }
      h !== null && ((h = null), (a.error = null));
      let s = [...r.values()].reverse().find((e) => e.sentGeneration === null),
        c = wt(r, crypto.randomUUID(), e.slice(), (e, t) => he([e, t]), {
          clientManifest: t,
          isolated: n || e.length + (s?.update.length ?? 0) > Zt,
        });
      if (((r.get(c).commentsOnly = n), o)) {
        let e = r.get(c);
        (e.rejectionCallbacks ??= []).push(o);
      }
      if (i != null) {
        let e = m.get(c) ?? [];
        (e.push(i), m.set(c, e));
      }
      (M(), _e());
    },
    dispose() {
      l ||
        ((l = !0),
        (C = void 0),
        (g = !1),
        (_ = !1),
        N(),
        r.clear(),
        i.clear(),
        m.clear(),
        e.adapter.clear(),
        M({ phase: `closed`, scope: `none` }));
    },
  };
}
var Zt, Qt, $t;
function en() {
  return (en = e(() => {
    (de(),
      a(),
      $e(),
      Et(),
      Qe(),
      Ct(),
      Ht(),
      Wt(),
      qt(),
      (Zt = 524288),
      (Qt = new Set([
        `invalid_client_manifest`,
        `client_schema_not_writable`,
        `artifact_schema_version_missing`,
        `artifact_schema_change_forbidden`,
      ])),
      ($t = new Set([
        `authentication_required`,
        `authentication_context_changed`,
        `access_denied`,
        `page_read_forbidden`,
        `page_not_found`,
        `page_deleted`,
      ])));
  }))();
}
function tn() {
  return (tn = e(() => {
    en();
  }))();
}
function nn(e, t) {
  let n = Symbol(`native-document-title`);
  return (
    V(e),
    e.on(`updateV2`, (e, r) => {
      r === n && t(e);
    }),
    {
      getSnapshot: () => ({ title: V(e), titleBound: !0 }),
      subscribeTitle(t) {
        return (e.on(`updateV2`, t), () => e.off(`updateV2`, t));
      },
      async setTitle(t) {
        if (e.isDestroyed) throw Error(`page_rename_unavailable`);
        return W(e, t, n);
      },
    }
  );
}
function rn(e) {
  let t = null,
    n = new Map(),
    r = 0,
    i = new Set(),
    a = () => {
      let e = t?.getSnapshot();
      return e?.titleBound ? e.title : null;
    },
    o = () => {
      for (let e of i) e();
    },
    s = () => {
      for (let e of n.values()) e();
      (n.clear(), (t = null));
    };
  return {
    get title() {
      return a();
    },
    get canRename() {
      return e.isCurrent() && e.getStatus().canEdit && a() != null;
    },
    bind(r) {
      if (!e.isCurrent()) return () => {};
      (n.get(r)?.(), (t = r));
      let i = r.subscribeTitle(() => {
        t === r && e.isCurrent() && e.onChange();
      });
      return (
        n.set(r, i),
        e.onChange(),
        () => {
          n.get(r) === i &&
            (i(),
            n.delete(r),
            t === r &&
              ((t = Array.from(n.keys()).at(-1) ?? null), e.onChange()));
        }
      );
    },
    async rename(n, o) {
      me(n);
      let s = t,
        c = e.getStatus(),
        l = r;
      if (!e.isCurrent() || !c.canEdit || s == null || a() == null)
        throw Error(`page_rename_unavailable`);
      if (
        (await new Promise((t, a) => {
          let u = !1,
            d = !1,
            f = setTimeout(o, 8e3),
            p = (e) => {
              d ||
                ((d = !0),
                clearTimeout(f),
                i.delete(m),
                e ? t() : a(Error(`page_rename_not_saved`)));
            },
            m = () => {
              let t = e.getStatus();
              l !== r ||
              !e.isCurrent() ||
              t.documentRevoked ||
              t.phase === `error` ||
              t.phase === `closed` ||
              t.scope === `read` ||
              t.scope === `comment` ||
              t.unsavedChangesLost !== c.unsavedChangesLost
                ? p(!1)
                : u && t.phase === `ready` && t.pendingCount === 0 && p(!0);
            };
          (i.add(m),
            s.setTitle(n).then(
              () => {
                ((u = !0), m());
              },
              () => p(!1),
            ),
            m());
        }),
        !e.isCurrent() || l !== r)
      )
        throw Error(`page_rename_not_saved`);
      e.onSaved();
    },
    notifyStatus: o,
    reset: s,
    clear: () => {
      ((r += 1), s(), o());
    },
  };
}
function an() {
  return (an = e(() => {
    K();
  }))();
}
function on(e, t) {
  let n = new ve(),
    r,
    i;
  try {
    be(n, e);
    let a = Ge(n);
    ((r = { snapshot: a, proto: mt(a), version: 0 }), (i = nn(n, t)));
  } catch (e) {
    throw (n.destroy(), e);
  }
  return (
    n.getMap(`documentState`).observe(() => {
      let e = Ge(n);
      e !== r.snapshot &&
        (r = { snapshot: e, proto: mt(e), version: r.version + 1 });
    }),
    {
      get document() {
        return r;
      },
      titleController: i,
      getUpdateV1: () => Ue(n),
      applyRemoteUpdateV1(e) {
        be(n, e);
      },
      dispose() {
        n.destroy();
      },
    }
  );
}
function sn() {
  return (sn = e(() => {
    (Ve(), $e(), an(), ht());
  }))();
}
async function cn({
  scope: e,
  accountId: t,
  canWrite: n,
  file: r,
  onStage: i,
  pageId: a,
  signal: o,
}) {
  let s = Ee(e, t),
    c = AbortSignal.any([o, s.signal]),
    l = () => {
      if ((c.throwIfAborted(), et(a) || !e.get(j) || e.get(B) !== t || !n()))
        throw Error(`The Page upload is no longer authorized.`);
    };
  try {
    (l(), i(`fetch_page`));
    let n = await C.safeGet(`/pages/{page_id}`, {
      parameters: { path: { page_id: a }, query: { include_content: !1 } },
      signal: c,
    });
    l();
    let o = await rt({
      scope: e,
      beforeRequest: l,
      file: r,
      onStage: i,
      page: n.metadata,
      signal: c,
    });
    return (
      i(`authorize`),
      l(),
      Y(n.metadata) &&
        e.queryClient.invalidateQueries({
          queryKey: [`space-page-attachments`, t, a],
        }),
      o
    );
  } finally {
    s.stop();
  }
}
function ln() {
  return (ln = e(() => {
    (U(), N(), nt(), R(), T());
  }))();
}
function un({
  scope: e,
  documentType: t,
  getEditorVersion: n,
  isCurrent: r,
  getStatus: i,
  getUpdateV1: a,
  getArtifactSchemaVersion: o,
  drain: s,
  enqueueUpdateV1: c,
}) {
  let l = new Set(),
    u = new Set(),
    d = new WeakSet(),
    f = () => {
      for (let e of u) e();
    },
    p = (e, a = !0, o = !0) => {
      let c;
      return new Promise((d) => {
        let f = !1,
          p = !1,
          m = !1,
          h = (n) => {
            if (!f) {
              if (
                ((f = !0),
                clearTimeout(v),
                e?.removeEventListener(`abort`, _),
                u.delete(g),
                n != null)
              )
                try {
                  let e = i(),
                    r = {
                      reason: n,
                      documentType: t,
                      phase: e.phase,
                      pendingCount: e.pendingCount,
                      canonicalSequence: e.canonicalSequence,
                      unsavedChangesLost: e.unsavedChangesLost,
                      backendRequestId: e.errorRequestId,
                    };
                  O.warning(`Native artifact flush failed`, {
                    safe: r,
                    sensitive: { pageId: e.pageId },
                  });
                } catch {}
              d(n == null);
            }
          },
          g = () => {
            if (f) return;
            let t = i();
            r()
              ? e?.aborted === !0
                ? h(`aborted`)
                : c != null && c !== n()
                  ? h(`editor_replaced`)
                  : t.documentRevoked
                    ? h(`document_revoked`)
                    : t.phase === `error`
                      ? h(`session_error`)
                      : t.phase === `closed`
                        ? h(`session_closed`)
                        : t.unsavedChangesLost > 0
                          ? h(`unsaved_changes_lost`)
                          : !p && (l.size > 0 || (!a && t.phase === `ready`))
                            ? ((p = !0),
                              (c = n()),
                              Promise.all([...l].map((e) => e()))
                                .then(s)
                                .then(
                                  () => {
                                    ((m = !0), g());
                                  },
                                  () => h(`drain_failed`),
                                ))
                            : m && (o ? t.saved : t.accepted) && h()
              : h(`inactive`);
          },
          _ = () => h(`aborted`),
          v = setTimeout(() => h(`timeout`), 3e4);
        (e?.addEventListener(`abort`, _, { once: !0 }), u.add(g), g());
      });
    },
    m = async (e, t = !0) => {
      if (!(await p(e, t)) || g(e)) throw Error(`native_artifact_unavailable`);
      let r = a();
      if (r == null) throw Error(`native_artifact_unavailable`);
      let s = Object.freeze({
        editorVersion: n(),
        canonicalSequence: i().canonicalSequence,
        artifactSchemaVersion: o(),
        updateV1: r,
      });
      return (d.add(s), s);
    },
    h = async (e, r, o, s, l = !0, u, f = !0) => {
      if (!d.delete(e))
        return {
          status: `not_committed`,
          errorCode: `native_artifact_snapshot_used`,
        };
      if (!(await p(o, l)) || g(o))
        return {
          status: `not_committed`,
          errorCode: `native_artifact_unavailable`,
        };
      if (
        e.editorVersion !== n() ||
        e.canonicalSequence !== i().canonicalSequence
      )
        return {
          status: `not_committed`,
          errorCode: `native_artifact_conflict`,
        };
      if (r.byteLength > dn)
        return { status: `not_committed`, errorCode: `page_limit_exceeded` };
      let m;
      try {
        s?.();
      } catch {
        return {
          status: `not_committed`,
          errorCode: `native_artifact_unavailable`,
        };
      }
      try {
        let e = a();
        if (e == null)
          return {
            status: `not_committed`,
            errorCode: `native_artifact_unavailable`,
          };
        m = Me(e, r, t);
      } catch (e) {
        return {
          status: `not_committed`,
          errorCode:
            e instanceof ee && e.kind === `limit`
              ? `page_limit_exceeded`
              : `invalid_native_artifact_update`,
        };
      }
      if (m == null)
        return { status: `committed`, throughSequence: i().canonicalSequence };
      if (m.byteLength > dn)
        return { status: `not_committed`, errorCode: `page_limit_exceeded` };
      let h;
      try {
        c(m, u, (e) => {
          h = e;
        });
      } catch {
        return {
          status: `not_committed`,
          errorCode: `native_artifact_unavailable`,
        };
      }
      let _ = await p(o, l, f);
      return h === void 0
        ? _
          ? f || i().saved
            ? { status: `committed`, throughSequence: i().canonicalSequence }
            : { status: `accepted` }
          : { status: `unknown`, errorCode: `native_artifact_outcome_unknown` }
        : { status: `not_committed`, errorCode: h };
    },
    g = (e) =>
      !r() ||
      e?.aborted === !0 ||
      i().phase !== `ready` ||
      i().scope !== `write` ||
      i().documentRevoked ||
      !i().saved;
  return {
    flushEdits: p,
    captureArtifactState: m,
    applyArtifactUpdate: h,
    notifyStateChanged: f,
    onFlushReady: (e) => {
      if (r())
        return (
          l.add(e),
          f(),
          () => {
            l.delete(e);
          }
        );
    },
    dispose: () => {
      (l.clear(), f());
    },
  };
}
var dn;
function fn() {
  return (fn = e(() => {
    (K(), L(), w(), (dn = 524288));
  }))();
}
function pn({ canSubmit: e, isSaved: t, onChange: n }) {
  let r = [],
    i = null,
    a = () => {
      t() && (r = r.filter((e) => e.recovered || !e.drained));
    };
  return {
    get drafts() {
      return r
        .filter((e) => e.recovered)
        .map((e) => ({
          id: e.id,
          submission: e.submission,
          retrying: e.retrying,
          retryFailed: e.retryFailed,
        }));
    },
    get canRetry() {
      return e() && i?.retryCommentSubmission != null;
    },
    bind(t, o) {
      i = t;
      let s = t.subscribeCommentSubmissions?.((i) => {
        if (!e() || !o()) return;
        let s = {
          id: crypto.randomUUID(),
          submission: i,
          drained: !1,
          recovered: !1,
          retrying: !1,
          retryFailed: !1,
        };
        (r.push(s),
          queueMicrotask(() => {
            t.flushCrdtUpdates().then(
              () => {
                ((s.drained = !0), a());
              },
              () => {
                r.includes(s) && ((s.recovered = !0), n());
              },
            );
          }));
      });
      return () => {
        (s?.(), i === t && (i = null));
      };
    },
    saved: a,
    recover() {
      for (let e of r) e.recovered = !0;
    },
    clear() {
      ((r = []), (i = null));
    },
    detach() {
      i = null;
    },
    async retry(t) {
      let a = r.find((e) => e.id === t && e.recovered),
        o = i;
      if (
        a != null &&
        !a.retrying &&
        e() &&
        o?.retryCommentSubmission != null
      ) {
        ((a.retrying = !0), n());
        try {
          (await o.retryCommentSubmission(a.submission)) && i === o
            ? (r = r.filter((e) => e !== a))
            : (a.retryFailed = !0);
        } catch {
          a.retryFailed = !0;
        } finally {
          ((a.retrying = !1), n());
        }
      }
    },
  };
}
function mn(e, t) {
  let r = e.get(B),
    i = e.get(k),
    a = e.get(E).accountUserId,
    o = null;
  return (s, c, l) => {
    if (
      e.get(B) !== r ||
      e.get(k) !== i ||
      e.get(E).accountUserId !== a ||
      t === `granola_document`
    )
      return;
    let u = Math.floor(Date.now() / 864e5),
      d = performance.now();
    if (!(o?.utcDay === u && d - o.monotonicMs < 3e5))
      try {
        let r = He(c);
        if (
          r.structs.length === 0 &&
          ![...r.ds.clients].some(([e, t]) =>
            t.some(
              (t) =>
                !l?.clients
                  .get(e)
                  ?.some(
                    (e) =>
                      e.clock <= t.clock && e.clock + e.len >= t.clock + t.len,
                  ),
            ),
          )
        )
          return;
        ((o = { utcDay: u, monotonicMs: d }),
          n(e, q, {
            ...Z(e, s),
            documentType: {
              granola_workbook: X.CODEX_SPACES_NATIVE_EDITOR_TYPE_SHEET,
              granola_presentation: X.CODEX_SPACES_NATIVE_EDITOR_TYPE_SLIDE,
              granola_whiteboard: X.CODEX_SPACES_NATIVE_EDITOR_TYPE_CANVAS,
            }[t],
          }));
      } catch {}
  };
}
function hn() {
  return (hn = e(() => {
    (Ze(), $e(), A(), We(), Ke(), re());
  }))();
}
async function gn(e, { pageId: t, signal: n, assertCurrent: r }) {
  r();
  let i = H(e);
  if (i == null) throw Error(`native_artifact_image_unavailable`);
  let a = await it({ fileId: i, pageId: t, signal: n, beforeRequest: r });
  r();
  let o = await J(a, n, b),
    s = new Uint8Array(await o.arrayBuffer());
  return (r(), { contentType: o.type, data: s });
}
async function _n(e, t) {
  let n = new Map(),
    r = await Promise.all(
      e.map(async (e) => {
        if (H(e.uri) == null) return null;
        try {
          let r = n.get(e.uri);
          r ?? ((r = gn(e.uri, t)), n.set(e.uri, r));
          let i = await r;
          return {
            assetId: e.assetId,
            uri: e.uri,
            contentType: e.contentType,
            data: i.data,
          };
        } catch {
          return null;
        }
      }),
    );
  return (t.assertCurrent(), r.filter((e) => e != null));
}
async function vn(e, t) {
  if (e === `granola_whiteboard`) return new Set();
  let n = we(t),
    r = await (async () => {
      if (e === `granola_presentation`) {
        let [{ applyPresentationCrdtToProto: e }, { Presentation: t }] =
          await Promise.all([
            _(
              () => import(`./presentation-crdt-proto-e9ad40361fa3.js`),
              __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7]),
              import.meta.url,
            ),
            _(
              () => import(`./presentation-51f73de314c9.js`),
              __vite__mapDeps([8, 6, 1, 2, 3, 4, 5]),
              import.meta.url,
            ),
          ]);
        return e(t.create({}), n);
      }
      let { Workbook: t } = await _(
          async () => {
            let { Workbook: e } = await import(`./workbook-804662d33673.js`);
            return { Workbook: e };
          },
          __vite__mapDeps([
            9, 10, 1, 3, 4, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23,
            24, 25, 26, 27, 28, 29, 30, 31, 32, 2, 5, 6, 7, 33, 34, 35, 36, 37,
            38, 39, 40, 41, 42, 43,
          ]),
          import.meta.url,
        ),
        r = t.create();
      try {
        return (
          r.useExternalImageAssetStorage(),
          r.loadInitialCrdtStateV2(n),
          r.toProto()
        );
      } finally {
        r.getCrdtDoc().destroy();
      }
    })(),
    i = tt(r);
  return new Set(
    r.images.flatMap((e) =>
      e.id != null && i.has(e.id) && e.uri != null && H(e.uri) != null
        ? [e.uri]
        : [],
    ),
  );
}
function yn() {
  return (yn = e(() => {
    (F(), $e(), $(), nt(), Ie(), i());
  }))();
}
function bn(e, t) {
  let n = Cn.safeParse(e),
    r = n.success ? n.data : null;
  return {
    serverSessionId: r?.session_id ?? null,
    backendCapabilities:
      r?.capabilities?.join(`
`) ?? null,
    handshakeReceivedAt: r == null ? null : new Date().toISOString(),
    handshakeGeneration: t,
    handshakeSequence: r?.committed_sequence ?? null,
    handshakeBootstrapFormat: r?.bootstrap_format ?? null,
    handshakeCanonicalKind: r?.canonical_kind ?? null,
    handshakeSyncRequestId: r?.sync_request_id ?? null,
    handshakeClientConnectionId: r?.client_connection_id ?? null,
  };
}
function xn(e, t) {
  if (!at()) return;
  let { session: n, debugSessionId: r, serverSessionId: i, logEventId: a } = t,
    o = e.data;
  if (o == null && e.rawFrame != null)
    try {
      o = JSON.parse(e.rawFrame);
    } catch {}
  e.direction === `connection` &&
    e.type === `status` &&
    n != null &&
    (o = { type: `status`, ...n.status });
  let s = wn.safeParse(o);
  if (s.success && !s.data.type.startsWith(`awareness`)) {
    let n = s.data,
      o;
    try {
      o = n.update == null ? void 0 : g(n.update);
    } catch {}
    let c = `info`;
    (n.type === `ack` && (c = `success`),
      (n.type === `error` || n.error != null) && (c = `error`),
      st(
        { key: `clientSessionId`, value: r },
        {
          stage: `${e.direction}: ${n.type}`,
          status: c,
          bytes: o,
          encoding: `v1`,
          updateId: n.client_update_id,
          delivery: Sn(e.direction, n.type),
          detail:
            c === `error`
              ? (n.message ?? n.code ?? n.error ?? void 0)
              : `Connection ${e.generation}; client session ${r}`,
          data: {
            ...n,
            update: void 0,
            serverSessionId: i,
            realtimeLogEventId: a,
            realtimeLogPath: t.log?.getCaptureSnapshot(r).path,
          },
        },
      ));
  }
}
function Sn(e, t) {
  if (e === `outgoing` && t === `document_update`) return `sent`;
  if (e === `incoming` && t === `accepted`) return `accepted`;
  if (e === `incoming` && t === `ack`) return `acknowledged`;
  if (e === `incoming` && t === `error`) return `failed`;
}
var Cn, wn;
function Tn() {
  return (Tn = e(() => {
    (ot(),
      P(),
      x(),
      (Cn = v({
        type: m(`sync_step_2`),
        session_id: l(),
        committed_sequence: f(),
        capabilities: te(l()).optional(),
        bootstrap_format: l().optional(),
        canonical_kind: l().optional(),
        sync_request_id: l().optional(),
        client_connection_id: l().optional(),
      })),
      (wn = v({
        type: l(),
        update: l().optional(),
        client_update_id: l().optional(),
        sequence: f().optional(),
        committed_sequence: f().optional(),
        session_id: l().optional(),
        code: l().optional(),
        message: l().optional(),
        error: l().nullable().optional(),
        capabilities: te(l()).optional(),
        retry_after_ms: f().optional(),
      }).loose()));
  }))();
}
function En(e) {
  let t = crypto.randomUUID(),
    n = new Set(),
    r = null,
    i = bn(null, null),
    a = { collaborators: [], commentActor: null },
    o = a,
    s = [],
    c = !1,
    l = new Ne({
      canPublish: () => e.getSession()?.status.canEdit === !0,
      send: ({ selection: t, cursor_activity: n }) => {
        let r = t != null && `document_type` in t ? t : null;
        n === void 0
          ? e.getSession()?.sendPresence(r)
          : e.getSession()?.sendPresence(r, n);
      },
      onChange: ({ collaborators: t, nativeCollaborators: r }) => {
        let i = r.filter(
          ({ selection: t }) => t.document_type === e.documentType,
        );
        if (
          ((0, Dn.default)(s, i) || (s = i),
          o.collaborators !== t && (o = { ...o, collaborators: t }),
          !c)
        )
          for (let e of n) e();
      },
    }),
    u = {
      debugSessionId: t,
      subscribe(e) {
        return (n.add(e), () => n.delete(e));
      },
      getStatus() {
        let t = e.getSession()?.status.phase ?? `connecting`;
        return t === `ready`
          ? `connected`
          : t === `syncing`
            ? `synchronizing`
            : t;
      },
      getDebugConnection: () => null,
      getDebugServerSessionId: () => r,
      getDebugHandshakeMetadata: () => i,
      getFeedbackContext() {
        let t = e.getSession()?.status;
        return {
          documentType: e.documentType,
          session: t == null ? null : { ...t },
        };
      },
    };
  function d() {
    (l.stop(),
      l.clear(),
      (s = []),
      (r = null),
      (i = bn(null, null)),
      (o.collaborators.length > 0 || o.commentActor != null) &&
        (o = { collaborators: [], commentActor: null }));
  }
  return {
    debugSource: u,
    subscribe: u.subscribe,
    getSnapshot: () => o,
    getServerSnapshot: () => a,
    getNativeCollaborators: () => s,
    getCommentActor: () => o.commentActor,
    updateLocalPresence: (e, t) => l.updateLocalSelection(e, t),
    onRealtimeEvent(a) {
      let s = e.getSession();
      if (s?.status.phase !== `ready`) d();
      else if (a.direction === `incoming`) {
        let t = On.safeParse(a.data);
        if (t.success) {
          let n = t.data;
          if (n.type === `sync_step_2`)
            ((r = n.session_id),
              (o = {
                ...o,
                commentActor:
                  n.viewer == null
                    ? null
                    : {
                        accountUserId: n.viewer.account_user_id,
                        displayName: n.viewer.display_name,
                      },
              }),
              l.configure(
                n.session_id,
                n.capabilities?.includes(`identity_presence_v1`) === !0,
                e.documentType === `granola_whiteboard` &&
                  n.capabilities?.includes(`canvas_cursor_activity_v1`) === !0,
              ),
              l.start(s.status.canEdit));
          else if (
            n.type === `awareness_snapshot` ||
            n.type === `awareness_update` ||
            n.type === `awareness_removed`
          ) {
            c = !0;
            try {
              l.handleFrame(n);
            } finally {
              c = !1;
            }
          }
        }
      }
      a.direction === `incoming` &&
        a.type === `sync_step_2` &&
        ((i = bn(a.data, a.generation)),
        typeof i.serverSessionId == `string` && (r = i.serverSessionId));
      let u = e.log?.record({
        ...a,
        sessionId: t,
        serverSessionId: r,
        pageId: e.pageId,
      });
      xn(a, {
        session: s,
        debugSessionId: t,
        serverSessionId: r,
        logEventId: u,
        log: e.log,
      });
      for (let e of n) e();
    },
    dispose() {
      (l.dispose(),
        (s = []),
        (o = { collaborators: [], commentActor: null }),
        (r = null),
        (i = bn(null, null)));
      for (let e of n) e();
      n.clear();
    },
  };
}
var Dn, On;
function kn() {
  return (kn = e(() => {
    (a(),
      (Dn = t(p(), 1)),
      P(),
      Re(),
      G(),
      Tn(),
      (On = y([
        v({
          type: m(`sync_step_2`),
          session_id: l().min(1),
          capabilities: te(l()).optional(),
          viewer: v({
            account_user_id: l().min(1),
            display_name: l().min(1),
          }).optional(),
        }),
        Ae,
      ])));
  }))();
}
var An, jn, Mn;
function Nn() {
  return (Nn = e(() => {
    (ft(),
      K(),
      tn(),
      ct(),
      ut(),
      D(),
      F(),
      $e(),
      P(),
      A(),
      Q(),
      Se(),
      sn(),
      N(),
      Je(),
      gt(),
      M(),
      R(),
      ae(),
      d(),
      x(),
      T(),
      s(),
      Ie(),
      ln(),
      fn(),
      hn(),
      yn(),
      kn(),
      an(),
      (An = v({
        requested_scope: S([`read`, `comment`, `write`]),
        allow_read_fallback: ne().optional(),
      })),
      (jn = h(c, ({ pageId: e, intent: t }, { get: n }) => !0)),
      (Mn = o(
        c,
        (
          { pageId: e, documentType: t, intent: n = `write` },
          { scope: i, externalSignal: a },
        ) => {
          let o = null;
          return a(
            () => null,
            ({ get: a, set: s }) => {
              let l = a(B),
                d = a(k),
                f = a(ue) ?? void 0;
              if (
                (o != null &&
                  (o.accountId !== l ||
                    o.userId !== d ||
                    o.accountUserId !== f) &&
                  o.dispose(),
                l == null ||
                  !a(jn, { pageId: e, intent: n }) ||
                  t === `granola_whiteboard`)
              ) {
                s(null);
                return;
              }
              if (o != null) return (s(null), o.resume(s));
              let p = s,
                m = n !== `read` || i.get(ie, e) === `enabled`;
              s(null);
              let h = Ee(i, l, d, f),
                _ = mn(i, t),
                v = {
                  granola_presentation: pt.presentation,
                  granola_workbook: pt.spreadsheet,
                  granola_whiteboard: void 0,
                  granola_document: void 0,
                }[t],
                ee = v ? pt : void 0,
                te = {
                  granola_whiteboard: void 0,
                  granola_workbook: dt,
                  granola_presentation: lt,
                  granola_document: void 0,
                }[t],
                ne = te?.(),
                y,
                re = !1,
                b = null,
                x = null,
                S = null,
                w = [],
                T = [],
                E = !1,
                ae = 0,
                oe = !1,
                D = null,
                O = null,
                A,
                j = null,
                M = null,
                N,
                de,
                P,
                F,
                L = [],
                me,
                R = 0,
                z = 0,
                H = !1,
                U = !1,
                W = 0,
                Se = !1,
                G = !1,
                Ae = Promise.resolve(),
                K = null,
                q = new Map(),
                J = null,
                Me = null,
                Y = new Map(),
                X = () => {
                  let t = null;
                  y?.status === `error` &&
                    (t = y.native?.outcomeUnknown
                      ? `native_page_creation_outcome_unknown`
                      : `native_page_creation_failed`);
                  let r = O?.status ?? {
                    pageId: e,
                    title: ``,
                    documentRevoked: !1,
                    phase: y?.status === `error` ? `error` : `connecting`,
                    scope: `none`,
                    canEdit: !1,
                    canComment: !1,
                    schemaCompatibility: `unknown`,
                    viewer: null,
                    pendingCount: 0,
                    accepted: !1,
                    saved: !1,
                    canonicalSequence: 0,
                    error: t,
                    unsavedChangesLost: 0,
                  };
                  return {
                    ...r,
                    canEdit:
                      n !== `read` &&
                      !U &&
                      (r.schemaCompatibility === `compatible` ||
                        r.schemaCompatibility === `unknown`) &&
                      (r.canEdit || E),
                    pendingCount: r.pendingCount + w.length,
                    accepted: r.accepted && !E && w.length === 0 && ae === 0,
                    saved: r.saved && !E,
                    unsavedChangesLost: r.unsavedChangesLost + ae,
                  };
                },
                Ne = un({
                  scope: i,
                  documentType: t,
                  getEditorVersion: () => `${R}:${z}`,
                  isCurrent: () => !H && !G && !h.signal.aborted,
                  getStatus: X,
                  getArtifactSchemaVersion: () => O?.getArtifactSchemaVersion(),
                  getUpdateV1: () => (b == null ? null : De(Xe([b, ...L]))),
                  drain: () => K ?? Promise.resolve(),
                  enqueueUpdateV1: (e, t, n) => {
                    if (O == null) throw Error(`native_artifact_unavailable`);
                    O.enqueueUpdateV1(e, t, { onRejected: n });
                  },
                }),
                Z = pn({
                  canSubmit: () =>
                    !H &&
                    !G &&
                    !h.signal.aborted &&
                    X().phase === `ready` &&
                    X().canComment,
                  isSaved: () => O?.status.saved === !0,
                  onChange: () => $(),
                }),
                Ie = (e = null) => {
                  let t = Q.title ?? D?.title,
                    n = O?.status,
                    r =
                      n == null
                        ? 0
                        : Math.max(
                            i.query.getData(ye, n.pageId)?.metadata
                              .projection_through_sequence ?? 0,
                            Ye(i)?.items.find((e) => e.page_id === n.pageId)
                              ?.projection_through_sequence ?? 0,
                          );
                  t != null &&
                    n != null &&
                    !h.signal.aborted &&
                    r <=
                      (Q.title == null && D != null
                        ? D.sequence
                        : n.canonicalSequence) &&
                    je(
                      i,
                      n.pageId,
                      t,
                      e ?? (Q.title == null ? D?.sequence : null),
                    );
                },
                Q = rn({
                  getStatus: X,
                  isCurrent: () => !G && !h.signal.aborted,
                  onChange: () => {
                    (Ie(), $());
                  },
                  onSaved: () => {
                    O != null &&
                      (Q.title != null &&
                        (D = {
                          title: Q.title,
                          sequence: O.status.canonicalSequence,
                        }),
                      Ie(O.status.canonicalSequence),
                      i.query.invalidate(ye, O.status.pageId));
                  },
                }),
                Re = (e) => {
                  let t = R,
                    n = z;
                  return _n(e, {
                    pageId: X().pageId,
                    signal: h.signal,
                    assertCurrent: () => {
                      if (
                        H ||
                        G ||
                        h.signal.aborted ||
                        t !== R ||
                        n !== z ||
                        X().documentRevoked
                      )
                        throw Error(`native_artifact_image_unavailable`);
                    },
                  });
                },
                $ = () => {
                  if ((Ne.notifyStateChanged(), !H && !G)) {
                    let r = z,
                      a = R,
                      o = X(),
                      s = i.get(I, o.pageId);
                    if (Me?.generation !== R || Me.accessGeneration !== z) {
                      let e = (e) => {
                          if (!(H || G || r !== z || a !== R))
                            return Ne.onFlushReady(e);
                        },
                        t = (t) => {
                          if (H || G || r !== z || a !== R) return;
                          J = t;
                          let n = Z.bind(t, () => r === z && a === R),
                            i = e(() => t.flushCrdtUpdates());
                          return (
                            $(),
                            () => {
                              (i?.(), n(), J === t && (J = null));
                            }
                          );
                        },
                        n = (e) => {
                          if (!H && r === z && a === R) return Q.bind(e);
                        };
                      Me = {
                        generation: R,
                        accessGeneration: z,
                        flushReady: e,
                        ready: n,
                        snapshotReady: t,
                        canvasReady: (e) => {
                          let r = t(e),
                            i = n(e);
                          return () => {
                            (i?.(), r?.());
                          };
                        },
                      };
                    }
                    let c =
                      Q.title ??
                      (D != null &&
                      (s?.projection_through_sequence ?? 0) <= D.sequence
                        ? D.title
                        : s?.title) ??
                      o.title;
                    p({
                      editorId: e,
                      isCurrent: () =>
                        !H && !G && !h.signal.aborted && r === z && a === R,
                      realtime: M,
                      granolaDocument: j?.document,
                      generation: R,
                      initialCrdtState: b,
                      externalCrdtUpdates: L,
                      getCurrentUpdate:
                        b == null
                          ? null
                          : async () => {
                              let e = () => {
                                if (
                                  G ||
                                  H ||
                                  h.signal.aborted ||
                                  r !== z ||
                                  a !== R ||
                                  b == null
                                )
                                  throw Error(`page_version_unavailable`);
                                return b;
                              };
                              e();
                              let n = J,
                                i = null;
                              if (
                                t !== `granola_document` &&
                                (n == null ||
                                  (await n.flushCrdtUpdates(), e(), J !== n) ||
                                  ((i = await n.requestCrdtSnapshot()),
                                  e(),
                                  J !== n))
                              )
                                throw Error(`page_version_unavailable`);
                              return he([
                                ...(j == null
                                  ? [De(e()), ...L.map((e) => De(e))]
                                  : [j.getUpdateV1()]),
                                ...(i == null ? [] : [De(i)]),
                                ...(O?.getPendingUpdatesV1() ?? []),
                              ]);
                            },
                      workerFactory: ne?.workerFactory,
                      drawingPreferences: me,
                      onDrawingPreferencesChange: (e) => {
                        !H &&
                          !G &&
                          !h.signal.aborted &&
                          r === z &&
                          a === R &&
                          (me = e);
                      },
                      status: { ...o, title: o.documentRevoked ? `` : c },
                      resolveImageHydrationAssets: Re,
                      uploadImage: async (e, t) => {
                        let s = () =>
                            n !== `read` &&
                            !H &&
                            !G &&
                            !h.signal.aborted &&
                            r === z &&
                            a === R &&
                            X().canEdit &&
                            O?.canCompleteEdit() === !0,
                          c = await cn({
                            scope: i,
                            accountId: l,
                            pageId: o.pageId,
                            signal: AbortSignal.any([t, h.signal]),
                            canWrite: s,
                            file: new File(
                              [new Uint8Array(e.bytes)],
                              e.name ?? `image`,
                              { type: e.contentType },
                            ),
                            onStage: () => {},
                          });
                        if ((t.throwIfAborted(), !s()))
                          throw Error(`native_artifact_image_unavailable`);
                        return Le(c);
                      },
                      onFlushReady: Me.flushReady,
                      flushEdits: Ne.flushEdits,
                      captureArtifactState: Ne.captureArtifactState,
                      applyArtifactUpdate: Ne.applyArtifactUpdate,
                      onTitleControllerReady: Me.ready,
                      onCanvasControllerReady: Me.canvasReady,
                      onSnapshotControllerReady: Me.snapshotReady,
                      rename:
                        o.canEdit && b != null && (Q.canRename || !E)
                          ? async (e, t) => {
                              if (H || r !== z || a !== R)
                                throw Error(`page_rename_unavailable`);
                              await qe(e, t);
                            }
                          : null,
                      canCompleteEdit: () =>
                        n !== `read` &&
                        !U &&
                        !H &&
                        !G &&
                        !h.signal.aborted &&
                        r === z &&
                        a === R &&
                        (E || O?.canCompleteEdit() === !0),
                      onCrdtUpdate: (e) => {
                        ((r === z && (!U || K != null)) || q.get(r) != null) &&
                          Ge(e, !0);
                      },
                      onCrdtDrain: (e) => {
                        (r === z || q.has(r)) && Ke(e, r);
                      },
                      reconnect: () => {
                        !H && !G && r === z && Je();
                      },
                      commentDrafts: Z.drafts,
                      canRetryCommentDrafts: Z.canRetry,
                      retryCommentDraft: Z.retry,
                    });
                  }
                },
                Ve = () => {
                  G ||
                    ((G = !0),
                    o?.dispose === Ve && (o = null),
                    ne?.dispose(),
                    Ne.dispose(),
                    (me = void 0),
                    Q.clear(),
                    j?.dispose(),
                    (j = null),
                    N?.(),
                    de?.(),
                    P?.(),
                    h.stop(),
                    A?.(),
                    O?.dispose(),
                    M?.dispose(),
                    (w = []),
                    Z.clear(),
                    (T = []),
                    q.clear());
                },
                We = () => {
                  H &&
                    !U &&
                    Se &&
                    q.size === 0 &&
                    w.length === 0 &&
                    O?.status.pendingCount === 0 &&
                    Ve();
                },
                Ge = (e, t = !1) => {
                  if (!(G || h.signal.aborted || x == null))
                    try {
                      let n = De(ze(e, x)),
                        r = y?.native?.onUpdate?.(n);
                      (E
                        ? (w.push(n), T.push(r), (L = [...L, e]), $())
                        : O?.enqueueUpdateV1(n, ee, {
                            retainedUpdateId: r,
                            commentsOnly:
                              t &&
                              O.canCompleteEdit() === !1 &&
                              O.canCompleteComment(),
                          }),
                        t &&
                          !h.signal.aborted &&
                          (E || O?.canCompleteEdit()) &&
                          _(O?.status.pageId ?? null, n, S));
                    } catch (e) {
                      if (
                        !(e instanceof Error) ||
                        e.message !== `document_not_editable`
                      )
                        throw e;
                    }
                },
                Ke = (e, t) => {
                  if (G) return;
                  (q.has(t) && q.set(t, e), (Ae = e), (K = e));
                  let n = () => {
                    (K === e && (K = null),
                      q.get(t) === e && q.delete(t),
                      We());
                  };
                  e.then(n, n);
                },
                qe = async (e, t) => {
                  if (Q.canRename && Y.size === 0) {
                    await Q.rename(e, t);
                    return;
                  }
                  if (b == null || !X().canEdit)
                    throw Error(`page_rename_unavailable`);
                  let n = new ve();
                  try {
                    Te(n, b);
                    for (let e of L) Te(n, e);
                    let r = nn(n, (e) => {
                      (Ge(e), (L = [...L, e]));
                      for (let t of Y.keys()) t !== n && Te(t, e);
                      $();
                    });
                    (Y.set(n, { controller: r, unbind: Q.bind(r) }),
                      await Q.rename(e, t));
                  } finally {
                    (Y.get(n)?.unbind(), Y.delete(n), n.destroy());
                  }
                },
                Je = () => {
                  O == null
                    ? y?.serverPageId == null
                      ? y?.retry().catch(() => void 0)
                      : Ze(y.serverPageId)
                    : O.reconnect({
                        discardPendingComments:
                          O.status.error === `native_comment_conflict`,
                      });
                },
                Ze = (e) => {
                  if (O != null || G || (H && U)) return;
                  let a = (e) => {
                    for (let t of Y.keys()) be(t, e);
                    (j == null ? (L = [...L, we(e)]) : j.applyRemoteUpdateV1(e),
                      $());
                  };
                  M = En({
                    documentType: t,
                    pageId: e,
                    get log() {
                      return null;
                    },
                    getSession: () => O,
                  });
                  let o = m
                    ? i
                        .get(_t, n === `read` ? { pageId: e, intent: n } : e)
                        .takeBootstrap({ createIfMissing: !0 })
                    : void 0;
                  ((A = o?.cancel),
                    (O = Xt({
                      intent: n,
                      allowComments:
                        n !== `read` &&
                        (t === `granola_workbook` ||
                          t === `granola_presentation`),
                      schemaCapabilities: v,
                      initialBootstrap: o?.response
                        .then((e) => ({
                          bootstrap: e,
                          requestedAt: o.requestedAt.wallMs,
                        }))
                        .catch((e) => {
                          throw e instanceof ce
                            ? Object.assign(
                                Error(xe(e) ?? `page_request_failed`),
                                { status: e.status, code: xe(e) },
                              )
                            : e;
                        })
                        .finally(() => {
                          A = void 0;
                        }),
                      expectedDocumentType: t,
                      pageId: e,
                      onRealtimeEvent: M.onRealtimeEvent,
                      authorizationIdentity: async () => ({
                        stamp: JSON.stringify([l, d]),
                        isCurrent: () => !G && !h.signal.aborted,
                      }),
                      request: async (t, n) => {
                        if (h.signal.aborted)
                          throw Error(`authentication_context_changed`);
                        let r = t.split(`?`)[0];
                        try {
                          if (
                            n?.method === `POST` &&
                            r ===
                              `/api/pages/${encodeURIComponent(e)}/realtime-token`
                          ) {
                            let t = An.parse(JSON.parse(n.body ?? `{}`)),
                              r = i.get(se) === `enabled`,
                              a = W,
                              o = await C.safePost(
                                `/pages/{page_id}/realtime-token`,
                                {
                                  parameters: {
                                    path: { page_id: e },
                                    query: r
                                      ? { include_page_metadata: !0 }
                                      : void 0,
                                  },
                                  requestBody: t,
                                  additionalHeaders: { ...n.headers, ...Oe },
                                  signal: n.signal
                                    ? AbortSignal.any([h.signal, n.signal])
                                    : h.signal,
                                },
                              );
                            return (
                              h.signal.throwIfAborted(),
                              n.signal?.throwIfAborted(),
                              !G &&
                                !H &&
                                a === W &&
                                r &&
                                i.get(se) === `enabled` &&
                                o.page_metadata?.page_id === e &&
                                d != null &&
                                f != null &&
                                i.set(
                                  le,
                                  {
                                    accountId: l,
                                    userId: d,
                                    accountUserId: f,
                                    pageId: e,
                                  },
                                  o.page_metadata.view_only === !0,
                                ),
                              o
                            );
                          }
                          if (
                            n?.method !== `POST` &&
                            r === `/api/pages/${encodeURIComponent(e)}`
                          )
                            return await C.safeGet(`/pages/{page_id}`, {
                              parameters: {
                                path: { page_id: e },
                                query: { include_content: !1 },
                              },
                              additionalHeaders: n?.headers,
                              signal: h.signal,
                            });
                          throw Error(`invalid_native_document_request`);
                        } catch (e) {
                          throw e instanceof ce
                            ? Object.assign(
                                Error(xe(e) ?? `page_request_failed`),
                                { status: e.status, code: xe(e) },
                              )
                            : e;
                        }
                      },
                      socketFactory: (e, t) => (
                        r?.pagesRealtime != null && u(new URL(e), !1),
                        new WebSocket(e, t)
                      ),
                      adapter: {
                        reconcileFromCanonicalV1(e) {
                          if (b == null) return null;
                          let t = new ve();
                          try {
                            be(t, e);
                            let n = j?.getUpdateV1() ?? De(Xe([b, ...L]));
                            if (!ge(t, n)) return null;
                            a(Ue(t, Pe(n)));
                            let r = _e(t);
                            return ((x = Fe(r.sv)), (S = r.ds), r);
                          } finally {
                            t.destroy();
                          }
                        },
                        resetFromCanonicalV1(n) {
                          if (oe) {
                            let t = new ve();
                            try {
                              (be(t, n), je(i, e, V(t)), (oe = !1));
                            } finally {
                              t.destroy();
                            }
                          }
                          for (let e of Y.keys()) be(e, n);
                          if (E) L = [...L, we(n)];
                          else {
                            Q.reset();
                            for (let e of Y.values())
                              e.unbind = Q.bind(e.controller);
                            (j?.dispose(),
                              (j = null),
                              (R += 1),
                              (J = null),
                              Z.detach(),
                              (b = we(n)),
                              (L = []),
                              t === `granola_document` &&
                                ((j = on(n, Ge)), Q.bind(j.titleController)));
                          }
                          return (
                            (x = Pe(n)),
                            (S = He(n).ds),
                            $(),
                            Be(S, ke(x))
                          );
                        },
                        applyRemoteUpdateV1: a,
                        clear() {
                          ((me = void 0),
                            (oe ||= Y.size > 0),
                            (D = null),
                            Q.clear(),
                            j?.dispose(),
                            (j = null),
                            (ae += w.length),
                            (w = []),
                            (T = []),
                            (E = !1),
                            (z += 1),
                            (R += 1),
                            (J = null),
                            Z.detach(),
                            (b = null),
                            (x = null),
                            (S = null),
                            (L = []),
                            $());
                        },
                      },
                      onUpdatesRejected(e) {
                        y?.native?.onUpdatesRejected?.(e);
                      },
                      onStatus(e) {
                        if (
                          (e.canEdit && (U = !1),
                          e.documentRevoked
                            ? Z.clear()
                            : e.phase === `error` ||
                                e.error === `page_limit_exceeded` ||
                                (e.phase === `ready` && !e.canComment)
                              ? Z.recover()
                              : Z.saved(),
                          e.canEdit && E)
                        ) {
                          let e = w;
                          ((w = []), (E = !1));
                          let t = T;
                          T = [];
                          for (let n = 0; n < e.length; n += 1)
                            O?.enqueueUpdateV1(e[n], ee, {
                              retainedUpdateId: t[n],
                            });
                        }
                        let t = O?.status;
                        (t != null &&
                          !E &&
                          (t.saved ||
                            (t.phase === `ready` &&
                              t.pendingCount === 0 &&
                              t.error === `page_limit_exceeded`)) &&
                          y?.native?.onSaved?.(),
                          Q.notifyStatus(),
                          $(),
                          We());
                      },
                    })),
                    (P = fe((t, n, r, a, o) => {
                      o?.definitive !== !1 &&
                        !G &&
                        !h.signal.aborted &&
                        n === l &&
                        r === e &&
                        (t.chain.get(c.id) ?? t.node) ===
                          (i.chain.get(c.id) ?? i.node) &&
                        O?.revokeReadAccess(a);
                    })),
                    O.connect());
                };
              (h.signal.addEventListener(
                `abort`,
                () => {
                  (p(null), Ve());
                },
                { once: !0 },
              ),
                (N = i.watch(({ get: t }) => {
                  let r = t(pe, e);
                  if (y?.native != null && r == null) {
                    (p(null), Ve());
                    return;
                  }
                  if (((y = n === `read` ? void 0 : r), !re)) {
                    re = !0;
                    let e = y?.native;
                    if (((E = e != null), e != null)) {
                      let t = g(e.initialUpdate);
                      ((w = (e.draftUpdates ?? []).map(g)),
                        (T = [...(e.draftUpdateIds ?? [])]),
                        (b = we(he([t, ...w]))),
                        (x = Pe(t)),
                        (S = He(t).ds));
                    }
                  }
                  if (!E || y?.serverPageId != null) {
                    let r = y?.serverPageId ?? e;
                    (m && t(_t, n === `read` ? { pageId: r, intent: n } : r),
                      Ze(r));
                  }
                  $();
                })),
                (de = i.watch(({ get: t }) => {
                  let n = t(I, e, { enabled: !1 });
                  (t(Ce, e, { enabled: !1 }),
                    n != null && (n.deleted_at != null || !n.access.can_read)
                      ? F !== n &&
                        ((F = n),
                        O?.revokeReadAccess(
                          n.deleted_at == null
                            ? `page_read_forbidden`
                            : `page_deleted`,
                        ))
                      : ((F = void 0), Ie(), $()));
                })));
              let Qe = () => {
                if (G) return;
                let t = ++W;
                if (
                  ((H = !0),
                  (Se = !1),
                  ne?.dispose(),
                  Ne.notifyStateChanged(),
                  U || !i.get(jn, { pageId: e, intent: n }))
                ) {
                  if (n === `read`) {
                    Ve();
                    return;
                  }
                  (q.has(z) || q.set(z, K),
                    (U = !0),
                    O?.suspend(),
                    (o = {
                      accountId: l,
                      userId: d,
                      accountUserId: f,
                      dispose: Ve,
                      resume: (e) => {
                        ((p = e), (Se = !1));
                        let t = ++W,
                          n = () => {
                            G ||
                              t !== W ||
                              ((o = null),
                              (H = !1),
                              (z += 1),
                              (ne = te?.()),
                              $(),
                              Je());
                          };
                        return (Ae.then(n, n), Qe);
                      },
                    }));
                }
                queueMicrotask(() => {
                  let e = () => {
                    t === W && ((Se = !0), We());
                  };
                  Ae.then(e, () => {
                    U ? e() : t === W && Ve();
                  });
                });
              };
              return Qe;
            },
          );
        },
      )));
  }))();
}
export { gn as a, yn as i, Mn as n, ln as o, vn as r, cn as s, Nn as t };
//# sourceMappingURL=state-6d618be1b45d.js.map
