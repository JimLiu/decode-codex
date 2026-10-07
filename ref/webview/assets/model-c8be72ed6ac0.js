import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `FOOD_WEB`),
      (n = `food-web-v2`),
      (r = {
        ecosystem: {
          kind: `enum`,
          defaultValue: `terrestrial`,
          allowedValues: [`terrestrial`, `freshwater`, `marine`],
        },
      }),
      (i = { type: t, version: 1, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p, m, h;
function g() {
  return (g = e(() => {
    (a(),
      (o = i.parameters.ecosystem),
      (s = o.allowedValues),
      (c = [
        [300, 42],
        [166, 144],
        [434, 144],
        [96, 258],
        [300, 258],
        [504, 258],
        [184, 376],
        [416, 376],
      ]),
      (l = (e) =>
        e.map(([e, t], n) => ({
          id: e,
          messageKey: e,
          role: t,
          x: c[n][0],
          y: c[n][1],
        }))),
      (u = (e, t, n) => ({ nodes: l(e), links: t, paths: n })),
      (d = {
        terrestrial: u(
          [
            [`apex`, `consumer`],
            [`omnivore`, `omnivore`],
            [`hunter`, `consumer`],
            [`primaryLeft`, `consumer`],
            [`primaryMiddle`, `consumer`],
            [`primaryRight`, `consumer`],
            [`producerLeft`, `producer`],
            [`producerRight`, `producer`],
          ],
          [
            [`producerLeft`, `primaryLeft`],
            [`producerLeft`, `primaryMiddle`],
            [`producerLeft`, `primaryRight`],
            [`producerRight`, `primaryMiddle`],
            [`producerRight`, `omnivore`],
            [`primaryLeft`, `omnivore`],
            [`primaryMiddle`, `omnivore`],
            [`primaryMiddle`, `hunter`],
            [`primaryRight`, `hunter`],
            [`omnivore`, `apex`],
            [`hunter`, `apex`],
          ],
          [
            [`producerLeft`, `primaryLeft`, `omnivore`, `apex`],
            [`producerLeft`, `primaryRight`, `hunter`, `apex`],
            [`producerRight`, `primaryMiddle`, `hunter`, `apex`],
            [`producerRight`, `omnivore`, `apex`],
          ],
        ),
        freshwater: u(
          [
            [`apex`, `consumer`],
            [`omnivore`, `omnivore`],
            [`hunter`, `consumer`],
            [`primaryLeft`, `consumer`],
            [`primaryMiddle`, `consumer`],
            [`primaryRight`, `consumer`],
            [`producerLeft`, `producer`],
            [`producerRight`, `producer`],
          ],
          [
            [`producerLeft`, `primaryLeft`],
            [`producerLeft`, `primaryMiddle`],
            [`producerLeft`, `primaryRight`],
            [`producerRight`, `primaryLeft`],
            [`producerRight`, `omnivore`],
            [`primaryLeft`, `omnivore`],
            [`primaryMiddle`, `omnivore`],
            [`primaryMiddle`, `hunter`],
            [`primaryRight`, `primaryMiddle`],
            [`omnivore`, `apex`],
            [`hunter`, `apex`],
          ],
          [
            [`producerLeft`, `primaryLeft`, `omnivore`, `apex`],
            [`producerLeft`, `primaryRight`, `primaryMiddle`, `hunter`, `apex`],
            [`producerRight`, `primaryLeft`, `omnivore`, `apex`],
            [`producerRight`, `omnivore`, `apex`],
          ],
        ),
        marine: u(
          [
            [`apex`, `consumer`],
            [`omnivore`, `omnivore`],
            [`hunter`, `consumer`],
            [`primaryLeft`, `consumer`],
            [`primaryMiddle`, `consumer`],
            [`primaryRight`, `consumer`],
            [`producerLeft`, `producer`],
            [`producerRight`, `producer`],
          ],
          [
            [`producerLeft`, `primaryLeft`],
            [`producerLeft`, `primaryRight`],
            [`producerRight`, `omnivore`],
            [`primaryLeft`, `primaryMiddle`],
            [`primaryLeft`, `hunter`],
            [`primaryMiddle`, `hunter`],
            [`primaryMiddle`, `apex`],
            [`primaryRight`, `omnivore`],
            [`omnivore`, `hunter`],
            [`hunter`, `apex`],
          ],
          [
            [`producerLeft`, `primaryLeft`, `primaryMiddle`, `hunter`, `apex`],
            [`producerLeft`, `primaryRight`, `omnivore`, `hunter`, `apex`],
            [`producerRight`, `omnivore`, `hunter`, `apex`],
            [`producerLeft`, `primaryLeft`, `primaryMiddle`, `apex`],
          ],
        ),
      }),
      (f = {
        defaultEcosystem: o.defaultValue,
        minPath: 0,
        maxPath: d.terrestrial.paths.length - 1,
        step: 1,
      }),
      (p = (e) => ({
        ecosystem: s.includes(e.ecosystem ?? ``)
          ? e.ecosystem
          : f.defaultEcosystem,
        pathIndex: Number.isFinite(e.pathIndex)
          ? Math.min(
              f.maxPath,
              Math.max(f.minPath, Math.round(e.pathIndex ?? 0)),
            )
          : f.minPath,
      })),
      (m = ({ ecosystem: e, pathIndex: t }) => d[e].paths[t] ?? d[e].paths[0]),
      (h = (e, t, n) => e.some((r, i) => r === t && e[i + 1] === n)));
  }))();
}
export { h as a, i as c, g as i, f as n, p as o, m as r, a as s, d as t };
//# sourceMappingURL=model-c8be72ed6ac0.js.map
