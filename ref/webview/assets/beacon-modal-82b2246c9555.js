const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./modal-2fc94bb3fac4.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./persona-7c9307bbd718.js",
      "./chatgpt_family-e849ec087b1a.js",
      "./chatgpt-accent-messages-d36665195d56.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as t,
  GJt as n,
  IKt as r,
  KJt as i,
  PKt as a,
  Qun as o,
  TE as s,
  Zft as c,
  cfn as l,
  cft as u,
  eln as d,
  f7t as f,
  m7t as p,
  sfn as m,
  wE as h,
  y7t as g,
} from "./app-shared-122c56612a72.js";
function _(e) {
  let t = (0, v.c)(8),
    { accountId: r, onClose: i } = e,
    o = p(n),
    s = g(c),
    l,
    u;
  if (
    (t[0] !== r || t[1] !== s || t[2] !== o
      ? ((l = () => {
          s !== r && a(o, _);
        }),
        (u = [r, s, o]),
        (t[0] = r),
        (t[1] = s),
        (t[2] = o),
        (t[3] = l),
        (t[4] = u))
      : ((l = t[3]), (u = t[4])),
    (0, y.useEffect)(l, u),
    s !== r)
  )
    return null;
  let d;
  return (
    t[5] !== r || t[6] !== i
      ? ((d = (0, b.jsx)(x, { accountId: r, onClose: i })),
        (t[5] = r),
        (t[6] = i),
        (t[7] = d))
      : (d = t[7]),
    d
  );
}
var v, y, b, x;
function S() {
  return (S = e(() => {
    ((v = m()),
      f(),
      (y = l()),
      u(),
      h(),
      r(),
      i(),
      (b = d()),
      t(),
      (x = s(
        async () =>
          (
            await o(
              async () => {
                let { PepperOnboardingModal: e } = await import(
                  `./modal-2fc94bb3fac4.js`
                );
                return { PepperOnboardingModal: e };
              },
              __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8]),
              import.meta.url,
            )
          ).PepperOnboardingModal,
      )));
  }))();
}
S();
export { _ as PepperOnboardingBeaconModal };
//# sourceMappingURL=beacon-modal-82b2246c9555.js.map
