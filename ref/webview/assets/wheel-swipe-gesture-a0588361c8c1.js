import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r;
function i() {
  return (i = e(() => {
    ((t = 200),
      (n = 8),
      (r = class {
        activeSwipe = null;
        begin(e, t) {
          let n = Math.abs(e.deltaY);
          this.activeSwipe = {
            firstEventTimestamp: e.timeStamp,
            hasDecelerated: !1,
            idleMs: t,
            lastDeltaY: n,
            lastEventTimestamp: e.timeStamp,
            peakDeltaY: n,
          };
        }
        isContinuation(e) {
          let r = this.activeSwipe;
          if (r == null) return !1;
          let i = Math.abs(e.deltaY),
            a =
              e.timeStamp - r.firstEventTimestamp >= t &&
              r.hasDecelerated &&
              i > r.lastDeltaY + n;
          return e.timeStamp - r.lastEventTimestamp < r.idleMs && !a
            ? ((r.peakDeltaY = Math.max(r.peakDeltaY, i)),
              (r.hasDecelerated ||= i * 2 <= r.peakDeltaY),
              (r.lastDeltaY = i),
              (r.lastEventTimestamp = e.timeStamp),
              !0)
            : ((this.activeSwipe = null), !1);
        }
      }));
  }))();
}
export { i as n, r as t };
//# sourceMappingURL=wheel-swipe-gesture-a0588361c8c1.js.map
