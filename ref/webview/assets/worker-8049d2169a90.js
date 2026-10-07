import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { n as t } from "./worker-preparation-5784a9255e7d.js";
function n() {
  return new Worker(
    new URL(
      `` + new URL(`runtime.worker-589eb1fe1ea5.js`, import.meta.url).href,
      `` + import.meta.url,
    ),
    { type: `module`, name: `popcorn-workbook-worker` },
  );
}
function r() {
  return t(n);
}
function i() {
  return (i = e(() => {}))();
}
export { i as n, r, n as t };
//# sourceMappingURL=worker-8049d2169a90.js.map
