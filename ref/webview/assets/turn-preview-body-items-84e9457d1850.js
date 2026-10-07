import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
function t(e) {
  let t = e.findIndex((e) => e.type === `worked-for`);
  if (t >= 0) return e.slice(t + 1);
  let n = e.findIndex((e) => e.type !== `user-message`);
  return n < 0 ? [] : n === 0 ? e : e.slice(n);
}
function n() {
  return (n = e(() => {}))();
}
export { n, t };
//# sourceMappingURL=turn-preview-body-items-84e9457d1850.js.map
