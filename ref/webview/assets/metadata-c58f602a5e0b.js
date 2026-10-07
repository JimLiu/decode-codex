import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  GJt as n,
  KJt as r,
  Lun as i,
  P7t as a,
  f7t as o,
  oun as s,
} from "./app-shared-122c56612a72.js";
import {
  D5t as c,
  G5t as l,
  R5t as u,
  W5t as d,
  z5t as f,
} from "./app-initial-69cd8dbddec5.js";
var p, m, h, g, _;
function v() {
  return (v = e(() => {
    ((p = t(i(), 1)),
      (m = t(s(), 1)),
      o(),
      r(),
      c(),
      (h = a(
        n,
        (e, { get: t }) => {
          let n = t(d, e);
          return n == null ? void 0 : (0, m.default)(n, `title`);
        },
        { isEqual: p.default },
      )),
      (g = a(n, (e, { get: t }) => {
        let n = [
          t(d, e),
          t(l, e, { enabled: !1 }).data?.metadata,
          t(u, e, { enabled: !1 }).data?.metadata,
        ].find(
          (e) =>
            e != null &&
            (e.display_metadata_included !== !1 || e.title != null),
        );
        return n == null ? void 0 : (n.title ?? null);
      })),
      (_ = a(n, (e, { get: t }) => t(f, e).isDriveBacked)));
  }))();
}
export { g as i, _ as n, h as r, v as t };
//# sourceMappingURL=metadata-c58f602a5e0b.js.map
