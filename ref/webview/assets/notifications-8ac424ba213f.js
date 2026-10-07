const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./notifications-runtime-82b5fe62d666.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./presentation-5073f6eacd6f.js",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./u18-banner-logging-54262cc6acda.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as t,
  GJt as n,
  KJt as r,
  Qun as i,
  R7t as a,
  cdn as o,
  f7t as s,
  ldn as c,
} from "./app-shared-122c56612a72.js";
import { lp as l, up as u } from "./app-initial-69cd8dbddec5.js";
function d(e) {
  return e.watch(({ get: t }) => {
    let n = t(f);
    if (n == null) return;
    let r = !1,
      a;
    return (
      i(
        async () => {
          let { listenForParentalControlNotifications: e } = await import(
            `./notifications-runtime-82b5fe62d666.js`
          );
          return { listenForParentalControlNotifications: e };
        },
        __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7]),
        import.meta.url,
      )
        .then(({ listenForParentalControlNotifications: t }) => {
          r || (a = t(e, n.userId, n.accountId));
        })
        .catch(() => {
          r || c.warning(`chatgpt_family_notifications_initialization_failed`);
        }),
      () => {
        ((r = !0), a?.());
      }
    );
  });
}
var f;
function p() {
  return (p = e(() => {
    (s(),
      r(),
      u(),
      o(),
      t(),
      (f = a(
        n,
        ({ get: e }) => {
          let t = e(l);
          return t.status === `allowed`
            ? { userId: t.userId, accountId: t.accountId }
            : null;
        },
        {
          isEqual: (e, t) =>
            e?.userId === t?.userId && e?.accountId === t?.accountId,
        },
      )));
  }))();
}
p();
export { d as observeParentalControlNotifications };
//# sourceMappingURL=notifications-8ac424ba213f.js.map
