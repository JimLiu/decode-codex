const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./setup-507adf00defa.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./contact-ready-1b6ba91cfc3b.js",
      "./text-message-instructions-8432c08d3ac5.js",
      "./parsePhoneNumber-1c038b3a80d8.js",
      "./parsePhoneNumber-d60824298d64.js",
      "./withMetadataArgument-66f337837d55.js",
      "./contact-ready-dfd7fa950fe1.css",
      "./section-b53c9d49ca08.js",
      "./activity-state-label-88289f2702a1.js",
      "./text-unavailable-5def44563931.js",
      "./oauth-resume-e21b0a1ed5b2.js",
      "./rate-limit-a3a9207e7c7e.js",
      "./api-91cb751e42de.js",
      "./oauth-resume-c66231ea8e68.js",
      "./slack-color-38617a100e8b.js",
      "./connection-bubble-50d8b1e5b037.js",
      "./connection-bubble-70dce3fb10b2.css",
      "./contact-setup-8c918e43f8ce.js",
      "./aeon-appearance-colors-d82b123297e8.js",
      "./button-1704e7987154.js",
      "./aeon-summary-panel-identity-d5549c61c629.js",
      "./aeon-appearance-picker-30868b213f86.js",
      "./editor-placeholder-b954a25ec981.js",
      "./appearance-picker-button-47dcb5f57f2c.js",
      "./card-carousel-scroll-33171fac1dbf.js",
      "./chooser-state-8d3432e18f7e.js",
      "./use-avatar-options-9bafc55f700c.js",
      "./editor-lazy-ac493c1b214e.js",
      "./state-fa2d5afea299.js",
      "./desktop-connection-d5bdc05adb4e.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  $X as n,
  $en as r,
  $ft as i,
  $un as a,
  Bvt as o,
  D$ as s,
  Ejt as c,
  F$ as l,
  GCt as u,
  GJt as d,
  Gvt as f,
  Hdn as p,
  JCt as m,
  KJt as h,
  Kdn as g,
  L7t as _,
  MKt as v,
  Nin as y,
  Oin as b,
  P$ as x,
  QX as S,
  Qun as C,
  Rdn as w,
  S0t as T,
  TE as E,
  VV as D,
  Wdn as O,
  YH as k,
  YV as A,
  ZCt as ee,
  ZH as j,
  ZRt as te,
  _7t as M,
  _dn as N,
  cfn as ne,
  dUt as re,
  dYt as ie,
  dZ as ae,
  eZ as oe,
  eln as P,
  ept as se,
  etn as ce,
  f7t as F,
  ikt as I,
  kjt as le,
  l1t as ue,
  lZ as de,
  lkt as L,
  m7t as fe,
  mkt as R,
  oUt as pe,
  qV as me,
  sfn as he,
  tH as ge,
  uYt as _e,
  udn as ve,
  vYt as z,
  wE as ye,
  y7t as B,
} from "./app-shared-122c56612a72.js";
import {
  FOn as be,
  IOn as xe,
  SMn as Se,
  XP as Ce,
  ZP as we,
  brn as Te,
  gpt as Ee,
  hPn as De,
  pPn as Oe,
  wMn as ke,
  yrn as Ae,
} from "./app-initial-69cd8dbddec5.js";
import { r as je, t as Me } from "./chatgpt-ecosystem-widget-3680ccf27680.js";
import {
  n as Ne,
  r as Pe,
} from "./chatgpt-ecosystem-widget-resource-60da0e38a037.js";
import {
  l as Fe,
  n as Ie,
  r as Le,
} from "./aeon-appearance-colors-d82b123297e8.js";
import { n as Re } from "./chatgpt-ecosystem-widget-launch-4c14224201e0.js";
import { n as ze, t as Be } from "./connection-bubble-50d8b1e5b037.js";
import {
  a as Ve,
  i as V,
  n as He,
  o as Ue,
  r as H,
  t as We,
} from "./installation-state-b782b33a43b3.js";
async function Ge(e, t) {
  return qe(e, async (n) => {
    let r = await o.safePost(`/messaging/connector-auth/{reference}/start`, {
      parameters: { path: { reference: encodeURIComponent(e.reference) } },
      requestBody: t,
      additionalHeaders: {
        [T]: e.accountId,
        "Content-Type": `application/json`,
      },
      expectedIdentity: { accountId: e.accountId, userId: e.userId },
      signal: n,
      assertRequestCurrent: e.assertCurrent,
      retry: `never`,
      isExpectedError: () => !0,
    });
    return (
      W.parse(r.oauth_state_id),
      W.parse(r.completion_token),
      g().parse(r.redirect_url),
      r
    );
  });
}
async function Ke(e, t) {
  return qe(e, async (n) => {
    let r = await o.safePost(`/messaging/connector-auth/{reference}/complete`, {
      parameters: { path: { reference: encodeURIComponent(e.reference) } },
      requestBody: { completion_token: t },
      additionalHeaders: {
        [T]: e.accountId,
        "Content-Type": `application/json`,
      },
      expectedIdentity: { accountId: e.accountId, userId: e.userId },
      signal: n,
      assertRequestCurrent: e.assertCurrent,
      retry: `never`,
      isExpectedError: () => !0,
    });
    return U.parse(r.outcome);
  });
}
async function qe(e, t) {
  (e.assertCurrent(), e.signal.throwIfAborted());
  let n = AbortSignal.timeout(15e3);
  try {
    let r = await t(AbortSignal.any([e.signal, n]));
    return (e.assertCurrent(), e.signal.throwIfAborted(), r);
  } catch (t) {
    throw (
      e.signal.throwIfAborted(),
      new G(
        t instanceof le ? t.status : null,
        n.aborted ||
          (t instanceof le && (t.errorKind === `network` || t.status >= 500)),
      )
    );
  }
}
var U, W, G;
function K() {
  return (K = e(() => {
    (z(),
      ve(),
      f(),
      c(),
      (U = N([
        `pending`,
        `started`,
        `context_delivered`,
        `suppressed`,
        `unconfirmed`,
      ])),
      (W = p().min(1)),
      (G = class extends Error {
        status;
        retryable;
        constructor(e, t = !1) {
          (super(`Connector reauthentication is unavailable`),
            (this.status = e),
            (this.retryable = t));
        }
      }));
  }))();
}
async function Je(e) {
  return Ze(e);
}
async function Ye(e) {
  let t = !1;
  return (await Ze(e, (e) => e ?? ((t = !0), { completion: `pending` })), t);
}
async function q(e, t) {
  return Ze(e, (e) =>
    e != null && (`notification` in e || e.completion !== `pending`)
      ? e
      : { completion: t },
  );
}
function Xe(e) {
  return `notification` in e
    ? e.notification === `pending`
      ? `notification_failed`
      : `connected`
    : e.completion === `pending`
      ? `completion_unknown`
      : e.completion;
}
async function Ze(e, t) {
  let n = await new Promise((e, t) => {
    let n = !1,
      r = indexedDB.open(`codex-orbit-connector-auth-notifications`, 1);
    ((r.onupgradeneeded = () => {
      r.result.createObjectStore(`responses`);
    }),
      (r.onerror = () =>
        t(r.error ?? Error(`Connector authentication history is unavailable`))),
      (r.onblocked = () => {
        ((n = !0), t(Error(`Connector authentication history is unavailable`)));
      }),
      (r.onsuccess = () => {
        n ? r.result.close() : e(r.result);
      }));
  });
  try {
    return await new Promise((r, i) => {
      let a = n.transaction(`responses`, t == null ? `readonly` : `readwrite`, {
          durability: `strict`,
        }),
        o = a.objectStore(`responses`),
        s = o.get(e),
        c = null;
      ((a.oncomplete = () => r(c)),
        (a.onabort = () =>
          i(
            a.error ??
              Error(`Connector authentication history could not be saved`),
          )),
        (a.onerror = () =>
          i(
            a.error ??
              Error(`Connector authentication history transaction failed`),
          )),
        (s.onsuccess = () => {
          try {
            ((c = s.result === void 0 ? null : Qe.parse(s.result)),
              t != null && ((c = t(c)), o.put(c, e)));
          } catch (e) {
            (a.abort(),
              i(
                e instanceof Error
                  ? e
                  : Error(`Invalid connector authentication history`),
              ));
          }
        }));
    });
  } finally {
    n.close();
  }
}
var Qe;
function $e() {
  return ($e = e(() => {
    (ve(),
      K(),
      (Qe = O([
        w({ notification: N([`pending`, `confirmed`]) }),
        w({
          completion: U.or(
            N([
              `completion_unknown`,
              `request_unavailable`,
              `connection_unavailable`,
            ]),
          ),
        }),
      ])));
  }))();
}
function et(e) {
  return JSON.stringify([
    e.accountId,
    e.userId,
    e.hostId,
    e.widget.roomId,
    e.conversationId,
    e.request.request_id,
    e.request.connector_id,
    e.request.action === `reauthenticate`
      ? e.request.link_id
      : { kind: `connector_connect_no_link` },
    e.widget.connectorAuth.fingerprint,
  ]);
}
async function tt(e, t, n) {
  let r = et(t),
    { request: i, widget: a, accountId: o, userId: s, hostId: c } = t,
    l = e.get(J, r);
  if ((l !== `ready` && l !== `failed`) || !j(c)) return;
  let u = new AbortController(),
    d = AbortSignal.any([n, u.signal]),
    f = () => e.get(I) === o && e.get(L) === s && e.get(se) === o,
    p = () => !d.aborted && f() && a.isCurrent(),
    m = async () => p() && (await a.verifyCurrent(d)) && p(),
    h = {
      reference: i.request_id,
      accountId: o,
      userId: s,
      signal: d,
      assertCurrent: () => {
        if (!p())
          throw new DOMException(`Reconnect target changed`, `AbortError`);
      },
    },
    g = e.watch(({ get: e }) => {
      (e(I) !== o || e(L) !== s || e(se) !== o) && u.abort();
    }),
    _ = !1,
    v = !1,
    y;
  e.set(J, r, `opening`);
  try {
    if (!p()) return;
    let t = await Je(r);
    if (t != null) {
      e.set(J, r, Xe(t));
      return;
    }
    if (!(await m())) return;
    let n = {},
      l = await De(e, {
        connectorId: i.connector_id,
        productSku: a.connectorAuth.productSku,
        hostId: c,
        payload: {
          requireAuth: !0,
          authReason: i.auth_reason,
          ...(i.action === `reauthenticate` ? { reauthLinkId: i.link_id } : {}),
        },
        signal: d,
        beforeConnect: m,
        oauthPresentation: `popup`,
        startOAuth: async (e) => {
          try {
            if (!(await m())) throw new G(null);
            if (i.action === `connect`) {
              if (!(await Ye(r)))
                throw ((y = `completion_unknown`), new G(null));
              (h.assertCurrent(), (_ = !0));
            }
            let t = await Ge(h, e);
            return (
              h.assertCurrent(),
              (n.binding = t),
              { redirect_url: t.redirect_url }
            );
          } catch (e) {
            throw (
              (y ??= nt(e, _ ? `completion_unknown` : `failed`)),
              Error(`Connector reauthentication could not start`)
            );
          }
        },
      });
    if (!p()) return;
    if (!l.didConnect) {
      if (y != null || _) {
        let t = y ?? `completion_unknown`;
        (e.set(J, r, t),
          _ && (await q(r, t === `failed` ? `completion_unknown` : t)));
      }
      return;
    }
    let u = n.binding;
    if (
      u == null ||
      !Ce.safeParse(l.linkId).success ||
      (i.action === `reauthenticate` && l.linkId !== i.link_id) ||
      l.oauthState == null ||
      l.oauthState !== new URL(u.redirect_url).searchParams.get(`state`)
    )
      throw new G(null);
    let f = Se({ accountId: o, userId: s });
    if (
      (await e.queryClient.cancelQueries({ exact: !0, queryKey: f.queryKey }),
      await e.queryClient.invalidateQueries({
        exact: !0,
        queryKey: f.queryKey,
        refetchType: `none`,
      }),
      !(await m()))
    )
      return;
    let g = await q(r, `pending`);
    if (g == null || !(`completion` in g) || g.completion !== `pending`) {
      g != null && e.set(J, r, Xe(g));
      return;
    }
    (h.assertCurrent(), (_ = !0), e.set(J, r, `completing`));
    for (let t = 0; t < 6; t += 1) {
      if (
        (t > 0 && (await rt(Math.min(1e3 * 2 ** (t - 1), 8e3), d)),
        !(await m()))
      )
        return;
      try {
        let t = await Ke(h, u.completion_token);
        if ((h.assertCurrent(), (v = !0), e.set(J, r, t), t !== `pending`)) {
          await q(r, t);
          return;
        }
      } catch (e) {
        if ((h.assertCurrent(), !(e instanceof G && e.retryable))) throw e;
      }
    }
    let b = v ? `unconfirmed` : `completion_unknown`;
    (e.set(J, r, b), await q(r, b));
  } catch (t) {
    let n = _ ? nt(t, v ? `unconfirmed` : `completion_unknown`) : `failed`;
    (e.set(J, r, n),
      _ &&
        (await q(r, n === `failed` ? `completion_unknown` : n).catch(
          () => {},
        )));
  } finally {
    (u.abort(), g());
    let t = e.get(J, r);
    if (t === `opening` || t === `completing` || t === `pending`) {
      let t = v ? `unconfirmed` : `completion_unknown`;
      e.set(J, r, _ ? t : `ready`);
    }
  }
}
function nt(e, t = `failed`) {
  if (e instanceof G) {
    if (e.status === 404) return `request_unavailable`;
    if (e.status === 409) return `connection_unavailable`;
  }
  return t;
}
function rt(e, t) {
  return (
    t.throwIfAborted(),
    new Promise((n, r) => {
      let i = () => {
          (clearTimeout(a),
            r(
              new DOMException(`Reconnect completion cancelled`, `AbortError`),
            ));
        },
        a = setTimeout(() => {
          (t.removeEventListener(`abort`, i), n());
        }, e);
      t.addEventListener(`abort`, i, { once: !0 });
    })
  );
}
var J;
function it() {
  return (it = e(() => {
    (F(),
      Oe(),
      ke(),
      i(),
      R(),
      k(),
      h(),
      K(),
      we(),
      $e(),
      (J = _(d, (e) => `ready`)));
  }))();
}
function at(e) {
  let t = (0, Y.c)(5),
    n = B(L),
    r;
  t[0] !== e || t[1] !== n
    ? ((r =
        n != null &&
        e.widget.connectorAuth.requests.map((t) => {
          let r = { ...e, userId: n, request: t };
          return (0, Z.jsx)(
            ot,
            { target: r },
            JSON.stringify([et(r), e.widget.id]),
          );
        })),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r))
    : (r = t[2]);
  let i;
  return (
    t[3] === r
      ? (i = t[4])
      : ((i = (0, Z.jsx)(Z.Fragment, { children: r })), (t[3] = r), (t[4] = i)),
    i
  );
}
function ot(e) {
  let t = (0, Y.c)(24),
    { target: n } = e,
    r = fe(d),
    i = B(I),
    a = B(l),
    o;
  t[0] === n ? (o = t[1]) : ((o = et(n)), (t[0] = n), (t[1] = o));
  let s = o,
    c = M(J, s),
    u;
  t[2] === s
    ? (u = t[3])
    : ((u = {
        queryKey: [`orbit-connector-auth-history`, s],
        queryFn: () => Je(s),
        staleTime: 0,
        retry: !1,
      }),
      (t[2] = s),
      (t[3] = u));
  let { data: f, isError: p } = ie(u),
    m = (0, X.useRef)(null),
    [h, g] = (0, X.useState)(!1),
    _,
    v;
  (t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_ = () => () => m.current?.abort()), (v = []), (t[4] = _), (t[5] = v))
    : ((_ = t[4]), (v = t[5])),
    (0, X.useEffect)(_, v));
  let y = c === `opening` || c === `completing` || c === `pending`,
    b = c;
  if (f != null && (b === `ready` || b === `failed`)) {
    let e;
    (t[6] === f ? (e = t[7]) : ((e = Xe(f)), (t[6] = f), (t[7] = e)), (b = e));
  }
  y && !h && (b = `ready`);
  let x;
  t[8] !== i ||
  t[9] !== a ||
  t[10] !== f ||
  t[11] !== y ||
  t[12] !== n.accountId ||
  t[13] !== n.hostId
    ? ((x = y || a || i !== n.accountId || f === void 0 || !j(n.hostId)),
      (t[8] = i),
      (t[9] = a),
      (t[10] = f),
      (t[11] = y),
      (t[12] = n.accountId),
      (t[13] = n.hostId),
      (t[14] = x))
    : (x = t[14]);
  let S;
  t[15] !== r || t[16] !== n
    ? ((S = () => {
        if (m.current != null) return;
        let e = new AbortController();
        ((m.current = e),
          g(!0),
          tt(r, n, e.signal).finally(() => {
            m.current === e && ((m.current = null), g(!1));
          }));
      }),
      (t[15] = r),
      (t[16] = n),
      (t[17] = S))
    : (S = t[17]);
  let C;
  return (
    t[18] !== p ||
    t[19] !== b ||
    t[20] !== x ||
    t[21] !== S ||
    t[22] !== n.request
      ? ((C = (0, Z.jsx)(st, {
          request: n.request,
          status: b,
          unavailable: p,
          disabled: x,
          onReconnect: S,
        })),
        (t[18] = p),
        (t[19] = b),
        (t[20] = x),
        (t[21] = S),
        (t[22] = n.request),
        (t[23] = C))
      : (C = t[23]),
    C
  );
}
function st(e) {
  let t = (0, Y.c)(63),
    { request: n, status: r, disabled: i, unavailable: a, onReconnect: o } = e,
    s = r === `opening` || r === `completing` || r === `pending`,
    c =
      r === `connected` ||
      r === `notification_failed` ||
      r === `pending` ||
      r === `started` ||
      r === `context_delivered` ||
      r === `suppressed` ||
      r === `unconfirmed`,
    l = i || a || (r !== `ready` && r !== `failed`),
    u = n.icon_url ?? void 0,
    d;
  t[0] !== c || t[1] !== n.action || t[2] !== n.display_name
    ? ((d =
        n.action === `connect` &&
        c &&
        (0, Z.jsx)(y, {
          id: `restricted.aeon.messaging.connectorAuthAttachment.connected`,
          defaultMessage: `Connected {connectorName}`,
          description: `Dot messaging attachment button after the server verified the first personal OAuth connection. connectorName is the app name; this does not claim the task resumed.`,
          values: { connectorName: n.display_name },
        })),
      (t[0] = c),
      (t[1] = n.action),
      (t[2] = n.display_name),
      (t[3] = d))
    : (d = t[3]);
  let f;
  t[4] !== c || t[5] !== n.action || t[6] !== n.display_name
    ? ((f =
        n.action === `connect` &&
        !c &&
        (0, Z.jsx)(y, {
          id: `restricted.aeon.messaging.connectorAuthAttachment.connect`,
          defaultMessage: `Connect {connectorName}`,
          description: `Dot messaging attachment button opening the consent dialog for an app without a connection. connectorName is the app name. Keep this action label short.`,
          values: { connectorName: n.display_name },
        })),
      (t[4] = c),
      (t[5] = n.action),
      (t[6] = n.display_name),
      (t[7] = f))
    : (f = t[7]);
  let p;
  t[8] !== c || t[9] !== n.action || t[10] !== n.display_name
    ? ((p =
        n.action === `reauthenticate` &&
        c &&
        (0, Z.jsx)(y, {
          id: `restricted.aeon.messaging.connectorAuthAttachment.reconnected`,
          defaultMessage: `Reconnected {connectorName}`,
          description: `Dot messaging attachment button after the existing account was successfully reauthenticated; connectorName is the app name`,
          values: { connectorName: n.display_name },
        })),
      (t[8] = c),
      (t[9] = n.action),
      (t[10] = n.display_name),
      (t[11] = p))
    : (p = t[11]);
  let m;
  t[12] !== c || t[13] !== n.action || t[14] !== n.display_name
    ? ((m =
        n.action === `reauthenticate` &&
        !c &&
        (0, Z.jsx)(y, {
          id: `restricted.aeon.messaging.connectorAuthAttachment.reconnect`,
          defaultMessage: `Reconnect {connectorName}`,
          description: `Dot messaging attachment button that reauthenticates an existing connection; connectorName is the app name`,
          values: { connectorName: n.display_name },
        })),
      (t[12] = c),
      (t[13] = n.action),
      (t[14] = n.display_name),
      (t[15] = m))
    : (m = t[15]);
  let h;
  t[16] !== s ||
  t[17] !== c ||
  t[18] !== o ||
  t[19] !== l ||
  t[20] !== u ||
  t[21] !== d ||
  t[22] !== f ||
  t[23] !== p ||
  t[24] !== m
    ? ((h = (0, Z.jsxs)(Be, {
        className: `enabled:cursor-pointer`,
        disabled: l,
        busy: s,
        connected: c,
        logoUrl: u,
        onClick: o,
        children: [d, f, p, m],
      })),
      (t[16] = s),
      (t[17] = c),
      (t[18] = o),
      (t[19] = l),
      (t[20] = u),
      (t[21] = d),
      (t[22] = f),
      (t[23] = p),
      (t[24] = m),
      (t[25] = h))
    : (h = t[25]);
  let g;
  t[26] !== n.action || t[27] !== r
    ? ((g =
        r === `failed` &&
        (0, Z.jsx)(`p`, {
          role: `status`,
          className: `text-sm text-secondary`,
          children:
            n.action === `connect`
              ? (0, Z.jsx)(y, {
                  id: `restricted.aeon.messaging.connectorAuthAttachment.firstConnect.failed`,
                  defaultMessage: `Couldn’t verify the requested connection. Try connecting again`,
                  description: `The first-connect chip could not verify a connection before mutation. The user can retry; no task update was sent.`,
                })
              : (0, Z.jsx)(y, {
                  id: `restricted.aeon.messaging.connectorAuthAttachment.failed`,
                  defaultMessage: `Couldn’t verify the requested connection. Try reconnecting again`,
                  description: `Dot messaging reconnect failed or returned an unverified connection; the button can retry and no continuation was sent`,
                }),
        })),
      (t[26] = n.action),
      (t[27] = r),
      (t[28] = g))
    : (g = t[28]);
  let _;
  t[29] === r
    ? (_ = t[30])
    : ((_ =
        r === `notification_failed` &&
        (0, Z.jsx)(`p`, {
          role: `status`,
          className: `text-sm text-secondary`,
          children: (0, Z.jsx)(y, {
            id: `restricted.aeon.messaging.connectorAuthAttachment.notificationFailed.dot`,
            defaultMessage: `Reconnected, but the update to your dot could not be confirmed`,
            description: `dot Messages verified authentication but cannot confirm the hidden task continuation; it will not automatically resend the update. Keep the singular term dot untranslated.`,
          }),
        })),
      (t[29] = r),
      (t[30] = _));
  let v;
  t[31] === r
    ? (v = t[32])
    : ((v =
        (r === `completing` || r === `pending`) &&
        (0, Z.jsx)(`p`, {
          role: `status`,
          className: `text-sm text-secondary`,
          children: (0, Z.jsx)(y, {
            id: `restricted.aeon.messaging.connectorAuthAttachment.completion.pending`,
            defaultMessage: `Confirming the connection and task update…`,
            description: `Status below the dot messaging reconnect card while the server verifies OAuth and resolves continuation; this does not yet claim the task resumed`,
          }),
        })),
      (t[31] = r),
      (t[32] = v));
  let b;
  t[33] === r
    ? (b = t[34])
    : ((b =
        (r === `started` || r === `context_delivered`) &&
        (0, Z.jsx)(`p`, {
          role: `status`,
          className: `text-sm text-secondary`,
          children: (0, Z.jsx)(y, {
            id: `restricted.aeon.messaging.connectorAuthAttachment.completion.delivered.dot`,
            defaultMessage: `Connection update delivered to your dot`,
            description: `Status below a reconnected dot Messages card when the server delivered context or started an automatic turn; this does not promise that the original task finished. Keep the singular term dot untranslated.`,
          }),
        })),
      (t[33] = r),
      (t[34] = b));
  let x;
  t[35] !== n.action || t[36] !== r
    ? ((x =
        r === `suppressed` &&
        (0, Z.jsx)(`p`, {
          role: `status`,
          className: `text-sm text-secondary`,
          children:
            n.action === `connect`
              ? (0, Z.jsx)(y, {
                  id: `restricted.aeon.messaging.connectorAuthAttachment.firstConnect.completion.suppressed`,
                  defaultMessage: `Connected, but this task was not continued`,
                  description: `The first-connect chip after server-confirmed OAuth when the source task was stopped or superseded. This is not an OAuth failure.`,
                })
              : (0, Z.jsx)(y, {
                  id: `restricted.aeon.messaging.connectorAuthAttachment.completion.suppressed`,
                  defaultMessage: `Reconnected, but this task was not continued`,
                  description: `Status below a reconnected dot messaging card when the server intentionally did not continue the source task, for example because it was stopped or superseded; not an OAuth error`,
                }),
        })),
      (t[35] = n.action),
      (t[36] = r),
      (t[37] = x))
    : (x = t[37]);
  let S;
  t[38] !== n.action || t[39] !== r
    ? ((S =
        r === `unconfirmed` &&
        (0, Z.jsx)(`p`, {
          role: `status`,
          className: `text-sm text-secondary`,
          children:
            n.action === `connect`
              ? (0, Z.jsx)(y, {
                  id: `restricted.aeon.messaging.connectorAuthAttachment.firstConnect.completion.unconfirmed`,
                  defaultMessage: `Connected, but the task update could not be confirmed`,
                  description: `The first-connect chip after server-confirmed OAuth with uncertain task continuation. The client will not replay the update.`,
                })
              : (0, Z.jsx)(y, {
                  id: `restricted.aeon.messaging.connectorAuthAttachment.completion.unconfirmed`,
                  defaultMessage: `Reconnected, but the task update could not be confirmed`,
                  description: `Status below the dot messaging reconnect card after verified OAuth but uncertain task continuation; the client will not replay the update`,
                }),
        })),
      (t[38] = n.action),
      (t[39] = r),
      (t[40] = S))
    : (S = t[40]);
  let C;
  t[41] === r
    ? (C = t[42])
    : ((C =
        r === `completion_unknown` &&
        (0, Z.jsx)(`p`, {
          role: `status`,
          className: `text-sm text-secondary`,
          children: (0, Z.jsx)(y, {
            id: `restricted.aeon.messaging.connectorAuthAttachment.completion.unknown.dot`,
            defaultMessage: `Couldn’t confirm the connection or task update. Ask your dot to check before trying again`,
            description: `Status below a disabled dot Messages reconnect card after a lost completion response or reload without the sensitive attempt token; neither reconnect nor continuation is claimed successful. Keep the singular term dot untranslated.`,
          }),
        })),
      (t[41] = r),
      (t[42] = C));
  let w;
  t[43] !== n.action || t[44] !== r
    ? ((w =
        r === `request_unavailable` &&
        (0, Z.jsx)(`p`, {
          role: `status`,
          className: `text-sm text-secondary`,
          children:
            n.action === `connect`
              ? (0, Z.jsx)(y, {
                  id: `restricted.aeon.messaging.connectorAuthAttachment.firstConnect.completion.unavailable.dot`,
                  defaultMessage: `This connection request is unavailable or expired. Ask your dot for a new request`,
                  description: `Explanation below the first-connect chip when the signed request is expired, unavailable or no longer owned by this user. The action is disabled. Keep the singular term dot untranslated.`,
                })
              : (0, Z.jsx)(y, {
                  id: `restricted.aeon.messaging.connectorAuthAttachment.completion.unavailable.dot`,
                  defaultMessage: `This reconnect request is unavailable or expired. Ask your dot for a new request`,
                  description: `Actionable status below a disabled dot Messages reconnect card when the backend returns 404, including unavailable feature, expired token or changed source ownership. Keep the singular term dot untranslated.`,
                }),
        })),
      (t[43] = n.action),
      (t[44] = r),
      (t[45] = w))
    : (w = t[45]);
  let T;
  t[46] === r
    ? (T = t[47])
    : ((T =
        r === `connection_unavailable` &&
        (0, Z.jsx)(`p`, {
          role: `status`,
          className: `text-sm text-secondary`,
          children: (0, Z.jsx)(y, {
            id: `restricted.aeon.messaging.connectorAuthAttachment.completion.unsupported`,
            defaultMessage: `Couldn’t verify an active personal OAuth connection. Check the app connection in Settings`,
            description: `Actionable status below a disabled dot messaging reconnect card when the server rejects unsupported shared or non-OAuth links, incomplete OAuth, or a revoked connection`,
          }),
        })),
      (t[46] = r),
      (t[47] = T));
  let E;
  t[48] !== n.action || t[49] !== a
    ? ((E =
        a &&
        (0, Z.jsx)(`p`, {
          role: `status`,
          className: `text-sm text-secondary`,
          children:
            n.action === `connect`
              ? (0, Z.jsx)(y, {
                  id: `restricted.aeon.messaging.connectorAuthAttachment.firstConnect.unavailable`,
                  defaultMessage: `Couldn’t confirm this connection request’s status`,
                  description: `Explanation below the first-connect chip when saved receipts cannot be read. The action is disabled to prevent duplicate OAuth attempts.`,
                })
              : (0, Z.jsx)(y, {
                  id: `restricted.aeon.messaging.connectorAuthAttachment.unavailable`,
                  defaultMessage: `Couldn’t confirm this reconnect request’s status`,
                  description: `Dot messaging cannot read saved reconnect history, so reconnect is disabled to avoid sending a duplicate task continuation`,
                }),
        })),
      (t[48] = n.action),
      (t[49] = a),
      (t[50] = E))
    : (E = t[50]);
  let D;
  return (
    t[51] !== v ||
    t[52] !== b ||
    t[53] !== x ||
    t[54] !== S ||
    t[55] !== C ||
    t[56] !== w ||
    t[57] !== T ||
    t[58] !== E ||
    t[59] !== h ||
    t[60] !== g ||
    t[61] !== _
      ? ((D = (0, Z.jsxs)(`div`, {
          className: `mt-1 flex min-w-0 flex-col items-start gap-1 select-none`,
          children: [h, g, _, v, b, x, S, C, w, T, E],
        })),
        (t[51] = v),
        (t[52] = b),
        (t[53] = x),
        (t[54] = S),
        (t[55] = C),
        (t[56] = w),
        (t[57] = T),
        (t[58] = E),
        (t[59] = h),
        (t[60] = g),
        (t[61] = _),
        (t[62] = D))
      : (D = t[62]),
    D
  );
}
var Y, X, Z;
function ct() {
  return (ct = e(() => {
    ((Y = he()),
      _e(),
      F(),
      (X = ne()),
      b(),
      R(),
      k(),
      h(),
      x(),
      ze(),
      it(),
      $e(),
      (Z = P()));
  }))();
}
function lt(e, r, i, a) {
  t(e, S, {
    action: a,
    remotePluginId: i,
    suggestionId: r.suggestionId,
    source: re.CODEX_PLUGIN_SOURCE_OTHER,
    surface: pe.CODEX_PLUGIN_MARKETPLACE_SURFACE_IN_CHAT_SUGGESTIONS,
    result: n.CODEX_PLUGIN_ACTION_RESULT_SUCCESS,
    uiStyle: de.CODEX_PLUGINS_SUGGESTION_UI_STYLE_MCP,
  });
}
function ut(e, t, n) {
  let r = new IntersectionObserver(
    (e) => {
      for (let i of e) {
        if (!i.isIntersecting || i.intersectionRatio < 0.5) continue;
        let e = i.target.getAttribute(`data-plugin-impression-id`);
        e == null || t.has(e) || (t.add(e), r.unobserve(i.target), n(e));
      }
    },
    { threshold: 0.5 },
  );
  for (let t of e.querySelectorAll(`[data-plugin-impression-id]`)) r.observe(t);
  return () => r.disconnect();
}
function dt() {
  return (dt = e(() => {
    (v(), ae(), te());
  }))();
}
async function ft(
  e,
  {
    accountId: t,
    hostId: n,
    conversationId: r,
    widgetId: i,
    suggestions: a,
    pluginId: o,
  },
) {
  let s = e.get(L),
    c = { accountId: t, userId: s, widgetId: i },
    l = e.get(H, c),
    u = a.suggestions.find((e) => e.plugin_id === o);
  if (
    u == null ||
    s == null ||
    !j(n) ||
    e.get(I) !== t ||
    l.plugins[o] === `opening` ||
    (l.plugins[o] !== `failed` &&
      (e.get(Ve, { accountId: t, hostId: n })?.has(o) ??
        (l.plugins[o] === `connected` ||
          l.plugins[o] === `notification_failed`)))
  )
    return;
  let d = {
      kind: `orbit`,
      accountId: t,
      userId: s,
      conversationId: r,
      hostId: n,
      widgetId: i,
      messageId: a.messageId,
      pluginId: o,
      pluginName: u.display_name,
      notificationId: crypto.randomUUID(),
      pluginSuggestionReference: a.pluginSuggestionReference,
    },
    f = {
      source: re.CODEX_PLUGIN_SOURCE_OTHER,
      suggestionId: a.suggestionId,
      surface: pe.CODEX_PLUGIN_MARKETPLACE_SURFACE_IN_CHAT_SUGGESTIONS,
    };
  for (
    lt(e, a, o, oe.CODEX_PLUGIN_ACTION_TYPE_SUGGESTION_INSTALL_CLICK),
      V(e, d, `opening`);
    !e.get(D);

  )
    if (
      (await e.when(({ get: e }) => e(D) || e(I) !== t || e(L) !== s),
      e.get(I) !== t || e.get(L) !== s)
    ) {
      V(e, d, void 0);
      return;
    }
  if (
    !Te(
      e,
      {
        displayName: u.display_name,
        remoteMarketplaceName: `openai-curated-remote`,
        remotePluginId: o,
      },
      {
        hostId: n,
        hostedAccountId: t,
        marketplaceAnalytics: f,
        origin: `in_conversation_elicitation`,
        requiresAppSetup: !0,
        skipGoogleOAuthBundle: !0,
        postInstallPluginSuggestion: d,
        onSuccess: () => We(e, d),
        onCancel: () => V(e, d, void 0),
        onError: () => V(e, d, `failed`),
      },
    )
  ) {
    V(e, d, `failed`);
    return;
  }
  (await e.when(({ get: e }) => {
    let t = e(ge);
    return (
      t.kind === `closed` ||
      t.kind === `reviewIncentive` ||
      t.postInstallPluginSuggestion !== d ||
      me(t) == null
    );
  }),
    e.get(H, c).plugins[o] === `opening` && V(e, d, void 0));
}
function pt() {
  return (pt = e(() => {
    (v(), ae(), z(), R(), A(), Ae(), k(), dt(), Ue(), He());
  }))();
}
function mt(e) {
  let t = (0, gt.c)(34),
    {
      accountId: n,
      conversationId: r,
      hostId: i,
      widgetId: a,
      suggestions: o,
    } = e,
    c = fe(s),
    d = B(L),
    f = B(I),
    p = B(l),
    h = M(m, r),
    g;
  t[0] !== n || t[1] !== d || t[2] !== a
    ? ((g = { accountId: n, userId: d, widgetId: a }),
      (t[0] = n),
      (t[1] = d),
      (t[2] = a),
      (t[3] = g))
    : (g = t[3]);
  let _ = M(H, g),
    v = `${n}:${d}:${a}`,
    y = h ?? u,
    b;
  t[4] !== n || t[5] !== i
    ? ((b = { accountId: n, hostId: i }), (t[4] = n), (t[5] = i), (t[6] = b))
    : (b = t[6]);
  let x;
  t[7] !== n || t[8] !== p || t[9] !== f || t[10] !== i || t[11] !== d
    ? ((x = p || f !== n || d == null || !j(i)),
      (t[7] = n),
      (t[8] = p),
      (t[9] = f),
      (t[10] = i),
      (t[11] = d),
      (t[12] = x))
    : (x = t[12]);
  let S;
  t[13] !== n || t[14] !== c || t[15] !== o || t[16] !== d
    ? ((S = (e) => {
        c.get(I) === n &&
          c.get(L) === d &&
          lt(c, o, e, oe.CODEX_PLUGIN_ACTION_TYPE_IMPRESSION);
      }),
      (t[13] = n),
      (t[14] = c),
      (t[15] = o),
      (t[16] = d),
      (t[17] = S))
    : (S = t[17]);
  let C;
  t[18] !== n ||
  t[19] !== r ||
  t[20] !== i ||
  t[21] !== c ||
  t[22] !== o ||
  t[23] !== a
    ? ((C = (e) => {
        c.get(l) ||
          ft(c, {
            accountId: n,
            conversationId: r,
            hostId: i,
            widgetId: a,
            suggestions: o,
            pluginId: e,
          });
      }),
      (t[18] = n),
      (t[19] = r),
      (t[20] = i),
      (t[21] = c),
      (t[22] = o),
      (t[23] = a),
      (t[24] = C))
    : (C = t[24]);
  let w;
  return (
    t[25] !== _ ||
    t[26] !== o ||
    t[27] !== v ||
    t[28] !== y.color ||
    t[29] !== b ||
    t[30] !== x ||
    t[31] !== S ||
    t[32] !== C
      ? ((w = (0, Q.jsx)(
          ht,
          {
            suggestions: o,
            state: _,
            appearanceColor: y.color,
            connectionContext: b,
            disabled: x,
            onImpression: S,
            onConnect: C,
          },
          v,
        )),
        (t[25] = _),
        (t[26] = o),
        (t[27] = v),
        (t[28] = y.color),
        (t[29] = b),
        (t[30] = x),
        (t[31] = S),
        (t[32] = C),
        (t[33] = w))
      : (w = t[33]),
    w
  );
}
function ht(e) {
  let t = (0, gt.c)(31),
    {
      suggestions: n,
      state: r,
      appearanceColor: i,
      connectionContext: a,
      disabled: o,
      onConnect: s,
      onImpression: c,
    } = e,
    l;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = new Set()), (t[0] = l))
    : (l = t[0]);
  let u = (0, _t.useRef)(l),
    d;
  t[1] === i ? (d = t[2]) : ((d = Le(i)), (t[1] = i), (t[2] = d));
  let f = `var(--orbit-message-link-color, ${d.foreground})`,
    p;
  t[3] === i ? (p = t[4]) : ((p = Ie(i)), (t[3] = i), (t[4] = p));
  let m = `var(--messaging-send-background, ${p.background})`,
    h;
  t[5] !== f || t[6] !== m
    ? ((h = { "--color-text-info": f, "--orbit-connection-accent": m }),
      (t[5] = f),
      (t[6] = m),
      (t[7] = h))
    : (h = t[7]);
  let g = h,
    _ = M(Ve, a),
    v;
  t[8] === c
    ? (v = t[9])
    : ((v = (e) => {
        if (e != null && c != null) return ut(e, u.current, c);
      }),
      (t[8] = c),
      (t[9] = v));
  let b;
  if (
    t[10] !== _ ||
    t[11] !== o ||
    t[12] !== s ||
    t[13] !== r.plugins ||
    t[14] !== n.suggestions
  ) {
    let e;
    (t[16] !== _ || t[17] !== o || t[18] !== s || t[19] !== r.plugins
      ? ((e = (e) => {
          let t = r.plugins[e.plugin_id],
            n = t === `opening`,
            i =
              t !== `failed` &&
              (_?.has(e.plugin_id) ??
                (t === `connected` || t === `notification_failed`));
          return (0, Q.jsx)(
            Be,
            {
              "data-plugin-impression-id": e.plugin_id,
              disabled: o || n || i,
              busy: n,
              connected: i,
              logoUrl: e.icon_url ?? e.icon_url_dark,
              onClick: () => s(e.plugin_id),
              children: i
                ? (0, Q.jsx)(y, {
                    id: `restricted.aeon.pluginSuggestions.connected`,
                    defaultMessage: `Connected with {pluginName}`,
                    description: `A suggested plugin has completed installation and setup in dot messaging`,
                    values: { pluginName: e.display_name },
                  })
                : (0, Q.jsx)(y, {
                    id: `restricted.aeon.pluginSuggestions.connect`,
                    defaultMessage: `Connect with {pluginName}`,
                    description: `Open the normal installation and account setup flow for a plugin suggested by the dot`,
                    values: { pluginName: e.display_name },
                  }),
            },
            e.plugin_id,
          );
        }),
        (t[16] = _),
        (t[17] = o),
        (t[18] = s),
        (t[19] = r.plugins),
        (t[20] = e))
      : (e = t[20]),
      (b = n.suggestions.map(e)),
      (t[10] = _),
      (t[11] = o),
      (t[12] = s),
      (t[13] = r.plugins),
      (t[14] = n.suggestions),
      (t[15] = b));
  } else b = t[15];
  let x;
  t[21] === r.plugins
    ? (x = t[22])
    : ((x =
        Object.values(r.plugins).includes(`failed`) &&
        (0, Q.jsx)(`p`, {
          role: `status`,
          className: `text-sm text-secondary`,
          children: (0, Q.jsx)(y, {
            id: `restricted.aeon.pluginSuggestions.failed`,
            defaultMessage: `Couldn’t finish setup. Try connecting again`,
            description: `A suggested plugin failed to install; the connection button retries`,
          }),
        })),
      (t[21] = r.plugins),
      (t[22] = x));
  let S;
  t[23] === r.plugins
    ? (S = t[24])
    : ((S =
        Object.values(r.plugins).includes(`notification_failed`) &&
        (0, Q.jsx)(`p`, {
          role: `status`,
          className: `text-sm text-secondary`,
          children: (0, Q.jsx)(y, {
            id: `restricted.aeon.pluginSuggestions.notificationFailed.dot`,
            defaultMessage: `Setup finished, but the update to your dot could not be confirmed`,
            description: `Plugin setup succeeded but delivering the hidden continuation to dot failed or is uncertain. Keep the singular term dot untranslated.`,
          }),
        })),
      (t[23] = r.plugins),
      (t[24] = S));
  let C;
  return (
    t[25] !== g || t[26] !== S || t[27] !== v || t[28] !== b || t[29] !== x
      ? ((C = (0, Q.jsxs)(`div`, {
          ref: v,
          className: `mt-1 flex min-w-0 flex-col items-start gap-1`,
          style: g,
          children: [b, x, S],
        })),
        (t[25] = g),
        (t[26] = S),
        (t[27] = v),
        (t[28] = b),
        (t[29] = x),
        (t[30] = C))
      : (C = t[30]),
    C
  );
}
var gt, _t, Q;
function vt() {
  return (vt = e(() => {
    ((gt = he()),
      ae(),
      F(),
      (_t = ne()),
      b(),
      R(),
      k(),
      x(),
      Fe(),
      ee(),
      ze(),
      pt(),
      dt(),
      Ue(),
      (Q = P()));
  }))();
}
function yt(e) {
  let t = (0, xt.c)(14);
  if (e.widget.connectorAuth != null) {
    let n;
    return (
      t[0] === e
        ? (n = t[1])
        : ((n = (0, $.jsx)(at, { ...e, widget: e.widget })),
          (t[0] = e),
          (t[1] = n)),
      n
    );
  }
  if (e.widget.setupSuggestion != null) {
    let n;
    return (
      t[2] !== e.accountId ||
      t[3] !== e.conversationId ||
      t[4] !== e.widget.setupSuggestion.action
        ? ((n = (0, $.jsx)(Ct, {
            accountId: e.accountId,
            conversationId: e.conversationId,
            action: e.widget.setupSuggestion.action,
          })),
          (t[2] = e.accountId),
          (t[3] = e.conversationId),
          (t[4] = e.widget.setupSuggestion.action),
          (t[5] = n))
        : (n = t[5]),
      n
    );
  }
  if (e.widget.pluginSuggestions != null) {
    let n;
    return (
      t[6] !== e.accountId ||
      t[7] !== e.conversationId ||
      t[8] !== e.hostId ||
      t[9] !== e.widget.id ||
      t[10] !== e.widget.pluginSuggestions
        ? ((n = (0, $.jsx)(mt, {
            accountId: e.accountId,
            conversationId: e.conversationId,
            hostId: e.hostId,
            widgetId: e.widget.id,
            suggestions: e.widget.pluginSuggestions,
          })),
          (t[6] = e.accountId),
          (t[7] = e.conversationId),
          (t[8] = e.hostId),
          (t[9] = e.widget.id),
          (t[10] = e.widget.pluginSuggestions),
          (t[11] = n))
        : (n = t[11]),
      n
    );
  }
  let n;
  return (
    t[12] === e
      ? (n = t[13])
      : ((n = (0, $.jsx)(bt, { ...e, widget: e.widget })),
        (t[12] = e),
        (t[13] = n)),
    n
  );
}
function bt(e) {
  let t = (0, xt.c)(39),
    { accountId: n, conversationId: r, hostId: i, widget: a } = e,
    { item: o, originalMessageId: s, productSku: c } = a,
    l = fe(d),
    u = (0, St.useRef)(null),
    f;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = { once: !0 }), (t[0] = f))
    : (f = t[0]);
  let p = ce(u, f),
    [m] = (0, St.useState)(ue),
    h;
  t[1] === o.metadata
    ? (h = t[2])
    : ((h = be(o.metadata, o.metadata.resolved_pineapple_uri)),
      (t[1] = o.metadata),
      (t[2] = h));
  let g = h,
    _ = g?.connectorId ?? null,
    v = g?.targetId ?? null,
    b;
  t[3] !== n ||
  t[4] !== i ||
  t[5] !== o.metadata.html_asset_pointer ||
  t[6] !== o.metadata.resolved_pineapple_uri ||
  t[7] !== m ||
  t[8] !== c ||
  t[9] !== _ ||
  t[10] !== v
    ? ((b = {
        mcpAppId: m,
        hostId: i,
        accountId: n,
        connectorId: _,
        targetId: v,
        appUri: o.metadata.resolved_pineapple_uri,
        template: o.metadata.html_asset_pointer,
        productSku: c,
      }),
      (t[3] = n),
      (t[4] = i),
      (t[5] = o.metadata.html_asset_pointer),
      (t[6] = o.metadata.resolved_pineapple_uri),
      (t[7] = m),
      (t[8] = c),
      (t[9] = _),
      (t[10] = v),
      (t[11] = b))
    : (b = t[11]);
  let x;
  t[12] === p ? (x = t[13]) : ((x = { enabled: p }), (t[12] = p), (t[13] = x));
  let { data: S, isError: C } = M(Ne, b, x);
  if (!p || S == null) {
    let e = String(C),
      n;
    return (
      t[14] === e
        ? (n = t[15])
        : ((n = (0, $.jsx)(`div`, {
            ref: u,
            role: `status`,
            className: `text-size-chat-sm text-codex-description`,
            children: (0, $.jsx)(y, {
              id: `chatgptConversations.hostedWidget.status`,
              defaultMessage: `{failed, select, true {Could not open this app} other {Opening app…}}`,
              description: `Loading or failure status for an app embedded in a ChatGPT conversation`,
              values: { failed: e },
            }),
          })),
          (t[14] = e),
          (t[15] = n)),
      n
    );
  }
  let w = o.metadata.action_name ?? o.metadata.resource_name ?? `call_tool`,
    T;
  t[16] !== o.metadata.html_asset_pointer ||
  t[17] !== o.metadata.resolved_pineapple_uri ||
  t[18] !== o.metadata.view_params ||
  t[19] !== o.toolInput ||
  t[20] !== w
    ? ((T = {
        appUri: o.metadata.resolved_pineapple_uri,
        chatGptThreadId: null,
        template: o.metadata.html_asset_pointer,
        toolName: w,
        toolInput: o.toolInput,
        viewParams: o.metadata.view_params,
      }),
      (t[16] = o.metadata.html_asset_pointer),
      (t[17] = o.metadata.resolved_pineapple_uri),
      (t[18] = o.metadata.view_params),
      (t[19] = o.toolInput),
      (t[20] = w),
      (t[21] = T))
    : (T = t[21]);
  let E = o.toolResult,
    D;
  t[22] !== n ||
  t[23] !== r ||
  t[24] !== o.metadata ||
  t[25] !== s ||
  t[26] !== c ||
  t[27] !== l
    ? ((D = Ee({
        scope: l,
        accountId: n,
        appUri: o.metadata.resolved_pineapple_uri,
        chatGptConversationId: null,
        threadId: r,
        messageId: s,
        originMetadata: o.metadata,
        productSku: c,
      })),
      (t[22] = n),
      (t[23] = r),
      (t[24] = o.metadata),
      (t[25] = s),
      (t[26] = c),
      (t[27] = l),
      (t[28] = D))
    : (D = t[28]);
  let O;
  t[29] !== o.toolResult || t[30] !== D || t[31] !== T || t[32] !== S
    ? ((O = { ...S, request: T, toolResult: E, mcpAppHostAdapter: D }),
      (t[29] = o.toolResult),
      (t[30] = D),
      (t[31] = T),
      (t[32] = S),
      (t[33] = O))
    : (O = t[33]);
  let k = O,
    A;
  return (
    t[34] !== r || t[35] !== i || t[36] !== m || t[37] !== k
      ? ((A = (0, $.jsx)(Me, {
          conversationId: r,
          hostId: i,
          lifetime: `component`,
          mcpAppId: m,
          result: k,
        })),
        (t[34] = r),
        (t[35] = i),
        (t[36] = m),
        (t[37] = k),
        (t[38] = A))
      : (A = t[38]),
    A
  );
}
var xt, St, $, Ct;
function wt() {
  return (wt = e(() => {
    ((xt = he()),
      r(),
      F(),
      z(),
      (St = ne()),
      b(),
      je(),
      Re(),
      Pe(),
      xe(),
      ye(),
      h(),
      ct(),
      vt(),
      ($ = P()),
      a(),
      (Ct = E(
        async () =>
          (
            await C(
              async () => {
                let { MessagingSetupSuggestion: e } = await import(
                  `./setup-507adf00defa.js`
                );
                return { MessagingSetupSuggestion: e };
              },
              __vite__mapDeps([
                0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17,
                18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33,
                34,
              ]),
              import.meta.url,
            )
          ).MessagingSetupSuggestion,
      )));
  }))();
}
wt();
export { yt as OrbitMessageWidgetContent };
//# sourceMappingURL=message-widget-3a09de5cf3d5.js.map
