import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  APt as t,
  FW as n,
  Hdn as r,
  NPt as i,
  QW as a,
  Rdn as o,
  UPt as s,
  YPt as c,
  YW as l,
  qG as u,
  qdn as d,
  udn as f,
  wW as p,
} from "./app-shared-122c56612a72.js";
async function m({
  scope: e,
  accountId: t,
  userId: n,
  connectorId: r,
  location: i,
  navigate: a,
  handledKey: o,
  canResumeAttempt: s,
  intl: l,
  onInstall: d,
  onSetup: f,
  continueSetupAfterInstall: m,
}) {
  if (o.current === i.key) return;
  let _ = g.safeParse(i.state);
  if (
    !_.success ||
    (_.data.connectorSetup.addAccountAttemptId != null &&
      !s?.(_.data.connectorSetup.addAccountAttemptId)) ||
    f == null ||
    _.data.connectorSetup.addAccountAttemptId == null ||
    _.data.connectorSetup.installationKey != null ||
    _.data.connectorSetup.accountId !== t ||
    _.data.connectorSetup.userId !== n ||
    u(_.data.connectorSetup.connectorId) !== u(r)
  )
    return;
  let v = m ? { ..._.data.connectorSetup, installationKey: i.key } : void 0,
    y = () => {
      v != null && h({ scope: e, navigate: a, setup: v });
    };
  try {
    if (d != null && !d(m ? y : void 0, v, _.data.connectorSetup.options))
      return;
    ((o.current = i.key),
      a(i, { replace: !0, state: { ...i.state, connectorSetup: v } }),
      await f?.(
        _.data.connectorSetup.options,
        _.data.connectorSetup.addAccountAttemptId,
      ));
  } catch {
    e.get(c).danger(p(l), {
      errorAnalytics: {
        toastId: `pluginConnectorSetup.startPluginConnectorSetup`,
      },
    });
  }
}
function h({ scope: e, navigate: n, setup: r }) {
  let i = e.get(t),
    a = g.safeParse(i?.state);
  i != null &&
    a.success &&
    a.data.connectorSetup.installationKey === r.installationKey &&
    n(i, {
      replace: !0,
      state: {
        ...i.state,
        connectorSetup: {
          accountId: r.accountId,
          userId: r.userId,
          connectorId: r.connectorId,
          options: r.options,
        },
      },
    });
}
var g;
function _() {
  return (_ = e(() => {
    (f(),
      n(),
      a(),
      s(),
      i(),
      (g = o({
        connectorSetup: o({
          accountId: r().min(1),
          userId: r().min(1),
          connectorId: r().min(1),
          options: l.optional(),
          addAccountAttemptId: d().optional(),
          installationKey: r().min(1).optional(),
        }),
      }).loose()));
  }))();
}
export { _ as n, m as r, h as t };
//# sourceMappingURL=plugin-connector-setup-92e49586a5fc.js.map
