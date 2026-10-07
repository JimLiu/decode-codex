const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./banner-content-2c1c29882987.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./app-primary-1a9a7a89414a.js",
      "./app-primary-547a6c7b4fb3.css",
      "./chat-choice-view-8ab8444dfcc1.js",
      "./retirement-99ada51d59c3.js",
      "./workspace-plugin-permissions-e9e7b942befd.js",
      "./permission-explanation-26db71b03c08.js",
      "./notices-2d8418c32a64.js",
      "./migrated-plugin-59f547c210e5.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Mt as t,
  $un as n,
  GJt as r,
  Hcn as i,
  KJt as a,
  QMt as o,
  Qun as s,
  TE as c,
  Ucn as l,
  Y5t as u,
  _7t as d,
  eln as f,
  f7t as p,
  i7t as m,
  m7t as h,
  n7t as g,
  sfn as _,
  wE as v,
} from "./app-shared-122c56612a72.js";
import { Hyt as y, zyt as b } from "./app-initial-69cd8dbddec5.js";
import { $g as x, i_ as S, t_ as C } from "./app-primary-1a9a7a89414a.js";
import { n as w, t as T } from "./chat-choice-view-8ab8444dfcc1.js";
function E(e) {
  let n = (0, k.c)(3),
    { gizmoId: r } = e,
    i = d(t, `2160578039`),
    a;
  return (
    n[0] !== i || n[1] !== r
      ? ((a = i ? (0, A.jsx)(j, { gizmoId: r }, r) : null),
        (n[0] = i),
        (n[1] = r),
        (n[2] = a))
      : (a = n[2]),
    a
  );
}
function D(e) {
  let t = (0, k.c)(7),
    { entryPoint: n, gizmoId: r } = e,
    a = n === `codex` && `electron:mx-[var(--home-composer-inline-inset)]`,
    o;
  t[0] === a
    ? (o = t[1])
    : ((o = i(`empty:hidden`, a)), (t[0] = a), (t[1] = o));
  let s;
  t[2] === r
    ? (s = t[3])
    : ((s = (0, A.jsx)(E, { gizmoId: r })), (t[2] = r), (t[3] = s));
  let c;
  return (
    t[4] !== o || t[5] !== s
      ? ((c = (0, A.jsx)(`div`, { className: o, children: s })),
        (t[4] = o),
        (t[5] = s),
        (t[6] = c))
      : (c = t[6]),
    c
  );
}
function O(e) {
  let t = (0, k.c)(10),
    { gizmoId: n } = e,
    i = h(r),
    a = g(),
    o = m(),
    { data: s } = d(b, n),
    c;
  t[0] !== n || t[1] !== a.pathname
    ? ((c = { gizmoId: n, visitKey: a.pathname }),
      (t[0] = n),
      (t[1] = a.pathname),
      (t[2] = c))
    : (c = t[2]);
  let l = d(C, c),
    u;
  return (
    t[3] !== l ||
    t[4] !== n ||
    t[5] !== a.pathname ||
    t[6] !== o ||
    t[7] !== s ||
    t[8] !== i
      ? ((u =
          l && s?.gizmo.migrated_plugin_id
            ? (0, A.jsx)(T, {
                gptName: s.gizmo.display.name,
                accessState: `error`,
                onUsePlugin: () => void o(`/plugins`),
                onKeepUsingGpt: () =>
                  x(i, { gizmoId: n, visitKey: a.pathname }),
              })
            : null),
        (t[3] = l),
        (t[4] = n),
        (t[5] = a.pathname),
        (t[6] = o),
        (t[7] = s),
        (t[8] = i),
        (t[9] = u))
      : (u = t[9]),
    u
  );
}
var k, A, j;
function M() {
  return (M = e(() => {
    ((k = _()),
      l(),
      p(),
      u(),
      v(),
      a(),
      o(),
      y(),
      w(),
      S(),
      (A = f()),
      n(),
      (j = c(
        async () =>
          (
            await s(
              async () => {
                let { GptPluginMigrationBannerContent: e } = await import(
                  `./banner-content-2c1c29882987.js`
                );
                return { GptPluginMigrationBannerContent: e };
              },
              __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13]),
              import.meta.url,
            )
          ).GptPluginMigrationBannerContent,
        { errorFallback: (e) => (0, A.jsx)(O, { ...e }) },
      )));
  }))();
}
export { D as n, M as r, E as t };
//# sourceMappingURL=banner-c88dae603796.js.map
