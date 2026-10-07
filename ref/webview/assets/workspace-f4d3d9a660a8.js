import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Bjt as t,
  Dkt as n,
  Hdn as r,
  Jkt as i,
  Lkt as a,
  Pdn as o,
  Pkt as s,
  Qkt as c,
  Tdn as l,
  Ukt as u,
  Vjt as d,
  Xkt as f,
  jkt as p,
  kkt as m,
  udn as h,
} from "./app-shared-122c56612a72.js";
import {
  DE as g,
  EE as _,
  XE as v,
  YE as y,
} from "./app-initial-69cd8dbddec5.js";
import { a as ee, i as b } from "./logout-engine-7248d00ed7c0.js";
import { n as x, t as te } from "./session-e9f705bab8a2.js";
async function S(e, t, n, r) {
  if (a()) throw Error(`Workspace switch already in progress`);
  let i = w(e).find(
    (e) =>
      !e.isDeactivated &&
      (t === `personal` ? e.isPersonalWorkspace : e.workspaceAccountId === t),
  );
  if (i == null) throw Error(`Workspace unavailable`);
  await C(i, n, r);
}
async function C(e, t, r, i) {
  if ((i?.throwIfAborted(), a()))
    throw Error(`Workspace switch already in progress`);
  let o = r == null ? void 0 : V(r),
    s = n();
  try {
    let { willRedirect: n } = await T(e, F(t), o, void 0, i);
    n || (await I(o ?? V(), i));
  } finally {
    s();
  }
}
function w(e) {
  let t = e?.accounts ?? [],
    n = new Map(t.map((e) => [e.id, e])),
    r = [
      ...(e?.account_ordering ?? []).flatMap((e) => {
        let t = n.get(e);
        return t == null ? [] : [t];
      }),
      ...t.filter((t) => !(e?.account_ordering ?? []).includes(t.id)),
    ],
    i = new Set(),
    a = !1,
    o = [],
    s = [];
  for (let e of r) {
    if (i.has(e.id)) continue;
    i.add(e.id);
    let t = e.structure.toLowerCase() === `personal`;
    if (t && a) continue;
    let n = {
      ...B(e),
      isPersonalWorkspace: t,
      workspaceAccountId: e.id,
      workspaceImageUrl: e.profile_picture_url ?? null,
      workspaceName: e.name?.trim() || null,
    };
    t ? ((a = !0), o.push(n)) : s.push(n);
  }
  return [...s, ...o];
}
async function T(e, t, r, i, a) {
  a?.throwIfAborted();
  let o = n();
  try {
    if (e.canAccessWithSession === !1) {
      let n = O();
      A(e, t, !0);
      try {
        await re(e.ssoConnectionName ?? null, r ?? V(), a);
      } catch (e) {
        throw (k(n), e);
      }
      return { willRedirect: !0 };
    }
    let n = O();
    ne(e, t);
    try {
      await E(e);
    } catch (e) {
      throw (k(n), e);
    }
    return (
      A(e, t, !0, i),
      (n.workspace ?? `personal`) === (c(`_account`) ?? `personal`)
        ? { willRedirect: !1 }
        : (await I(r ?? V(), a), { willRedirect: !0 })
    );
  } finally {
    o();
  }
}
async function E(e) {
  let t = p()?.accessToken;
  u(t ?? ``)?.accountId !== e.workspaceAccountId &&
    (await b(), await D(e.workspaceAccountId));
}
async function D(e) {
  await i(async () => {
    let n = new URL(U, window.location.origin);
    (n.searchParams.set(`exchange_workspace_token`, `true`),
      n.searchParams.set(`workspace_id`, e),
      n.searchParams.set(`reason`, `setCurrentAccount`));
    let r = await fetch(n, {
        credentials: `include`,
        headers: { [Y]: t(), [W]: n.pathname, [G]: U },
      }),
      i = await r.json().catch(() => null),
      a = X.safeParse(i),
      o = a.success ? a.data.workspaceTokenExchangeError : void 0;
    if (o != null)
      throw new Q(
        o.code,
        o.message ?? `Your IP is not authorized to access this workspace.`,
        o.workspaceId,
      );
    let s = a.success ? a.data.accessToken : void 0;
    if (
      r.status !== 200 ||
      !a.success ||
      a.data.error != null ||
      a.data.workspaceTokenExchangeError != null ||
      s == null ||
      u(s)?.accountId !== e
    )
      throw Error(
        `Workspace token exchange did not return an access token for the requested workspace.`,
      );
    f(s);
  });
}
function O() {
  return {
    workspace: c(`_account`),
    residencyRegion: c(`_account_residency_region`),
    routingOverride: c(`_account_routing_override`),
    isFedrampCompliant: c(`_account_is_fedramp`),
  };
}
function k(e) {
  (M(e.workspace),
    R(`_account_residency_region`, e.residencyRegion),
    R(`_account_routing_override`, e.routingOverride),
    R(`_account_is_fedramp`, e.isFedrampCompliant));
}
function ne(e, t) {
  e.isPersonalWorkspace !== !0 && j(e, t);
}
function A(e, t, n, r) {
  (j(e, t),
    e.isPersonalWorkspace === !0
      ? (P(), n && M(K))
      : (M(e.workspaceAccountId),
        N(e.accountResidencyRegion ?? `no_constraint`, t)),
    z(`oai-downgrade-account-enabled`),
    e.isPersonalWorkspace && r != null
      ? L(`oai-dogfooding-account-type`, r, J)
      : z(`oai-dogfooding-account-type`));
}
function j(e, t) {
  if (
    (L(
      `_account_is_fedramp`,
      String(
        e.isPersonalWorkspace !== !0 && e.isFedrampCompliantWorkspace === !0,
      ),
    ),
    e.isPersonalWorkspace === !0)
  ) {
    P();
    return;
  }
  N(e.accountResidencyRegion ?? `no_constraint`, t);
}
function M(e) {
  if (e == null) {
    (z(`_account`), z(`_account_is_fedramp`));
    return;
  }
  (L(`_account`, e), e === `personal` && L(`_account_is_fedramp`, `false`));
}
function N(e, t) {
  if ((L(`_account_residency_region`, e), t == null)) {
    z(`_account_routing_override`);
    return;
  }
  L(`_account_routing_override`, t);
}
function P() {
  (z(`_account_residency_region`), z(`_account_routing_override`));
}
function F(e) {
  try {
    let t = e.getDynamicConfig(`762342243`)?.value?.override;
    return typeof t == `string` && t.trim().length > 0
      ? t.trim().toLowerCase()
      : null;
  } catch {
    return null;
  }
}
async function re(e, t = V(), r) {
  r?.throwIfAborted();
  let i = n();
  try {
    let n = new URL(t, window.location.origin);
    if (e != null) {
      let t = await x(n.toString(), { connection: e });
      if ((r?.throwIfAborted(), !t.ok))
        throw Error(`Failed to start workspace authentication`);
      window.location.assign(t.url);
      return;
    }
    let i = m(`login`);
    (i.searchParams.set(`next`, n.pathname + n.search + n.hash),
      window.location.assign(i.toString()));
  } catch (e) {
    throw (i(), e);
  }
}
async function I(e, t) {
  let r = n();
  try {
    (await _(() => {}),
      y(),
      t?.aborted ? window.location.reload() : window.location.assign(e));
  } catch (e) {
    throw (r(), e);
  }
}
function L(e, t, n = q) {
  let r = window.location.protocol === `https:` ? `; Secure` : ``;
  document.cookie =
    e +
    `=` +
    encodeURIComponent(t) +
    `; Max-Age=` +
    n +
    `; Path=/; SameSite=Lax` +
    r;
}
function R(e, t) {
  if (t == null) {
    z(e);
    return;
  }
  L(e, t);
}
function z(e) {
  document.cookie = e + `=; Max-Age=0; Path=/; SameSite=Lax`;
}
function B(e) {
  let t = Z.safeParse(e);
  return {
    accountResidencyRegion: t.success
      ? (t.data.account_residency_region ?? `no_constraint`)
      : `no_constraint`,
    canAccessWithSession: !t.success || t.data.can_access_with_session !== !1,
    isDeactivated: t.success && t.data.is_deactivated === !0,
    isFedrampCompliantWorkspace:
      t.success && t.data.is_fedramp_compliant_workspace === !0,
    ssoConnectionName: t.success ? (t.data.sso_connection_name ?? null) : null,
  };
}
function V(e) {
  let t = new URL(e ?? window.location.href, window.location.origin);
  return (
    t.searchParams.delete(`refresh_account`),
    t.searchParams.set(`account_switch`, `true`),
    t.toString()
  );
}
function H(e, t) {
  let n = w(e).find((e) => e.workspaceAccountId === t);
  n != null && M(n.isPersonalWorkspace ? K : n.workspaceAccountId);
}
var U, W, G, K, q, J, Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    (h(),
      s(),
      g(),
      ee(),
      d(),
      te(),
      v(),
      (U = `/api/auth/session`),
      (W = `X-OpenAI-Target-Path`),
      (G = `X-OpenAI-Target-Route`),
      (K = `personal`),
      (q = 7776e3),
      (J = 86400),
      (Y = `OAI-Device-Id`),
      (X = o({
        accessToken: r().min(1).optional(),
        error: r().nullish(),
        workspaceTokenExchangeError: o({
          code: r().optional(),
          message: r().optional(),
          workspaceId: r().optional(),
        }).nullish(),
      })),
      (Z = o({
        account_residency_region: r().optional(),
        can_access_with_session: l().optional(),
        is_deactivated: l().optional(),
        is_fedramp_compliant_workspace: l().optional(),
        sso_connection_name: r().nullable().optional(),
      })),
      (Q = class extends Error {
        code;
        workspaceId;
        constructor(e, t, n) {
          (super(t),
            (this.code = e),
            (this.workspaceId = n),
            (this.name = `WorkspaceTokenExchangeError`));
        }
      }));
  }))();
}
export {
  V as a,
  H as c,
  C as d,
  S as f,
  F as i,
  M as l,
  Q as n,
  I as o,
  w as r,
  $ as s,
  K as t,
  T as u,
};
//# sourceMappingURL=workspace-f4d3d9a660a8.js.map
