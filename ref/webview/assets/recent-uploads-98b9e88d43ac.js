import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Bvt as t,
  GJt as n,
  Gvt as r,
  KJt as i,
  f7t as a,
  ikt as o,
  k7t as s,
  lkt as c,
  mkt as l,
} from "./app-shared-122c56612a72.js";
function u(e, t) {
  return {
    id: e.file_id,
    imageReference: !0,
    mimeType: null,
    name: t,
    source: `library`,
  };
}
var d;
function f() {
  return (f = e(() => {
    (a(),
      l(),
      i(),
      r(),
      (d = s(n, (e, { get: n }) => {
        let r = n(o),
          i = n(c);
        return {
          enabled: r != null && i != null,
          queryKey: [`chatgpt-images`, `recent-uploads`, r, i, e],
          staleTime: 12e4,
          queryFn: ({ signal: n }) =>
            t.safeGet(`/my/recent/uploaded_images`, {
              additionalHeaders:
                r == null ? void 0 : { "ChatGPT-Account-ID": r },
              parameters: { query: { limit: 25, images_app_only: e } },
              signal: n,
            }),
        };
      })));
  }))();
}
export { f as n, d as r, u as t };
//# sourceMappingURL=recent-uploads-98b9e88d43ac.js.map
