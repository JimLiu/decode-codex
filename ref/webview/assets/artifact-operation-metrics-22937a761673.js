import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { oA as t, sA as n } from "./app-shared-122c56612a72.js";
function r(e, n, r, i) {
  let a = n === `preview_readiness` ? `codex_artifacts` : `codex_pages`,
    o = performance.now(),
    s = !1,
    c = (r, i) => {
      try {
        e.get(t).count(a, `${n}_${r}`, i);
      } catch {}
    },
    l = (l) => {
      if (s) return;
      ((s = !0), i?.removeEventListener(`abort`, u));
      let d = { ...r, outcome: l };
      c(`result`, d);
      try {
        e.get(t).hist(
          a,
          `${n}_duration_ms`,
          d,
          Math.max(0, performance.now() - o),
        );
      } catch {}
    },
    u = () => l(`canceled`);
  return (
    c(`started`, r),
    i?.addEventListener(`abort`, u, { once: !0 }),
    i?.aborted && u(),
    l
  );
}
function i() {
  return (i = e(() => {
    n();
  }))();
}
export { i as n, r as t };
//# sourceMappingURL=artifact-operation-metrics-22937a761673.js.map
