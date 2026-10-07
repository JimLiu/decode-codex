import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $k as t,
  AMt as n,
  Bdn as r,
  COt as i,
  Dqt as a,
  EMt as o,
  EOt as s,
  GJt as c,
  Gdn as l,
  Gjt as u,
  Hdn as d,
  Iwt as f,
  KJt as p,
  KNt as m,
  Nwt as h,
  P7t as ee,
  Pwt as te,
  QJt as g,
  Rdn as _,
  SOt as v,
  Sdn as y,
  TOt as ne,
  Tdn as re,
  UJt as b,
  WJt as ie,
  Wjt as ae,
  ZJt as oe,
  _Yt as x,
  cdn as S,
  dTt as C,
  dwt as w,
  eA as se,
  f7t as ce,
  gYt as le,
  jMt as ue,
  jOt as T,
  jTt as E,
  jwt as D,
  kOt as de,
  kwt as O,
  ldn as k,
  m7t as A,
  sfn as fe,
  udn as pe,
  yTt as me,
} from "./app-shared-122c56612a72.js";
function j(e) {
  let t = [];
  for (let [n, r] of Object.entries(e?.browserUse?.origins ?? {})) {
    let e = h(n);
    e != null &&
      r != null &&
      Object.values(r).some((e) => e != null) &&
      t.push({ pattern: e.canonicalPattern, policy: r });
  }
  return t;
}
function M(e) {
  let t = e?.network;
  return (
    t?.domains == null
      ? [
          ...(t?.allowedDomains ?? []).map((e) => [e, `allow`]),
          ...(t?.deniedDomains ?? []).map((e) => [e, `deny`]),
        ]
      : Object.entries(t.domains).flatMap(([e, t]) =>
          t == null ? [] : [[e, t]],
        )
  ).flatMap(([e, t]) => {
    let n = te(e);
    return n == null || n.canonicalPattern.length === 0
      ? []
      : [{ decision: t, pattern: n }];
  });
}
function N(e) {
  if (e == null) return !1;
  let t = e.browserUse,
    n = e.featureRequirements,
    r = e.network;
  return (
    e.allowBrowserAndComputerUse != null ||
    n?.in_app_browser != null ||
    n?.browser_use != null ||
    n?.browser_use_external != null ||
    n?.browser_use_full_cdp_access != null ||
    t?.allowHistoryAccess != null ||
    t?.disableAutoReview != null ||
    t?.allowGlobalPersistentApproval != null ||
    (t?.defaultOriginPolicy != null &&
      Object.values(t.defaultOriginPolicy).some((e) => e != null)) ||
    j(e).length > 0 ||
    r?.enabled === !1 ||
    r?.managedAllowedDomainsOnly === !0 ||
    M(e).some(({ decision: e }) => e === `deny`)
  );
}
function P(e, t) {
  if ((t !== `history` && e?.network?.enabled === !1) || !B(e)) return !1;
  let n = e?.browserUse,
    r = n?.defaultOriginPolicy;
  switch (t) {
    case `origin`:
      return (
        e?.network?.managedAllowedDomainsOnly !== !0 && r?.access !== `deny`
      );
    case `history`:
      return n?.allowHistoryAccess !== !1;
    case `upload`:
      return r?.uploads !== `deny`;
    case `download`:
      return r?.downloads !== `deny`;
    case `fullCdp`:
      return (
        e?.featureRequirements?.browser_use_full_cdp_access !== !1 &&
        r?.fullCdpAccess !== `deny`
      );
    case `autoReview`:
      return n?.disableAutoReview !== !0 && r?.autoReview !== `deny`;
    case `persistentApproval`:
      return r?.persistentApproval !== !1;
  }
}
function F(e) {
  return B(e) && e?.browserUse?.allowGlobalPersistentApproval !== !1;
}
function I(e, t) {
  if (e?.allowBrowserAndComputerUse === !1) return !1;
  let n = e?.featureRequirements;
  switch (t) {
    case `iab`:
      return n?.in_app_browser !== !1 && n?.browser_use !== !1;
    case `extension`:
      return n?.browser_use_external !== !1;
    case `cdp`:
    case void 0:
      return n?.browser_use !== !1;
  }
}
function L(e, t, n) {
  if (
    !B(e) ||
    (n === `fullCdp` &&
      e?.featureRequirements?.browser_use_full_cdp_access === !1) ||
    (n === `autoReview` && e?.browserUse?.disableAutoReview === !0)
  )
    return !1;
  let r = D(t);
  return r == null || !he(e, r) || !V(e, r, `access`)
    ? !1
    : n === `origin` || V(e, r, H[n]);
}
function R(e, t) {
  let n = h(e.pattern),
    r = D(t);
  return n != null && r != null && O(n, r);
}
function z(e, t) {
  let n = D(t);
  return n != null && f(e.pattern, n.hostname);
}
function B(e) {
  return (
    e?.allowBrowserAndComputerUse !== !1 &&
    (e?.featureRequirements?.browser_use !== !1 ||
      e?.featureRequirements?.browser_use_external !== !1)
  );
}
function he(e, t) {
  if (e?.network?.enabled === !1) return !1;
  let n = !1;
  for (let r of M(e))
    if (f(r.pattern, t.hostname)) {
      if (r.decision === `deny`) return !1;
      n = !0;
    }
  return e?.network?.managedAllowedDomainsOnly !== !0 || n;
}
function V(e, t, n) {
  let r = j(e),
    i = new Map();
  for (let e of r) i.set(e.pattern, (i.get(e.pattern) ?? 0) + 1);
  let a = !1;
  for (let e of r) {
    let r = h(e.pattern);
    if (r == null || !O(r, t)) continue;
    let o = e.policy[n];
    if (o === `deny` || o === !1) return !1;
    (o === `allow` || o === !0) && i.get(e.pattern) === 1 && (a = !0);
  }
  if (a) return !0;
  let o = e?.browserUse?.defaultOriginPolicy?.[n];
  return o !== `deny` && o !== !1;
}
var H;
function U() {
  return (U = e(() => {
    (w(),
      (H = {
        download: `downloads`,
        upload: `uploads`,
        fullCdp: `fullCdpAccess`,
        autoReview: `autoReview`,
        persistentApproval: `persistentApproval`,
      }));
  }))();
}
function ge(e) {
  let t = e?.default_permissions,
    n = r(d(), l()).safeParse(e?.permissions);
  if (typeof t != `string` || !n.success) return null;
  let i = W.safeParse(n.data[t.trim()]);
  if (!i.success) return null;
  let { network: a } = i.data;
  return {
    enabled: a.enabled ?? null,
    allowedDomains: [],
    deniedDomains:
      a.domains == null
        ? a.denied_domains
        : Object.entries(a.domains).flatMap(([e, t]) =>
            t === `deny` ? [e] : [],
          ),
    hardDenyAllowlistMisses: !1,
  };
}
function _e(e, t) {
  switch (t) {
    case `origin`:
      return e?.access;
    case `download`:
      return e?.downloads;
    case `upload`:
      return e?.uploads;
    case `fullCdp`:
      return e?.full_cdp_access;
  }
}
function ve(e) {
  switch (e.capability) {
    case `history`:
      return {
        keyPath: `browser_use.allow_history_access`,
        value: e.enabled,
        mergeStrategy: `upsert`,
      };
    case `origin`:
    case `download`:
    case `upload`:
    case `fullCdp`:
      return {
        keyPath: `browser_use.default_origin_policy.${{ origin: `access`, download: `downloads`, upload: `uploads`, fullCdp: `full_cdp_access` }[e.capability]}`,
        value: e.enabled ? `allow` : `deny`,
        mergeStrategy: `upsert`,
      };
  }
}
function ye(e, t) {
  let n = h(t.origin);
  if (n == null) throw Error(`Invalid Browser Use origin pattern`);
  let r = Object.keys(e?.origins ?? {}).filter(
      (e) => h(e)?.canonicalKey === n.canonicalKey,
    ),
    i = r[0] ?? n.canonicalPattern,
    a = `browser_use.origins.${JSON.stringify(i)}`;
  if (t.policy == null)
    return (r.length > 0 ? r : [i]).map((e) => ({
      keyPath: `browser_use.origins.${JSON.stringify(e)}`,
      value: null,
      mergeStrategy: `replace`,
    }));
  if (r.length > 1) {
    let n = {
      access: null,
      downloads: null,
      uploads: null,
      full_cdp_access: null,
    };
    for (let t of [`access`, `downloads`, `uploads`, `full_cdp_access`])
      n[t] = r.map((n) => e?.origins?.[n]?.[t]).includes(`deny`)
        ? `deny`
        : (e?.default_origin_policy?.[t] ?? null);
    return [
      { keyPath: a, value: { ...n, ...t.policy }, mergeStrategy: `replace` },
      ...r.slice(1).map((e) => ({
        keyPath: `browser_use.origins.${JSON.stringify(e)}`,
        value: null,
        mergeStrategy: `replace`,
      })),
    ];
  }
  return Object.entries(t.policy).map(([e, t]) => ({
    keyPath: `${a}.${e}`,
    value: t,
    mergeStrategy: t == null ? `replace` : `upsert`,
  }));
}
var W;
function G() {
  return (G = e(() => {
    (w(),
      pe(),
      (W = _({
        network: _({
          enabled: re().nullish().catch(null),
          domains: r(d(), l()).nullish().catch(null),
          denied_domains: y(d()).catch([]),
        }),
      })));
  }))();
}
function K() {
  return (K = e(() => {
    (U(), G());
  }))();
}
async function be(e, t, n, r) {
  if (n?.configReadSucceeded !== !0 || !Object.hasOwn(n.config, `browser_use`))
    throw Error(`Browser Use user configuration is not supported`);
  (await b(e, t).sendRequest(`config/batchWrite`, {
    edits: [ve(r)],
    filePath: n.configWriteTarget?.filePath ?? null,
    expectedVersion: null,
  }),
    await e.query.invalidate(E, t));
}
function xe() {
  let e = (0, Y.c)(2),
    t = T(),
    n;
  return (
    e[0] === t
      ? (n = e[1])
      : ((n = {
          mutationFn: Se,
          onSettled: async () => {
            await t(X);
          },
        }),
        (e[0] = t),
        (e[1] = n)),
    g(n)
  );
}
function Se(e) {
  let n = t.browserUsePermissions;
  if (n == null) throw Error(`Browser Use permissions are not supported`);
  return n.updateWebMcpEnabled(e);
}
function Ce(e) {
  let t = (0, Y.c)(9),
    { hostId: n } = e,
    r = A(c),
    i = T(),
    a;
  t[0] !== n || t[1] !== i || t[2] !== r
    ? ((a = async () => {
        await Promise.all([i(X), b(r, n).clearPrewarmedThreads()]);
      }),
      (t[0] = n),
      (t[1] = i),
      (t[2] = r),
      (t[3] = a))
    : (a = t[3]);
  let o;
  t[4] === i
    ? (o = t[5])
    : ((o = (e) => {
        (k.error(`Failed to update Browser Use full CDP access`, {
          safe: {},
          sensitive: { error: String(e) },
        }),
          i(X));
      }),
      (t[4] = i),
      (t[5] = o));
  let s;
  return (
    t[6] !== a || t[7] !== o
      ? ((s = { mutationFn: we, onSuccess: a, onError: o }),
        (t[6] = a),
        (t[7] = o),
        (t[8] = s))
      : (s = t[8]),
    g(s)
  );
}
function we(e) {
  return v(`browser-use-full-cdp-access-enabled-write`, {
    params: { enabled: e },
  });
}
function Te() {
  let e = (0, Y.c)(1),
    t;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = { mutationFn: q }), (e[0] = t))
      : (t = e[0]),
    g(t)
  );
}
async function q(e) {
  try {
    return await v(`browser-browsing-data-clear`, { params: { dataTypes: e } });
  } catch (e) {
    throw (
      k.error(`Failed to clear browser browsing data`, {
        safe: { error: String(e) },
        sensitive: {},
      }),
      e
    );
  }
}
function Ee(e) {
  let r = (0, Y.c)(12),
    i = e === void 0 ? a : e,
    s = A(c),
    l = x(),
    u = T(),
    d;
  r[0] !== i || r[1] !== l || r[2] !== s
    ? ((d = async (e) => {
        let { updates: r, configUpdate: a } = e,
          c = t.browserUsePermissions;
        if (c == null)
          throw Error(`Browser Use site permissions are not supported`);
        let u = l.getQueryData([...C, i]);
        if (a != null) {
          if (
            u?.readSucceeded !== !0 ||
            !Object.hasOwn(u.response.config, `browser_use`)
          )
            throw Error(`Browser Use user configuration is unavailable`);
          let e = ye(u.response.config.browser_use, a);
          if (e.length > 0) {
            let t = o(u.response.layers),
              a = t == null ? null : n(t.name),
              l = t?.config,
              d =
                typeof l == `object` && l && !Array.isArray(l)
                  ? l.browser_use
                  : null,
              f =
                typeof d == `object` && d && !Array.isArray(d)
                  ? (d.origins ?? null)
                  : null,
              p =
                t == null
                  ? (u.response.config.browser_use?.origins ?? null)
                  : f,
              m = b(s, i),
              h = await m.sendRequest(`config/batchWrite`, {
                edits: e,
                filePath: a,
                expectedVersion: null,
              });
            try {
              return await c.updateOriginRules(r);
            } catch (e) {
              let t = e;
              try {
                await m.sendRequest(`config/batchWrite`, {
                  edits: [
                    {
                      keyPath: `browser_use.origins`,
                      value: p,
                      mergeStrategy: `replace`,
                    },
                  ],
                  filePath: a,
                  expectedVersion: h.version,
                });
              } catch (e) {
                throw AggregateError(
                  [t, e],
                  `Failed to restore Browser Use site permissions`,
                );
              }
              throw t;
            }
          }
        }
        return c.updateOriginRules(r);
      }),
      (r[0] = i),
      (r[1] = l),
      (r[2] = s),
      (r[3] = d))
    : (d = r[3]);
  let f;
  r[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = { id: `browser-use-origin-rules` }), (r[4] = f))
    : (f = r[4]);
  let p;
  r[5] !== i || r[6] !== u || r[7] !== l
    ? ((p = async (e, t, n) => {
        let { configUpdate: r } = n;
        if (r != null) {
          await Promise.all([
            u(X),
            l.invalidateQueries({ queryKey: [...C, i] }),
          ]);
          return;
        }
        await u(X);
      }),
      (r[5] = i),
      (r[6] = u),
      (r[7] = l),
      (r[8] = p))
    : (p = r[8]);
  let m;
  return (
    r[9] !== d || r[10] !== p
      ? ((m = { mutationFn: d, scope: f, onSettled: p, onError: De }),
        (r[9] = d),
        (r[10] = p),
        (r[11] = m))
      : (m = r[11]),
    g(m)
  );
}
function De(e) {
  k.error(`Failed to update browser-use origin rules`, {
    safe: {},
    sensitive: { error: String(e) },
  });
}
function Oe() {
  let e = (0, Y.c)(2),
    t = x(),
    n;
  return (
    e[0] === t
      ? (n = e[1])
      : ((n = {
          mutationFn: ke,
          onSuccess: async () => {
            await t.invalidateQueries({ queryKey: X });
          },
          onError: (e) => {
            (k.error(`Failed to update browser-use approval mode`, {
              safe: { error: String(e) },
              sensitive: {},
            }),
              t.invalidateQueries({ queryKey: X }));
          },
        }),
        (e[0] = t),
        (e[1] = n)),
    g(n)
  );
}
function ke(e) {
  return v(`browser-use-approval-mode-write`, { params: { approvalMode: e } });
}
function Ae() {
  let e = (0, Y.c)(2),
    t = x(),
    n;
  return (
    e[0] === t
      ? (n = e[1])
      : ((n = {
          mutationFn: je,
          onSuccess: async () => {
            await t.invalidateQueries({ queryKey: X });
          },
          onError: (e) => {
            (k.error(`Failed to update browser-use history approval mode`, {
              safe: { error: String(e) },
              sensitive: {},
            }),
              t.invalidateQueries({ queryKey: X }));
          },
        }),
        (e[0] = t),
        (e[1] = n)),
    g(n)
  );
}
function je(e) {
  return v(`browser-use-history-approval-mode-write`, {
    params: { approvalMode: e },
  });
}
function Me() {
  let e = (0, Y.c)(2),
    t = T(),
    n;
  return (
    e[0] === t
      ? (n = e[1])
      : ((n = {
          mutationFn: J,
          onSuccess: async () => {
            await t(X);
          },
          onError: (e) => {
            (k.error(`Failed to update IAB history approval mode`, {
              safe: {},
              sensitive: { error: String(e) },
            }),
              t(X));
          },
        }),
        (e[0] = t),
        (e[1] = n)),
    g(n)
  );
}
function J(e) {
  let n = t.browserUsePermissions;
  if (n == null) throw Error(`Browser Use permissions are not supported`);
  return n.updateIabHistoryApprovalMode(e);
}
function Ne() {
  let e = (0, Y.c)(2),
    t = x(),
    n;
  return (
    e[0] === t
      ? (n = e[1])
      : ((n = {
          mutationFn: Pe,
          onSuccess: async () => {
            await t.invalidateQueries({ queryKey: X });
          },
          onError: (e) => {
            (k.error(
              `Failed to update browser-use file transfer approval mode`,
              { safe: { error: String(e) }, sensitive: {} },
            ),
              t.invalidateQueries({ queryKey: X }));
          },
        }),
        (e[0] = t),
        (e[1] = n)),
    g(n)
  );
}
function Pe(e) {
  let { approvalMode: t, kind: n } = e;
  return v(`browser-use-file-transfer-approval-mode-write`, {
    params: { approvalMode: t, kind: n },
  });
}
var Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    ((Y = fe()),
      oe(),
      le(),
      ce(),
      K(),
      ue(),
      ie(),
      me(),
      de(),
      se(),
      p(),
      m(),
      S(),
      u(),
      s(),
      (X = i(`browser-use-origin-state-read`)),
      (Z = ne(c, `browser-use-origin-state-read`, {
        refetchOnMount: `always`,
        staleTime: ae.FIVE_SECONDS,
      })),
      (Q = ee(c, (e, { get: n }) => {
        if (t.browserUsePermissions == null) return `unsupported`;
        let { data: r, isPending: i, isError: a } = n(E, e);
        return i
          ? `loading`
          : a || r?.configReadSucceeded !== !0
            ? `error`
            : Object.hasOwn(r.config, `browser_use`)
              ? `supported`
              : `unsupported`;
      })));
  }))();
}
export {
  U as C,
  F as D,
  P as E,
  N as S,
  I as T,
  G as _,
  Te as a,
  M as b,
  Ne as c,
  Ee as d,
  xe as f,
  _e as g,
  ge as h,
  $ as i,
  Ce as l,
  K as m,
  Q as n,
  Oe as o,
  be as p,
  q as r,
  Ae as s,
  Z as t,
  Me as u,
  z as v,
  L as w,
  j as x,
  R as y,
};
//# sourceMappingURL=browser-use-origin-state-queries-fc6e12c3e80b.js.map
