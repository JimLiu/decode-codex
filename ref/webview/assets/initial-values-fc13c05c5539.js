import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  CEt as t,
  EZt as n,
  JXt as r,
  cft as i,
  kZt as a,
  oft as o,
  vYt as s,
  xEt as c,
} from "./app-shared-122c56612a72.js";
import {
  Hkt as l,
  Ubn as u,
  Vdn as d,
  Vkt as f,
  kCn as p,
  zdn as m,
} from "./app-initial-69cd8dbddec5.js";
async function h(e) {
  await Promise.all([e.query.fetch(o), e.query.fetch(p)]);
  let { selection: t } = m(e.get, void 0);
  return {
    model: t.slug,
    reasoningEffort: t.thinkingEffort,
    serviceTier: n(e.get(f) ?? null) ?? `standard`,
    approvalPolicy: null,
    enabledReasoningEfforts: c(e.get, r.enabledReasoningEfforts),
    cloudBrowserUse: null,
    localBrowserUse: null,
    sandboxMode: null,
    networkAccess: null,
    webSearch: null,
  };
}
function g() {
  return (g = e(() => {
    (s(), a(), u(), i(), d(), l(), t());
  }))();
}
g();
export { h as readInitialWorkPreferences };
//# sourceMappingURL=initial-values-fc13c05c5539.js.map
