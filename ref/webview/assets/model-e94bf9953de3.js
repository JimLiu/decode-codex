import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = () => ({ history: [], priorState: `locked`, processedCount: 0 })),
      (n = (e, t) =>
        e === `locked`
          ? t === `coin`
            ? `unlocked`
            : `locked`
          : t === `push`
            ? `locked`
            : `unlocked`),
      (r = (e) => {
        let t = (Array.isArray(e.history) ? e.history : []).filter(
            (e) => e === `coin` || e === `push`,
          ),
          r = t.slice(0, -12),
          i = t.slice(-12),
          a = r.reduce(n, e.priorState === `unlocked` ? `unlocked` : `locked`),
          o = Math.max(
            t.length,
            Number.isSafeInteger(e.processedCount) && e.processedCount > 0
              ? e.processedCount
              : 0,
          ),
          s = i.at(-1) ?? null,
          c = s ? i.slice(0, -1).reduce(n, a) : null;
        return {
          history: i,
          state: i.reduce(n, a),
          previousState: c,
          latestInput: s,
          processedCount: o,
          omittedCount: Math.max(0, o - i.length),
          priorState: a,
        };
      }),
      (i = (e, t) => {
        let i = r(e),
          a = [...i.history, t],
          o = a.length > 12 ? a.shift() : void 0;
        return {
          history: a,
          priorState: o ? n(i.priorState, o) : i.priorState,
          processedCount: Math.min(2 ** 53 - 1, i.processedCount + 1),
        };
      }));
  }))();
}
export { a as i, i as n, t as r, r as t };
//# sourceMappingURL=model-e94bf9953de3.js.map
