import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { fQ as t, pQ as n } from "./app-shared-122c56612a72.js";
import { grn as r, hrn as i, vrn as a } from "./app-initial-69cd8dbddec5.js";
async function o(e, n) {
  let r = await a({ applyEligibilityFilter: !0, accountId: e, signal: n });
  n.throwIfAborted();
  let o = r.map((e) => ({
    connectorId: e.id,
    label: e.name,
    isPublic: e.id === t,
    ...i(e),
  }));
  return {
    github:
      o.find(({ status: e }) => e === `connected`) ??
      o.find(({ status: e }) => e !== `disabled`) ??
      o[0],
    githubConnections: o,
  };
}
function s() {
  return (s = e(() => {
    (n(), r());
  }))();
}
s();
export { o as getDefenseFactoryGithubConnections };
//# sourceMappingURL=github-connections-94a3b59e5de3.js.map
