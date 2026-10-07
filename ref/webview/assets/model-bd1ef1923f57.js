import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o, s, c, l;
function u() {
  return (u = e(() => {
    ((t = { min: 62, max: 304, defaultValue: 82 }),
      (n = (e, t, n) => Math.min(Math.max(e, t), n)),
      (r = (e) => {
        let r = typeof e == `number` && Number.isFinite(e) ? e : t.defaultValue;
        return n(r, t.min, t.max);
      }),
      (i = (e) => (e === `automatic` ? `automatic` : `manual`)),
      (a = (e) =>
        typeof e == `number` && Number.isSafeInteger(e) && e >= 0 ? e : 0),
      (o = (e) => ({
        magnetPosition: r(e.magnetPosition),
        motionMode: i(e.motionMode),
        playbackRevision: a(e.playbackRevision),
      })),
      (s = (e) => {
        let t = e - 230;
        return Math.exp(-(t * t) / 2888);
      }),
      (c = (e, t) => {
        if (!Number.isFinite(t) || Math.abs(t) < 0.5) return 0;
        let i = r(e),
          a = i - 230,
          o = s(i),
          c = -((-a / 1444) * o) * t;
        return Math.abs(c) < 0.035 ? 0 : n(c, -1, 1);
      }),
      (l = (e) => (e > 0 ? `right` : e < 0 ? `left` : `none`)));
  }))();
}
export { u as a, l as i, c as n, o, n as r, i as s, t };
//# sourceMappingURL=model-bd1ef1923f57.js.map
