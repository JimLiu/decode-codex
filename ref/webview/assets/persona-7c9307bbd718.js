const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = ["./persona-dcd82a18594e.js", "./rolldown-runtime-2d059c5e81f4.js"]),
) => i.map((i) => d[i]);
import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as n,
  Bvt as r,
  Gvt as i,
  Qun as a,
  S0t as o,
  vYt as s,
} from "./app-shared-122c56612a72.js";
function c({
  accountId: e,
  kind: n = `age`,
  onLoad: i,
  onComplete: s,
  onCancel: c,
  onError: l,
}) {
  let u = new AbortController(),
    d = !1,
    f = null,
    p = () => {
      ((d = !0), u.abort(), f?.destroy(), (f = null));
    },
    m =
      n === `guardian`
        ? `/compliance/guardian_verification/persona/inquiries`
        : `/compliance/age_verification/persona/inquiries`,
    h =
      n === `guardian`
        ? { "ChatGPT-Account-ID": e, [o]: e }
        : { "ChatGPT-Account-ID": e };
  return (
    Promise.all([
      a(
        () => import(`./persona-dcd82a18594e.js`).then((e) => t(e.default, 1)),
        __vite__mapDeps([0, 1]),
        import.meta.url,
      ),
      r.safePost(m, {
        additionalHeaders: h,
        requestBody: { enabled: !0 },
        signal: u.signal,
      }),
    ])
      .then(([{ default: e }, t]) => {
        d ||
          ((f = new e.Client({
            inquiryId: t.id,
            onLoad: () => {
              d || i?.();
            },
            onComplete: () => {
              d || (p(), s());
            },
            onCancel: () => {
              d || (p(), c());
            },
            onError: () => {
              d || (p(), l());
            },
          })),
          f.open());
      })
      .catch(() => {
        d || (p(), l());
      }),
    p
  );
}
function l() {
  return (l = e(() => {
    (s(), i(), n());
  }))();
}
export { c as n, l as t };
//# sourceMappingURL=persona-7c9307bbd718.js.map
