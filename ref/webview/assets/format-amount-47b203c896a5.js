import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { wwt as t } from "./app-initial-69cd8dbddec5.js";
function n(e, n, r) {
  let i = r.toUpperCase(),
    a = t({ intl: e, currencyCode: i });
  return e.formatNumber(n / 10 ** a, { style: `currency`, currency: i });
}
function r() {
  return (r = e(() => {}))();
}
export { r as n, n as t };
//# sourceMappingURL=format-amount-47b203c896a5.js.map
