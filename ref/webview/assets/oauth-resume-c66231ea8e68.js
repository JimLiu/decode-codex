import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hdn as t,
  Ndn as n,
  Rdn as r,
  udn as i,
} from "./app-shared-122c56612a72.js";
function a(e) {
  return s.safeParse(e).data ?? null;
}
var o, s;
function c() {
  return (c = e(() => {
    (i(),
      (o = `connector_246af0940da3457da0e751171dc1ce60`),
      (s = r({
        orbitContactSetup: n(!0).optional(),
        orbitTeamsSetup: r({
          accountId: t(),
          userId: t(),
          threadId: t(),
          linkId: t().optional(),
          displayName: t().optional(),
          originalDisplayName: t().optional(),
        }),
      })));
  }))();
}
export { a as n, c as r, o as t };
//# sourceMappingURL=oauth-resume-c66231ea8e68.js.map
