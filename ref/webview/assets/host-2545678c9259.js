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
  KJt as r,
  Qun as i,
  R7t as a,
  TE as o,
  W7t as s,
  Zft as c,
  cft as l,
  eln as u,
  f7t as d,
  m7t as f,
  mkt as p,
  oft as m,
  sfn as h,
  ukt as g,
  wE as _,
  y7t as v,
} from "./app-shared-122c56612a72.js";
import {
  Ubn as y,
  _on as b,
  von as x,
  wbn as S,
} from "./app-initial-69cd8dbddec5.js";
function C(e) {
  let t = (0, T.c)(4),
    { children: r } = e,
    i = f(n),
    a = v(A),
    o;
  return (
    t[0] !== a || t[1] !== r || t[2] !== i
      ? ((o = r(
          a == null
            ? null
            : {
                id: O,
                render: (e) =>
                  (0, E.jsx)(
                    D,
                    {
                      accountId: a,
                      includeIntro: !0,
                      onClose: () => {
                        (e(), i.set(k, new Set(i.get(k)).add(a)));
                      },
                      onComplete: () => {
                        i.get(c) === a && S(i, O, !0).catch(w);
                      },
                    },
                    a,
                  ),
              },
        )),
        (t[0] = a),
        (t[1] = r),
        (t[2] = i),
        (t[3] = o))
      : (o = t[3]),
    o
  );
}
function w() {}
var T, E, D, O, k, A;
function j() {
  return (j = e(() => {
    ((T = h()),
      d(),
      p(),
      y(),
      l(),
      _(),
      r(),
      b(),
      (E = u()),
      t(),
      (D = o(
        async () =>
          (
            await i(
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
      )),
      (O = `oai/apps/pepperOnboarding`),
      (k = s(n, () => new Set())),
      (A = a(n, ({ get: e }) => {
        let t = e(c),
          n = e(g);
        return e(x) !== `work` ||
          t == null ||
          n.status !== `allowed` ||
          !(`accountId` in n) ||
          n.accountId !== t ||
          n.accountStructure !== `personal` ||
          e(k).has(t)
          ? null
          : e(m).data?.eligibleAnnouncements?.includes(O)
            ? t
            : null;
      })));
  }))();
}
j();
export { C as PepperOnboardingAnnouncementHost };
//# sourceMappingURL=host-2545678c9259.js.map
