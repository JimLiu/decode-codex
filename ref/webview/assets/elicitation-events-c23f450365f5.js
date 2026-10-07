import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  MKt as n,
  ZRt as r,
  ezt as i,
  iVt as a,
  nzt as o,
} from "./app-shared-122c56612a72.js";
import { fpn as s, ppn as c } from "./app-initial-69cd8dbddec5.js";
function l(e, n, r) {
  t(e, a, { ...n, stage: `interacted`, action: r });
}
function u(e, t) {
  return t.visibilityState === `visible` && e.get(s) === !0;
}
function d(e, n, r, c) {
  if (n == null || r == null || typeof IntersectionObserver > `u`) return;
  let l = JSON.stringify([r.threadId, r.turnId, r.itemId]),
    d = n.ownerDocument,
    f = !1,
    p = () => {
      c.current !== l &&
        f &&
        n.isConnected &&
        u(e, d) &&
        (n.checkVisibility?.({ visibilityProperty: !0, opacityProperty: !0 }) ??
          !0) &&
        e.get(o) !== i &&
        ((c.current = l), t(e, a, { ...r, stage: `shown` }));
    },
    m = new IntersectionObserver((e) => {
      ((f = e.some((e) => e.intersectionRatio > 0)), p());
    });
  m.observe(n);
  let h = e.watch((e) => {
    (e.get(s), e.get(o), p());
  });
  return (
    d.addEventListener(`visibilitychange`, p),
    d.defaultView?.addEventListener(`focus`, p),
    () => {
      (m.disconnect(),
        h(),
        d.removeEventListener(`visibilitychange`, p),
        d.defaultView?.removeEventListener(`focus`, p));
    }
  );
}
function f() {
  return (f = e(() => {
    (n(), c(), r());
  }))();
}
export { l as n, d as r, f as t };
//# sourceMappingURL=elicitation-events-c23f450365f5.js.map
