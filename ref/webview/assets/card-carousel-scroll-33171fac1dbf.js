import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import { Win as n } from "./app-shared-122c56612a72.js";
function r(e, t = `ltr`) {
  let n = Math.max(0, e.scrollWidth - e.clientWidth);
  if (t === `rtl`) return { maximum: 0, minimum: -n };
  let r = e.firstElementChild,
    i = n;
  return {
    maximum: i,
    minimum: Math.min(
      i,
      r instanceof HTMLElement ? Math.max(0, a(e, r, t)) : 0,
    ),
  };
}
function i(e, t, n = `ltr`) {
  let { maximum: i, minimum: c } = r(e, n),
    l = n === `rtl` ? -t : t,
    u = (0, s.default)(e.scrollLeft + l * (e.clientWidth - o(e, n)), c, i),
    d = e.children;
  for (let r = t === 1 ? 0 : d.length - 1; r >= 0 && r < d.length; r += t) {
    let t = d.item(r);
    if (!(t instanceof HTMLElement)) continue;
    let o = (0, s.default)(a(e, t, n), c, i);
    if ((l === 1 && o >= u - 1) || (l === -1 && o <= u + 1)) return o;
  }
  return l === 1 ? i : c;
}
function a(e, t, n) {
  return n === `rtl`
    ? t.offsetLeft - e.offsetLeft + t.offsetWidth - e.clientWidth + o(e, n)
    : t.offsetLeft - e.offsetLeft - o(e, n);
}
function o(e, t) {
  let n = Number.parseFloat(
    t === `rtl`
      ? getComputedStyle(e).scrollPaddingRight
      : getComputedStyle(e).scrollPaddingLeft,
  );
  return Number.isNaN(n) ? 0 : n;
}
var s;
function c() {
  return (c = e(() => {
    s = t(n(), 1);
  }))();
}
export { i as n, c as r, r as t };
//# sourceMappingURL=card-carousel-scroll-33171fac1dbf.js.map
