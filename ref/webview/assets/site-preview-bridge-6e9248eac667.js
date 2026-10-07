const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./open-pending-site-preview-9c864390b682.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./app-primary-1a9a7a89414a.js",
      "./app-primary-547a6c7b4fb3.css",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as t,
  D$ as n,
  Fpt as r,
  P$ as i,
  Pdt as a,
  Qun as o,
  Rpt as s,
  TE as c,
  _7t as l,
  cfn as u,
  eln as d,
  f7t as f,
  m7t as p,
  sfn as m,
  wE as h,
  y7t as g,
} from "./app-shared-122c56612a72.js";
import {
  _Ln as _,
  avn as v,
  gA as y,
  gan as b,
  iFn as x,
  vA as S,
} from "./app-initial-69cd8dbddec5.js";
import { Ec as C, Tc as w } from "./app-primary-1a9a7a89414a.js";
function T() {
  return (T = e(() => {
    (m(), f(), u(), _(), b(), x(), s(), v(), i(), y(), a(), S(), w());
  }))();
}
function E() {
  ((0, D.c)(12), p(n));
  let e = g(C);
  return (l(r, e?.hostId == null ? (e?.conversationId ?? null) : null), null);
}
var D;
function O() {
  return (O = e(() => {
    ((D = m()),
      f(),
      s(),
      h(),
      i(),
      T(),
      w(),
      d(),
      t(),
      c(
        async () =>
          (
            await o(
              async () => {
                let { OpenPendingSitePreview: e } = await import(
                  `./open-pending-site-preview-9c864390b682.js`
                );
                return { OpenPendingSitePreview: e };
              },
              __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7]),
              import.meta.url,
            )
          ).OpenPendingSitePreview,
      ));
  }))();
}
export { O as n, T as r, E as t };
//# sourceMappingURL=site-preview-bridge-6e9248eac667.js.map
