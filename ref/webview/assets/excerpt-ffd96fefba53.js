import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { t } from "./markdown-outline-d52559b55f40.js";
function n(e, n) {
  return n === `html`
    ? ``
    : ((n === `markdown` ? t(e.slice(0, 65536)) : null) ?? e)
        .slice(0, 600)
        .split(``)
        .join(``);
}
function r() {
  return (r = e(() => {}))();
}
export { r as n, n as t };
//# sourceMappingURL=excerpt-ffd96fefba53.js.map
