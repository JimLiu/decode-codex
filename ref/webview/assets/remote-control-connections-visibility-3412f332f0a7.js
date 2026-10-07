import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { XNt as t, ZNt as n, sfn as r } from "./app-shared-122c56612a72.js";
import { iin as i, tin as a } from "./app-initial-69cd8dbddec5.js";
function o() {
  let e = (0, l.c)(3),
    [t] = n(`remote_control_connections_state`),
    r = i(),
    a;
  return (
    e[0] !== t || e[1] !== r
      ? ((a = s({ remoteControlConnectionsState: t, slingshotEnabled: r })),
        (e[0] = t),
        (e[1] = r),
        (e[2] = a))
      : (a = e[2]),
    a
  );
}
function s({ remoteControlConnectionsState: e, slingshotEnabled: t }) {
  return t && (e?.available ?? !0) && e?.accessRequired !== !0;
}
function c({
  selectedConnectionsTab: e,
  showControlOtherDevices: t,
  showControlThisMacTab: n,
  showRemoteControlConnectionsSection: r,
  showRemoteSshConnections: i,
  showTabbedSshPage: a,
  isWslConnectionsLoading: o,
  showWslConnections: s,
}) {
  return e === `wsl` && o
    ? `wsl`
    : r
      ? e === `control-this-mac` && !n
        ? t
          ? `access-other-devices`
          : `ssh`
        : e === `access-other-devices` && !t
          ? n
            ? `control-this-mac`
            : `ssh`
          : e === `ssh` && !a
            ? t
              ? `access-other-devices`
              : `control-this-mac`
            : e === `wsl` && !s
              ? `ssh`
              : e
      : e === `wsl` && s
        ? `wsl`
        : i
          ? `ssh`
          : `access-other-devices`;
}
var l;
function u() {
  return (u = e(() => {
    ((l = r()), t(), a());
  }))();
}
export { o as i, u as n, s as r, c as t };
//# sourceMappingURL=remote-control-connections-visibility-3412f332f0a7.js.map
