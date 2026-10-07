import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `PEDIGREE`),
      (n = `pedigree-v1`),
      (r = {
        inheritance_pattern: {
          kind: `enum`,
          defaultValue: `autosomal-dominant`,
          allowedValues: [
            `autosomal-dominant`,
            `autosomal-recessive`,
            `x-linked-recessive`,
          ],
        },
      }),
      (i = { type: t, version: 3, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d;
function f() {
  return (f = e(() => {
    (a(),
      (o = [
        { id: `i1`, sex: `male`, x: 244, y: 30 },
        { id: `i2`, sex: `female`, x: 364, y: 30 },
        { id: `ii1`, sex: `male`, x: 92, y: 108 },
        { id: `ii2`, sex: `female`, x: 172, y: 108 },
        { id: `ii3`, sex: `male`, x: 292, y: 108 },
        { id: `ii4`, sex: `female`, x: 412, y: 108 },
        { id: `iii1`, sex: `male`, x: 62, y: 198 },
        { id: `iii2`, sex: `female`, x: 162, y: 198 },
        { id: `iii3`, sex: `male`, x: 262, y: 198 },
      ]),
      (s = [
        { id: `partner-i`, from: [262, 30], to: [346, 30] },
        { id: `descent-i`, from: [304, 30], to: [304, 78] },
        { id: `siblings-ii`, from: [172, 78], to: [412, 78] },
        { id: `child-ii2`, from: [172, 78], to: [172, 90] },
        { id: `child-ii3`, from: [292, 78], to: [292, 90] },
        { id: `child-ii4`, from: [412, 78], to: [412, 90] },
        { id: `partner-ii`, from: [110, 108], to: [154, 108] },
        { id: `descent-ii`, from: [132, 108], to: [132, 158] },
        { id: `siblings-iii`, from: [62, 158], to: [262, 158] },
        { id: `child-iii1`, from: [62, 158], to: [62, 180] },
        { id: `child-iii2`, from: [162, 158], to: [162, 180] },
        { id: `child-iii3`, from: [262, 158], to: [262, 180] },
      ]),
      (c = {
        "autosomal-dominant": {
          affected: [`i1`, `ii2`, `ii3`, `iii1`, `iii3`],
          evidence: [
            `partner-i`,
            `descent-i`,
            `siblings-ii`,
            `child-ii2`,
            `child-ii3`,
            `partner-ii`,
            `descent-ii`,
            `siblings-iii`,
            `child-iii1`,
            `child-iii3`,
          ],
          genotypes: {
            i1: `Aa`,
            i2: `aa`,
            ii1: `aa`,
            ii2: `Aa`,
            ii3: `Aa`,
            ii4: `aa`,
            iii1: `Aa`,
            iii2: `aa`,
            iii3: `Aa`,
          },
          forced: [
            `i1`,
            `i2`,
            `ii1`,
            `ii2`,
            `ii3`,
            `ii4`,
            `iii1`,
            `iii2`,
            `iii3`,
          ],
        },
        "autosomal-recessive": {
          affected: [`iii1`, `iii3`],
          evidence: [
            `partner-ii`,
            `descent-ii`,
            `siblings-iii`,
            `child-iii1`,
            `child-iii3`,
          ],
          genotypes: {
            i1: `AA / Aa`,
            i2: `AA / Aa`,
            ii1: `Aa`,
            ii2: `Aa`,
            ii3: `AA / Aa`,
            ii4: `AA / Aa`,
            iii1: `aa`,
            iii2: `AA / Aa`,
            iii3: `aa`,
          },
          forced: [`ii1`, `ii2`, `iii1`, `iii3`],
        },
        "x-linked-recessive": {
          affected: [`i1`, `iii1`, `iii3`],
          evidence: [
            `partner-i`,
            `descent-i`,
            `siblings-ii`,
            `child-ii2`,
            `child-ii4`,
            `partner-ii`,
            `descent-ii`,
            `siblings-iii`,
            `child-iii1`,
            `child-iii3`,
          ],
          genotypes: {
            i1: `XᵃY`,
            i2: `XᴬXᴬ / XᴬXᵃ`,
            ii1: `XᴬY`,
            ii2: `XᴬXᵃ`,
            ii3: `XᴬY`,
            ii4: `XᴬXᵃ`,
            iii1: `XᵃY`,
            iii2: `XᴬXᴬ / XᴬXᵃ`,
            iii3: `XᵃY`,
          },
          forced: [`i1`, `ii1`, `ii2`, `ii3`, `ii4`, `iii1`, `iii3`],
        },
      }),
      (l = i.parameters.inheritance_pattern),
      (u = { defaultPattern: l.defaultValue, patterns: l.allowedValues }),
      (d = (e) => ({
        inheritance_pattern: u.patterns.includes(e.inheritance_pattern)
          ? e.inheritance_pattern
          : u.defaultPattern,
        reveal_genotypes: e.reveal_genotypes === !0,
      })));
  }))();
}
export { f as a, i as c, o as i, u as n, d as o, s as r, a as s, c as t };
//# sourceMappingURL=model-a39f1b9e2e01.js.map
