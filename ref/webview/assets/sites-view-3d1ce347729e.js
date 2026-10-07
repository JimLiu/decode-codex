const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./site-details-aaf717843887.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./appgen-site-detail-layout-6fb37ad74e4a.js",
      "./appgen-sites-query-f0db8de26ce5.js",
      "./appgen-access-e71011dbf77a.js",
      "./appgen-disabled-tooltip-538c69e7dfcf.js",
      "./start-appgen-conversation-e7214e9e701c.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as t,
  Qun as n,
  TE as r,
  Y5t as i,
  eln as a,
  i7t as o,
  n7t as s,
  sfn as c,
  wE as l,
} from "./app-shared-122c56612a72.js";
import { n as u, r as d, t as f } from "./layout-42c0cac5f69e.js";
function p(e) {
  let t = (0, m.c)(6),
    { children: n, href: r, onNavigate: i } = e,
    a = s(),
    c = o(),
    l;
  if (t[0] !== n || t[1] !== r || t[2] !== a || t[3] !== c || t[4] !== i) {
    let e = new URL(r ?? a.pathname + a.search, `https://chatgpt.com`),
      o = (t, n) => {
        let r = t === `/sites/library` ? `/sites` : t,
          o = new URLSearchParams(e.search);
        o.get(`view`) === `sites` && o.delete(`view`);
        let s = `/space${r}${o.size > 0 ? `?${o}` : ``}`;
        i == null ? c(s, { state: a.state, ...n }) : i(s, n);
      };
    ((l = n(
      o,
      e.pathname.startsWith(`/space/sites/`) && e.pathname !== `/space/sites/`
        ? (0, h.jsx)(g, { path: e.pathname.slice(6), onNavigate: o })
        : null,
    )),
      (t[0] = n),
      (t[1] = r),
      (t[2] = a),
      (t[3] = c),
      (t[4] = i),
      (t[5] = l));
  } else l = t[5];
  return l;
}
var m, h, g;
function _() {
  return (_ = e(() => {
    ((m = c()),
      i(),
      l(),
      d(),
      (h = a()),
      t(),
      (g = r(
        async () =>
          (
            await n(
              async () => {
                let { SpaceSiteDetails: e } = await import(
                  `./site-details-aaf717843887.js`
                );
                return { SpaceSiteDetails: e };
              },
              __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]),
              import.meta.url,
            )
          ).SpaceSiteDetails,
        { fallback: (0, h.jsx)(u, {}), errorFallback: (0, h.jsx)(f, {}) },
      )));
  }))();
}
export { _ as n, p as t };
//# sourceMappingURL=sites-view-3d1ce347729e.js.map
