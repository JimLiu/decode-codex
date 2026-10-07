import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n;
function r() {
  return (r = e(() => {
    ((t = (e, t) =>
      `${e.map((e) => `${e.type}:${String(e.value)}`).join(`,`)}|${Object.entries(
        t,
      )
        .sort(([e], [t]) => e.localeCompare(t))
        .map(([e, t]) => `${e}:${t}`)
        .join(`,`)}`),
      (n = ({ viewport: e, canvasSize: t, quality: n, definitionKey: r }) =>
        [
          r,
          n,
          String(e.xDomain[0]),
          String(e.xDomain[1]),
          String(e.yDomain[0]),
          String(e.yDomain[1]),
          t.width,
          t.height,
        ].join(`:`)));
  }))();
}
export { n, r, t };
//# sourceMappingURL=render-cache-key-6a5bc1b4dbdc.js.map
