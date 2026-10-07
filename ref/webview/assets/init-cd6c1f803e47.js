import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
function t(e, t) {
  switch (arguments.length) {
    case 0:
      break;
    case 1:
      this.range(e);
      break;
    default:
      this.range(t).domain(e);
  }
  return this;
}
function n(e, t) {
  switch (arguments.length) {
    case 0:
      break;
    case 1:
      typeof e == `function` ? this.interpolator(e) : this.range(e);
      break;
    default:
      (this.domain(e),
        typeof t == `function` ? this.interpolator(t) : this.range(t));
  }
  return this;
}
function r() {
  return (r = e(() => {}))();
}
export { t as n, r, n as t };
//# sourceMappingURL=init-cd6c1f803e47.js.map
