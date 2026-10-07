import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { ZRt as t, nzt as n } from "./app-shared-122c56612a72.js";
import { f as r, p as i } from "./presentation-5073f6eacd6f.js";
function a(e, t, r) {
  if (!i(e, t)) return;
  let a = Date.now();
  e.get(n).logU18ModelPolicyBannerEvent?.(
    r == null
      ? `U18 Model Policy Banner Shown`
      : `U18 Model Policy Banner Clicked`,
    {
      origin: `chat`,
      user_id: t.userId,
      timestamp_ms: a,
      timestamp_iso: new Date(a).toISOString(),
      ...(r == null ? {} : { cta: r }),
    },
  );
}
function o() {
  return (o = e(() => {
    (t(), r());
  }))();
}
export { a as n, o as t };
//# sourceMappingURL=u18-banner-logging-54262cc6acda.js.map
