const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./draft-724347a6559f.js",
      "./draft-34f8b6ff1c4d.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./state-6d618be1b45d.js",
      "./artifact-session-image-references-bd448f94ed2c.js",
      "./api-7f99260b4d9e.js",
      "./worker-preparation-5784a9255e7d.js",
      "./controller-worker-77f235fd16a2.js",
      "./worker-8049d2169a90.js",
      "./collaboration-schemas-7880e8ddc7f2.js",
      "./snapshot-300cc4129e5d.js",
      "./document-50c351056424.js",
      "./presentation-b15e27d58b86.js",
      "./spreadsheet-d74081890a07.js",
      "./editor-startup-4c7fdeeb8293.js",
      "./creation-intents-901d8cfbddb1.js",
      "./initial-update-c08435671afa.js",
      "./workbook-6948ac8b06bb.js",
      "./linear-679e303fb101.js",
      "./string-963febbec52f.js",
      "./defaultLocale-1a6eeada7f42.js",
      "./init-cd6c1f803e47.js",
      "./ordinal-654830f58ee1.js",
      "./pow-8b9b02ff1564.js",
      "./nice-2b3cc20611af.js",
      "./band-7f9eb19564f9.js",
      "./treemap-4d58692b5de2.js",
      "./Tableau10-232fa539940a.js",
      "./arc-a62fdff23ebe.js",
      "./path-3b8129ebc7ff.js",
      "./constant-363a14bf6d8f.js",
      "./math-de3a0e0db4e2.js",
      "./linear-51abf1a86c3b.js",
      "./line-5171f1d885cc.js",
      "./array-15adaa1bc228.js",
      "./area-76377dfd01aa.js",
      "./pie-f34043ff89c8.js",
      "./catmullRom-b244076d0269.js",
      "./monotone-68fb4f84bd88.js",
      "./expand-f3906952405c.js",
      "./presentation-image-assets-5c37f32aaac7.js",
      "./address-utils-9482ac1b51ec.js",
      "./font-metrics-1f28ced166ed.js",
      "./merged-range-index-40f5524b9dda.js",
      "./three.core-cb39b1271a0d.js",
      "./three.module-b65ff644899d.js",
      "./core-51383d4e7880.js",
      "./union-2f12e2dfc01f.js",
      "./zipObject-b39425e8947b.js",
      "./map-3ea4bc6d7205.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as t,
  GJt as n,
  KJt as r,
  QMt as i,
  Qun as a,
  R7t as o,
  cfn as s,
  f7t as c,
  fz as l,
  lkt as u,
  m7t as d,
  mkt as f,
  rNt as p,
  rz as m,
  sfn as h,
  tNt as g,
} from "./app-shared-122c56612a72.js";
import {
  D5t as _,
  Jen as v,
  Ren as y,
  Ven as b,
} from "./app-initial-69cd8dbddec5.js";
import { i as x, r as S } from "./creation-intents-901d8cfbddb1.js";
function C() {
  let e = (0, T.c)(3),
    t = d(n),
    r,
    i;
  return (
    e[0] === t
      ? ((r = e[1]), (i = e[2]))
      : ((r = () => w(t)), (i = [t]), (e[0] = t), (e[1] = r), (e[2] = i)),
    (0, E.useEffect)(r, i),
    null
  );
}
function w(e) {
  let t = !0,
    n = e.watch(({ get: n }) => {
      let r = n(v),
        i = n(u),
        o = n(x);
      if (r == null || i == null) return;
      let s = n(b, r),
        c = n(D),
        l = o.filter(
          (e) =>
            e.accountId === r &&
            e.userId === i &&
            (e.progress?.serverPageId != null ||
              e.progress?.outcome === `rejected` ||
              c) &&
            !s.some(
              (t) => t.localPageId === e.localPageId && t.native?.userId === i,
            ),
        );
      l.length !== 0 &&
        a(
          async () => {
            let { startNativePageCreation: e } = await import(
              `./draft-724347a6559f.js`
            );
            return { startNativePageCreation: e };
          },
          __vite__mapDeps([
            0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18,
            19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35,
            36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52,
            53,
          ]),
          import.meta.url,
        ).then(({ startNativePageCreation: n }) => {
          if (t && e.get(v) === r && e.get(u) === i)
            for (let t of l)
              (t.progress?.serverPageId != null ||
                t.progress?.outcome === `rejected` ||
                e.get(D)) &&
                n(
                  e,
                  r,
                  t.documentType,
                  t.parentPageId,
                  void 0,
                  void 0,
                  t,
                ).completion.catch(() => void 0);
        });
    });
  return () => {
    ((t = !1), n());
  };
}
var T, E, D;
function O() {
  return (O = e(() => {
    ((T = h()),
      c(),
      (E = s()),
      f(),
      y(),
      m(),
      _(),
      r(),
      i(),
      S(),
      t(),
      (D = o(n, ({ get: e }) => e(g) != null && !e(p) && e(l) !== `loading`)));
  }))();
}
export { O as n, C as t };
//# sourceMappingURL=creation-recovery-d930d60083cf.js.map
