import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { R1t as t, vYt as n } from "./app-shared-122c56612a72.js";
function r() {
  return {
    hostId: `remote-ssh-codex-managed:${crypto.randomUUID()}`,
    displayName: ``,
    targetKind: `hostname`,
    sshHost: ``,
    sshPort: ``,
    authMode: `none`,
    identity: ``,
  };
}
function i(e) {
  return {
    hostId: e.hostId,
    displayName: e.displayName,
    targetKind: e.sshAlias?.trim() ? `alias` : `hostname`,
    sshHost: e.sshAlias?.trim() || e.sshHost,
    sshPort: e.sshPort == null ? `` : String(e.sshPort),
    authMode: e.identity == null ? `none` : `identity`,
    identity: e.identity ?? ``,
  };
}
function a(e, n) {
  let r = e.displayName.trim(),
    i = e.sshHost.trim(),
    a = e.targetKind === `alias` ? i : null;
  if (a != null)
    return {
      hostId: t(a),
      connectionAnalyticsId: n?.connectionAnalyticsId,
      displayName: r,
      source: `discovered`,
      alias: a,
      hostname: null,
      sshPort: null,
      identity: null,
    };
  let o = e.hostId;
  return (
    n?.source === `codex-managed`
      ? (o = n.hostId)
      : o.startsWith(`remote-ssh-codex-managed:`) ||
        (o = `remote-ssh-codex-managed:${crypto.randomUUID()}`),
    {
      hostId: o,
      connectionAnalyticsId: n?.connectionAnalyticsId,
      displayName: r,
      source: `codex-managed`,
      alias: null,
      hostname: i,
      sshPort: s(e.sshPort),
      identity: e.authMode === `identity` ? e.identity.trim() : null,
    }
  );
}
function o({ draft: e, editingHostId: t, existingConnections: n }) {
  let r = [],
    i = e.displayName.trim();
  (i.length === 0 && r.push(`displayNameRequired`),
    e.sshHost.trim().length === 0 && r.push(`sshHostRequired`));
  let a = e.sshPort.trim();
  if (a.length > 0) {
    if (!/^\d+$/.test(a)) r.push(`sshPortInteger`);
    else {
      let e = Number(a);
      (!Number.isSafeInteger(e) || e < 1 || e > 65535) &&
        r.push(`sshPortRange`);
    }
  }
  return (
    e.authMode === `identity` &&
      e.identity.trim().length === 0 &&
      r.push(`identityRequired`),
    n.some((e) =>
      t != null && e.hostId === t ? !1 : e.displayName.trim() === i,
    ) && r.push(`duplicateDisplayName`),
    r
  );
}
function s(e) {
  let t = e.trim();
  if (t.length === 0 || !/^\d+$/.test(t)) return null;
  let n = Number(t);
  return Number.isSafeInteger(n) ? n : null;
}
function c() {
  return (c = e(() => {
    n();
  }))();
}
export { i as a, a as i, o as n, c as r, r as t };
//# sourceMappingURL=remote-connection-editor-draft-b47fb251f601.js.map
