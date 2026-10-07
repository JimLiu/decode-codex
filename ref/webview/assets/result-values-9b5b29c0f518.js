import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $k as t,
  FTt as n,
  GJt as r,
  Gjt as i,
  ITt as a,
  KJt as o,
  Nin as s,
  Oin as c,
  Wjt as l,
  _7t as u,
  eA as d,
  eln as f,
  f7t as p,
  ikt as m,
  k7t as h,
  mkt as g,
  qKt as _,
  sfn as v,
  y7t as y,
} from "./app-shared-122c56612a72.js";
import { B0t as b, q0t as x } from "./app-initial-69cd8dbddec5.js";
var S;
function C() {
  return (C = e(() => {
    (p(),
      d(),
      o(),
      n(),
      i(),
      (S = h(r, (e) => {
        let n = t?.environmentConfigs;
        return {
          queryKey: [
            `environment-outbound-identity`,
            e?.accountId,
            e?.userId,
            e?.configId,
          ],
          enabled: n != null && e != null,
          staleTime: l.FIVE_SECONDS,
          refetchOnMount: `always`,
          retry: a,
          queryFn: async () => {
            try {
              var t = _();
              if (n == null || e == null)
                throw Error(`Outbound identity is unavailable`);
              let r = t.u(
                await n.listOutboundIdentityConnections({
                  accountId: e.accountId,
                  userId: e.userId,
                  configId: e.configId,
                }),
              );
              if (
                !r.ok &&
                (r.error === `unavailable` ||
                  (r.error === `http` &&
                    r.status != null &&
                    (r.status === 408 ||
                      r.status === 425 ||
                      r.status === 429 ||
                      (r.status >= 500 && r.status < 600))))
              )
                throw Error(`Outbound identity is unavailable`);
              return r.ok
                ? { ok: !0, data: r.data }
                : { ok: !1, error: r.error, status: r.status };
            } catch (e) {
              t.e = e;
            } finally {
              t.d();
            }
          },
        };
      })));
  }))();
}
function w(e) {
  let t = (0, k.c)(2),
    { script: n } = e,
    r;
  return (
    t[0] === n
      ? (r = t[1])
      : ((r = n?.trim()
          ? (0, A.jsx)(s, {
              id: `environmentSetup.result.script.configured`,
              defaultMessage: `Configured`,
              description: `Summary indicating that an environment install script or start skill contains non-whitespace content; this does not indicate review or validation`,
            })
          : (0, A.jsx)(s, {
              id: `restricted.environmentSetup.result.script.empty`,
              defaultMessage: `Not set`,
              description: `Summary for an empty environment install script or start skill`,
            })),
        (t[0] = n),
        (t[1] = r)),
    r
  );
}
function T(e) {
  let t = (0, k.c)(8),
    { policy: n } = e;
  if (n.type === `disabled`) {
    let e;
    return (
      t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, A.jsx)(s, {
            id: `restricted.environmentSetup.result.network.disabled`,
            defaultMessage: `Disabled`,
            description: `Value shown when networking is disabled for an environment setup result`,
          })),
          (t[0] = e))
        : (e = t[0]),
      e
    );
  }
  if (n.type === `unrestricted`) {
    let e;
    return (
      t[1] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, A.jsx)(s, {
            id: `restricted.environmentSetup.result.network.unrestricted`,
            defaultMessage: `Unrestricted`,
            description: `Summary for an environment that allows unrestricted network access`,
          })),
          (t[1] = e))
        : (e = t[1]),
      e
    );
  }
  let r;
  t[2] === n.egress_rules
    ? (r = t[3])
    : ((r = new Set(n.egress_rules.map(E))),
      (t[2] = n.egress_rules),
      (t[3] = r));
  let i = r.size;
  if (n.presets?.includes(`package_managers`)) {
    let e;
    return (
      t[4] === i
        ? (e = t[5])
        : ((e =
            i > 0
              ? (0, A.jsx)(s, {
                  id: `restricted.environmentSetup.result.network.packageManagersWithDomains`,
                  defaultMessage: `Package managers + {count, plural, one {# allowed domain} other {# allowed domains}}`,
                  description: `Network summary for the package-manager preset plus separately allowed domains; the count excludes domains supplied by the preset`,
                  values: { count: i },
                })
              : (0, A.jsx)(s, {
                  id: `restricted.environmentSetup.result.network.packageManagers`,
                  defaultMessage: `Package managers`,
                  description: `Network summary when only the package-manager preset is allowed`,
                })),
          (t[4] = i),
          (t[5] = e)),
      e
    );
  }
  let a;
  return (
    t[6] === i
      ? (a = t[7])
      : ((a = (0, A.jsx)(s, {
          id: `restricted.environmentSetup.result.network.domains`,
          defaultMessage: `{count, plural, one {# allowed domain} other {# allowed domains}}`,
          description: `Number of explicitly allowed domains in a restricted environment network policy without presets`,
          values: { count: i },
        })),
        (t[6] = i),
        (t[7] = a)),
    a
  );
}
function E(e) {
  let { host: t } = e;
  return t;
}
function D(e) {
  let t = (0, k.c)(8),
    { detail: n } = e,
    r = n !== void 0 && n,
    { data: i } = x(),
    a = y(m),
    o;
  t[0] !== i?.id || t[1] !== i?.name || t[2] !== a
    ? ((o = i?.id === a ? i?.name?.trim() : void 0),
      (t[0] = i?.id),
      (t[1] = i?.name),
      (t[2] = a),
      (t[3] = o))
    : (o = t[3]);
  let c = o;
  if (r) {
    let e;
    return (
      t[4] === c
        ? (e = t[5])
        : ((e = c
            ? (0, A.jsx)(s, {
                id: `restricted.environmentSetup.access.organizationDescriptionNamed`,
                defaultMessage: `Everyone in {workspaceName} can access`,
                description: `Help text below the organization access option in environment onboarding. workspaceName is the authenticated workspace's display name; selecting the option lets its members use the environment`,
                values: { workspaceName: c },
              })
            : (0, A.jsx)(s, {
                id: `restricted.environmentSetup.access.organizationDescriptionFallback`,
                defaultMessage: `Everyone in this workspace can access`,
                description: `Help text below the organization access option in environment onboarding while the authenticated workspace name is unavailable; selecting the option lets workspace members use the environment`,
              })),
          (t[4] = c),
          (t[5] = e)),
      e
    );
  }
  let l;
  return (
    t[6] === c
      ? (l = t[7])
      : ((l = c
          ? (0, A.jsx)(s, {
              id: `restricted.environmentSetup.access.organizationName`,
              defaultMessage: `Everyone at {workspaceName}`,
              description: `Short visibility option in environment onboarding, settings, task summary, and result. workspaceName is the authenticated workspace's display name; the other option is private access`,
              values: { workspaceName: c },
            })
          : (0, A.jsx)(s, {
              id: `restricted.environmentSetup.access.organizationFallback`,
              defaultMessage: `Everyone in this workspace`,
              description: `Short visibility option in environment onboarding, settings, task summary, and result while the authenticated workspace name is unavailable; the other option is private access`,
            })),
        (t[6] = c),
        (t[7] = l)),
    l
  );
}
function O(e) {
  let t = (0, k.c)(5),
    { configuration: n, requirement: r } = e,
    { data: i } = u(S, n),
    a;
  t[0] !== r || t[1] !== i
    ? ((a = i?.ok
        ? i.data.items.find((e) => {
            let { connection_id: t } = e;
            return t === r.connection_id;
          })
        : void 0),
      (t[0] = r),
      (t[1] = i),
      (t[2] = a))
    : (a = t[2]);
  let o = a?.display_name ?? r.connection_id,
    s;
  return (
    t[3] === o
      ? (s = t[4])
      : ((s = (0, A.jsx)(A.Fragment, { children: o })), (t[3] = o), (t[4] = s)),
    s
  );
}
var k, A;
function j() {
  return (j = e(() => {
    ((k = v()), p(), c(), g(), b(), C(), (A = f()));
  }))();
}
export { j as a, w as i, D as n, S as o, O as r, C as s, T as t };
//# sourceMappingURL=result-values-9b5b29c0f518.js.map
