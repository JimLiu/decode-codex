import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `EUTROPHICATION`),
      (n = `eutrophication-v3`),
      (r = {
        waterBody: {
          kind: `enum`,
          defaultValue: `freshwater lake`,
          allowedValues: [`freshwater lake`, `estuary`, `coastal bay`],
        },
      }),
      (i = { type: t, version: 2, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d;
function f() {
  return (f = e(() => {
    (a(),
      (o = [
        `nutrient input`,
        `algal bloom`,
        `die-off and decomposition`,
        `hypoxia`,
      ]),
      (s = i.parameters.waterBody),
      (c = (e) =>
        e === `freshwater lake` || e === `estuary` || e === `coastal bay`),
      s.allowedValues.filter(c),
      (l = {
        waterBody: c(s.defaultValue) ? s.defaultValue : `freshwater lake`,
        nutrientInput: `excess nutrient input`,
        stageIndex: 0,
      }),
      (u = (e) => {
        let t = c(e.waterBody) ? e.waterBody : l.waterBody,
          n =
            e.nutrientInput === `typical nutrient input` ||
            e.nutrientInput === `excess nutrient input`
              ? e.nutrientInput
              : l.nutrientInput,
          r = Number(e.stageIndex);
        return {
          waterBody: t,
          nutrientInput: n,
          stageIndex: Number.isFinite(r)
            ? Math.max(0, Math.min(o.length - 1, Math.round(r)))
            : l.stageIndex,
        };
      }),
      (d = (e) => {
        let t = u(e),
          n = t.nutrientInput === `excess nutrient input`,
          r = o[t.stageIndex];
        return {
          ...t,
          stage: r,
          excess: n,
          runoffCount: n ? 8 : 3,
          bloomStrength: t.stageIndex >= 1 ? (n ? 1 : 0.28) : 0,
          lightStrength: t.stageIndex >= 1 && n ? 0.25 : 0.9,
          detritusCount: t.stageIndex >= 2 ? (n ? 13 : 4) : 0,
          oxygenLevel: t.stageIndex >= 3 ? (n ? `low` : `adequate`) : `high`,
          fishState:
            t.stageIndex >= 3 && n
              ? `stressed`
              : t.stageIndex >= 2 && n
                ? `leaving`
                : `healthy`,
        };
      }));
  }))();
}
export { a, f as i, o as n, i as o, d as r, l as t };
//# sourceMappingURL=model-6d7b03cccde0.js.map
