import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { n as t } from "./worker-preparation-5784a9255e7d.js";
function n() {
  return new Worker(
    new URL(
      `` + new URL(`runtime.worker-e29df688df60.js`, import.meta.url).href,
      `` + import.meta.url,
    ),
    { type: `module`, name: `popcorn-presentation-controller-worker` },
  );
}
function r() {
  return t(n);
}
function i() {
  return (i = e(() => {}))();
}
export { i as n, r, n as t };
//# sourceMappingURL=controller-worker-77f235fd16a2.js.map
